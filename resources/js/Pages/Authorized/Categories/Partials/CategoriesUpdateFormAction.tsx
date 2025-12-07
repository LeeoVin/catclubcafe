import { actionIconSize } from '@/lib/icon-sizes'
import type { Category } from '@/types'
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

type CategoriesUpdateFormActionProps = {
	category: Category
}

export default function CategoriesUpdateFormAction(
	props: CategoriesUpdateFormActionProps,
) {
	const { category } = props

	const { data, setData, setDefaults, put, processing, errors, reset } =
		useForm({
			id: category.id,
			name: category.name,
		})

	const [opened, { open, close }] = useDisclosure(false)

	const handleUpdate: React.FormEventHandler = (e) => {
		e.preventDefault()

		put(route('authorized.categories.update', category.id), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				close()
				setDefaults()

				notifications.show({
					title: 'Category Updated',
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
			<Tooltip label="Edit Category">
				<ActionIcon
					color="yellow"
					onClick={open}
				>
					<IconPencil size={actionIconSize} />
				</ActionIcon>
			</Tooltip>

			<Modal
				title="Edit Category"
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
