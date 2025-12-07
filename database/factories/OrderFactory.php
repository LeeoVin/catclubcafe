<?php

namespace Database\Factories;

use App\Enums\OrderType;
use App\Enums\PaymentMethod;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Order>
 */
class OrderFactory extends Factory
{
	/**
	 * Define the model's default state.
	 *
	 * @return array<string, mixed>
	 */
	public function definition(): array
	{
		$barista = User::whereHasRole(['admin', 'barista'])->inRandomOrder()->first();
		$type = fake()->randomElement(array_column(OrderType::cases(), 'value'));

		return [
			'user_id' => $barista->id,
			'type' => $type,
		];
	}

	public function configure(): static
	{
		return $this->afterCreating(function (Order $order) {
			$startDate = Carbon::parse('2020-01-01')->timestamp;
			$endDate = Carbon::now()->timestamp;

			$randomTimestamp = mt_rand($startDate, $endDate);
			$randomedDate = Carbon::createFromTimestamp($randomTimestamp)->toDateTime();

			$order->update([
				'created_at' => $randomedDate,
				'updated_at' => $randomedDate,
			]);

			$subTotal = 0;
			$total = 0;

			for ($i = 0; $i < random_int(1, 9); $i++) {
				$product = Product::query()->select(['id', 'price'])->inRandomOrder()->first();
				$quantity = fake()->numberBetween(1, 10);

				$order->items()->create([
					'product_id' => $product->id,
					'price' => $product->price,
					'quantity' => $quantity,
				]);

				$subTotal += $product->price * $quantity;
			}

			$method = fake()->randomElement(array_column(PaymentMethod::cases(), 'value'));

			$discount = fake()->randomElement([0, 5, 10, 20, 30]);
			$discountedValue = $subTotal * ($discount / 100);
			$total = $subTotal - $discountedValue;
			$amount = $total + random_int(0, 1000);
			$change = $amount - $total;

			$order->user->payments()->create([
				'order_id' => $order->id,
				'sub_total_amount' => $subTotal,
				'total_amount' => $total,
				'method' => $method,
				'reference_code' => $method === PaymentMethod::GCash->value
					? random_int(1000000000000, 9999999999999)
					: null,
				'discount' => $discount,
				'amount' => $amount,
				'change' => $change,
				'created_at' => $randomedDate,
				'updated_at' => $randomedDate,
			]);
		});
	}
}
