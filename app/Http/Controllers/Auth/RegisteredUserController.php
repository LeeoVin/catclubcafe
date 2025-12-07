<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rules;
use Inertia\Response;

class RegisteredUserController extends Controller
{
	/**
	 * Display the registration view.
	 */
	public function create(): Response
	{
		return inertia('Auth/Register');
	}

	/**
	 * Handle an incoming registration request.
	 *
	 * @throws \Illuminate\Validation\ValidationException
	 */
	public function store(Request $request): RedirectResponse
	{
		$data = $request->validate([
			'first_name' => 'required|string|max:255',
			'last_name' => 'required|string|max:255',
			'email' => 'required|string|lowercase|email|max:255|unique:' . User::class,
			'contact_number' => 'required|string|max:255',
			'address' => 'required|string|max:255',
			'password' => ['required', 'confirmed', Rules\Password::defaults()],
		]);

		$user = User::create($data);
		$user->addRole('customer');

		event(new Registered($user));

		auth()->login($user);

		return redirect('/');
	}
}
