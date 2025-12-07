import { Head } from '@inertiajs/react'
import { Stack, Title } from '@mantine/core'
import type { Order, ResourcePaginated } from '@/types'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'
import OrdersTable from '@/Pages/Orders/Partials/OrdersTable'

export type DefaultProps = {
	orders: ResourcePaginated<Order[]>
}

export default function Default(props: DefaultProps) {
	const { orders } = props
	return (
		<>
			<Head title="Orders" />

			<AuthorizedLayout>
				<Stack
					component={'section'}
					aria-labelledby="orders-title"
				>
					<header>
						<Title id="orders-title">Orders</Title>
					</header>

					<OrdersTable orders={orders} />
				</Stack>
			</AuthorizedLayout>
		</>
	)
}
