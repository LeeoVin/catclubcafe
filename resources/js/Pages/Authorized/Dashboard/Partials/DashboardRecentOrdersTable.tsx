import { Badge, Stack, Title } from '@mantine/core'
import type { Order } from '@/types'
import { createColumnHelper } from '@tanstack/react-table'
import dayjs from 'dayjs'
import Panel from '@/Components/Panel'
import SimpleTable from '@/Components/SimpleTable'

const columnHelper = createColumnHelper<Order>()

const columns = [
	columnHelper.accessor('user.fullName', {
		header: 'Barista',
	}),
	columnHelper.accessor('type', {
		cell: (info) => <Badge size="sm">{info.getValue()}</Badge>,
		header: 'Type',
	}),
	columnHelper.accessor('payment.totalAmount', {
		header: 'Total Amount',
	}),
	columnHelper.accessor('payment.method', {
		cell: (info) => (
			<Badge
				size="sm"
				color="blue"
			>
				{info.getValue()}
			</Badge>
		),
		header: 'Payment Method',
	}),
	columnHelper.accessor('payment.discount', {
		header: 'Discount',
	}),
	columnHelper.accessor('payment.amount', {
		header: 'Amount',
	}),
	columnHelper.accessor('payment.change', {
		header: 'Change',
	}),
	columnHelper.accessor('createdAt', {
		cell: (info) => dayjs(info.getValue()).format('MM/DD/YYYY'),
		header: 'Date Ordered',
	}),
]

type DashboardRecentOrdersTableProps = {
	orders: Order[]
}

export default function DashboardRecentOrdersTable(
	props: DashboardRecentOrdersTableProps,
) {
	const { orders } = props

	return (
		<Panel
			renderRoot={(props) => (
				<Stack
					{...props}
					component={'section'}
				/>
			)}
			aria-labelledby="recent-orders-title"
		>
			<Title
				id="recent-orders-title"
				order={2}
				fz={'lg'}
			>
				Recent Orders
			</Title>

			<SimpleTable
				data={orders}
				columns={columns}
			/>
		</Panel>
	)
}
