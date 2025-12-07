import {
	AppShell,
	Group,
	ScrollArea,
	NavLink as MantineNavLink,
	Stack,
} from '@mantine/core'
import { createContext, useContext } from 'react'
import { Link, usePage } from '@inertiajs/react'

export type SidebarNavItemType = {
	label: string
	icon?: React.ReactNode
} & (
	| {
			href: string
	  }
	| {
			items: {
				label: string
				href: string
				icon?: React.ReactNode
			}[]
	  }
)

export type SidebarState = {
	navItems: SidebarNavItemType[]
}

export const SidebarContext = createContext<SidebarState | null>(null)

export type SidebarProps = SidebarState & {
	width: number
}

export default function Sidebar(props: React.PropsWithChildren<SidebarProps>) {
	const { children, width, ...value } = props

	return (
		<SidebarContext.Provider value={value}>
			<AppShell.Navbar w={width}>{children}</AppShell.Navbar>
		</SidebarContext.Provider>
	)
}

function Header(props: React.PropsWithChildren) {
	const { children } = props

	return (
		<AppShell.Section
			renderRoot={(props) => <Group {...props} />}
			mih={'var(--app-shell-header-height)'}
			px={'md'}
			sx={(_, u) => ({
				borderBlockEnd: '1px solid var(--border-color)',
				[u.dark]: {
					borderBlockEnd: '1px solid var(--mantine-color-dark-4)',
				},
			})}
		>
			{children}
		</AppShell.Section>
	)
}

type NavProps = {
	children: (items: SidebarNavItemType[]) => React.ReactNode
}

function Nav(props: NavProps) {
	const { children } = props

	const context = useContext(SidebarContext)

	if (context === null) {
		throw new Error('Sidebar.Nav must be used within a Sidebar')
	}

	return (
		<AppShell.Section
			component={ScrollArea}
			grow
		>
			<Stack
				gap={4}
				p={8}
			>
				{children(context.navItems)}
			</Stack>
		</AppShell.Section>
	)
}

type NavItemProps = {
	item: SidebarNavItemType
}

function NavItem(props: NavItemProps) {
	const { item } = props

	const currentUrl = usePage().url

	return 'href' in item ? (
		<MantineNavLink
			component={Link}
			label={item.label}
			href={item.href}
			active={currentUrl.startsWith(item.href.split('?')[0])}
			leftSection={item.icon}
		/>
	) : (
		<MantineNavLink
			label={item.label}
			leftSection={item.icon}
		>
			{item.items.map((subItem) => (
				<MantineNavLink
					key={`sidebar-nav-sub-item-${subItem.label}`}
					component={Link}
					label={subItem.label}
					href={subItem.href}
					active={currentUrl.startsWith(subItem.href.split('?')[0])}
					leftSection={subItem.icon}
				/>
			))}
		</MantineNavLink>
	)
}

Sidebar.Header = Header
Sidebar.Nav = Nav
Sidebar.NavItem = NavItem
