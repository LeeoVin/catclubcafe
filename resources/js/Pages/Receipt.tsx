import SimpleTable from '@/Components/SimpleTable'
import TextDetail from '@/Components/TextDetail'
import type { Order, OrderItem } from '@/types'
import {
	AspectRatio,
	Container,
	Divider,
	Group,
	Image,
	NumberFormatter,
	Paper,
	Stack,
	Text,
	Title,
} from '@mantine/core'
import { createColumnHelper } from '@tanstack/react-table'

const columnHelper = createColumnHelper<OrderItem>()

const columns = [
	columnHelper.accessor('product.name', {
		header: 'Name',
	}),
	columnHelper.accessor('quantity', {
		header: 'Quantity',
	}),
	columnHelper.accessor('price', {
		header: 'Price',
	}),
	columnHelper.accessor(
		(row) => Number(String(row.price).substring(1)) * row.quantity,
		{
			cell: (info) => <NumberFormatter value={info.getValue()} />,
			header: 'Total',
		},
	),
]

export type ReceiptProps = {
	order: Order
}

export default function Receipt(props: ReceiptProps) {
	const { order } = props

	return (
		<Container size={'md'}>
			<Paper
				id="receipt"
				radius={0}
				p={'md'}
			>
				<Stack>
					<AspectRatio
						w={128}
						mx={'auto'}
					>
						<Image src={'/images/Logo.png'} />
					</AspectRatio>

					<Title
						ta={'center'}
						fz={'h2'}
					>
						Cat Club Cafe
					</Title>

					<Divider />

					<Group justify="space-between">
						<Title
							order={2}
							fz={'h3'}
						>
							Receipt
						</Title>

						<TextDetail
							label="Order ID"
							value={order.id}
						/>
					</Group>

					<SimpleTable
						columns={columns}
						data={order.items}
					/>

					<Divider />

					<Group justify="end">
						<TextDetail
							size="xl"
							label="Total amount"
							value={order.payment.totalAmount}
						/>
					</Group>
				</Stack>
			</Paper>
		</Container>
	)
}
