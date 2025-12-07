import { useForm } from '@inertiajs/react'
import type { ComboboxData } from '@mantine/core'
import {
	Button,
	FileInput,
	Modal,
	NumberInput,
	Select,
	Stack,
	TextInput,
} from '@mantine/core'
import { DateInput, type DateValue } from '@mantine/dates'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'

type FormState = {
	user_id: string
	description: string
	amount: string | number
	image: File | null
	date: DateValue
}

type ExpensesCreateFormButtonProps = {
	users: ComboboxData
}

export default function ExpensesCreateFormButton(
	props: ExpensesCreateFormButtonProps,
) {
	const { users } = props

	const { data, setData, post, processing, errors, reset } = useForm<FormState>(
		{
			user_id: '',
			description: '',
			amount: '',
			image: null,
			date: new Date(),
		},
	)

	const [opened, { open, close }] = useDisclosure(false)

	const handleCreate: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('authorized.expenses.store'), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				handleClose()

				notifications.show({
					title: 'Expense Created',
					message: props.message,
					color: 'green',
				})
			},
		})
	}

	const handleClose = () => {
		close()
		reset()
	}

	return (
		<>
			<Button onClick={open}>New Expense</Button>

			<Modal
				title="New Expense"
				opened={opened}
				onClose={handleClose}
			>
				<form onSubmit={handleCreate}>
					<Stack>
						<Stack gap={'sm'}>
							<Select
								label="User"
								data={users}
								value={data.user_id}
								error={errors.user_id}
								data-autofocus
								searchable
								required
								onChange={(value) => setData('user_id', value ?? '')}
							/>

							<TextInput
								label="Description"
								value={data.description}
								error={errors.description}
								autoComplete="on"
								required
								onChange={(e) => setData('description', e.target.value)}
							/>

							<NumberInput
								label="Amount"
								value={data.amount}
								error={errors.amount}
								thousandSeparator
								required
								onChange={(value) => setData('amount', value)}
							/>

							<FileInput
								label="Receipt"
								value={data.image}
								error={errors.image}
								accept="image/jpeg,image/jpg,image/png"
								required
								onChange={(value) => setData('image', value)}
							/>

							<DateInput
								label="Date"
								value={data.date}
								error={errors.date}
								valueFormat="MM/DD/YYYY"
								required
								onChange={(value) => setData('date', value)}
							/>
						</Stack>

						<Button
							type="submit"
							loading={processing}
							fullWidth
						>
							Create
						</Button>
					</Stack>
				</form>
			</Modal>
		</>
	)
}
