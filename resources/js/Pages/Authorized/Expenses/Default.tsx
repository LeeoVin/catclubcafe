import AuthorizedLayout from '@/Layouts/AuthorizedLayout'
import type { Expense, ResourcePaginated } from '@/types'
import { Group, Stack, Title, type ComboboxData } from '@mantine/core'
import ExpensesTable from './Partials/ExpensesTable'
import ExpensesCreateFormButton from './Partials/ExpensesCreateFormButton'

export type DefaultProps = {
	expenses: ResourcePaginated<Expense[]>
	users: ComboboxData
}

export default function Default(props: DefaultProps) {
	const { expenses, users } = props

	return (
		<AuthorizedLayout>
			<Stack
				component={'section'}
				aria-labelledby="expenses-title"
			>
				<header>
					<Title id="expenses-title">Expenses</Title>
				</header>

				<Group>
					<ExpensesCreateFormButton users={users} />
				</Group>

				<ExpensesTable expenses={expenses} />
			</Stack>
		</AuthorizedLayout>
	)
}
