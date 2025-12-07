<?php

namespace App\Http\Controllers\Authorized;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;

class StocksController extends Controller
{
	/**
	 * Handle the incoming request.
	 */
	public function __invoke()
	{
		$searchQuery = request()->query('search');
		$category = request()->query('category');

		$products = ProductResource::collection(
			Product::query()
				->with(['brand', 'category', 'stock'])
				->when($searchQuery, fn(Builder $query) =>
					$query
						->where('name', 'LIKE', "%{$searchQuery}%")
						->orWhereRelation('brand', 'name', 'LIKE', "%{$searchQuery}%"))
				->when($category, fn(Builder $query) =>
					$query->whereRelation('category', 'name', '=', $category))
				->paginate(10)
		);

		$categories = Category::query()->pluck('name');

		return inertia('Authorized/Stocks/Default', [
			'products' => fn() => $products,
			'categories' => fn() => $categories,
		]);
	}
}
