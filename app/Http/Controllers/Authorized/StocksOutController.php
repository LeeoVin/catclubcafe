<?php

namespace App\Http\Controllers\Authorized;

use App\Events\StockedOut;
use App\Http\Controllers\Controller;
use App\Http\Requests\StockOutRequest;
use App\Models\Product;
use App\Models\User;
use App\Services\UserActivityService;

class StocksOutController extends Controller
{
	/**
	 * Handle the incoming request.
	 */
	public function __invoke(StockOutRequest $request, Product $product, UserActivityService $activity)
	{
		$data = $request->safe()->only(['quantity']);

		$product->stock->decrement('quantity', $data['quantity']);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(StockedOut::class, $product)
				->notifyOtherBaristaUsers(StockedOut::class, $product)
				->log("Stocked out the product \"$product->name\" for quantity of {$data['quantity']}."));

		return back()->with('message', "The product \"{$product->name}\" stocked out successfully.");
	}
}
