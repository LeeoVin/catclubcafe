import type { PageProps } from '@/types'
import { router, usePage } from '@inertiajs/react'
import { Select, type ComboboxData } from '@mantine/core'

export type TypeQuerySelectProps = {
	data: ComboboxData
	only?: string[]
	except?: string[]
}

export default function TypeQuerySelect(props: TypeQuerySelectProps) {
	const { data, only = [], except = [] } = props

	const typeQuery = usePage<PageProps>().props.typeQuery
	const pageQuery = usePage<PageProps>().props.pageQuery

	const handleChange = (type: string | null) => {
		router.reload({
			data: {
				type,
				...(pageQuery && pageQuery !== '1' ? { page: 1 } : null),
			},
			only: ['typeQuery', ...only],
			except,
			replace: true,
		})
	}

	return (
		<Select
			aria-label="Type"
			placeholder="Type"
			data={data}
			defaultValue={typeQuery}
			w={120}
			clearable
			onChange={handleChange}
		/>
	)
}
