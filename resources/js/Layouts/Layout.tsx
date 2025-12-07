import {
	AppShell,
	ColorSchemeScript,
	Container,
	Stack,
	type AppShellAsideConfiguration,
} from '@mantine/core'
import Header from './Patials/Header'
import { Head, usePage } from '@inertiajs/react'
import type { PageProps } from '@/types'
import { IconLogin, IconShoppingBag } from '@tabler/icons-react'
import { useMobile } from '@/stores/mobile'
import Footer from './Patials/Footer'
import { menuIconSize } from '@/lib/icon-sizes'
import { baristaEventsEnter, baristaEventsLeave } from '@/lib/barista-events'
import { useEffect } from 'react'

const navItems = (isAuthenticated: boolean) => [
	{
		label: 'Store',
		href: route('store', undefined, false),
		icon: <IconShoppingBag size={menuIconSize} />,
	},
	...(!isAuthenticated
		? [
				{
					label: 'Login',
					href: route('login', undefined, false),
					icon: <IconLogin size={menuIconSize} />,
				},
			]
		: []),
]

export type LayoutProps = {
	aside?: React.ReactNode
	asideConfig?: AppShellAsideConfiguration
}

export default function Layout(props: React.PropsWithChildren<LayoutProps>) {
	const { children, aside, asideConfig } = props

	const user = usePage<PageProps>().props.auth.user

	const isAuthenticated = !!user

	const isNavbarOpened = useMobile((state) => state.isNavbarOpened)

	useEffect(() => {
		if (!!user) {
			baristaEventsEnter(user.id)
		}

		return () => {
			if (!!user) {
				baristaEventsLeave(user.id)
			}
		}
	}, [])

	return (
		<>
			<Head>
				<ColorSchemeScript />
			</Head>

			<AppShell
				header={{ height: 72 }}
				navbar={{
					width: 260,
					breakpoint: 'sm',
					collapsed: { desktop: true, mobile: !isNavbarOpened },
				}}
				aside={asideConfig}
				footer={{ height: 'auto', offset: false }}
			>
				<Header navItems={navItems(isAuthenticated)} />

				{aside}

				<AppShell.Main>
					<Container renderRoot={(props) => <Stack {...props} />}>
						{children}
					</Container>

					<Footer />
				</AppShell.Main>
			</AppShell>
		</>
	)
}
