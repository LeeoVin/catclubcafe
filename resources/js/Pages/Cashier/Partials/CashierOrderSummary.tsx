import TextDetail from '@/Components/TextDetail'
import {
	AppShell,
	Center,
	CloseButton,
	Divider,
	Group,
	NumberFormatter,
	ScrollArea,
	Stack,
	Title,
} from '@mantine/core'
import OrderCard from '@/Components/OrderCard'
import { useOrders } from '@/stores/orders'
import { useMobile } from '@/stores/mobile'
import CashierOrderSubmissionFormButton from './CashierOrderSubmissionFormButton'

type CashierOrderSummaryProps = {
	width: string | number
}

export default function CashierOrderSummary(props: CashierOrderSummaryProps) {
	const { width } = props

	const orders = useOrders((state) => state.orders)

	const subTotalAmount = useOrders((state) => state.subTotalAmount)

	const closeAside = useMobile((state) => state.closeAside)

	return (
		<AppShell.Aside w={{ xs: width }}>
			<AppShell.Section
				component={Group}
				justify="space-between"
				aria-labelledby="pending-order-title"
				px={'md'}
				py={'sm'}
			>
				<Title
					order={4}
					id="pending-order-title"
				>
					Order Summary
				</Title>

				<CloseButton
					aria-label="Close order menu"
					hiddenFrom="lg"
					onClick={closeAside}
				/>
			</AppShell.Section>

			<Divider />

			<AppShell.Section
				component={ScrollArea}
				grow
			>
				{orders.length > 0 ? (
					<Stack
						gap={'md'}
						p={'md'}
					>
						{orders.map((pendingOrder, i) => (
							<OrderCard
								key={pendingOrder.id}
								order={pendingOrder}
								index={i}
							/>
						))}
					</Stack>
				) : (
					<Center
						h={'100%'}
						p={'md'}
						fz={'xs'}
						fw={500}
						tt={'uppercase'}
						c={'dimmed'}
					>
						No orders yet
					</Center>
				)}
			</AppShell.Section>

			<Divider />

			<AppShell.Section
				component={Stack}
				gap={'xs'}
				px={'md'}
				py={'sm'}
			>
				<Group justify="space-between">
					<TextDetail
						label="Items"
						value={orders.reduce(
							(prevValue, order) => prevValue + order.quantity,
							0,
						)}
						size="sm"
					/>

					<TextDetail
						label="Total"
						value={<NumberFormatter value={subTotalAmount} />}
						size="sm"
					/>
				</Group>

				<CashierOrderSubmissionFormButton />
			</AppShell.Section>
		</AppShell.Aside>
	)
}
