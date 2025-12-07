import DataTable from '@/Components/DataTable'
import Panel from '@/Components/Panel'
import type { Category } from '@/types'
import { createColumnHelper } from '@tanstack/react-table'
import CategoriesUpdateFormAction from './CategoriesUpdateFormAction'
import type { DefaultProps } from '../Default'
import SearchQueryInput from '@/Components/SearchQueryInput'

const columnHelper = createColumnHelper<Category>()

const columns = [
	columnHelper.accessor('name', {
		header: 'Name',
	}),
	columnHelper.accessor('createdAt', {
		header: 'Date Created',
	}),
	columnHelper.display({
		id: 'actions',
		cell: (info) => (
			<DataTable.Actions>
				<CategoriesUpdateFormAction category={info.row.original} />
			</DataTable.Actions>
		),
		meta: {
			width: 1,
		},
	}),
]

export type CategoriesTableProps = DefaultProps

export default function CategoriesTable(props: CategoriesTableProps) {
	const { categories } = props

	return (
		<Panel>
			<DataTable
				data={categories}
				columns={columns}
				header={<SearchQueryInput only={['categories']} />}
			/>
		</Panel>
	)
}
