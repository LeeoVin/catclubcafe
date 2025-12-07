<?php

namespace App\Services;

use App\Models\User;

class UserActivityService
{
	public function log(string $description): self
	{
		auth()->user()->activityLogs()->create([
			'description' => $description,
			'ip_address' => request()->ip(),
			'user_agent' => request()->userAgent(),
		]);

		return $this;
	}

	public function notifyOtherAdminUsers(string $eventClass, mixed $resource): self
	{
		$otherAdminUsers = auth()->user()->getOtherAdminUsers();
		$otherAdminUsers->each(
			fn(User $otherAdminUser) =>
				broadcast(new $eventClass($resource, auth()->user()->full_name, $otherAdminUser->id))->toOthers()
		);

		return $this;
	}

	public function notifyOtherBaristaUsers(string $eventClass, mixed $resource): self
	{
		$otherBaristaUsers = auth()->user()->getOtherBaristaUsers();
		$otherBaristaUsers->each(
			fn(User $otherBaristaUser) =>
				broadcast(new $eventClass($resource, auth()->user()->full_name, $otherBaristaUser->id))->toOthers()
		);

		return $this;
	}
}
