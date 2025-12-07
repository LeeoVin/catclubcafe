<?php

namespace App\Http\Controllers\Authorized;

use App\Events\EmployeeCreated;
use App\Events\EmployeeRoleUpdated;
use App\Http\Controllers\Controller;
use App\Http\Requests\EmployeeStoreRequest;
use App\Http\Requests\EmployeeUpdateRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Services\UserActivityService;
use Illuminate\Database\Eloquent\Builder;

class EmployeesController extends Controller
{
	/**
	 * Display a listing of the resource.
	 */
	public function index()
	{
		$searchQuery = request()->query('search');

		$employees = UserResource::collection(
			User::query()
				->whereHasRole(['accounting', 'marketing', 'barista'])
				->when($searchQuery, fn(Builder $query) =>
					$query
						->where('first_name', 'LIKE', "%{$searchQuery}%")
						->orWhere('last_name', 'LIKE', "%{$searchQuery}%")
						->orWhere('email', 'LIKE', "%{$searchQuery}%")
						->orWhere('contact_number', 'LIKE', "%{$searchQuery}%")
						->orWhere('address', 'LIKE', "%{$searchQuery}%"))
				->paginate(10)
		);

		return inertia('Authorized/Employees/Default', [
			'employees' => fn() => $employees
		]);
	}

	/**
	 * Store a newly created resource in storage.
	 */
	public function store(EmployeeStoreRequest $request, UserActivityService $activity)
	{
		$data = $request->safe()->except('roles');
		$roles = $request->input('roles');

		$employee = User::create($data);
		$employee->addRoles($roles);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(EmployeeCreated::class, new UserResource($employee))
				->log("Created the employee \"$employee->full_name\"."));

		return back()->with('message', "The employee \"{$employee->full_name}\" was created successfully.");
	}

	/** Display the specified resource. */
	// public function show(User $user)
	// {
	// 	//
	// }

	/* Update the specified resource in storage. */
	public function update(EmployeeUpdateRequest $request, User $employee, UserActivityService $activity)
	{
		$data = $request->validated();

		$employee->removeRoles($employee->roles()->pluck('name')->toArray());
		$employee->addRoles($data['roles']);

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(EmployeeRoleUpdated::class, new UserResource($employee))
				->log("Updated the employee \"$employee->full_name\" roles."));

		return back()->with('message', "The employee \"{$employee->full_name}\" roles was updated successfully.");
	}

	/*
	 * Remove the specified resource from storage.
	 */
	// public function destroy(User $user)
	// {
	// 	//
	// }
}
