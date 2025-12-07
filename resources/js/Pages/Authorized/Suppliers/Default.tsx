import { Head } from '@inertiajs/react'
import { Group, Stack, Title } from '@mantine/core'
import SuppliersTable from './Partials/SuppliersTable'
import type { ResourcePaginated, Supplier } from '@/types'
import SuppliersCreateFormButton from './Partials/SuppliersCreateFormButton'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'

export type DefaultProps = {
	suppliers: ResourcePaginated<Supplier[]>
}

export default function Default(props: DefaultProps) {
	const { suppliers } = props

	return (
		<>
			<Head title="Suppliers" />

			<AuthorizedLayout>
				<Stack
					component={'section'}
					aria-labelledby="suppliers-title"
				>
					<header>
						<Title id="suppliers-title">Suppliers</Title>
					</header>

					<Group>
						<SuppliersCreateFormButton />
					</Group>

					<SuppliersTable suppliers={suppliers} />
				</Stack>
			</AuthorizedLayout>
		</>
	)
}
