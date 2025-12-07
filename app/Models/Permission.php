<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Laratrust\Models\Permission as PermissionModel;

class Permission extends PermissionModel
{
	use HasUlids;

	public $guarded = [];
}
