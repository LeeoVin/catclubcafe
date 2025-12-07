import { Head } from '@inertiajs/react'
import { Group, Stack, Title } from '@mantine/core'
import AdminsTable from './Partials/AdminsTable'
import type { ResourcePaginated, User } from '@/types'
import AdminsCreateFormButton from './Partials/AdminsCreateFormButton'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'

export type DefaultProps = {
	admins: ResourcePaginated<User[]>
}

export default function Default(props: DefaultProps) {
	const { admins } = props
	return (
		<>
			<Head title="Admins" />

			<AuthorizedLayout>
				<Stack
					component={'section'}
					aria-labelledby="admins-title"
				>
					<header>
						<Title id="admins-title">Admins</Title>
					</header>

					<Group>
						<AdminsCreateFormButton />
					</Group>

					<AdminsTable admins={admins} />
				</Stack>
			</AuthorizedLayout>
		</>
	)
}
