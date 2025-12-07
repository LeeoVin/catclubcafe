<?php

namespace App\Http\Controllers;

use App\Actions\ToDateRange;
use App\Events\OrderCreated;
use App\Events\OrderFromCashierCreated;
use App\Http\Requests\OrderStoreRequest;
use App\Http\Resources\OrderResource;
use App\Services\UserActivityService;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Number;

class OrdersController extends Controller
{
	/**
	 * Display a listing of the resource.
	 */
	public function index(ToDateRange $toDateRange)
	{
		$typeQuery = request()->query('type');
		$paymentQuery = request()->query('payment');
		$statusQuery = request()->query('status');

		$fromQuery = request()->query('from');
		$toQuery = request()->query('to');

		[$startDate, $endDate] = $toDateRange->execute([$fromQuery, $toQuery]);

		$orders = OrderResource::collection(
			auth()
				->user()
				->orders()
				->with([
					'user',
					'payment',
					'items' => fn($query) => $query->with('product'),
				])
				->when($typeQuery, fn(Builder $query) =>
					$query->where('type', $typeQuery))
				->when($paymentQuery, fn(Builder $query) =>
					$query->whereRelation('payment', 'method', $paymentQuery))
				->when($fromQuery, fn(Builder $query) =>
					$query->whereBetween('created_at', [$startDate, $endDate]))
				->latest()
				->paginate(10)
		);

		return inertia('Orders/Default', [
			'orders' => fn() => $orders,
		]);
	}

	/**
	 * Store a newly created resource in storage.
	 */
	public function store(OrderStoreRequest $request, UserActivityService $activity)
	{
		$request->validated();

		$orders = $request->input('orders');

		$order = auth()->user()->orders()->create([
			'type' => $request->input('type'),
		]);

		collect($orders)->each(function ($item) use ($order) {
			$productId = $item['product']['id'];
			$quantity = $item['quantity'];

			$order->items()->create([
				'product_id' => $productId,
				'price' => floatval(str_replace('₱', '', $item['price'])),
				'quantity' => $quantity,
			]);

			event(new OrderFromCashierCreated(
				$productId,
				$quantity
			));
		});

		auth()->user()->payments()->create([
			'order_id' => $order->id,
			'sub_total_amount' => $request->input('sub_total_amount'),
			'total_amount' => $request->input('total_amount'),
			'method' => $request->input('method'),
			'reference_code' => $request->input('reference_code'),
			'discount' => $request->input('discount'),
			'amount' => $request->input('amount'),
			'change' => $request->input('change'),
		]);

		defer(function () use ($activity, $order) {
			$activity
				->notifyOtherAdminUsers(OrderCreated::class, $order)
				->log("Cashier \"{$order->user->full_name}\" was created a new order.");
		});

		session()->flash('orderId', $order->id);

		return back()->with('message', 'The order was created successfully.');
	}

	/* Display the specified resource. */
	// public function show(Order $order)
	// {
	// 	//
	// }

	/* Update the specified resource in storage. */
	// public function update(Request $request, Order $order)
	// {
	// 	//
	// }

	/*
	 * Remove the specified resource from storage.
	 */
	// public function destroy(Order $order)
	// {
	// 	//
	// }
}
