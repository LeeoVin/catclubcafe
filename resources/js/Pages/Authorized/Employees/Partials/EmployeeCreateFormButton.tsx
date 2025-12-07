import { useForm } from '@inertiajs/react'
import {
	Button,
	Modal,
	Stack,
	TextInput,
	SimpleGrid,
	MultiSelect,
	PasswordInput,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'

interface FormState {
	first_name: string
	last_name: string
	email: string
	contact_number: string
	address: string
	roles: string[]
	password: string
	password_confirmation: string
}

export default function EmployeeCreateFormButton() {
	const { data, setData, post, processing, errors, reset } = useForm<FormState>(
		{
			first_name: '',
			last_name: '',
			email: '',
			contact_number: '',
			address: '',
			roles: [],
			password: '',
			password_confirmation: '',
		},
	)

	const [opened, { open, close }] = useDisclosure(false)

	const handleCreate: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('authorized.employees.store'), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				handleClose()

				notifications.show({
					title: 'Employee Created',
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
			<Button onClick={open}>New Employee</Button>

			<Modal
				title="New Employee"
				opened={opened}
				onClose={handleClose}
			>
				<form onSubmit={handleCreate}>
					<Stack>
						<Stack gap={'sm'}>
							<SimpleGrid cols={2}>
								<TextInput
									label="First Name"
									value={data.first_name}
									error={errors.first_name}
									data-autofocus
									autoComplete="given-name"
									required
									onChange={(e) => setData('first_name', e.target.value)}
								/>

								<TextInput
									label="Last Name"
									value={data.last_name}
									error={errors.last_name}
									autoComplete="family-name"
									required
									onChange={(e) => setData('last_name', e.target.value)}
								/>
							</SimpleGrid>

							<TextInput
								label="Email"
								value={data.email}
								error={errors.email}
								autoComplete="username"
								required
								onChange={(e) => setData('email', e.target.value)}
							/>

							<TextInput
								label="Contact Number"
								value={data.contact_number}
								error={errors.contact_number}
								autoComplete="tel"
								required
								onChange={(e) => setData('contact_number', e.target.value)}
							/>

							<TextInput
								label="Address"
								value={data.address}
								error={errors.address}
								autoComplete="address-line1"
								required
								onChange={(e) => setData('address', e.target.value)}
							/>

							<MultiSelect
								label="Roles"
								data={[
									{ label: 'Accounting', value: 'accounting' },
									{ label: 'Marketing', value: 'marketing' },
									{ label: 'Barista', value: 'barista' },
								]}
								value={data.roles}
								error={errors.roles}
								required
								onChange={(e) => setData('roles', e)}
							/>

							<SimpleGrid cols={2}>
								<PasswordInput
									label="Password"
									value={data.password}
									error={errors.password}
									required
									onChange={(e) => setData('password', e.target.value)}
								/>

								<PasswordInput
									label="Confirm Password"
									value={data.password_confirmation}
									error={errors.password_confirmation}
									required
									onChange={(e) =>
										setData('password_confirmation', e.target.value)
									}
								/>
							</SimpleGrid>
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
