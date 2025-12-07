import { Stack, Title } from '@mantine/core'
import { PieChart, type PieChartCell } from '@mantine/charts'
import Panel from '@/Components/Panel'

type DashboardStockPieChartProps = {
	stocks: PieChartCell[]
}

export default function DashboardStockPieChart(
	props: DashboardStockPieChartProps,
) {
	const { stocks } = props

	return (
		<Panel
			renderRoot={(props) => (
				<Stack
					{...props}
					component="section"
				/>
			)}
			aria-labelledby="stock-overview-graph-title"
		>
			<Title
				id="stock-overview-graph-title"
				order={2}
				fz={'lg'}
			>
				Stocks Overview
			</Title>

			<PieChart
				data={stocks}
				withTooltip
				tooltipDataSource="segment"
				withLabels
				labelsPosition="inside"
				labelsType="percent"
				mx="auto"
				size={220}
			/>
		</Panel>
	)
}
