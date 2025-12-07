<?php

namespace App\Http\Controllers;

use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Http\Request;

class ReceiptController extends Controller
{
	/**
	 * Handle the incoming request.
	 */
	public function __invoke(Order $order)
	{
		$order = new OrderResource($order->load([
			'payment',
			'items' => fn($query) => $query->with('product')
		]));

		return inertia('Receipt', [
			'order' => fn() => $order,
		]);
	}
}
