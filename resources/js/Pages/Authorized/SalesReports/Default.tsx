import type { Payment, ResourcePaginated } from '@/types'
import { Button, SimpleGrid, Stack, Title, useMatches } from '@mantine/core'
import SalesReportsTable from './Partials/SalesReportsTable'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'
import { utils, writeFileXLSX } from 'xlsx'
import { useCallback } from 'react'
import StatusCard from '@/Components/StatusCard'
import { IconCashRegister } from '@tabler/icons-react'

type DefaultProps = {
	sales: ResourcePaginated<Payment[]>
	salesReports: Payment[]
	totalSales: number
}

export default function Default(props: DefaultProps) {
	const { sales, salesReports, totalSales } = props

	const column = useMatches({
		base: 1,
		xs: 2,
		md: 3,
	})

	const handleExport = useCallback(() => {
		const ws = utils.json_to_sheet(salesReports)
		const wb = utils.book_new()
		utils.book_append_sheet(wb, ws, 'Data')
		writeFileXLSX(wb, 'CatClubCafe_SalesReports.xlsx')
	}, [salesReports])

	return (
		<AuthorizedLayout>
			<Stack
				component={'section'}
				aria-labelledby="sales-reports-title"
			>
				<header>
					<Title id="sales-reports-title">Sales Reports</Title>
				</header>

				<SimpleGrid cols={{ base: 1, xs: 2, md: 3 }}>
					<StatusCard
						label="Total Sales"
						value={totalSales}
						icon={<IconCashRegister size={42} />}
						iconColor="blue"
					/>

					<Button
						color="green"
						ml={'auto'}
						mt={'auto'}
						style={{ gridColumn: column }}
						onClick={handleExport}
					>
						Export
					</Button>
				</SimpleGrid>

				<SalesReportsTable sales={sales} />
			</Stack>
		</AuthorizedLayout>
	)
}
