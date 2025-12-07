import DataTable from '@/Components/DataTable'
import Panel from '@/Components/Panel'
import type { Product } from '@/types'
import { createColumnHelper } from '@tanstack/react-table'
import ProductsUpdateFormAction from './ProductsUpdateFormAction'
import type { DefaultProps, ProductSelectOptionsType } from '../Default'
import { Anchor, Badge } from '@mantine/core'
import { Link } from '@inertiajs/react'
import CategoryQuerySelect from '@/Components/CategoryQuerySelect'
import SearchQueryInput from '@/Components/SearchQueryInput'
import ProductsSetAsActiveAction from './ProductsSetAsActiveAction'
import ProductsSetAsInactiveAction from './ProductsSetAsInactiveAction'
import TypeQuerySelect from '@/Components/TypeQuerySelect'

const columnHelper = createColumnHelper<Product>()

const columns = (selectOptions: ProductSelectOptionsType) => [
	columnHelper.accessor('name', {
		cell: (info) => (
			<Anchor
				component={Link}
				href={route('authorized.products.show', info.row.original.id)}
				size="sm"
			>
				{info.getValue()}
			</Anchor>
		),
		header: 'Name',
	}),
	columnHelper.accessor('brand.name', {
		header: 'Brand',
	}),
	columnHelper.accessor('type', {
		cell: (info) => (
			<Badge
				color={info.getValue() === 'hot' ? 'red' : 'blue'}
				size="sm"
			>
				{info.getValue()}
			</Badge>
		),
		header: 'Type',
	}),
	columnHelper.accessor('category.name', {
		header: 'Category',
	}),
	columnHelper.accessor('price', {
		header: 'Price',
	}),
	columnHelper.accessor('off', {
		header: 'Off (%)',
	}),
	columnHelper.accessor('createdAt', {
		header: 'Date Created',
	}),
	columnHelper.display({
		id: 'actions',
		cell: (info) => (
			<DataTable.Actions>
				<ProductsUpdateFormAction
					product={info.row.original}
					selectOptions={selectOptions}
				/>

				{info.row.original.isActive ? (
					<ProductsSetAsInactiveAction product={info.row.original} />
				) : (
					<ProductsSetAsActiveAction product={info.row.original} />
				)}
			</DataTable.Actions>
		),
		meta: {
			width: 1,
		},
	}),
]

type ProductsTableProps = DefaultProps

export default function ProductsTable(props: ProductsTableProps) {
	const { products, selectOptions, categories } = props

	return (
		<Panel>
			<DataTable
				data={products}
				columns={columns(selectOptions)}
				header={
					<>
						<TypeQuerySelect
							data={['Hot', 'Cold']}
							only={['products']}
						/>

						<CategoryQuerySelect
							data={categories}
							only={['products']}
						/>
						<SearchQueryInput only={['products']} />
					</>
				}
			/>
		</Panel>
	)
}
