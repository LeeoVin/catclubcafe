import { Head, router, usePage } from '@inertiajs/react'
import DashboardSalesLineChart from './Partials/DashboardSalesLineChart'
import { ActionIcon, Divider, Group, Popover, Stack, Text } from '@mantine/core'
import type { Order, PageProps, Stock } from '@/types'
import DashboardRecentOrdersTable from './Partials/DashboardRecentOrdersTable'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'
import { useEffect } from 'react'
import DashboardStockPieChart from './Partials/DashboardStockPieChart'
import type { PieChartCell } from '@mantine/charts'
import DashboardLowStocksTable from './Partials/DashboardLowStocksTable'
import DashboardOverviewStatus from './Partials/DashboardOverviewStatus'
import { IconLayersDifference } from '@tabler/icons-react'
import { actionIconSize } from '@/lib/icon-sizes'
import { Tooltip } from '@mantine/core'
import FromQueryInput from '@/Components/FromQueryInput'
import ToQueryInput from '@/Components/ToQueryInput'
import CompareFromQueryInput from '@/Components/CompareFromQueryInput'
import CompareToQueryInput from '@/Components/CompareToQueryInput'

export type SalesLineChartType = {
	month: string
	Sales: number
}

export type DefaultProps = {
	totalSales: number
	totalExpenses: number
	totalOrders: number
	salesLineChart: SalesLineChartType[]
	recentOrders: Order[]
	lowStocks: Stock[]
	stocksPieChart: PieChartCell[]
}

export default function Default(props: DefaultProps) {
	const {
		totalSales,
		totalExpenses,
		totalOrders,
		salesLineChart,
		recentOrders,
		lowStocks,
		stocksPieChart,
	} = props

	const fromQuery = usePage<PageProps>().props.fromQuery
	const compareFromQuery = usePage<PageProps>().props.compareFromQuery

	useEffect(() => {
		window.Echo.private('dashboard').listen('DashboardUpdated', () => {
			router.reload({
				only: [
					'totalSales',
					'totalExpenses',
					'totalOrders',
					'salesLineChart',
					'recentOrders',
				],
				replace: true,
			})
		})

		return () => window.Echo.leave('dashboard')
	}, [])

	return (
		<>
			<Head title="Dashboard" />

			<AuthorizedLayout>
				<Stack>
					<Stack component={'section'}>
						<Group justify="end">
							<FromQueryInput
								only={[
									'totalSales',
									'totalExpenses',
									'totalOrders',
									'salesLineChart',
									'recentOrders',
								]}
							/>

							{!!fromQuery && (
								<ToQueryInput
									only={[
										'totalSales',
										'totalExpenses',
										'totalOrders',
										'salesLineChart',
										'recentOrders',
									]}
								/>
							)}

							<Popover shadow="sm">
								<Popover.Target>
									<Tooltip label="Compare sales with other date">
										<ActionIcon
											variant="light"
											size={'lg'}
										>
											<IconLayersDifference size={actionIconSize} />
										</ActionIcon>
									</Tooltip>
								</Popover.Target>

								<Popover.Dropdown>
									<Text
										size="xs"
										fw={500}
										mb={6}
									>
										Compare Sales Date
									</Text>
									<Group>
										<CompareFromQueryInput only={['salesLineChart']} />

										{!!compareFromQuery && (
											<CompareToQueryInput only={['salesLineChart']} />
										)}
									</Group>
								</Popover.Dropdown>
							</Popover>
						</Group>

						<DashboardOverviewStatus
							totalSales={totalSales}
							totalExpenses={totalExpenses}
							totalOrders={totalOrders}
						/>

						<DashboardSalesLineChart sales={salesLineChart} />

						<DashboardRecentOrdersTable orders={recentOrders} />
					</Stack>

					<Divider />

					<Stack component={'section'}>
						<Group align="stretch">
							<DashboardLowStocksTable stocks={lowStocks} />
							<DashboardStockPieChart stocks={stocksPieChart} />
						</Group>
					</Stack>
				</Stack>
			</AuthorizedLayout>
		</>
	)
}
