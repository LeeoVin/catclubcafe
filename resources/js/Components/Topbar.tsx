import { AppShell, Burger, Group, Menu, UnstyledButton } from '@mantine/core'
import { createContext, useContext } from 'react'
import { Link } from '@inertiajs/react'

export type TopbarNavItemType = {
	label: string
	href: string
	icon?: React.ReactNode
}

export type TopbarState = {
	navItems?: TopbarNavItemType[]
}

export const TopbarContext = createContext<TopbarState | null>(null)

export type TopbarProps = TopbarState

export default function Topbar(props: React.PropsWithChildren<TopbarProps>) {
	const { children, ...value } = props

	return (
		<TopbarContext.Provider value={value}>
			<AppShell.Header
				renderRoot={(headerProps) => (
					<Group
						wrap="nowrap"
						px={'md'}
						{...headerProps}
					/>
				)}
			>
				{children}
			</AppShell.Header>
		</TopbarContext.Provider>
	)
}

function Content(props: React.PropsWithChildren) {
	const { children } = props

	return (
		<Group
			wrap="nowrap"
			ml={'auto'}
			gap={'md'}
		>
			{children}
		</Group>
	)
}

type NavProps = {
	children: (items: TopbarNavItemType[]) => React.ReactNode
}

function Nav(props: NavProps) {
	const { children } = props

	const context = useContext(TopbarContext)

	if (context === null) {
		throw new Error('Topbar.Nav must be used within a Topbar')
	}

	if (!context.navItems) {
		return null
	}

	return (
		<Group
			component={'nav'}
			wrap="nowrap"
			gap={4}
		>
			{children(context.navItems)}
		</Group>
	)
}

type NavLinkProps = {
	item: TopbarNavItemType
}

function NavItem(props: NavLinkProps) {
	const { item } = props

	return (
		<UnstyledButton
			component={Link}
			href={item.href}
			sx={(theme, u) => ({
				paddingInline: theme.spacing.xs,
				paddingBlock: theme.spacing.md,
				fontSize: theme.fontSizes.xs,
				fontWeight: 500,
				borderRadius: theme.radius.md,
				textTransform: 'uppercase',

				'&:hover': {
					[u.light]: {
						backgroundColor: 'var(--mantine-primary-color-0)',
					},
					[u.dark]: {
						backgroundColor: 'var(--mantine-color-dark-6)',
					},
				},
			})}
		>
			{item.label}
		</UnstyledButton>
	)
}

type MobileMenuProps = {
	children: (items: TopbarNavItemType[]) => React.ReactNode
}

function MobileMenu(props: MobileMenuProps) {
	const { children } = props

	const context = useContext(TopbarContext)

	if (context === null) {
		throw new Error('Topbar.MobileMenu must be used within a Topbar')
	}

	if (!context.navItems) {
		return null
	}

	return (
		<Menu>
			<Menu.Target>
				<Burger size={'sm'} />
			</Menu.Target>

			<Menu.Dropdown miw={'200'}>{children(context.navItems)}</Menu.Dropdown>
		</Menu>
	)
}

type MobileMenuLinkProps = {
	item: TopbarNavItemType
}

function MobileMenuItem(props: MobileMenuLinkProps) {
	const { item } = props

	return (
		<Menu.Item
			component={Link}
			href={item.href}
			leftSection={item.icon}
		>
			{item.label}
		</Menu.Item>
	)
}

Topbar.Content = Content
Topbar.Nav = Nav
Topbar.NavItem = NavItem
Topbar.MobileMenu = MobileMenu
Topbar.MobileMenuItem = MobileMenuItem
