<?php

namespace App\Models;

use App\Enums\ProductType;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
	use HasFactory, HasUlids;

	protected $fillable = [
		'supplier_id',
		'brand_id',
		'category_id',
		'name',
		'description',
		'type',
		'price',
		'off',
		'is_active',
	];

	protected function casts(): array
	{
		return [
			'type' => ProductType::class,
			'price' => 'decimal:2',
			'off' => 'integer',
			'is_active' => 'boolean',
		];
	}

	protected $appends = ['srp'];

	public function srp(): Attribute
	{
		return Attribute::make(
			get: fn() => $this->price - $this->price * ($this->off / 100)
		);
	}

	public function supplier(): BelongsTo
	{
		return $this->belongsTo(Supplier::class);
	}

	public function brand(): BelongsTo
	{
		return $this->belongsTo(Brand::class);
	}

	public function category(): BelongsTo
	{
		return $this->belongsTo(Category::class);
	}

	public function stock(): HasOne
	{
		return $this->hasOne(Stock::class);
	}

	public function images(): HasMany
	{
		return $this->hasMany(ProductImage::class);
	}

	public function orderItems(): HasMany
	{
		return $this->hasMany(OrderItem::class);
	}
}
