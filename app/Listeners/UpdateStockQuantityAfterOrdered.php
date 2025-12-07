<?php

namespace App\Listeners;

use App\Events\OrderFromCashierCreated;
use App\Models\Stock;

// use Illuminate\Contracts\Queue\ShouldQueue;
// use Illuminate\Queue\InteractsWithQueue;

class UpdateStockQuantityAfterOrdered
{
	/** Create the event listener. */
	// public function __construct()
	// {
	//     //
	// }

	/**
	 * Handle the event.
	 */
	public function handle(OrderFromCashierCreated $event): void
	{
		$productId = $event->productId;
		$quantity = $event->quantity;

		Stock::query()
			->where('product_id', $productId)
			->decrement('quantity', $quantity);
	}
}
