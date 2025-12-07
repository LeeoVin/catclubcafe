import DataTable from '@/Components/DataTable'
import Panel from '@/Components/Panel'
import type { User } from '@/types'
import { createColumnHelper } from '@tanstack/react-table'
import type { DefaultProps } from '../Default'
import SearchQueryInput from '@/Components/SearchQueryInput'
import AdminsActivateAction from './AdminsActivateAction'
import AdminsDeactivateAction from './AdminsDeactivateAction'
import { Text } from '@mantine/core'

const columnHelper = createColumnHelper<User>()

const columns = [
	columnHelper.accessor('fullName', {
		cell: (info) => (
			<>
				<Text
					component="div"
					size="sm"
					fw={500}
				>
					{info.getValue()}
				</Text>
				<Text
					component="div"
					size="sm"
				>
					{info.row.original.email}
				</Text>
			</>
		),
		header: 'Name',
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
				{info.row.original.email !== 'admin@example.com' ? (
					info.row.original.isActive ? (
						<AdminsDeactivateAction admin={info.row.original} />
					) : (
						<AdminsActivateAction admin={info.row.original} />
					)
				) : null}
			</DataTable.Actions>
		),
	}),
]

type AdminsTableProps = DefaultProps

export default function AdminsTable(props: AdminsTableProps) {
	const { admins } = props

	return (
		<Panel>
			<DataTable
				data={admins}
				columns={columns}
				header={<SearchQueryInput only={['admins']} />}
			/>
		</Panel>
	)
}
