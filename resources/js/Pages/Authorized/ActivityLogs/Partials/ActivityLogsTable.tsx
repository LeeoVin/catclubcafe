import DataTable from '@/Components/DataTable'
import Panel from '@/Components/Panel'
import type { ActivityLog, PageProps } from '@/types'
import { Group, Stack } from '@mantine/core'
import { createColumnHelper } from '@tanstack/react-table'
import type { DefaultProps } from '../Default'
import { usePage } from '@inertiajs/react'
import FromQueryInput from '@/Components/FromQueryInput'
import ToQueryInput from '@/Components/ToQueryInput'

const columnHelper = createColumnHelper<ActivityLog>()

const columns = [
	columnHelper.accessor('user.fullName', {
		header: 'User',
		meta: { wrap: true },
	}),
	columnHelper.accessor('description', {
		header: 'Description',
		meta: { wrap: true },
	}),
	columnHelper.accessor('ipAddress', {
		header: 'IP Address',
	}),
	columnHelper.accessor('userAgent', {
		header: 'Device Info',
		meta: { wrap: true },
	}),
	columnHelper.accessor('createdAt', {
		header: 'Date Created',
	}),
]

type ActivityLogsTableProps = DefaultProps

export default function ActivityLogsTable(props: ActivityLogsTableProps) {
	const { activityLogs } = props

	const dateFromQuery = usePage<PageProps>().props.fromQuery

	return (
		<Panel component={Stack}>
			<DataTable
				data={activityLogs}
				columns={columns}
				header={
					<Group>
						<FromQueryInput only={['activityLogs']} />

						{dateFromQuery && <ToQueryInput only={['activityLogs']} />}
					</Group>
				}
			/>
		</Panel>
	)
}
