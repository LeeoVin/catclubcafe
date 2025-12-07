import { Head } from '@inertiajs/react'
import { Group, Stack, Title } from '@mantine/core'
import EmployeesTable from './Partials/EmployeesTable'
import type { ResourcePaginated, User } from '@/types'
import EmployeeCreateFormButton from './Partials/EmployeeCreateFormButton'
import AuthorizedLayout from '@/Layouts/AuthorizedLayout'

export type DefaultProps = {
	employees: ResourcePaginated<User[]>
}

export default function Default(props: DefaultProps) {
	const { employees } = props

	return (
		<>
			<Head title="Employees" />

			<AuthorizedLayout>
				<Stack
					component={'section'}
					aria-labelledby="employees-title"
				>
					<header>
						<Title id="employees-title">Employees</Title>
					</header>

					<Group>
						<EmployeeCreateFormButton />
					</Group>

					<EmployeesTable employees={employees} />
				</Stack>
			</AuthorizedLayout>
		</>
	)
}
