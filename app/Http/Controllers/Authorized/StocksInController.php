<?php

namespace App\Http\Controllers\Authorized;

use App\Events\StockedIn;
use App\Http\Controllers\Controller;
use App\Http\Requests\StockInRequest;
use App\Models\Product;
use App\Models\User;
use App\Services\UserActivityService;

class StocksInController extends Controller
{
	/**
	 * Handle the incoming request.
	 */
	public function __invoke(StockInRequest $request, Product $product, UserActivityService $activity)
	{
		$data = $request->validated();

		$stock = $product->stock()->firstOrCreate();

		$stock->increment('quantity', $data['quantity']);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(StockedIn::class, $product)
				->notifyOtherBaristaUsers(StockedIn::class, $product)
				->log("Stocked in the product \"$product->name\" for quantity of {$data['quantity']}."));

		return back()->with('message', "The product \"{$product->name}\" stocked in successfully.");
	}
}
