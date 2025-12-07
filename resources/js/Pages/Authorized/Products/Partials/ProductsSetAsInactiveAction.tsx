import { actionIconSize } from '@/lib/icon-sizes'
import type { Product } from '@/types'
import { router } from '@inertiajs/react'
import { ActionIcon, Text, Tooltip } from '@mantine/core'
import { modals } from '@mantine/modals'
import { notifications } from '@mantine/notifications'
import { IconPower } from '@tabler/icons-react'

export type ProductsSetAsInactiveActionProps = {
	product: Product
}

export default function ProductsSetAsInactiveAction(
	props: ProductsSetAsInactiveActionProps,
) {
	const { product } = props

	const handleInactive = () => {
		modals.openConfirmModal({
			title: 'Product Deactivation',
			children: (
				<Text size="sm">
					Are you sure you want to set as{' '}
					<Text
						component="span"
						size="sm"
						fw={500}
					>
						inactive
					</Text>{' '}
					this product "{product.name}
					"?
				</Text>
			),
			labels: { confirm: 'Inactive', cancel: 'Cancel' },
			confirmProps: { color: 'red' },
			onConfirm: () => {
				router.patch(
					route('authorized.products.inactive', product.id),
					{ is_active: false },
					{
						preserveScroll: true,
						onSuccess: ({ props }: any) => {
							notifications.show({
								title: 'Product Inactivated',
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
		<>
			<Tooltip label="Set as Inactive">
				<ActionIcon
					color="red"
					onClick={handleInactive}
				>
					<IconPower size={actionIconSize} />
				</ActionIcon>
			</Tooltip>
		</>
	)
}
