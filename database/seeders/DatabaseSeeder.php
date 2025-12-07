<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
	/**
	 * Seed the application's database.
	 */
	public function run(): void
	{
		$this->call([
			LaratrustSeeder::class,
		]);

		$user = User::query()->create([
			'first_name' => 'Nash',
			'last_name' => 'Marhala',
			'email' => 'admin@example.com',
			'contact_number' => '09916588296',
			'address' => 'Davao City, Davao del Sur, Philippines',
			'password' => '12341234'
		]);

		$user->addRole('admin');
	}
}
