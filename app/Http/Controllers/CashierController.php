<?php

namespace App\Http\Controllers;

use App\Http\Resources\StockResource;
use App\Models\Category;
use App\Models\Stock;
use Illuminate\Contracts\Database\Eloquent\Builder as QueryBuilder;
use Illuminate\Database\Eloquent\Builder;

class CashierController extends Controller
{
	/**
	 * Handle the incoming request.
	 */
	public function __invoke()
	{
		$searchQuery = request()->query('search');
		$typeQuery = request()->query('type');
		$categoryQuery = request()->query('category');

		$stocks = StockResource::collection(
			Stock::query()
				->withWhereHas('product',
					fn(QueryBuilder $query) =>
						$query
							->with(['category', 'images'])
							->where('is_active', true))
				->where('quantity', '!=', 0)
				->when($typeQuery, fn(Builder $query) =>
					$query->whereRelation('product', 'type', $typeQuery))
				->when($categoryQuery, fn(Builder $query) =>
					$query->whereHas('product', fn(Builder $query1) =>
						$query1->whereRelation('category', 'name', 'LIKE', "%{$categoryQuery}%")))
				->when($searchQuery, fn(Builder $query) =>
					$query->whereRelation('product', 'name', 'LIKE', "%{$searchQuery}%"))
				->paginate(20)
		);

		$categories = Category::query()->pluck('name');

		return inertia('Cashier/Default', [
			'stocks' => fn() => $stocks,
			'categories' => fn() => $categories,
		]);
	}
}
