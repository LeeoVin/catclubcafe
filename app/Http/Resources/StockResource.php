<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Request;

class StockResource extends JsonResource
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
			'quantity' => $this->quantity,
			'product' => new ProductResource($this->whenLoaded('product')),
			'createdAt' => $this->created_at->format('m/d/Y'),
		];
	}
}
