import { actionIconSize } from '@/lib/icon-sizes'
import type { User } from '@/types'
import { router } from '@inertiajs/react'
import { ActionIcon, Text, Tooltip } from '@mantine/core'
import { modals } from '@mantine/modals'
import { notifications } from '@mantine/notifications'
import { IconPower } from '@tabler/icons-react'

export type AdminsDeactivateActionProps = {
	admin: User
}

export default function AdminsDeactivateAction(
	props: AdminsDeactivateActionProps,
) {
	const { admin } = props

	const handleDeactivate = () => {
		modals.openConfirmModal({
			title: 'Admin Deactivation',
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
					this admin "{admin.fullName}
					"?
				</Text>
			),
			labels: { confirm: 'Inactive', cancel: 'Cancel' },
			confirmProps: { color: 'red' },
			onConfirm: () => {
				router.patch(
					route('authorized.users.deactivate', admin.id),
					{ type: 'admin', is_active: false },
					{
						preserveScroll: true,
						onSuccess: ({ props }: any) => {
							notifications.show({
								title: 'Admin Deactivated',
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
