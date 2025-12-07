<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class ActivityLog extends Model
{
	use HasFactory, HasUlids;

	protected $fillable = [
		'user_id',
		'description',
		'ip_address',
		'user_agent',
	];

	public function user(): BelongsTo
	{
		return $this->belongsTo(User::class);
	}
}
