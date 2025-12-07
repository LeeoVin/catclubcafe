<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoryResource;
use App\Models\Category;
use Illuminate\Contracts\Database\Eloquent\Builder;

class LandingController extends Controller
{
	/**
	 * Handle the incoming request.
	 */
	public function __invoke()
	{
		$categories = CategoryResource::collection(
			Category::query()
				->withWhereHas('products',
					fn(Builder $query) =>
						$query
							->with('images')
							->where('is_active', true)
							->take(1))
				->get(),
		);

		return inertia('Landing/Default', [
			'categories' => fn() => $categories,
		]);
	}
}
