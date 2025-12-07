<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class ProductImage extends Model
{
	use HasFactory, HasUlids;

	public $timestamps = false;

	protected $fillable = [
		'product_id',
		'name',
	];

	public function product(): BelongsTo
	{
		return $this->belongsTo(Product::class);
	}
}
