import {
	ActionIcon,
	Button,
	CloseButton,
	Group,
	NumberFormatter,
	NumberInput,
	PasswordInput,
	Popover,
	Stack,
	Text,
	Title,
	Tooltip,
	type NumberInputHandlers,
} from '@mantine/core'
import Panel from './Panel'
import { useOrders, type OrderType } from '@/stores/orders'
import { useRef } from 'react'
import { IconMinus, IconPlus } from '@tabler/icons-react'
import { actionIconSize } from '@/lib/icon-sizes'
import ProductImage from './ProductImage'
import { modals } from '@mantine/modals'
import { useForm } from '@inertiajs/react'
import { notifications } from '@mantine/notifications'

export type OrderCardProps = {
	order: OrderType
	index: number
}

export default function OrderCard(props: OrderCardProps) {
	const { order, index } = props

	const quatityRef = useRef<NumberInputHandlers>(null)

	const removeOrder = useOrders((state) => state.removeOrder)

	const updateQuantity = useOrders((state) => state.updateQuantity)

	const calculate = useOrders((state) => state.calculate)

	const { data, setData, post, processing, errors, reset } = useForm({
		password: '',
	})

	const handleCancel: React.FormEventHandler = (e) => {
		e.preventDefault()

		removeOrder(order)
		calculate()

		notifications.show({
			title: 'Order Cancelled',
			message: `The order "${order.product.name}" has been cancelled.`,
			color: 'green',
		})
	}

	const handleChange = (value: number | string) => {
		updateQuantity({ ...order, quantity: Number(value) })
		calculate()
	}

	return (
		<Panel
			renderRoot={(props) => (
				<Group
					gap={'sm'}
					wrap="nowrap"
					{...props}
					component={'section'}
				/>
			)}
			aria-labelledby={`order-item-${index}`}
			p={'md'}
			withBorder
		>
			<ProductImage
				image={order.product.images[0]}
				ratio={1}
				width={64}
				radius={'md'}
			/>

			<Stack
				gap={'xs'}
				style={{ flexGrow: 1 }}
			>
				<Group
					wrap="nowrap"
					justify="space-between"
				>
					<Title
						id={`order-item-${index}`}
						fz={'sm'}
						lineClamp={1}
					>
						{order.product.name}
					</Title>

					<Tooltip label="Cancel">
						<CloseButton
							size={'sm'}
							onClick={handleCancel}
						/>
					</Tooltip>
				</Group>

				<Group
					wrap="nowrap"
					justify="space-between"
					w={'100%'}
				>
					<Group
						wrap="nowrap"
						gap={'xs'}
					>
						<ActionIcon onClick={() => quatityRef.current?.decrement()}>
							<IconMinus size={actionIconSize} />
						</ActionIcon>

						<NumberInput
							handlersRef={quatityRef}
							aria-label="Quantity"
							defaultValue={1}
							min={1}
							max={order.maxQuantity}
							w={41}
							size="xs"
							hideControls
							onChange={handleChange}
						/>

						<ActionIcon onClick={() => quatityRef.current?.increment()}>
							<IconPlus size={actionIconSize} />
						</ActionIcon>
					</Group>

					<Text
						component="div"
						size="sm"
						fw={500}
					>
						<NumberFormatter value={order.price * order.quantity} />
					</Text>
				</Group>
			</Stack>
		</Panel>
	)
}
