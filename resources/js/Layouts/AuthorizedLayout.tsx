import { AppShell, ColorSchemeScript, Container } from '@mantine/core'
import { Head, router, usePage } from '@inertiajs/react'
import { useAuthorizedMobile } from '@/stores/authorized-mobile'
import AuthorizedHeader from './Patials/AuthorizedHeader'
import AuthorizedNavbar from './Patials/AuthorizedNavbar'
import { adminEventsEnter, adminEventsLeave } from '@/lib/admin-events'
import { useEffect } from 'react'
import type { PageProps } from '@/types'

export const sidebarWidth = 250

export default function AuthorizedLayout(props: React.PropsWithChildren) {
	const { children } = props

	const user = usePage<PageProps>().props.auth.user

	const isNavbarOpened = useAuthorizedMobile((state) => state.isNavbarOpened)
	const closeNavbar = useAuthorizedMobile((state) => state.closeNavbar)

	useEffect(() => {
		adminEventsEnter(user.id)

		router.on('finish', (event) => {
			closeNavbar()
		})
		return () => adminEventsLeave(user.id)
	}, [])

	return (
		<>
			<Head>
				<ColorSchemeScript />
			</Head>

			<AppShell
				header={{ height: 60 }}
				navbar={{
					width: sidebarWidth,
					breakpoint: 'lg',
					collapsed: { mobile: !isNavbarOpened },
				}}
				layout="alt"
			>
				<AuthorizedHeader />

				<AuthorizedNavbar />

				<AppShell.Main>
					<Container size={'xl'}>{children}</Container>
				</AppShell.Main>
			</AppShell>
		</>
	)
}
