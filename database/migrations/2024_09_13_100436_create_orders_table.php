<?php

use App\Enums\OrderType;
use App\Enums\PaymentMethod;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
	/**
	 * Run the migrations.
	 */
	public function up(): void
	{
		Schema::create('orders', function (Blueprint $table) {
			$table->ulid('id')->primary();

			$table
				->foreignUlid('user_id')
				->constrained()
				->cascadeOnUpdate()
				->cascadeOnDelete();

			$table->enum('type', array_column(OrderType::cases(), 'value'));
			$table->timestamps();
		});
	}

	/**
	 * Reverse the migrations.
	 */
	public function down(): void
	{
		Schema::dropIfExists('orders');
	}
};
