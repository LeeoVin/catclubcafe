import type { PageProps } from '@/types'
import { router, usePage } from '@inertiajs/react'
import { DatePickerInput, DatesProvider, type DateValue } from '@mantine/dates'

type ToQueryInputProps = {
	only?: string[]
	except?: string[]
}

export default function ToQueryInput(props: ToQueryInputProps) {
	const { only = [], except = [] } = props

	const toQuery = usePage<PageProps>().props.toQuery
	const pageQuery = usePage<PageProps>().props.pageQuery

	const handleChange = (value: DateValue) => {
		const to = value ? new Date(value).toISOString().split('T')[0] : null

		router.get(
			'',
			{
				to,
				...(pageQuery && pageQuery !== '1' ? { page: 1 } : null),
			},
			{
				only: ['toQuery', ...only],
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
				aria-label="Date To"
				placeholder="Date To"
				valueFormat="MM/DD/YYYY"
				defaultValue={toQuery ? new Date(toQuery) : undefined}
				w={150}
				clearable
				popoverProps={{ withinPortal: false }}
				onChange={handleChange}
			/>
		</DatesProvider>
	)
}
