import { actionIconSize } from '@/lib/icon-sizes'
import type { Brand } from '@/types'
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

type BrandsUpdateFormActionProps = {
	brand: Brand
}

export default function BrandsUpdateFormAction(
	props: BrandsUpdateFormActionProps,
) {
	const { brand } = props

	const { data, setData, setDefaults, put, processing, errors, reset } =
		useForm({
			id: brand.id,
			name: brand.name,
		})

	const [opened, { open, close }] = useDisclosure(false)

	const handleUpdate: React.FormEventHandler = (e) => {
		e.preventDefault()

		put(route('authorized.brands.update', brand.id), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				close()
				setDefaults()

				notifications.show({
					title: 'Brand Updated',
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
			<Tooltip label="Edit Brand">
				<ActionIcon
					color="yellow"
					onClick={open}
				>
					<IconPencil size={actionIconSize} />
				</ActionIcon>
			</Tooltip>

			<Modal
				title="Edit Brand"
				opened={opened}
				onClose={handleClose}
			>
				<form onSubmit={handleUpdate}>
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
							Update
						</Button>
					</Stack>
				</form>
			</Modal>
		</>
	)
}
