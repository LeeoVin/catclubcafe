import DataTable from '@/Components/DataTable'
import FromQueryInput from '@/Components/FromQueryInput'
import ToQueryInput from '@/Components/ToQueryInput'
import Panel from '@/Components/Panel'
import type { Expense, PageProps, ResourcePaginated } from '@/types'
import { usePage } from '@inertiajs/react'
import { Anchor, Group, HoverCard, Image } from '@mantine/core'
import { createColumnHelper } from '@tanstack/react-table'

const columnHelper = createColumnHelper<Expense>()

const columns = [
	columnHelper.accessor('user.fullName', {
		cell: (info) => (
			<HoverCard position="right">
				<HoverCard.Target>
					<Anchor component="div">{info.getValue()}</Anchor>
				</HoverCard.Target>
				<HoverCard.Dropdown>
					<Image
						src={`/storage/receipts/${info.row.original.image}`}
						alt={info.row.original.image}
						maw={425}
					/>
				</HoverCard.Dropdown>
			</HoverCard>
		),
		header: 'User',
	}),
	columnHelper.accessor('description', {
		header: 'Description',
		enableSorting: false,
	}),
	columnHelper.accessor('amount', {
		header: 'Amount',
	}),
	columnHelper.accessor('date', {
		header: 'Date',
	}),
]

type ExpensesTableProps = {
	expenses: ResourcePaginated<Expense[]>
}

export default function ExpensesTable(props: ExpensesTableProps) {
	const { expenses } = props

	const fromQuery = usePage<PageProps>().props.fromQuery

	return (
		<Panel>
			<DataTable
				data={expenses}
				columns={columns}
				header={
					<Group>
						<FromQueryInput only={['expenses']} />

						{fromQuery && <ToQueryInput only={['expenses']} />}
					</Group>
				}
			/>
		</Panel>
	)
}
