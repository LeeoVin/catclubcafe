<?php

return [
	/** Control if the seeder should create a user per role while seeding the data. */
	'create_users' => false,
	/** Control if all the laratrust tables should be truncated before running the seeder. */
	'truncate_tables' => true,
	'roles_structure' => [
		'admin' => [
			'users' => 'c,r,u,e,d',
			'suppliers' => 'c,r,u,e,d',
			'categories' => 'c,r,u,e,d',
			'brands' => 'c,r,u,e,d',
			'products' => 'c,r,u,e,d',
			'stocks' => 'i,o',
			'expenses' => 'c,r,u',
			'salaries' => 'c,r,u',
			'orders' => 'c,r,x',
			'payments' => 'c,r',
			'reports' => 'c,r',
			'profile' => 'r,u',
		],
		'accounting' => [
			'expenses' => 'c,r,u',
			'salaries' => 'c,r,u',
			'payments' => 'r',
			'reports' => 'c,r',
			'profile' => 'r,u',
		],
		'marketing' => [
			'profile' => 'r,u',
		],
		'barista' => [
			'orders' => 'c,r,x',
			'payments' => 'c,r',
			'reports' => 'c,r',
			'profile' => 'r,u',
		],
		'customer' => [
			'orders' => 'c,r,u',
			'profile' => 'r,u',
		],
	],
	'permissions_map' => [
		'c' => 'create',
		'r' => 'read',
		'u' => 'update',
		'x' => 'delete',
		'e' => 'enable',
		'd' => 'disable',
		'i' => 'in',
		'o' => 'out',
	],
];
