import type { PageProps } from '@/types'
import { router, usePage } from '@inertiajs/react'
import { Select, type ComboboxData } from '@mantine/core'

export type CategoryQuerySelectProps = {
	data: ComboboxData
	only?: string[]
	except?: string[]
}

export default function CategoryQuerySelect(props: CategoryQuerySelectProps) {
	const { data, only = [], except = [] } = props

	const categoryQuery = usePage<PageProps>().props.categoryQuery
	const pageQuery = usePage<PageProps>().props.pageQuery

	const handleChange = (category: string | null) => {
		router.reload({
			data: {
				category,
				...(pageQuery && pageQuery !== '1' ? { page: 1 } : null),
			},
			only: ['categoryQuery', ...only],
			except,
			replace: true,
		})
	}

	return (
		<Select
			aria-label="Category"
			placeholder="Category"
			data={data}
			defaultValue={categoryQuery}
			w={184}
			clearable
			onChange={handleChange}
		/>
	)
}
