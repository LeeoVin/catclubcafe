import { actionIconSize } from '@/lib/icon-sizes'
import type { Product } from '@/types'
import { router } from '@inertiajs/react'
import { ActionIcon, Text, Tooltip } from '@mantine/core'
import { modals } from '@mantine/modals'
import { notifications } from '@mantine/notifications'
import { IconPower } from '@tabler/icons-react'

export type ProductsSetAsActiveActionProps = {
	product: Product
}

export default function ProductsSetAsActiveAction(
	props: ProductsSetAsActiveActionProps,
) {
	const { product } = props

	const handleInactive = () => {
		modals.openConfirmModal({
			title: 'Product Activation',
			children: (
				<Text size="sm">
					Are you sure you want to set as{' '}
					<Text
						component="span"
						size="sm"
						fw={500}
					>
						active
					</Text>{' '}
					this product "{product.name}
					"?
				</Text>
			),
			labels: { confirm: 'Active', cancel: 'Cancel' },
			confirmProps: { color: 'green' },
			onConfirm: () => {
				router.patch(
					route('authorized.products.active', product.id),
					{ is_active: true },
					{
						preserveScroll: true,
						onSuccess: ({ props }: any) => {
							notifications.show({
								title: 'Product Activated',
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
			<Tooltip label="Set as Active">
				<ActionIcon
					color="green"
					onClick={handleInactive}
				>
					<IconPower size={actionIconSize} />
				</ActionIcon>
			</Tooltip>
		</>
	)
}
