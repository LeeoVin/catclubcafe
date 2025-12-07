import StatusCardLink from '@/Components/StatusCardLink'
import { SimpleGrid, useMatches } from '@mantine/core'
import {
	IconBusinessplan,
	IconCashRegister,
	IconShoppingCart,
} from '@tabler/icons-react'

type AdminOverviewStatusProps = {
	totalSales: number
	totalExpenses: number
	totalOrders: number
}

export default function DashboardOverviewStatus(
	props: AdminOverviewStatusProps,
) {
	const { totalSales, totalExpenses, totalOrders } = props

	const columnWidth = useMatches({
		xs: '1/3',
		sm: 1,
	})

	return (
		<SimpleGrid
			component={'section'}
			cols={{ base: 1, xs: 2, sm: 3 }}
		>
			<StatusCardLink
				label="Total Sales"
				value={totalSales}
				href={route('authorized.sales-reports', undefined, false)}
				icon={<IconCashRegister size={42} />}
				iconColor="blue"
				column={columnWidth}
			/>

			<StatusCardLink
				label="Total Expenses"
				value={totalExpenses}
				href={route('authorized.expenses.index', undefined, false)}
				icon={<IconBusinessplan size={42} />}
				iconColor="green"
			/>

			<StatusCardLink
				label="Total Orders"
				value={totalOrders}
				href={route('authorized.orders.index', undefined, false)}
				icon={<IconShoppingCart size={42} />}
				iconColor="orange"
			/>
		</SimpleGrid>
	)
}
