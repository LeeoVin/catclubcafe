<?php

namespace App\Http\Controllers\Authorized;

use App\Events\SupplierCreated;
use App\Events\SupplierUpdated;
use App\Http\Controllers\Controller;
use App\Http\Requests\SupplierStoreRequest;
use App\Http\Requests\SupplierUpdateRequest;
use App\Http\Resources\SupplierResource;
use App\Models\Supplier;
use App\Services\UserActivityService;
use Illuminate\Database\Eloquent\Builder;

class SuppliersController extends Controller
{
	/**
	 * Display a listing of the resource.
	 */
	public function index()
	{
		$searchQuery = request()->query('search');

		$suppliers = SupplierResource::collection(
			Supplier::query()
				->when($searchQuery, fn(Builder $query) =>
					$query
						->where('name', 'LIKE', "%{$searchQuery}%")
						->orWhere('email', 'LIKE', "%{$searchQuery}%")
						->orWhere('contact_number', 'LIKE', "%{$searchQuery}%")
						->orWhere('address', 'LIKE', "%{$searchQuery}%"))
				->paginate(10)
		);

		return inertia('Authorized/Suppliers/Default', [
			'suppliers' => fn() => $suppliers
		]);
	}

	/**
	 * Store a newly created resource in storage.
	 */
	public function store(SupplierStoreRequest $request, UserActivityService $activity)
	{
		$data = $request->validated();

		$supplier = Supplier::create($data);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(SupplierCreated::class, $supplier)
				->log("Created the supplier \"$supplier->name\"."));

		return back()->with('message', "The supplier \"{$supplier->name}\" was created successfully.");
	}

	/** Display the specified resource. */
	// public function show(Supplier $supplier)
	// {
	// 	//
	// }

	/**
	 * Update the specified resource in storage.
	 */
	public function update(SupplierUpdateRequest $request, Supplier $supplier, UserActivityService $activity)
	{
		$data = $request->validated();

		$supplier->update($data);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(SupplierUpdated::class, $supplier)
				->log("Updated the supplier \"$supplier->name\"."));

		return back()->with('message', "The supplier \"{$supplier->name}\" was updated successfully.");
	}

	/*
	 * Remove the specified resource from storage.
	 */
	// public function destroy(Supplier $supplier)
	// {
	// 	//
	// }
}
