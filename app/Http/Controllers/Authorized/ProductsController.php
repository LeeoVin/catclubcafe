<?php

namespace App\Http\Controllers\Authorized;

use App\Events\ProductCreated;
use App\Events\ProductUpdated;
use App\Http\Controllers\Controller;
use App\Http\Requests\ProductStoreRequest;
use App\Http\Requests\ProductUpdateRequest;
use App\Http\Resources\ProductResource;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Supplier;
use App\Models\User;
use App\Services\UserActivityService;
use Illuminate\Database\Eloquent\Builder;

class ProductsController extends Controller
{
	/**
	 * Display a listing of the resource.
	 */
	public function index()
	{
		$searchQuery = request()->query('search');
		$typeQuery = request()->query('type');
		$categoryQuery = request()->query('category');

		$products = ProductResource::collection(
			Product::query()
				->with(['supplier', 'category', 'brand', 'stock'])
				->when($typeQuery, fn(Builder $query) =>
					$query->where('type', $typeQuery))
				->when($categoryQuery, fn(Builder $query) =>
					$query->whereRelation('category', 'name', $categoryQuery))
				->when($searchQuery, fn(Builder $query) =>
					$query
						->where('name', 'LIKE', "%{$searchQuery}%")
						->orWhereRelation('supplier', 'name', 'LIKE', "%{$searchQuery}%")
						->orWhereRelation('brand', 'name', 'LIKE', "%{$searchQuery}%"))
				->paginate(16)
		);

		$suppliersOption = Supplier::query()
			->get(['id', 'name'])
			->map(fn($item) => ['label' => $item->name, 'value' => $item->id]);

		$categoriesOption = Category::query()
			->get(['id', 'name'])
			->map(fn($item) => ['label' => $item->name, 'value' => $item->id]);

		$brandsoption = Brand::query()
			->get(['id', 'name'])
			->map(fn($item) => ['label' => $item->name, 'value' => $item->id]);

		$categories = Category::query()->pluck('name');

		return inertia('Authorized/Products/Default', [
			'products' => fn() => $products,
			'selectOptions' => fn() => [
				'suppliers' => $suppliersOption,
				'categories' => $categoriesOption,
				'brands' => $brandsoption,
			],
			'categories' => fn() => $categories,
		]);
	}

	/**
	 * Store a newly created resource in storage.
	 */
	public function store(ProductStoreRequest $request, UserActivityService $activity)
	{
		$data = $request->validated();

		$product = Product::create($data);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(ProductCreated::class, $product)
				->notifyOtherBaristaUsers(ProductCreated::class, $product)
				->log("Created the product \"$product->name\"."));

		return back()->with('message', "The product \"{$product->name}\" was created successfully.");
	}

	/**
	 * Display the specified resource.
	 */
	public function show(Product $product)
	{
		$suppliersOption = Supplier::query()
			->get(['id', 'name'])
			->map(fn($item) => ['label' => $item->name, 'value' => $item->id]);

		$categoriesOption = Category::query()
			->get(['id', 'name'])
			->map(fn($item) => ['label' => $item->name, 'value' => $item->id]);

		$brandsoption = Brand::query()
			->get(['id', 'name'])
			->map(fn($item) => ['label' => $item->name, 'value' => $item->id]);

		return inertia('Authorized/Products/Show', [
			'product' => fn() => new ProductResource(
				$product->load(['supplier', 'brand', 'category', 'images'])
			),
			'selectOptions' => fn() => [
				'suppliers' => $suppliersOption,
				'categories' => $categoriesOption,
				'brands' => $brandsoption,
			],
		]);
	}

	/**
	 * Update the specified resource in storage.
	 */
	public function update(ProductUpdateRequest $request, Product $product, UserActivityService $activity)
	{
		$data = $request->validated();

		$product->update($data);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(ProductUpdated::class, $product)
				->notifyOtherBaristaUsers(ProductUpdated::class, $product)
				->log("Updated the product \"$product->name\"."));

		return back()->with('message', "The product \"{$product->name}\" was updated successfully.");
	}

	/*
	 * Remove the specified resource from storage.
	 */
	// public function destroy(Product $product)
	// {
	// 	//
	// }
}
