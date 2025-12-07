import Layout from '@/Layouts/Layout'
import StoreGrid from './Partials/StoreGrid'
import type { ResourcePaginated, Stock } from '@/types'
import type { ComboboxData } from '@mantine/core'

export type DefaultProps = {
	stocks: ResourcePaginated<Stock[]>
	categories: ComboboxData
}

export default function Default(props: DefaultProps) {
	const { stocks, categories } = props

	return (
		<Layout>
			<StoreGrid
				stocks={stocks}
				categories={categories}
			/>
		</Layout>
	)
}
