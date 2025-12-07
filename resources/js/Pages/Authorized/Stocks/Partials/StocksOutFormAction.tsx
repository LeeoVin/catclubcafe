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
import { IconStackPop } from '@tabler/icons-react'
import { useEffect } from 'react'

type FormState = {
	remaining: number
	quantity: number | string
}

type StocksOutFormActionProps = {
	product: Product
	remaining: number
}

export default function StocksOutFormAction(props: StocksOutFormActionProps) {
	const { product, remaining } = props

	const { data, setData, patch, setDefaults, processing, errors, reset } =
		useForm<FormState>({
			remaining,
			quantity: '',
		})

	const [opened, { open, close }] = useDisclosure(false)

	useEffect(() => {
		setData('remaining', remaining)
	}, [remaining])

	const handleUpdate: React.FormEventHandler = (e) => {
		e.preventDefault()

		patch(route('authorized.stocks.out', product.id), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				handleClose()

				notifications.show({
					title: 'Stocked Out',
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
			<Tooltip label="Stock Out">
				<ActionIcon
					color="orange"
					onClick={open}
				>
					<IconStackPop size={actionIconSize} />
				</ActionIcon>
			</Tooltip>

			<Modal
				title="Stock Out"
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
						value={remaining}
					/>
				</Stack>
			</Modal>
		</>
	)
}
