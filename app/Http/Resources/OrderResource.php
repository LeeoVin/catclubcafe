<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Request;

class OrderResource extends JsonResource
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
			'type' => $this->type,
			'createdAt' => $this->created_at->format('m/d/Y'),
			'user' => new UserResource($this->whenLoaded('user')),
			'payment' => new PaymentResource($this->whenLoaded('payment')),
			'items' => OrderItemResource::collection($this->whenLoaded('items')),
		];
	}
}
