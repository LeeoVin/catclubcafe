import DataTable from '@/Components/DataTable'
import Panel from '@/Components/Panel'
import type { PageProps, Payment, ResourcePaginated } from '@/types'
import { Badge, Group, Stack } from '@mantine/core'
import { createColumnHelper } from '@tanstack/react-table'
import FromQueryInput from '@/Components/FromQueryInput'
import ToQueryInput from '@/Components/ToQueryInput'
import { usePage } from '@inertiajs/react'

const columnHelper = createColumnHelper<Payment>()

const columns = [
	columnHelper.accessor('user.fullName', {
		header: 'Barista',
	}),
	columnHelper.accessor('subTotalAmount', {
		header: 'Subtotal Amount',
	}),
	columnHelper.accessor('totalAmount', {
		header: 'Total Amount',
	}),
	columnHelper.accessor('method', {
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
	columnHelper.accessor('referenceCode', {
		cell: (info) => info.getValue() ?? 'N/A',
		header: 'Reference Code',
	}),
	columnHelper.accessor('discount', {
		header: 'Discount',
	}),
	columnHelper.accessor('amount', {
		header: 'Payment Amount',
	}),
	columnHelper.accessor('change', {
		header: 'Change',
	}),
	columnHelper.accessor('createdAt', {
		header: 'Date Created',
	}),
]

type SalesReportsTableProps = {
	sales: ResourcePaginated<Payment[]>
}

export default function SalesReportsTable(props: SalesReportsTableProps) {
	const { sales } = props

	const fromQuery = usePage<PageProps>().props.fromQuery

	return (
		<Panel component={Stack}>
			<DataTable
				data={sales}
				columns={columns}
				header={
					<Group>
						<FromQueryInput only={['sales', 'salesReports', 'totalSales']} />
						{fromQuery && (
							<ToQueryInput only={['sales', 'salesReports', 'totalSales']} />
						)}
					</Group>
				}
			/>
		</Panel>
	)
}
