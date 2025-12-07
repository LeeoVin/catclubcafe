<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
	use HasFactory, HasUlids;

	public $timestamps = false;

	protected $fillable = [
		'order_id',
		'product_id',
		'price',
		'quantity',
	];

	protected function casts(): array
	{
		return [
			'price' => 'decimal:2',
			'quantity' => 'integer',
		];
	}

	public function order(): BelongsTo
	{
		return $this->belongsTo(Order::class);
	}

	public function product(): BelongsTo
	{
		return $this->belongsTo(Product::class);
	}
}
