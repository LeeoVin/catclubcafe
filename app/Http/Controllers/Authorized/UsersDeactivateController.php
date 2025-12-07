<?php

namespace App\Http\Controllers\Authorized;

use App\Http\Controllers\Controller;
use App\Models\User;

class UsersDeactivateController extends Controller
{
	/**
	 * Handle the incoming request.
	 */
	public function __invoke(User $user)
	{
		$type = request()->input('type');

		$user->update([
			'is_active' => request()->boolean('is_active'),
		]);

		return back()->with('message', "The {$type} \"{$user->full_name}\" was deactivated successfully.");
	}
}
