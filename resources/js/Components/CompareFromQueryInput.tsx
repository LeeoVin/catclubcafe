import type { PageProps } from '@/types'
import { router, usePage } from '@inertiajs/react'
import { DatePickerInput, DatesProvider, type DateValue } from '@mantine/dates'

type CompareFromQueryInputProps = {
	only?: string[]
	except?: string[]
}

export default function CompareFromQueryInput(
	props: CompareFromQueryInputProps,
) {
	const { only = [], except = [] } = props

	const compareFromQuery = usePage<PageProps>().props.compareFromQuery
	const pageQuery = usePage<PageProps>().props.pageQuery

	const handleChange = (value: DateValue) => {
		const compareFrom = value
			? new Date(value).toISOString().split('T')[0]
			: null

		router.get(
			'',
			{
				compare_from: compareFrom,
				...(!compareFrom ? { compare_to: null } : null),
				...(pageQuery && pageQuery !== '1' ? { page: 1 } : null),
			},
			{
				only: ['compareFromQuery', 'compareToQuery', ...only],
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
				aria-label="Compare From"
				placeholder="Compare From"
				valueFormat="MM/DD/YYYY"
				defaultValue={compareFromQuery ? new Date(compareFromQuery) : undefined}
				w={150}
				clearable
				popoverProps={{ withinPortal: false }}
				onChange={handleChange}
			/>
		</DatesProvider>
	)
}
