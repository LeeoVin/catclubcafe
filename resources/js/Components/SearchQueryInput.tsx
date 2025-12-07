import type { PageProps } from '@/types'
import { router, usePage } from '@inertiajs/react'
import { TextInput } from '@mantine/core'
import { useDebouncedCallback } from '@mantine/hooks'

type SearchQueryProps = {
	only?: string[]
	except?: string[]
}

export default function SearchQueryInput(props: SearchQueryProps) {
	const { only = [], except = [] } = props

	const searchQuery = usePage<PageProps>().props.searchQuery
	const pageQuery = usePage<PageProps>().props.pageQuery

	const handleChange = useDebouncedCallback<
		React.ChangeEventHandler<HTMLInputElement>
	>((e) => {
		const search = e.target.value

		router.reload({
			data: {
				search,
				...(pageQuery && pageQuery !== '1' ? { page: 1 } : null),
			},
			only: ['searchQuery', ...only],
			except,
			replace: true,
		})
	}, 500)

	return (
		<TextInput
			type="search"
			aria-label="Search"
			placeholder="Search"
			defaultValue={searchQuery ?? ''}
			onChange={handleChange}
		/>
	)
}
