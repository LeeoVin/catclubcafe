<?php

namespace App\Http\Controllers\Authorized;

use App\Actions\ToDateRange;
use App\Http\Controllers\Controller;
use App\Http\Resources\ActivityLogResource;
use App\Models\ActivityLog;
use Illuminate\Database\Eloquent\Builder;

class ActivityLogsController extends Controller
{
	/**
	 * Handle the incoming request.
	 */
	public function __invoke(ToDateRange $toDateRange)
	{
		$fromQuery = request()->query('from');
		$toQuery = request()->query('to');

		[$startDate, $endDate] = $toDateRange->execute([$fromQuery, $toQuery]);

		$activityLogs = ActivityLogResource::collection(
			ActivityLog::query()
				->with('user')
				->when($fromQuery, fn(Builder $query) =>
					$query->whereBetween('created_at', [$startDate, $endDate]))
				->latest()
				->paginate(10),
		);

		return inertia('Authorized/ActivityLogs/Default', [
			'activityLogs' => fn() => $activityLogs
		]);
	}
}
