<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ExpenseStoreRequest extends FormRequest
{
	/**
	 * Determine if the user is authorized to make this request.
	 */
	public function authorize(): bool
	{
		return auth()->user()->isAbleTo('create-expenses');
	}

	/**
	 * Get the validation rules that apply to the request.
	 *
	 * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
	 */
	public function rules(): array
	{
		return [
			'user_id' => 'required|string|max:255',
			'description' => 'required|string',
			'amount' => 'required|numeric',
			'image' => 'required|image|mimes:png,jpg,jpeg|max:5120',
			'date' => 'required|date',
		];
	}
}
