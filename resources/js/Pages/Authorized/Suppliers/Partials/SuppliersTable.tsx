import DataTable from '@/Components/DataTable'
import Panel from '@/Components/Panel'
import type { ResourcePaginated, Supplier } from '@/types'
import { createColumnHelper } from '@tanstack/react-table'
import SuppliersUpdateFormAction from './SuppliersUpdateFormAction'
import SearchQueryInput from '@/Components/SearchQueryInput'
import type { DefaultProps } from '../Default'

const columnHelper = createColumnHelper<Supplier>()

const columns = [
	columnHelper.accessor('name', {
		header: 'Name',
	}),
	columnHelper.accessor('email', {
		header: 'Email',
		enableSorting: false,
	}),
	columnHelper.accessor('contactNumber', {
		header: 'Contact Number',
		enableSorting: false,
	}),
	columnHelper.accessor('address', {
		header: 'Address',
		enableSorting: false,
	}),
	columnHelper.accessor('createdAt', {
		header: 'Date Created',
	}),
	columnHelper.display({
		id: 'actions',
		cell: (info) => (
			<DataTable.Actions>
				<SuppliersUpdateFormAction supplier={info.row.original} />
			</DataTable.Actions>
		),
		meta: {
			width: 1,
		},
	}),
]

export type SuppliersTableProps = DefaultProps

export default function SuppliersTable(props: SuppliersTableProps) {
	const { suppliers } = props

	return (
		<Panel>
			<DataTable
				data={suppliers}
				columns={columns}
				header={<SearchQueryInput only={['suppliers']} />}
			/>
		</Panel>
	)
}
