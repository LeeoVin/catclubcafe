import type { TopbarNavItemType } from '@/Components/Topbar'
import { Link, usePage } from '@inertiajs/react'
import { AppShell, NavLink, ScrollArea, Stack } from '@mantine/core'

type NavbarProps = {
	navItems: TopbarNavItemType[]
}

export default function Navbar(props: NavbarProps) {
	const { navItems } = props

	const currentUrl = usePage().url

	return (
		<AppShell.Navbar
			w={'var(--app-shell-navbar-width)'}
			h={'calc(100% - var(--app-shell-header-height))'}
		>
			<AppShell.Section
				component={ScrollArea}
				grow
			>
				<Stack
					p={8}
					gap={6}
				>
					{navItems.map((item, i) => (
						<NavLink
							component={Link}
							key={`navbar-item-${i}`}
							label={item.label}
							href={item.href}
							active={item.href === currentUrl}
							leftSection={item.icon}
						/>
					))}
				</Stack>
			</AppShell.Section>
		</AppShell.Navbar>
	)
}
