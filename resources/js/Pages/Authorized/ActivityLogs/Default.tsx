import type { ActivityLog, ResourcePaginated } from '@/types'
import { Stack, Title } from '@mantine/core'
import ActivityLogsTable from './Partials/ActivityLogsTable'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'

export type DefaultProps = {
	activityLogs: ResourcePaginated<ActivityLog[]>
}

export default function Default(props: DefaultProps) {
	const { activityLogs } = props

	return (
		<AuthorizedLayout>
			<Stack
				component={'section'}
				aria-labelledby="sales-reports-title"
			>
				<header>
					<Title id="sales-reports-title">Activity Logs</Title>
				</header>

				<ActivityLogsTable activityLogs={activityLogs} />
			</Stack>
		</AuthorizedLayout>
	)
}
