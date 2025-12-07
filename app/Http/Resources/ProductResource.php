<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Http\Request;
use Illuminate\Support\Number;

class ProductResource extends JsonResource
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
			'name' => $this->name,
			'description' => $this->description,
			'type' => $this->type,
			'price' => Number::currency($this->price, 'PHP'),
			'off' => $this->off ? "{$this->off}%" : null,
			'srp' => Number::currency($this->srp, 'PHP'),
			'isActive' => $this->is_active,
			'createdAt' => $this->created_at->format('m/d/Y'),
			// Relations
			'supplier' => new SupplierResource($this->whenLoaded('supplier')),
			'brand' => new BrandResource($this->whenLoaded('brand')),
			'category' => new CategoryResource($this->whenLoaded('category')),
			'stock' => new StockResource($this->whenLoaded('stock')),
			'images' => ProductImageResource::collection($this->whenLoaded('images')),
		];
	}
}
