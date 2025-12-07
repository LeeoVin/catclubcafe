<?php

namespace App\Http\Middleware;

use App\Http\Resources\UserResource;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
	/**
	 * The root template that is loaded on the first page visit.
	 *
	 * @var string
	 */
	protected $rootView = 'app';

	/**
	 * Determine the current asset version.
	 */
	public function version(Request $request): string|null
	{
		return parent::version($request);
	}

	/**
	 * Define the props that are shared by default.
	 *
	 * @return array<string, mixed>
	 */
	public function share(Request $request): array
	{
		return [
			...parent::share($request),
			'auth' => [
				'user' => $request->user() ? new UserResource($request->user()) : null,
			],
			'ziggy' => fn() => [
				...(new Ziggy)->toArray(),
				'location' => $request->url(),
			],
			'orderId' => fn() => session()->get('orderId'),
			'message' => fn() => session()->get('message'),
			'pageQuery' => fn() => request()->query('page'),
			'searchQuery' => fn() => request()->query('search'),
			'typeQuery' => fn() => request()->query('type'),
			'categoryQuery' => fn() => request()->query('category'),
			'paymentQuery' => fn() => request()->query('payment'),
			'fromQuery' => fn() => request()->query('from'),
			'toQuery' => fn() => request()->query('to'),
			'compareFromQuery' => fn() => request()->query('compare_from'),
			'compareToQuery' => fn() => request()->query('compare_to'),
		];
	}
}
