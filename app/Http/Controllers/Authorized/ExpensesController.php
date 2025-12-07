<?php

namespace App\Http\Controllers\Authorized;

use App\Actions\ToDateRange;
use App\Events\DashboardUpdated;
use App\Events\ExpenseCreated;
use App\Http\Controllers\Controller;
use App\Http\Requests\ExpenseStoreRequest;
use App\Http\Resources\ExpenseResource;
use App\Models\Expense;
use App\Models\User;
use App\Services\UserActivityService;
use Illuminate\Database\Eloquent\Builder;

class ExpensesController extends Controller
{
	/**
	 * Display a listing of the resource.
	 */
	public function index(ToDateRange $toDateRange)
	{
		$fromQuery = request()->query('from');
		$toQuery = request()->query('to');

		[$startDate, $endDate] = $toDateRange->execute([$fromQuery, $toQuery]);

		$expenses = ExpenseResource::collection(
			Expense::query()
				->with('user')
				->when($fromQuery, fn(Builder $query) =>
					$query->whereBetween('date', [$startDate, $endDate]))
				->latest()
				->paginate(10)
		);

		$users = User::all(['id', 'first_name', 'last_name'])->map(fn($user) => [
			'label' => $user->full_name,
			'value' => $user->id,
		]);

		return inertia('Authorized/Expenses/Default', [
			'expenses' => fn() => $expenses,
			'users' => fn() => $users,
		]);
	}

	/**
	 * Store a newly created resource in storage.
	 */
	public function store(ExpenseStoreRequest $request, UserActivityService $activity)
	{
		$data = $request->safe()->except('image');
		$imageFile = $request->file('image');

		$expense = Expense::create($data);

		$imageExtension = $imageFile->getClientOriginalExtension();
		$imageName = "Receipt_{$expense->id}.{$imageExtension}";

		if ($expense) {
			$expense->update([
				'image' => $imageName,
			]);

			$imageFile->storeAs('public/receipts', $imageName);
		}

		defer(function () use ($activity, $expense) {
			$activity
				->notifyOtherAdminUsers(ExpenseCreated::class, $expense)
				->log('Created a new expense.');

			broadcast(new DashboardUpdated())->toOthers();
		});

		return back()->with('message', 'The expense was created successfully.');
	}

	/*
	 * Display the specified resource.
	 */
	// public function show(Expense $expense)
	// {
	// 	//
	// }

	/*
	 * Update the specified resource in storage.
	 */
	// public function update(Request $request, Expense $expense)
	// {
	// 	//
	// }

	/*
	 * Remove the specified resource from storage.
	 */
	// public function destroy(Expense $expense)
	// {
	// 	//
	// }
}
