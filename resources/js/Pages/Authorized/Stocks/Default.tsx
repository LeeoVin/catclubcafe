import { Head } from '@inertiajs/react'
import { Stack, Title, type ComboboxData } from '@mantine/core'
import type { Product, ResourcePaginated } from '@/types'
import StocksTable from './Partials/StocksTable'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'

export type DefaultProps = {
	products: ResourcePaginated<Product[]>
	categories: ComboboxData
}

export default function Default(props: DefaultProps) {
	const { products, categories } = props
	return (
		<>
			<Head title="Stocks" />

			<AuthorizedLayout>
				<Stack
					component={'section'}
					aria-labelledby="stocks-title"
				>
					<header>
						<Title id="stocks-title">Stocks</Title>
					</header>

					<StocksTable
						products={products}
						categories={categories}
					/>
				</Stack>
			</AuthorizedLayout>
		</>
	)
}
