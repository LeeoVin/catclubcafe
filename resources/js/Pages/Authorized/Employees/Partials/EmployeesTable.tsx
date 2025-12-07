import DataTable from '@/Components/DataTable'
import Panel from '@/Components/Panel'
import type { User } from '@/types'
import { createColumnHelper } from '@tanstack/react-table'
import dayjs from 'dayjs'
import EmployeeUpdateRoleFormAction from './EmployeeUpdateRoleFormAction'
import type { DefaultProps } from '../Default'
import SearchQueryInput from '@/Components/SearchQueryInput'
import { Text } from '@mantine/core'
import EmployeesDeactivateAction from './EmployeesDeactivateAction'
import EmployeesActivateAction from './EmployeesActivateAction'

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
	columnHelper.accessor('roles', {
		cell: (info) =>
			info
				.getValue()
				.map((role) => role.displayName)
				.join(', '),
		header: 'Roles',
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
		cell: (info) => dayjs(info.getValue()).format('MM/DD/YYYY'),
		header: 'Date Created',
	}),
	columnHelper.display({
		id: 'actions',
		cell: (info) => (
			<DataTable.Actions>
				<EmployeeUpdateRoleFormAction employee={info.row.original} />

				{info.row.original.isActive ? (
					<EmployeesDeactivateAction employee={info.row.original} />
				) : (
					<EmployeesActivateAction employee={info.row.original} />
				)}
			</DataTable.Actions>
		),
		meta: {
			width: 1,
		},
	}),
]

type EmployeesTableProps = DefaultProps

export default function EmployeesTable(props: EmployeesTableProps) {
	const { employees } = props

	return (
		<Panel>
			<DataTable
				data={employees}
				columns={columns}
				header={<SearchQueryInput only={['employees']} />}
			/>
		</Panel>
	)
}
