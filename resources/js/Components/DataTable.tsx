import { Group, Stack, Table, Text } from '@mantine/core'
import { IconArrowDown, IconArrowUp } from '@tabler/icons-react'
import {
	flexRender,
	getCoreRowModel,
	getSortedRowModel,
	useReactTable,
	type ColumnDef,
	type SortingState,
} from '@tanstack/react-table'
import { useState } from 'react'
import type { ResourcePaginated } from '@/types'
import PaginateNav from './PaginateNav'

export type DataTableProps<T extends object> = {
	data: ResourcePaginated<T[]>
	columns: ColumnDef<T, any>[]
	header?: React.ReactNode
	height?: number | string
}

export default function DataTable<T extends object>(props: DataTableProps<T>) {
	const { data, columns, header = null, height = 'auto' } = props

	const [sorting, setSorting] = useState<SortingState>([])

	const { getHeaderGroups, getRowModel } = useReactTable({
		data: data.data,
		columns,
		state: {
			sorting,
		},
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		onSortingChange: setSorting,
	})

	return (
		<Stack gap={'md'}>
			{header && <Group justify="end">{header}</Group>}

			<Table.ScrollContainer
				minWidth={'auto'}
				h={height}
			>
				<Table>
					<Table.Thead>
						{getHeaderGroups().map((headerGroup) => (
							<Table.Tr key={headerGroup.id}>
								{headerGroup.headers.map((header) => (
									<Table.Th
										key={header.id}
										w={header.column.columnDef.meta?.width}
									>
										{!header.isPlaceholder && (
											<Group
												wrap="nowrap"
												gap={8}
												sx={{
													cursor: header.column.getCanSort()
														? 'pointer'
														: undefined,
													userSelect: header.column.getCanSort()
														? 'none'
														: undefined,
												}}
												onClick={header.column.getToggleSortingHandler()}
											>
												{flexRender(
													header.column.columnDef.header,
													header.getContext(),
												)}

												{header.column.getCanSort() &&
												header.column.getIsSorted() ? (
													header.column.getIsSorted() === 'asc' ? (
														<IconArrowUp size={14} />
													) : (
														<IconArrowDown size={14} />
													)
												) : null}
											</Group>
										)}
									</Table.Th>
								))}
							</Table.Tr>
						))}
					</Table.Thead>

					<Table.Tbody>
						{getRowModel().rows.map((row) => (
							<Table.Tr key={row.id}>
								{row.getVisibleCells().map((cell) => (
									<Table.Td
										key={cell.id}
										sx={{
											whiteSpace: cell.column.columnDef.meta?.wrap
												? undefined
												: 'nowrap',
										}}
									>
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</Table.Td>
								))}
							</Table.Tr>
						))}
					</Table.Tbody>
				</Table>
			</Table.ScrollContainer>

			{data.data.length <= 0 && (
				<Text
					size="xs"
					fw={500}
					tt={'uppercase'}
					ta={'center'}
					c={'dimmed'}
				>
					No data
				</Text>
			)}

			{data.meta.last_page > 1 && (
				<Group justify="space-between">
					<Text size="xs">
						Page {data.meta.current_page} of {data.meta.last_page}
					</Text>

					<PaginateNav
						links={data.links}
						meta={data.meta}
					/>
				</Group>
			)}
		</Stack>
	)
}

function Actions(props: React.PropsWithChildren) {
	const { children } = props

	return (
		<Group
			wrap="nowrap"
			gap={4}
		>
			{children}
		</Group>
	)
}

DataTable.Actions = Actions
