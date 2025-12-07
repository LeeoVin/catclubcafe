<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class Expense extends Model
{
	use HasFactory, HasUlids;

	protected $fillable = [
		'user_id',
		'description',
		'amount',
		'image',
		'date',
	];

	protected function casts(): array
	{
		return [
			'amount' => 'decimal:2',
			'date' => 'date',
		];
	}

	public function user(): BelongsTo
	{
		return $this->belongsTo(User::class);
	}
}
