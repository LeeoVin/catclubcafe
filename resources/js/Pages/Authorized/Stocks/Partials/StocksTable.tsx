import DataTable from '@/Components/DataTable'
import Panel from '@/Components/Panel'
import type { Product } from '@/types'
import { createColumnHelper } from '@tanstack/react-table'
import StocksInFormAction from './StocksInFormAction'
import StocksOutFormAction from './StocksOutFormAction'
import { Text } from '@mantine/core'
import type { DefaultProps } from '../Default'
import CategoryQuerySelect from '@/Components/CategoryQuerySelect'
import SearchQueryInput from '@/Components/SearchQueryInput'

const columnHelper = createColumnHelper<Product>()

type StocksTableProps = DefaultProps

export default function StocksTable(props: StocksTableProps) {
	const { products, categories } = props

	const columns = [
		columnHelper.accessor('name', {
			header: 'Product',
		}),
		columnHelper.accessor('brand.name', {
			header: 'Brand',
		}),
		columnHelper.accessor('category.name', {
			header: 'Category',
		}),
		columnHelper.accessor((row) => row.stock?.quantity ?? 0, {
			id: 'quantity',
			cell: (info) => (
				<Text
					component="span"
					size="sm"
					c={info.getValue() > 10 ? "var('--text-color')" : 'red'}
				>
					{info.getValue()}
				</Text>
			),
			header: 'Quantity',
		}),
		columnHelper.accessor('price', {
			header: 'Price',
		}),
		columnHelper.display({
			id: 'actions',
			cell: (info) => (
				<DataTable.Actions key={info.cell.id}>
					<StocksInFormAction
						product={info.row.original}
						remaining={info.row.original.stock?.quantity ?? 0}
					/>

					{info.row.original.stock && (
						<StocksOutFormAction
							product={info.row.original}
							remaining={info.row.original.stock.quantity}
						/>
					)}
				</DataTable.Actions>
			),
			meta: {
				width: 1,
			},
		}),
	]

	return (
		<Panel>
			<DataTable
				data={products}
				columns={columns}
				header={
					<>
						<CategoryQuerySelect data={categories} />
						<SearchQueryInput />
					</>
				}
			/>
		</Panel>
	)
}
