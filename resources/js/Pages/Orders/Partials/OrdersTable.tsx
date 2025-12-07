import DataTable from '@/Components/DataTable'
import Panel from '@/Components/Panel'
import type { Order, PageProps } from '@/types'
import { createColumnHelper } from '@tanstack/react-table'
import { Badge } from '@mantine/core'
import OrderItemsTableAction from './OrderItemsTableAction'
import type { DefaultProps } from '../Default'
import FromQueryInput from '@/Components/FromQueryInput'
import { usePage } from '@inertiajs/react'
import ToQueryInput from '@/Components/ToQueryInput'
import TypeQuerySelect from '@/Components/TypeQuerySelect'
import PaymentQuerySelect from '@/Components/PaymentQuerySelect'

const columnHelper = createColumnHelper<Order>()

const columns = (isAdmin: boolean, noAvoid = false) => [
	...(isAdmin
		? [
				columnHelper.accessor('user.fullName', {
					header: 'Cashier',
				}),
			]
		: []),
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
		header: 'Date Ordered',
	}),
	columnHelper.display({
		id: 'actions',
		cell: (info) => (
			<DataTable.Actions>
				<OrderItemsTableAction order={info.row.original} />
			</DataTable.Actions>
		),
		meta: {
			width: 1,
		},
	}),
]

type OrdersTableProps = DefaultProps & {
	noAvoid?: boolean
}

export default function OrdersTable(props: OrdersTableProps) {
	const { orders, noAvoid = false } = props

	const user = usePage<PageProps>().props.auth.user

	const isAdmin = user.roles.some((role) => role.name === 'admin')

	const fromQuery = usePage<PageProps>().props.fromQuery

	return (
		<Panel>
			<DataTable
				data={orders}
				columns={columns(isAdmin, noAvoid)}
				header={
					<>
						<TypeQuerySelect
							data={['Regular', 'FoodPanda', 'Grab', 'Maxim']}
							only={['orders']}
						/>

						<PaymentQuerySelect only={['orders']} />

						<FromQueryInput only={['orders']} />

						{fromQuery && <ToQueryInput only={['orders']} />}
					</>
				}
			/>
		</Panel>
	)
}
