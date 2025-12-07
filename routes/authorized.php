<?php

use App\Http\Controllers\Authorized\ActivityLogsController;
use App\Http\Controllers\Authorized\AdminsController;
use App\Http\Controllers\Authorized\BrandsController;
use App\Http\Controllers\Authorized\CategoriesController;
use App\Http\Controllers\Authorized\DashboardController;
use App\Http\Controllers\Authorized\EmployeesController;
use App\Http\Controllers\Authorized\ExpensesController;
use App\Http\Controllers\Authorized\OrdersController;
use App\Http\Controllers\Authorized\ProductImagesController;
use App\Http\Controllers\Authorized\ProductsController;
use App\Http\Controllers\Authorized\ProductsSetAsActiveController;
use App\Http\Controllers\Authorized\ProductsSetAsInactiveController;
use App\Http\Controllers\Authorized\SalesReportsController;
use App\Http\Controllers\Authorized\StocksController;
use App\Http\Controllers\Authorized\StocksInController;
use App\Http\Controllers\Authorized\StocksOutController;
use App\Http\Controllers\Authorized\SuppliersController;
use App\Http\Controllers\Authorized\UsersActivateController;
use App\Http\Controllers\Authorized\UsersDeactivateController;
use Illuminate\Support\Facades\Route;

Route::name('authorized.')->group(function () {
	Route::middleware('role:accounting|admin')->group(function () {
		Route::get('/dashboard', DashboardController::class)->name('dashboard');

		Route::apiResource('expenses', ExpensesController::class)->only(['index', 'store']);

		Route::apiResource('orders', OrdersController::class)->only('index');

		Route::get('/sales-reports', SalesReportsController::class)->name('sales-reports');
	});

	Route::middleware('role:admin')->group(function () {
		Route::apiResource('suppliers', SuppliersController::class)->except(['show', 'destroy']);

		Route::apiResource('products', ProductsController::class)->except('destroy');

		Route::name('products.')->prefix('products')->group(function () {
			Route::patch('/active/{product}', ProductsSetAsActiveController::class)->name('active');
			Route::patch('/inactive/{product}', ProductsSetAsInactiveController::class)->name('inactive');
			Route::apiResource('images', ProductImagesController::class)->except(['index', 'show']);
		});

		Route::apiResource('categories', CategoriesController::class)->except(['show', 'destroy']);

		Route::apiResource('brands', BrandsController::class)->except(['show', 'destroy']);

		Route::get('/stocks', StocksController::class)->name('stocks');
		Route::post('/stocks/in/{product}', StocksInController::class)->name('stocks.in');
		Route::patch('/stocks/out/{product}', StocksOutController::class)->name('stocks.out');

		Route::apiResource('employees', EmployeesController::class)->except(['show', 'destroy']);
		Route::apiResource('admins', AdminsController::class)->except(['show', 'update', 'destroy']);

		Route::name('users.')->prefix('users')->group(function () {
			Route::patch('/activate/{user}', UsersActivateController::class)->name('activate');
			Route::patch('/deactivate/{user}', UsersDeactivateController::class)->name('deactivate');
		});

		Route::get('/activity-logs', ActivityLogsController::class)->name('activity-logs');
	});
});
