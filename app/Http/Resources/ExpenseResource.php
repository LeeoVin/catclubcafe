<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Request;
use Illuminate\Support\Number;

class ExpenseResource extends JsonResource
{
	/**
	 * Transform the resource into an array.
	 *
	 * @return array<string, mixed>
	 */
	public function toArray(Request $request): array
	{
		return [
			'id' => $this->id,
			'description' => $this->description,
			'amount' => Number::currency($this->amount, 'PHP'),
			'image' => $this->image,
			'date' => $this->date->format('m/d/Y'),
			'user' => new UserResource($this->whenLoaded('user')),
		];
	}
}
