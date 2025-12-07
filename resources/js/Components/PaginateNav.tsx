import type { PaginateLinksType, PaginateMetaType } from '@/types'
import { router } from '@inertiajs/react'
import { Pagination } from '@mantine/core'

export type PaginateNavProps = {
	links: PaginateLinksType
	meta: PaginateMetaType
	only?: string[]
}

export default function PaginateNav(props: PaginateNavProps) {
	const { links, meta, only } = props

	return (
		<Pagination
			total={meta.last_page}
			ml={'auto'}
			value={meta.current_page}
			onChange={(page) =>
				router.get(
					'',
					{ page },
					{
						only,
						replace: true,
						preserveScroll: true,
						preserveState: true,
					},
				)
			}
			onPreviousPage={() =>
				router.visit(links.prev ?? '', {
					replace: true,
					preserveScroll: true,
					preserveState: true,
				})
			}
			onNextPage={() =>
				router.visit(links.next ?? '', {
					replace: true,
					preserveScroll: true,
					preserveState: true,
				})
			}
		/>
	)
}
