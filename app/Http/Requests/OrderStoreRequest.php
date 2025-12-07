<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class OrderStoreRequest extends FormRequest
{
	/**
	 * Determine if the user is authorized to make this request.
	 */
	public function authorize(): bool
	{
		return auth()->user()->isAbleTo('create-orders');
	}

	/**
	 * Get the validation rules that apply to the request.
	 *
	 * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
	 */
	public function rules(): array
	{
		return [
			'orders' => 'required|array',
			'sub_total_amount' => 'required|numeric',
			'total_amount' => 'required|numeric',
			'type' => 'required|string|in:regular,foodpanda,grab,maxim',
			'method' => 'required|string|in:cash,gcash',
			'reference_code' => 'exclude_unless:method,gcash|string',
			'discount' => 'sometimes|integer|min:0',
			'amount' => "required|numeric|min:{$this->total_amount}",
			'change' => 'sometimes|numeric',
		];
	}
}
