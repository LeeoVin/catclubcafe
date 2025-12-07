import { useForm } from '@inertiajs/react'
import { Button, Modal, Stack, TextInput } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'

export default function SuppliersCreateFormButton() {
	const { data, setData, post, processing, errors, reset } = useForm({
		name: '',
		email: '',
		contact_number: '',
		address: '',
	})

	const [opened, { open, close }] = useDisclosure(false)

	const handleCreate: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('authorized.suppliers.store'), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				handleClose()

				notifications.show({
					title: 'Supplier Created',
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
			<Button onClick={open}>New Supplier</Button>

			<Modal
				title="New Supplier"
				opened={opened}
				onClose={handleClose}
			>
				<form onSubmit={handleCreate}>
					<Stack>
						<Stack gap={'sm'}>
							<TextInput
								label="Name"
								value={data.name}
								error={errors.name}
								data-autofocus
								autoComplete="name"
								required
								onChange={(e) => setData('name', e.target.value)}
							/>

							<TextInput
								label="Email"
								value={data.email}
								error={errors.email}
								autoComplete="email"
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
