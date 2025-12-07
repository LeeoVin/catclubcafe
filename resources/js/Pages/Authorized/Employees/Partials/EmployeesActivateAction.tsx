import { actionIconSize } from '@/lib/icon-sizes'
import type { User } from '@/types'
import { router } from '@inertiajs/react'
import { ActionIcon, Text, Tooltip } from '@mantine/core'
import { modals } from '@mantine/modals'
import { notifications } from '@mantine/notifications'
import { IconPower } from '@tabler/icons-react'

export type EmployeesActivateActionProps = {
	employee: User
}

export default function EmployeesActivateAction(
	props: EmployeesActivateActionProps,
) {
	const { employee } = props

	const handleActivate = () => {
		modals.openConfirmModal({
			title: 'Employee Activation',
			children: (
				<Text size="sm">
					Are you sure you want to{' '}
					<Text
						component="span"
						size="sm"
						fw={500}
					>
						activate
					</Text>{' '}
					this employee "{employee.fullName}
					"?
				</Text>
			),
			labels: { confirm: 'Activate', cancel: 'Cancel' },
			confirmProps: { color: 'green' },
			onConfirm: () => {
				router.patch(
					route('authorized.users.activate', employee.id),
					{ type: 'employee', is_active: true },
					{
						preserveScroll: true,
						onSuccess: ({ props }: any) => {
							notifications.show({
								title: 'Employee Activated',
								message: props.message,
								color: 'green',
							})
						},
					},
				)
			},
		})
	}

	return (
		<Tooltip label="Activate">
			<ActionIcon
				color="green"
				onClick={handleActivate}
			>
				<IconPower size={actionIconSize} />
			</ActionIcon>
		</Tooltip>
	)
}
