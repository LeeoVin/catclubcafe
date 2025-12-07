<?php

namespace App\Http\Controllers\Authorized;

use App\Events\CategoryCreated;
use App\Events\CategoryUpdated;
use App\Http\Controllers\Controller;
use App\Http\Requests\CategoryStoreRequest;
use App\Http\Requests\CategoryUpdateRequest;
use App\Http\Resources\CategoryResource;
use App\Models\Category;
use App\Services\UserActivityService;
use Illuminate\Database\Eloquent\Builder;

class CategoriesController extends Controller
{
	/**
	 * Display a listing of the resource.
	 */
	public function index()
	{
		$searchQuery = request()->query('search');

		$categories = CategoryResource::collection(
			Category::query()
				->when($searchQuery, fn(Builder $query) =>
					$query->where('name', 'LIKE', "%{$searchQuery}%"))
				->paginate(10)
		);

		return inertia('Authorized/Categories/Default', [
			'categories' => fn() => $categories
		]);
	}

	/**
	 * Store a newly created resource in storage.
	 */
	public function store(CategoryStoreRequest $request, UserActivityService $activity)
	{
		$data = $request->validated();

		$category = Category::create($data);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(CategoryCreated::class, $category)
				->log("Created the category \"$category->name\"."));

		return back()->with('message', "The category \"{$category->name}\" was created successfully.");
	}

	/** Display the specified resource. */
	// public function show(Category $category)
	// {
	// 	//
	// }

	/**
	 * Update the specified resource in storage.
	 */
	public function update(CategoryUpdateRequest $request, Category $category, UserActivityService $activity)
	{
		$data = $request->validated();

		$category->update($data);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(CategoryUpdated::class, $category)
				->log("Updated the category \"$category->name\"."));

		return back()->with('message', "The category \"{$category->name}\" was updated successfully.");
	}

	/*
	 * Remove the specified resource from storage.
	 */
	// public function destroy(Category $category)
	// {
	// 	//
	// }
}
