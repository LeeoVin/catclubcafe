import { Stack, Title } from '@mantine/core'
import type { Stock } from '@/types'
import { createColumnHelper } from '@tanstack/react-table'
import Panel from '@/Components/Panel'
import SimpleTable from '@/Components/SimpleTable'

const columnHelper = createColumnHelper<Stock>()

const columns = [
	columnHelper.accessor('product.name', {
		header: 'Product',
	}),
	columnHelper.accessor('product.brand.name', {
		header: 'Brand',
	}),
	columnHelper.accessor('product.category.name', {
		header: 'Category',
	}),
	columnHelper.accessor('product.price', {
		header: 'Price',
	}),
	columnHelper.accessor('quantity', {
		header: 'Quantity',
	}),
]

type DashboardLowStocksTableProps = {
	stocks: Stock[]
}

export default function DashboardLowStocksTable(
	props: DashboardLowStocksTableProps,
) {
	const { stocks } = props

	return (
		<Panel
			renderRoot={(props) => (
				<Stack
					{...props}
					component={'section'}
					flex={1}
				/>
			)}
			aria-labelledby="low-stocks-title"
		>
			<Title
				id="low-stocks-title"
				order={2}
				fz={'lg'}
			>
				Low Stocks
			</Title>

			<SimpleTable
				data={stocks}
				columns={columns}
			/>
		</Panel>
	)
}
