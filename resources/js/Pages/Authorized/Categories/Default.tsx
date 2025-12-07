import { Head } from '@inertiajs/react'
import { Group, Stack, Title } from '@mantine/core'
import CategoriesTable from './Partials/CategoriesTable'
import type { Category, ResourcePaginated } from '@/types'
import CategoriesCreateFormButton from './Partials/CategoriesCreateFormButton'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'

export type DefaultProps = {
	categories: ResourcePaginated<Category[]>
}

export default function Default(props: DefaultProps) {
	const { categories } = props

	return (
		<>
			<Head title="Categories" />

			<AuthorizedLayout>
				<Stack
					component={'section'}
					aria-labelledby="categories-title"
				>
					<header>
						<Title id="categories-title">Categories</Title>
					</header>

					<Group>
						<CategoriesCreateFormButton />
					</Group>

					<CategoriesTable categories={categories} />
				</Stack>
			</AuthorizedLayout>
		</>
	)
}
