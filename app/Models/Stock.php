<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class Stock extends Model
{
	use HasFactory, HasUlids;

	protected $fillable = [
		'product_id',
		'quantity',
	];

	protected function casts(): array
	{
		return [
			'quantity' => 'integer',
		];
	}

	public function product(): BelongsTo
	{
		return $this->belongsTo(Product::class);
	}
}
