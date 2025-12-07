<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Request;
use Illuminate\Support\Number;

class OrderItemResource extends JsonResource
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
			'price' => Number::currency($this->price, 'PHP'),
			'quantity' => $this->quantity,
			'order' => new OrderResource($this->whenLoaded('order')),
			'product' => new ProductResource($this->whenLoaded('product')),
		];
	}
}
