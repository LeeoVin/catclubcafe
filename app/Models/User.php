<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laratrust\Contracts\LaratrustUser;
use Laratrust\Traits\HasRolesAndPermissions;

class User extends Authenticatable implements LaratrustUser
{
	use HasFactory, Notifiable, HasUlids, HasRolesAndPermissions;

	/**
	 * The attributes that are mass assignable.
	 *
	 * @var array<int, string>
	 */
	protected $fillable = [
		'first_name',
		'last_name',
		'email',
		'contact_number',
		'address',
		'password',
		'is_active',
	];

	/**
	 * The attributes that should be hidden for serialization.
	 *
	 * @var array<int, string>
	 */
	protected $hidden = [
		'password',
		'remember_token',
	];

	/**
	 * Get the attributes that should be cast.
	 *
	 * @return array<string, string>
	 */
	protected function casts(): array
	{
		return [
			'email_verified_at' => 'datetime',
			'password' => 'hashed',
			'is_active' => 'boolean',
		];
	}

	protected $appends = ['full_name'];

	public function fullName(): Attribute
	{
		return Attribute::make(
			get: fn() => "{$this->first_name} {$this->last_name}"
		);
	}

	public function expenses(): HasMany
	{
		return $this->hasMany(Expense::class);
	}

	public function orders(): HasMany
	{
		return $this->hasMany(Order::class);
	}

	public function payments(): HasMany
	{
		return $this->hasMany(Payment::class);
	}

	public function activityLogs(): HasMany
	{
		return $this->hasMany(ActivityLog::class);
	}

	public function getOtherAdminUsers()
	{
		return User::query()
			->whereNot('id', auth()->id())
			->whereHasRole('admin')
			->get();
	}

	public function getOtherBaristaUsers()
	{
		return User::query()
			->whereNot('id', auth()->id())
			->whereHasRole('barista')
			->get();
	}
}
