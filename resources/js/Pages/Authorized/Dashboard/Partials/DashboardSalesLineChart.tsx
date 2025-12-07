import { Stack, Title } from '@mantine/core'
import { LineChart } from '@mantine/charts'
import type { SalesLineChartType } from '../Default'
import Panel from '@/Components/Panel'
import type { PageProps } from '@/types'
import { usePage } from '@inertiajs/react'

type DashboardSalesLineChartProps = {
	sales: SalesLineChartType[]
}

export default function DashboardSalesLineChart(
	props: DashboardSalesLineChartProps,
) {
	const { sales } = props

	const compareFromQuery = usePage<PageProps>().props.compareFromQuery
	const compareToQuery = usePage<PageProps>().props.compareToQuery

	return (
		<Panel
			renderRoot={(props) => (
				<Stack
					{...props}
					component="section"
				/>
			)}
			aria-labelledby="overview-graph-title"
		>
			<Title
				id="overview-graph-title"
				order={2}
				fz={'lg'}
			>
				Sales Overview
			</Title>

			<LineChart
				h={350}
				data={sales}
				dataKey="label"
				series={[
					{ name: 'Sales', color: 'blue' },
					...(!!compareFromQuery && !!compareToQuery
						? [{ name: 'Compare Sales', color: 'orange' }]
						: []),
				]}
				curveType="monotone"
				valueFormatter={(value) =>
					`₱${Intl.NumberFormat('en-US').format(value)}`
				}
				connectNulls
			/>
		</Panel>
	)
}
