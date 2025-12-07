<?php

namespace App\Http\Controllers\Authorized;

use App\Events\BrandCreated;
use App\Events\BrandUpdated;
use App\Http\Controllers\Controller;
use App\Http\Requests\BrandStoreRequest;
use App\Http\Requests\BrandUpdateRequest;
use App\Http\Resources\BrandResource;
use App\Models\Brand;
use App\Services\UserActivityService;
use Illuminate\Database\Eloquent\Builder;

class BrandsController extends Controller
{
	/**
	 * Display a listing of the resource.
	 */
	public function index()
	{
		$searchQuery = request()->query('search');

		$brands = BrandResource::collection(
			Brand::query()
				->when($searchQuery, fn(Builder $query) =>
					$query->where('name', 'LIKE', "%{$searchQuery}%"))
				->paginate(10)
		);

		return inertia('Authorized/Brands/Default', [
			'brands' => fn() => $brands
		]);
	}

	/**
	 * Store a newly created resource in storage.
	 */
	public function store(BrandStoreRequest $request, UserActivityService $activity)
	{
		$data = $request->validated();

		$brand = Brand::create($data);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(BrandCreated::class, $brand)
				->log("Created the brand \"$brand->name\"."));

		return back()->with('message', "The brand \"{$brand->name}\" was created successfully.");
	}

	/** Display the specified resource. */
	// public function show(Brand $brand)
	// {
	// 	//
	// }

	/**
	 * Update the specified resource in storage.
	 */
	public function update(BrandUpdateRequest $request, Brand $brand, UserActivityService $activity)
	{
		$data = $request->validated();

		$brand->update($data);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(BrandUpdated::class, $brand)
				->log("Updated the brand \"$brand->name\"."));

		return back()->with('message', "The brand \"{$brand->name}\" was updated successfully.");
	}

	/*
	 * Remove the specified resource from storage.
	 */
	// public function destroy(Brand $brand)
	// {
	// 	//
	// }
}
