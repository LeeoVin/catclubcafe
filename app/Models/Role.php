<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUlids;
use Laratrust\Models\Role as RoleModel;

class Role extends RoleModel
{
	use HasUlids;

	public $guarded = [];
}
