import TextDetail from '@/Components/TextDetail'
import { actionIconSize } from '@/lib/icon-sizes'
import type { Product } from '@/types'
import { useForm } from '@inertiajs/react'
import {
	ActionIcon,
	Button,
	Divider,
	Modal,
	NumberInput,
	Stack,
	Tooltip,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'
import { IconStackPush } from '@tabler/icons-react'

type FormState = {
	quantity: number | string
}

type StocksInFormActionProps = {
	product: Product
	remaining?: number
}

export default function StocksInFormAction(props: StocksInFormActionProps) {
	const { product, remaining } = props

	const { data, setData, post, processing, errors, reset } = useForm<FormState>(
		{
			quantity: '',
		},
	)

	const [opened, { open, close }] = useDisclosure(false)

	const handleUpdate: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('authorized.stocks.in', product.id), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				handleClose()

				notifications.show({
					title: 'Stocked In',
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
			<Tooltip label="Stock In">
				<ActionIcon
					color="green"
					onClick={open}
				>
					<IconStackPush size={actionIconSize} />
				</ActionIcon>
			</Tooltip>

			<Modal
				title="Stock In"
				opened={opened}
				onClose={handleClose}
			>
				<Stack gap={'md'}>
					<form onSubmit={handleUpdate}>
						<Stack>
							<NumberInput
								label="Quantity"
								value={data.quantity}
								error={errors.quantity}
								data-autofocus
								required
								onChange={(e) => setData('quantity', Number(e))}
							/>

							<Button
								type="submit"
								loading={processing}
								fullWidth
							>
								Submit
							</Button>
						</Stack>
					</form>

					<Divider />

					<TextDetail
						label="Remaining"
						value={remaining ?? 0}
					/>
				</Stack>
			</Modal>
		</>
	)
}
