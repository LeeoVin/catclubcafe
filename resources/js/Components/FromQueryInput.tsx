import type { PageProps } from '@/types'
import { router, usePage } from '@inertiajs/react'
import { DatePickerInput, DatesProvider, type DateValue } from '@mantine/dates'

type FromQueryInputProps = {
	name?: string
	only?: string[]
	except?: string[]
}

export default function FromQueryInput(props: FromQueryInputProps) {
	const { name = 'from', only = [], except = [] } = props

	const fromQuery = usePage<PageProps>().props.fromQuery
	const pageQuery = usePage<PageProps>().props.pageQuery

	const handleChange = (value: DateValue) => {
		const from = value ? new Date(value).toISOString().split('T')[0] : null

		router.get(
			'',
			{
				from,
				...(!from ? { to: null } : null),
				...(pageQuery && pageQuery !== '1' ? { page: 1 } : null),
			},
			{
				only: ['fromQuery', 'toQuery', ...only],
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
				aria-label="From"
				placeholder="From"
				valueFormat="MM/DD/YYYY"
				defaultValue={fromQuery ? new Date(fromQuery) : undefined}
				w={150}
				clearable
				popoverProps={{ withinPortal: false }}
				onChange={handleChange}
			/>
		</DatesProvider>
	)
}
