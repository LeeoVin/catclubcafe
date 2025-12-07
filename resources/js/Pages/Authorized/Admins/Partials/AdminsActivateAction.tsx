import { actionIconSize } from '@/lib/icon-sizes'
import type { User } from '@/types'
import { router } from '@inertiajs/react'
import { ActionIcon, Text, Tooltip } from '@mantine/core'
import { modals } from '@mantine/modals'
import { notifications } from '@mantine/notifications'
import { IconPower } from '@tabler/icons-react'

export type AdminsActivateActionProps = {
	admin: User
}

export default function AdminsActivateAction(props: AdminsActivateActionProps) {
	const { admin } = props

	const handleActivate = () => {
		modals.openConfirmModal({
			title: 'Admin Activation',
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
					this admin "{admin.fullName}
					"?
				</Text>
			),
			labels: { confirm: 'Active', cancel: 'Cancel' },
			confirmProps: { color: 'green' },
			onConfirm: () => {
				router.patch(
					route('authorized.users.activate', admin.id),
					{ type: 'admin', is_active: true },
					{
						preserveScroll: true,
						onSuccess: ({ props }: any) => {
							notifications.show({
								title: 'Admin Activated',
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
