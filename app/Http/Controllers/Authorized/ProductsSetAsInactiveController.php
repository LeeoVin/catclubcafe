<?php

namespace App\Http\Controllers\Authorized;

use App\Http\Controllers\Controller;
use App\Models\Product;

class ProductsSetAsInactiveController extends Controller
{
	/**
	 * Handle the incoming request.
	 */
	public function __invoke(Product $product)
	{
		$product->update([
			'is_active' => request()->boolean('is_active'),
		]);

		return back()->with('message', "The product \"{$product->name}\" was set as inactive successfully.");
	}
}
