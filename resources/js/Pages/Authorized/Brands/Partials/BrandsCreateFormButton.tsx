import { useForm } from '@inertiajs/react'
import { Button, Modal, Stack, TextInput } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'

export default function BrandsCreateFormButton() {
	const { data, setData, post, processing, errors, reset } = useForm({
		name: '',
	})

	const [opened, { open, close }] = useDisclosure(false)

	const handleCreate: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('authorized.brands.store'), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				handleClose()

				notifications.show({
					title: 'Brand Created',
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
			<Button onClick={open}>New Brand</Button>

			<Modal
				title="New Brand"
				opened={opened}
				onClose={handleClose}
			>
				<form onSubmit={handleCreate}>
					<Stack>
						<TextInput
							label="Name"
							value={data.name}
							error={errors.name}
							data-autofocus
							required
							onChange={(e) => setData('name', e.target.value)}
						/>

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
