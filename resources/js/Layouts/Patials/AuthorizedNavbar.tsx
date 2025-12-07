import Brand from '@/Components/Brand'
import Sidebar, { type SidebarNavItemType } from '@/Components/Sidebar'
import { CloseButton, ThemeIcon } from '@mantine/core'
import {
	IconBuildingWarehouse,
	IconBusinessplan,
	IconHistory,
	IconLayoutDashboard,
	IconListDetails,
	IconReportAnalytics,
	IconShoppingBag,
	IconShoppingCart,
	IconStack2,
	IconTag,
	IconUserCog,
	IconUsers,
	IconUserStar,
} from '@tabler/icons-react'
import { actionIconSize } from '@/lib/icon-sizes'
import { useAuthorizedMobile } from '@/stores/authorized-mobile'
import { sidebarWidth } from '../AuthorizedLayout'
import { usePage } from '@inertiajs/react'
import type { PageProps } from '@/types'
import dayjs from 'dayjs'

const startCurrentYear = dayjs()
	.startOf('year')
	.add(1, 'day')
	.toISOString()
	.split('T')[0]

const endCurrentYear = dayjs().toISOString().split('T')[0]

const today = dayjs().toISOString().split('T')[0]

const navItems = (isAdmin: boolean) =>
	[
		{
			label: 'Dashboard',
			href: route(
				'authorized.dashboard',
				{ from: startCurrentYear, to: endCurrentYear },
				false,
			),
			icon: (
				<ThemeIcon>
					<IconLayoutDashboard size={actionIconSize} />
				</ThemeIcon>
			),
		},
		...(isAdmin
			? [
					{
						label: 'Suppliers',
						href: route('authorized.suppliers.index', undefined, false),
						icon: (
							<ThemeIcon>
								<IconBuildingWarehouse size={actionIconSize} />
							</ThemeIcon>
						),
					},
					{
						label: 'Brands',
						href: route('authorized.brands.index', undefined, false),
						icon: (
							<ThemeIcon>
								<IconTag size={actionIconSize} />
							</ThemeIcon>
						),
					},
					{
						label: 'Categories',
						href: route('authorized.categories.index', undefined, false),
						icon: (
							<ThemeIcon>
								<IconListDetails size={actionIconSize} />
							</ThemeIcon>
						),
					},
					{
						label: 'Products',
						href: route('authorized.products.index', undefined, false),
						icon: (
							<ThemeIcon>
								<IconShoppingBag size={actionIconSize} />
							</ThemeIcon>
						),
					},
					{
						label: 'Stocks',
						href: route('authorized.stocks', undefined, false),
						icon: (
							<ThemeIcon>
								<IconStack2 size={actionIconSize} />
							</ThemeIcon>
						),
					},
				]
			: []),
		{
			label: 'Expenses',
			href: route('authorized.expenses.index', undefined, false),
			icon: (
				<ThemeIcon>
					<IconBusinessplan size={actionIconSize} />
				</ThemeIcon>
			),
		},
		{
			label: 'Orders',
			href: route('authorized.orders.index', undefined, false),
			icon: (
				<ThemeIcon>
					<IconShoppingCart size={actionIconSize} />
				</ThemeIcon>
			),
		},
		...(isAdmin
			? [
					{
						label: 'Users',
						icon: (
							<ThemeIcon>
								<IconUsers size={actionIconSize} />
							</ThemeIcon>
						),
						items: [
							{
								label: 'Employees',
								href: route('authorized.employees.index', undefined, false),
								icon: (
									<ThemeIcon>
										<IconUserStar size={actionIconSize} />
									</ThemeIcon>
								),
							},
							{
								label: 'Admins',
								href: route('authorized.admins.index', undefined, false),
								icon: (
									<ThemeIcon>
										<IconUserCog size={actionIconSize} />
									</ThemeIcon>
								),
							},
						],
					},
				]
			: []),
		{
			label: 'Sales Reports',
			href: route(
				'authorized.sales-reports',
				{ from: today, to: today },
				false,
			),
			icon: (
				<ThemeIcon>
					<IconReportAnalytics size={actionIconSize} />
				</ThemeIcon>
			),
		},
		...(isAdmin
			? [
					{
						label: 'Activity Logs',
						href: route('authorized.activity-logs', undefined, false),
						icon: (
							<ThemeIcon>
								<IconHistory size={actionIconSize} />
							</ThemeIcon>
						),
					},
				]
			: []),
	] satisfies SidebarNavItemType[]

export default function AuthorizedNavbar() {
	const user = usePage<PageProps>().props.auth.user

	const isAdmin = user.roles.some((role) => role.name === 'admin')

	const closeNavbar = useAuthorizedMobile((state) => state.closeNavbar)

	return (
		<Sidebar
			navItems={navItems(isAdmin)}
			width={sidebarWidth}
		>
			<Sidebar.Header>
				<Brand />

				<CloseButton
					ml={'auto'}
					hiddenFrom="lg"
					onClick={closeNavbar}
				/>
			</Sidebar.Header>

			<Sidebar.Nav>
				{(items) =>
					items.map((item, i) => (
						<Sidebar.NavItem
							key={`sidebar-nav-item-${i}`}
							item={item}
						/>
					))
				}
			</Sidebar.Nav>
		</Sidebar>
	)
}
