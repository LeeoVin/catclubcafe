import DataTable from '@/Components/DataTable'
import Panel from '@/Components/Panel'
import type { Brand } from '@/types'
import { createColumnHelper } from '@tanstack/react-table'
import BrandsUpdateFormAction from './BrandsUpdateFormAction'
import type { DefaultProps } from '../Default'
import SearchQueryInput from '@/Components/SearchQueryInput'

const columnHelper = createColumnHelper<Brand>()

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
				<BrandsUpdateFormAction brand={info.row.original} />
			</DataTable.Actions>
		),
		meta: {
			width: 1,
		},
	}),
]

export type AdminBrandsTableProps = DefaultProps

export default function BrandsTable(props: AdminBrandsTableProps) {
	const { brands } = props

	return (
		<Panel>
			<DataTable
				data={brands}
				columns={columns}
				header={<SearchQueryInput only={['brands']} />}
			/>
		</Panel>
	)
}
