<?php

namespace App\Models;

use App\Enums\OrderType;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
	use HasFactory, HasUlids;

	protected $fillable = [
		'user_id',
		'type',
	];

	protected function casts(): array
	{
		return [
			'type' => OrderType::class,
		];
	}

	public function user(): BelongsTo
	{
		return $this->belongsTo(User::class);
	}

	public function payment(): HasOne
	{
		return $this->hasOne(Payment::class);
	}

	public function items(): HasMany
	{
		return $this->hasMany(OrderItem::class);
	}
}
