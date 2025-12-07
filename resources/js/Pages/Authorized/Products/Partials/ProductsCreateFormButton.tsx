import { useForm } from '@inertiajs/react'
import {
	Button,
	Modal,
	NumberInput,
	Select,
	SimpleGrid,
	Stack,
	TextInput,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'
import type { ProductSelectOptionsType } from '../Default'

type FormState = {
	supplier_id: string | null
	brand_id: string | null
	category_id: string | null
	name: string
	description: string
	type: string | null
	price: string | number
	off: string | number
}

type ProductsCreateFormButtonProps = {
	selectOptions: ProductSelectOptionsType
}

export default function ProductsCreateFormButton(
	props: ProductsCreateFormButtonProps,
) {
	const { selectOptions } = props

	const { data, setData, post, processing, errors, reset } = useForm<FormState>(
		{
			supplier_id: '',
			brand_id: '',
			category_id: '',
			name: '',
			description: '',
			type: '',
			price: '',
			off: 0,
		},
	)

	const [opened, { open, close }] = useDisclosure(false)

	const handleCreate: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('authorized.products.store'), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				handleClose()

				notifications.show({
					title: 'Product Created',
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
			<Button onClick={open}>New Product</Button>

			<Modal
				title="New Product"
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
								required
								onChange={(e) => setData('name', e.target.value)}
							/>

							<TextInput
								label="Description"
								value={data.description}
								error={errors.description}
								required
								onChange={(e) => setData('description', e.target.value)}
							/>

							<Select
								label="Type"
								data={[
									{ label: 'Hot', value: 'hot' },
									{ label: 'Cold', value: 'cold' },
								]}
								value={data.type}
								error={errors.type}
								allowDeselect={false}
								required
								onChange={(value) => setData('type', value)}
							/>

							<Select
								label="Supplier"
								data={selectOptions.suppliers}
								value={data.supplier_id}
								error={errors.supplier_id}
								searchable
								allowDeselect={false}
								required
								onChange={(value) => setData('supplier_id', value)}
							/>

							<Select
								label="Brand"
								data={selectOptions.brands}
								value={data.brand_id}
								error={errors.brand_id}
								searchable
								allowDeselect={false}
								required
								onChange={(value) => setData('brand_id', value)}
							/>

							<Select
								label="Category"
								data={selectOptions.categories}
								value={data.category_id}
								error={errors.category_id}
								searchable
								allowDeselect={false}
								required
								onChange={(value) => setData('category_id', value)}
							/>

							<SimpleGrid cols={2}>
								<NumberInput
									label="Price"
									value={data.price}
									error={errors.price}
									required
									onChange={(value) => setData('price', value)}
								/>

								<NumberInput
									label="Off (%)"
									value={data.off}
									error={errors.off}
									allowDecimal={false}
									onChange={(value) => setData('off', value)}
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
