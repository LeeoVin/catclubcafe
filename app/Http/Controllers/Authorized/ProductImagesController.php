<?php

namespace App\Http\Controllers\Authorized;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProductImageStoreRequest;
use App\Http\Requests\ProductImageUpdateRequest;
use App\Models\ProductImage;
use Illuminate\Support\Facades\Storage;

class ProductImagesController extends Controller
{
	/** Display a listing of the resource. */
	// public function index()
	// {
	// 	//
	// }

	/**
	 * Store a newly created resource in storage.
	 */
	public function store(ProductImageStoreRequest $request)
	{
		$data = $request->validated();

		foreach ($data['images'] as $image) {
			$productImage = ProductImage::create([
				'product_id' => $data['product_id'],
			]);

			$extension = $image['image']->getClientOriginalExtension();
			$imageName = "Product_{$productImage->id}.{$extension}";

			if ($productImage) {
				$productImage->update([
					'name' => $imageName,
				]);

				$image['image']->storeAs('public/products', $imageName);
			}
		}

		return back()->with('message', 'The product images was added successfully.');
	}

	/** Display the specified resource. */
	// public function show(ProductImage $productImage)
	// {
	// 	//
	// }

	/**
	 * Update the specified resource in storage.
	 */
	public function update(ProductImageUpdateRequest $request, ProductImage $image)
	{
		$request->validated();

		$oldImageName = $image->name;

		$imageFile = $request->file('image');
		$imageExtension = $imageFile->getClientOriginalExtension();
		$imageName = "Product_{$image->id}.{$imageExtension}";

		$image->update([
			'name' => $imageName,
		]);

		if (Storage::disk('public')->exists("products/{$oldImageName}")) {
			Storage::disk('public')->delete("products/{$oldImageName}");
		}

		$imageFile->storeAs('public/products', $imageName);

		return back()->with('message', 'The product image was updated successfully!');
	}

	/**
	 * Remove the specified resource from storage.
	 */
	public function destroy(ProductImage $image)
	{
		$image->delete();

		if (Storage::disk('public')->exists("products/{$image->name}")) {
			Storage::disk('public')->delete("products/{$image->name}");
		}

		return back()->with('message', 'The product image was deleted successfully!');
	}
}
