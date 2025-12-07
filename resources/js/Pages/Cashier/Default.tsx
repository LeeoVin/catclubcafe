import type { ResourcePaginated, Stock } from '@/types'
import CashierProductsGrid from './Partials/CashierProductsGrid'
import {
	Burger,
	Button,
	Group,
	Stack,
	Title,
	Tooltip,
	type ComboboxData,
} from '@mantine/core'
import Layout from '@/Layouts/Layout'
import { Link } from '@inertiajs/react'
import CashierOrderSummary from './Partials/CashierOrderSummary'
import { useMobile } from '@/stores/mobile'
import { IconShoppingCart } from '@tabler/icons-react'
import { actionIconSize } from '@/lib/icon-sizes'

const asideWidth = 425

export type DefaultProps = {
	stocks: ResourcePaginated<Stock[]>
	categories: ComboboxData
}

export default function Default(props: DefaultProps) {
	const { stocks, categories } = props

	const isAsideOpened = useMobile((state) => state.isAsideOpened)
	const openAside = useMobile((state) => state.openAside)

	return (
		<Layout
			aside={<CashierOrderSummary width={asideWidth} />}
			asideConfig={{
				width: asideWidth,
				breakpoint: 'lg',
				collapsed: { mobile: !isAsideOpened },
			}}
		>
			<Stack
				component={'section'}
				aria-labelledby="cashier-title"
			>
				<Group
					component={'header'}
					justify="space-between"
				>
					<Title id="cashier-title">Products</Title>

					<Group>
						<Button
							component={Link}
							href={route('orders.index')}
							variant="light"
							leftSection={<IconShoppingCart size={actionIconSize} />}
						>
							Orders
						</Button>

						<Tooltip label="Order Summary">
							<Burger
								aria-label="Open order menu"
								opened={isAsideOpened}
								hiddenFrom="lg"
								onClick={openAside}
							/>
						</Tooltip>
					</Group>
				</Group>

				<CashierProductsGrid
					stocks={stocks}
					categories={categories}
				/>
			</Stack>
		</Layout>
	)
}
