import { actionIconSize } from '@/lib/icon-sizes'
import type { Supplier } from '@/types'
import { useForm } from '@inertiajs/react'
import {
	ActionIcon,
	Button,
	Modal,
	Stack,
	TextInput,
	Tooltip,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'
import { IconPencil } from '@tabler/icons-react'

type SuppliersUpdateFormActionProps = {
	supplier: Supplier
}

export default function SuppliersUpdateFormAction(
	props: SuppliersUpdateFormActionProps,
) {
	const { supplier } = props

	const { data, setData, setDefaults, put, processing, errors, reset } =
		useForm({
			id: supplier.id,
			name: supplier.name,
			email: supplier.email,
			contact_number: supplier.contactNumber,
			address: supplier.address,
		})

	const [opened, { open, close }] = useDisclosure(false)

	const handleUpdate: React.FormEventHandler = (e) => {
		e.preventDefault()

		put(route('authorized.suppliers.update', supplier.id), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				close()
				setDefaults()

				notifications.show({
					title: 'Supplier Updated',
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
			<Tooltip label="Edit Supplier">
				<ActionIcon
					color="yellow"
					onClick={open}
				>
					<IconPencil size={actionIconSize} />
				</ActionIcon>
			</Tooltip>

			<Modal
				title="Edit Supplier"
				opened={opened}
				onClose={handleClose}
			>
				<form onSubmit={handleUpdate}>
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
							Update
						</Button>
					</Stack>
				</form>
			</Modal>
		</>
	)
}
