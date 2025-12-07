<?php

use App\Enums\ProductType;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
	/**
	 * Run the migrations.
	 */
	public function up(): void
	{
		Schema::create('products', function (Blueprint $table) {
			$table->ulid('id')->primary();

			$table
				->foreignUlid('supplier_id')
				->constrained()
				->cascadeOnUpdate()
				->cascadeOnDelete();

			$table
				->foreignUlid('brand_id')
				->constrained()
				->cascadeOnUpdate()
				->cascadeOnDelete();

			$table
				->foreignUlid('category_id')
				->constrained()
				->cascadeOnUpdate()
				->cascadeOnDelete();

			$table->string('name')->unique();
			$table->text('description');
			$table->enum('type', array_column(ProductType::cases(), 'value'));
			$table->decimal('price');
			$table->integer('off')->default(0);
			$table->boolean('is_active')->default(true);
			$table->timestamps();
		});
	}

	/**
	 * Reverse the migrations.
	 */
	public function down(): void
	{
		Schema::dropIfExists('products');
	}
};
