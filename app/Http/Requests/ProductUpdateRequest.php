<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ProductUpdateRequest extends FormRequest
{
	/**
	 * Determine if the user is authorized to make this request.
	 */
	public function authorize(): bool
	{
		return auth()->user()->isAbleTo(permission: 'update-products');
	}

	/**
	 * Get the validation rules that apply to the request.
	 *
	 * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
	 */
	public function rules(): array
	{
		return [
			'supplier_id' => 'required|string|max:255',
			'brand_id' => 'required|string|max:255',
			'category_id' => 'required|string|max:255',
			'name' => "required|string|max:255|unique:products,name,{$this->id}",
			'description' => 'required|string',
			'type' => 'required|string|in:hot,cold',
			'price' => 'required|numeric|min:1',
			'off' => 'required|integer|min:0',
		];
	}
}
