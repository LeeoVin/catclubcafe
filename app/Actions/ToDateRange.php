<?php

namespace App\Actions;

use Illuminate\Support\Carbon;

class ToDateRange
{
	public function execute($dates): array
	{
		$startDate = $dates
			? Carbon::parse($dates[0])->startOfDay()
			: null;

		$endDate = $dates
			? Carbon::parse($dates[1])->endOfDay()
			: null;

		return [$startDate, $endDate];
	}
}
