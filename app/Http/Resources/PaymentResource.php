<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Request;
use Illuminate\Support\Number;

class PaymentResource extends JsonResource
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
			'subTotalAmount' => Number::currency($this->sub_total_amount, 'PHP'),
			'totalAmount' => Number::currency($this->total_amount, 'PHP'),
			'method' => $this->method,
			'referenceCode' => $this->reference_code,
			'discount' => "{$this->discount}%",
			'amount' => Number::currency($this->amount, 'PHP'),
			'change' => Number::currency($this->change, 'PHP'),
			'createdAt' => $this->created_at->format('m/d/Y'),
			'user' => new UserResource($this->whenLoaded('user')),
			'order' => new OrderResource($this->whenLoaded('order')),
		];
	}
}
