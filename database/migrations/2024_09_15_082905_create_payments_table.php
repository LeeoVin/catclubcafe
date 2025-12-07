<?php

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
		Schema::create('payments', function (Blueprint $table) {
			$table->ulid('id')->primary();

			$table
				->foreignUlid('user_id')
				->constrained()
				->cascadeOnUpdate()
				->cascadeOnDelete();

			$table
				->foreignUlid('order_id')
				->constrained()
				->cascadeOnUpdate()
				->cascadeOnDelete();

			$table->decimal('sub_total_amount');
			$table->decimal('total_amount');
			$table->enum('method', array_column(PaymentMethod::cases(), 'value'));
			$table->string('reference_code')->nullable();
			$table->integer('discount');
			$table->decimal('amount');
			$table->decimal('change');
			$table->timestamps();
		});
	}

	/**
	 * Reverse the migrations.
	 */
	public function down(): void
	{
		Schema::dropIfExists('payments');
	}
};
