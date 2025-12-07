import { actionIconSize } from '@/lib/icon-sizes'
import type { User } from '@/types'
import { router } from '@inertiajs/react'
import { ActionIcon, Text, Tooltip } from '@mantine/core'
import { modals } from '@mantine/modals'
import { notifications } from '@mantine/notifications'
import { IconPower } from '@tabler/icons-react'

export type EmployeesDeactivateActionProps = {
	employee: User
}

export default function EmployeesDeactivateAction(
	props: EmployeesDeactivateActionProps,
) {
	const { employee } = props

	const handleDeactivate = () => {
		modals.openConfirmModal({
			title: 'Employee Deactivation',
			children: (
				<Text size="sm">
					Are you sure you want to{' '}
					<Text
						component="span"
						size="sm"
						fw={500}
					>
						deactivate
					</Text>{' '}
					this employee "{employee.fullName}
					"?
				</Text>
			),
			labels: { confirm: 'Deactivate', cancel: 'Cancel' },
			confirmProps: { color: 'red' },
			onConfirm: () => {
				router.patch(
					route('authorized.users.deactivate', employee.id),
					{ type: 'employee', is_active: false },
					{
						preserveScroll: true,
						onSuccess: ({ props }: any) => {
							notifications.show({
								title: 'Employee Deactivated',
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
		<Tooltip label="Deactivate">
			<ActionIcon
				color="red"
				onClick={handleDeactivate}
			>
				<IconPower size={actionIconSize} />
			</ActionIcon>
		</Tooltip>
	)
}
