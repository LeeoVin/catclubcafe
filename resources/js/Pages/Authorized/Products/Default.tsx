import { Head } from '@inertiajs/react'
import { Group, Stack, Title, type ComboboxData } from '@mantine/core'
import ProductsTable from './Partials/ProductsTable'
import type { Product, ResourcePaginated } from '@/types'
import ProductsCreateFormButton from './Partials/ProductsCreateFormButton'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'

export type ProductSelectOptionsType = {
	suppliers: ComboboxData
	categories: ComboboxData
	brands: ComboboxData
}

export type DefaultProps = {
	products: ResourcePaginated<Product[]>
	selectOptions: ProductSelectOptionsType
	categories: ComboboxData
}

export default function Default(props: DefaultProps) {
	const { products, selectOptions, categories } = props

	return (
		<>
			<Head title="Products" />

			<AuthorizedLayout>
				<Stack
					component={'section'}
					aria-labelledby="products-title"
				>
					<header>
						<Title id="products-title">Products</Title>
					</header>

					<Group>
						<ProductsCreateFormButton selectOptions={selectOptions} />
					</Group>

					<ProductsTable
						products={products}
						selectOptions={selectOptions}
						categories={categories}
					/>
				</Stack>
			</AuthorizedLayout>
		</>
	)
}
