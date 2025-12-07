import SimpleTable from '@/Components/SimpleTable'
import { actionIconSize } from '@/lib/icon-sizes'
import type { Order, OrderItem } from '@/types'
import {
	ActionIcon,
	Group,
	Modal,
	NumberFormatter,
	Text,
	Tooltip,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { IconList } from '@tabler/icons-react'
import { createColumnHelper } from '@tanstack/react-table'

const columnHelper = createColumnHelper<OrderItem>()

const columns = [
	columnHelper.accessor('product.name', {
		header: 'Product',
	}),
	columnHelper.accessor('price', {
		header: 'Price',
	}),
	columnHelper.accessor('quantity', {
		header: 'Quantity',
	}),
	columnHelper.accessor(
		(row) => Number(String(row.price).substring(1)) * row.quantity,
		{
			cell: (info) => <NumberFormatter value={info.getValue()} />,
			header: 'Amount',
		},
	),
]

export type OrderItemsTableActionProps = {
	order: Order
}

export default function OrderItemsTableAction(
	props: OrderItemsTableActionProps,
) {
	const { order } = props

	const [opened, { open, close }] = useDisclosure(false)

	return (
		<>
			<Tooltip label="View Order Items">
				<ActionIcon onClick={open}>
					<IconList size={actionIconSize} />
				</ActionIcon>
			</Tooltip>

			<Modal
				title="Order Items"
				size={'xl'}
				opened={opened}
				onClose={close}
			>
				<SimpleTable
					data={order.items}
					columns={columns}
				/>

				<Group justify="end">
					<Text>
						<Text
							component="span"
							size="sm"
						>
							Subtotal amount:
						</Text>{' '}
						<Text
							component="span"
							size="lg"
						>
							{order.payment.subTotalAmount}
						</Text>
					</Text>
				</Group>
			</Modal>
		</>
	)
}
