<?php

use App\Http\Controllers\CashierController;
use App\Http\Controllers\LandingController;
use App\Http\Controllers\OrdersController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReceiptController;
use App\Http\Controllers\StoreController;
use Illuminate\Support\Facades\Route;

Route::get('/', LandingController::class)->name('landing');

Route::get('/store', StoreController::class)->name('store');

Route::middleware(['auth', 'active'])->group(function () {
	Route::get('/profile', [ProfileController::class, 'show'])->name('profile.show');
	Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
	Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

	Route::middleware('role:barista|admin')->group(function () {
		Route::get('/cashier', CashierController::class)->name('cashier');

		Route::get('/cashier/orders', [OrdersController::class, 'index'])->name('orders.index');
		Route::post('/cashier/orders', [OrdersController::class, 'store'])->name('orders.store');

		Route::get('/receipt/{order}', ReceiptController::class)->name('receipt');
	});

	require __DIR__ . '/authorized.php';
});

Route::get('/deactivated', fn() => inertia('DeactivatedAccount'))
	->middleware(['auth', 'inactive'])
	->name('deactivated');

require __DIR__ . '/auth.php';
