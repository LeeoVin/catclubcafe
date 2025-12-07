<!DOCTYPE html>
<html lang="en">

<head>
	<meta charset="utf-8">
	<meta
		name="viewport"
		content="width=device-width, initial-scale=1"
	>

	<title inertia>{{ config('app.name', 'Cat Club Cafe') }}</title>

	<link
		rel="icon"
		href="{{ asset('favicon-48x48.png') }}"
		sizes="48x48"
	>

	@routes
	@viteReactRefresh
	@vite(['resources/js/app.tsx', "resources/js/Pages/{$page['component']}.tsx"])
	@inertiaHead
</head>

<body>
	@inertia
</body>

</html>
