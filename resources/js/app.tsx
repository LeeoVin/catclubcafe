import './bootstrap'

import '@mantine/core/styles.css'
import '@mantine/dates/styles.css'
import '@mantine/charts/styles.css'
import '@mantine/notifications/styles.css'
import '@mantine/carousel/styles.css'

import '../css/app.css'

import { createRoot, hydrateRoot } from 'react-dom/client'
import { createInertiaApp } from '@inertiajs/react'
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers'
import Providers from './Providers'

const appName = import.meta.env.VITE_APP_NAME || 'Cat Club Cafe'

createInertiaApp({
	title: (title) => (title ? `${title} | ${appName}` : appName),
	resolve: (name) =>
		resolvePageComponent(
			`./Pages/${name}.tsx`,
			import.meta.glob('./Pages/**/*.tsx'),
		),
	setup({ el, App, props }) {
		if (import.meta.env.DEV) {
			createRoot(el).render(
				<Providers>
					<App {...props} />
				</Providers>,
			)
			return
		}

		hydrateRoot(
			el,
			<Providers>
				<App {...props} />
			</Providers>,
		)
	},
	progress: false,
})
