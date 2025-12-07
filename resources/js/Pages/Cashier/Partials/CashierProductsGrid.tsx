import CategoryQuerySelect from '@/Components/CategoryQuerySelect'
import PaginateNav from '@/Components/PaginateNav'
import StockCard from '@/Components/StockCard'
import SearchQueryInput from '@/Components/SearchQueryInput'
import { useOrders } from '@/stores/orders'
import type { Stock } from '@/types'
import { Group, SimpleGrid, Text } from '@mantine/core'
import type { DefaultProps } from '../Default'
import TypeQuerySelect from '@/Components/TypeQuerySelect'

type CashierProductsGridProps = DefaultProps

export default function CashierProductsGrid(props: CashierProductsGridProps) {
	const { stocks, categories } = props

	const addOrder = useOrders((state) => state.addOrder)

	const calculate = useOrders((state) => state.calculate)

	const addToOrder = (item: Stock) => {
		addOrder({
			id: item.id,
			product: item.product,
			price: item.product.srp,
			quantity: 1,
			maxQuantity: item.quantity,
		})

		calculate()
	}

	return (
		<>
			<Group justify="end">
				<TypeQuerySelect
					data={['Hot', 'Cold']}
					only={['stocks']}
				/>

				<CategoryQuerySelect
					data={categories}
					only={['stocks']}
				/>

				<SearchQueryInput only={['stocks']} />
			</Group>

			{stocks.data.length > 0 ? (
				<>
					<SimpleGrid
						type="container"
						cols={{ base: 1, '410px': 2, '640px': 3, '890px': 4, '1024px': 5 }}
					>
						{stocks.data.map((stock) => (
							<StockCard
								key={stock.id}
								stock={stock}
								onClick={() => addToOrder(stock)}
							/>
						))}
					</SimpleGrid>

					<PaginateNav
						links={stocks.links}
						meta={stocks.meta}
					/>
				</>
			) : (
				<Text
					size="xs"
					ta={'center'}
					tt={'uppercase'}
					fw={500}
					c={'dimmed'}
				>
					No Products
				</Text>
			)}
		</>
	)
}
