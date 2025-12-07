import Layout from '@/Layouts/Layout'
import type { Order, ResourcePaginated } from '@/types'
import { Button, Group, Stack, Title } from '@mantine/core'
import OrdersTable from './Partials/OrdersTable'
import { Link } from '@inertiajs/react'
import { actionIconSize } from '@/lib/icon-sizes'
import { IconArrowLeft } from '@tabler/icons-react'

export type DefaultProps = {
	orders: ResourcePaginated<Order[]>
}

export default function Default(props: DefaultProps) {
	const { orders } = props

	return (
		<Layout>
			<Stack
				component={'section'}
				aria-labelledby="orders-title"
			>
				<Group
					component={'header'}
					justify="space-between"
				>
					<Title id="orders-title">Orders</Title>

					<Button
						component={Link}
						variant="light"
						href={route('cashier')}
						leftSection={<IconArrowLeft size={actionIconSize} />}
					>
						Back to Cashier
					</Button>
				</Group>

				<OrdersTable
					orders={orders}
					noAvoid
				/>
			</Stack>
		</Layout>
	)
}
