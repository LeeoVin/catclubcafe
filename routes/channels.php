<?php

use App\Models\User;
use Illuminate\Support\Facades\Broadcast;

// Broadcast::channel('App.Models.User.{id}', function (User $user, string $id) {
// 	return $user->id === $id;
// });

Broadcast::channel('dashboard', function (User $user) {
	return $user->hasRole(['admin', 'accounting']);
});

Broadcast::channel('users.{userId}', function ($user, $userId) {
	return $user->id === $userId;
});
