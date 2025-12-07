<?php

namespace App\Http\Controllers\Authorized;

use App\Actions\ToDateRange;
use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Http\Resources\StockResource;
use App\Models\Expense;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Stock;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Number;

class DashboardController extends Controller
{
	private function getSalesByMonth(mixed $payments, string $month)
	{
		return $payments
			->filter(fn($payment) => $payment->created_at->format('F') === $month)
			->sum('amount');
	}

	/**
	 * Handle the incoming request.
	 */
	public function __invoke(ToDateRange $toDateRange)
	{
		$fromQuery = request()->query('from');
		$toQuery = request()->query('to');

		[$startDate, $endDate] = $toDateRange->execute([$fromQuery, $toQuery]);

		$compareFromQuery = request()->query('compare_from');
		$compareToQuery = request()->query('compare_to');

		[$compareStartDate, $compareEndDate] = $toDateRange->execute([$compareFromQuery, $compareToQuery]);

		$totalSales = Payment::query()
			->when($fromQuery, fn(Builder $query) =>
				$query->whereBetween('created_at', [$startDate, $endDate]))
			->sum('total_amount');

		$totalExpenses = Expense::query()
			->when($fromQuery, fn(Builder $query) =>
				$query->whereBetween('date', [$startDate, $endDate]))
			->pluck('amount')
			->sum();

		$totalOrders = Order::query()
			->when($fromQuery, fn(Builder $query) =>
				$query->whereBetween('created_at', [$startDate, $endDate]))
			->count();

		$payments = collect(
			Payment::query()
				->when($fromQuery, fn(Builder $query) =>
					$query->whereBetween('created_at', [$startDate, $endDate]))
				->get(['id', 'amount', 'created_at'])
		);

		$paymentsCompare = !!$compareFromQuery ? collect(
			Payment::query()
				->when($compareFromQuery, fn(Builder $query) =>
					$query->whereBetween('created_at', [$compareStartDate, $compareEndDate]))
				->get(['id', 'amount', 'created_at'])
		) : null;

		$salesLineChart = [
			[
				'label' => 'Jan',
				'Sales' => $this->getSalesByMonth($payments, 'January'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'January')]
					: []),
			],
			[
				'label' => 'Feb',
				'Sales' => $this->getSalesByMonth($payments, 'February'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'February')]
					: []),
			],
			[
				'label' => 'Mar',
				'Sales' => $this->getSalesByMonth($payments, 'March'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'March')]
					: []),
			],
			[
				'label' => 'Apr',
				'Sales' => $this->getSalesByMonth($payments, 'April'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'April')]
					: [])
			],
			[
				'label' => 'May',
				'Sales' => $this->getSalesByMonth($payments, 'May'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'May')]
					: []),
			],
			[
				'label' => 'Jun',
				'Sales' => $this->getSalesByMonth($payments, 'June'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'June')]
					: []),
			],
			[
				'label' => 'Jul',
				'Sales' => $this->getSalesByMonth($payments, 'July'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'July')]
					: []),
			],
			[
				'label' => 'Aug',
				'Sales' => $this->getSalesByMonth($payments, 'August'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'August')]
					: []),
			],
			[
				'label' => 'Sep',
				'Sales' => $this->getSalesByMonth($payments, 'September'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'September')]
					: []),
			],
			[
				'label' => 'Oct',
				'Sales' => $this->getSalesByMonth($payments, 'October'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'October')]
					: []),
			],
			[
				'label' => 'Nov',
				'Sales' => $this->getSalesByMonth($payments, 'November'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'November')]
					: []),
			],
			[
				'label' => 'Dec',
				'Sales' => $this->getSalesByMonth($payments, 'December'),
				...(!!$paymentsCompare
					? ['Compare Sales' => $this->getSalesByMonth($paymentsCompare, 'December')]
					: []),
			],
		];

		$recentOrders = OrderResource::collection(
			Order::query()
				->with([
					'user',
					'payment',
					'items' => fn($query) => $query->with('product'),
				])
				->when($fromQuery, fn(Builder $query) =>
					$query->whereBetween('created_at', [$startDate, $endDate]))
				->latest()
				->take(5)
				->get()
		);

		$lowStocks = StockResource::collection(
			Stock::query()
				->with(['product' =>
					fn($query) => $query->with(['brand', 'category'])])
				->where('quantity', '<=', 10)
				->take(5)
				->get(),
		);

		$inStocksCount = Stock::query()
			->where('quantity', '>', value: 10)
			->count();

		$lowStocksCount = Stock::query()
			->where('quantity', '<=', 10)
			->count();

		$stocksPieChart = [
			['name' => 'In Stock', 'value' => $inStocksCount, 'color' => 'green.6'],
			['name' => 'Low Stock', 'value' => $lowStocksCount, 'color' => 'red.6'],
		];

		return inertia('Authorized/Dashboard/Default', [
			'totalSales' => fn() => Number::currency($totalSales, 'PHP'),
			'totalExpenses' => fn() => Number::currency($totalExpenses, 'PHP'),
			'totalOrders' => fn() => $totalOrders,
			'salesLineChart' => fn() => $salesLineChart,
			'recentOrders' => fn() => $recentOrders,
			'lowStocks' => fn() => $lowStocks,
			'stocksPieChart' => fn() => $stocksPieChart,
		]);
	}
}
