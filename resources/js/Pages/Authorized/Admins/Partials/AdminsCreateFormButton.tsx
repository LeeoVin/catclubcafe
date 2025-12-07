import { useForm } from '@inertiajs/react'
import {
	Button,
	Modal,
	Stack,
	TextInput,
	SimpleGrid,
	PasswordInput,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'

export default function AdminsCreateFormButton() {
	const { data, setData, post, processing, errors, reset } = useForm({
		first_name: '',
		last_name: '',
		email: '',
		contact_number: '',
		address: '',
		password: '',
		password_confirmation: '',
	})

	const [opened, { open, close }] = useDisclosure(false)

	const handleCreate: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('authorized.admins.store'), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				handleClose()

				notifications.show({
					title: 'Admin Created',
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
			<Button onClick={open}>New Admin</Button>

			<Modal
				title="New Admin"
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
