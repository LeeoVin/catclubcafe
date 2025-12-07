import { Head } from '@inertiajs/react'
import { Group, Stack, Title } from '@mantine/core'
import type { Brand, ResourcePaginated } from '@/types'
import BrandsTable from './Partials/BrandsTable'
import BrandsCreateFormButton from './Partials/BrandsCreateFormButton'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'

export type DefaultProps = {
	brands: ResourcePaginated<Brand[]>
}

export default function Default(props: DefaultProps) {
	const { brands } = props

	return (
		<>
			<Head title="Brands" />

			<AuthorizedLayout>
				<Stack
					component={'section'}
					aria-labelledby="brands-title"
				>
					<header>
						<Title id="brands-title">Brands</Title>
					</header>

					<Group>
						<BrandsCreateFormButton />
					</Group>

					<BrandsTable brands={brands} />
				</Stack>
			</AuthorizedLayout>
		</>
	)
}
