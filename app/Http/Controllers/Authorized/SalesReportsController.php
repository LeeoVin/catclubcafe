<?php

namespace App\Http\Controllers\Authorized;

use App\Actions\ToDateRange;
use App\Http\Controllers\Controller;
use App\Http\Resources\PaymentResource;
use App\Models\Payment;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Number;

class SalesReportsController extends Controller
{
	/**
	 * Handle the incoming request.
	 */
	public function __invoke(ToDateRange $toDateRange)
	{
		$fromQuery = request()->query('from');
		$toQuery = request()->query('to');

		[$startDate, $endDate] = $toDateRange->execute([$fromQuery, $toQuery]);

		$sales = PaymentResource::collection(
			Payment::query()
				->with('user')
				->when($fromQuery, fn(Builder $query) =>
					$query->whereBetween('created_at', [$startDate, $endDate]))
				->latest()
				->paginate(10)
		);

		$salesReportsData = PaymentResource::collection(
			Payment::query()
				->with('user')
				->when($fromQuery, fn(Builder $query) =>
					$query->whereBetween('created_at', [$startDate, $endDate]))
				->oldest()
				->get()
		);

		$salesReports = $salesReportsData->collection->map(
			fn($sale) => [
				'Barista' => $sale->user->full_name,
				'Subtotal Amount' => Number::currency($sale->sub_total_amount, 'PHP'),
				'Total Amount' => Number::currency($sale->total_amount, 'PHP'),
				'Payment Method' => ucfirst($sale->method->value),
				'Reference Code' => $sale->reference_code,
				'Discount' => "{$sale->discount}%",
				'Payment Amount' => Number::currency($sale->amount, 'PHP'),
				'Change' => Number::currency($sale->change, 'PHP'),
				'Date' => $sale->created_at->format('m/d/Y'),
			]
		);

		$totalSales = Payment::query()
			->when($fromQuery, fn(Builder $query) =>
				$query->whereBetween('created_at', [$startDate, $endDate]))
			->sum('total_amount');

		return inertia('Authorized/SalesReports/Default', [
			'sales' => fn() => $sales,
			'salesReports' => fn() => $salesReports,
			'totalSales' => fn() => Number::currency($totalSales, 'PHP'),
		]);
	}
}
