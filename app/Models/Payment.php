<?php

namespace App\Models;

use App\Enums\PaymentMethod;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
	use HasFactory, HasUlids;

	protected $fillable = [
		'user_id',
		'order_id',
		'sub_total_amount',
		'total_amount',
		'method',
		'reference_code',
		'discount',
		'amount',
		'change'
	];

	protected function casts(): array
	{
		return [
			'sub_total_amount' => 'decimal:2',
			'total_amount' => 'decimal:2',
			'method' => PaymentMethod::class,
			'discount' => 'integer',
			'amount' => 'decimal:2',
			'change' => 'decimal:2',
		];
	}

	public function user(): BelongsTo
	{
		return $this->belongsTo(User::class);
	}

	public function order(): BelongsTo
	{
		return $this->belongsTo(Order::class);
	}
}
