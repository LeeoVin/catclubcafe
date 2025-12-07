import type { PageProps } from '@/types'
import { router, usePage } from '@inertiajs/react'
import { DatePickerInput, DatesProvider, type DateValue } from '@mantine/dates'

type CompareToQueryInputProps = {
	only?: string[]
	except?: string[]
}

export default function CompareToQueryInput(props: CompareToQueryInputProps) {
	const { only = [], except = [] } = props

	const compareToQuery = usePage<PageProps>().props.compareToQuery
	const pageQuery = usePage<PageProps>().props.pageQuery

	const handleChange = (value: DateValue) => {
		const compareTo = value ? new Date(value).toISOString().split('T')[0] : null

		router.get(
			'',
			{
				compare_to: compareTo,
				...(pageQuery && pageQuery !== '1' ? { page: 1 } : null),
			},
			{
				only: ['compareToQuery', ...only],
				except,
				replace: true,
				preserveScroll: true,
				preserveState: true,
			},
		)
	}

	return (
		<DatesProvider settings={{ timezone: 'UTC' }}>
			<DatePickerInput
				aria-label="Compare To"
				placeholder="Compare To"
				valueFormat="MM/DD/YYYY"
				defaultValue={compareToQuery ? new Date(compareToQuery) : undefined}
				w={150}
				clearable
				popoverProps={{ withinPortal: false }}
				onChange={handleChange}
			/>
		</DatesProvider>
	)
}
