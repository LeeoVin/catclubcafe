<?php

namespace App\Http\Controllers\Authorized;

use App\Actions\ToDateRange;
use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\Order;
use Illuminate\Database\Eloquent\Builder;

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
			Order::query()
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

		return inertia('Authorized/Orders/Default', [
			'orders' => fn() => $orders,
		]);
	}

	/*
	 * Remove the specified resource from storage.
	 */
	// public function destroy(Order $order, UserActivityService $activity)
	// {
	// 	//
	// }
}
