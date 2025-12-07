<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Model;

class Supplier extends Model
{
	use HasFactory, HasUlids;

	protected $fillable = [
		'name',
		'email',
		'contact_number',
		'address',
	];

	public function products(): HasMany
	{
		return $this->hasMany(Product::class);
	}
}
