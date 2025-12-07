<?php

namespace App\Enums;

enum OrderType: string
{
	case Regular = 'regular';
	case FoodPanda = 'foodpanda';
	case Grab = 'grab';
	case Maxim = 'maxim';
}
