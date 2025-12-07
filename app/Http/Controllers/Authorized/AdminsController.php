<?php

namespace App\Http\Controllers\Authorized;

use App\Events\AdminCreated;
use App\Http\Controllers\Controller;
use App\Http\Requests\AdminStoreRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Services\UserActivityService;
use Illuminate\Database\Eloquent\Builder;

use function Illuminate\Support\defer;

class AdminsController extends Controller
{
	/**
	 * Display a listing of the resource.
	 */
	public function index()
	{
		$searchQuery = request()->query('search');

		$admins = UserResource::collection(
			User::query()
				->whereHasRole('admin')
				->when($searchQuery, fn(Builder $query) =>
					$query
						->where('first_name', 'LIKE', "%{$searchQuery}%")
						->orWhere('last_name', 'LIKE', "%{$searchQuery}%")
						->orWhere('email', 'LIKE', "%{$searchQuery}%")
						->orWhere('contact_number', 'LIKE', "%{$searchQuery}%")
						->orWhere('address', 'LIKE', "%{$searchQuery}%"))
				->paginate(10)
		);

		return inertia('Authorized/Admins/Default', [
			'admins' => fn() => $admins
		]);
	}

	/**
	 * Store a newly created resource in storage.
	 */
	public function store(AdminStoreRequest $request, UserActivityService $activity)
	{
		$data = $request->validated();

		$admin = User::create($data);
		$admin->addRole('admin');

		defer(fn() =>
			$activity
				->notifyOtherAdminUsers(AdminCreated::class, new UserResource($admin))
				->log("Created the admin \"$admin->full_name\"."));

		return back()->with('message', "The admin \"{$admin->full_name}\" was created successfully.");
	}

	/*
	 * Display the specified resource.
	 */
	// public function show(User $user)
	// {
	// 	//
	// }

	/*
	 * Update the specified resource in storage.
	 */
	// public function update(Request $request, User $user)
	// {
	// 	//
	// }

	/*
	 * Remove the specified resource from storage.
	 */
	// public function destroy(User $user)
	// {
	// 	//
	// }
}
