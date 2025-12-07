import { actionIconSize } from '@/lib/icon-sizes'
import type { Product } from '@/types'
import { useForm } from '@inertiajs/react'
import {
	ActionIcon,
	Button,
	Modal,
	NumberInput,
	Select,
	SimpleGrid,
	Stack,
	TextInput,
	Tooltip,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'
import { IconPencil } from '@tabler/icons-react'
import type { ProductSelectOptionsType } from '../Default'

type FormState = {
	id: string
	supplier_id: string | null
	brand_id: string | null
	category_id: string | null
	name: string
	description: string
	type: string | null
	price: string | number
	off: string | number
}

type ProductsUpdateFormActionProps = {
	product: Product
	selectOptions: ProductSelectOptionsType
}

export default function ProductsUpdateFormAction(
	props: ProductsUpdateFormActionProps,
) {
	const { product, selectOptions } = props

	const { data, setData, setDefaults, put, processing, errors, reset } =
		useForm<FormState>({
			id: product.id,
			supplier_id: product.supplier.id,
			category_id: product.category.id,
			brand_id: product.brand.id,
			name: product.name,
			description: product.description,
			type: product.type,
			price: product.price,
			off: product.off,
		})

	const [opened, { open, close }] = useDisclosure(false)

	const handleUpdate: React.FormEventHandler = (e) => {
		e.preventDefault()

		put(route('authorized.products.update', product.id), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				close()
				setDefaults()

				notifications.show({
					title: 'Product Updated',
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
			<Tooltip label="Edit Product">
				<ActionIcon
					color="yellow"
					onClick={open}
				>
					<IconPencil size={actionIconSize} />
				</ActionIcon>
			</Tooltip>

			<Modal
				title="Edit Product"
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
							Update
						</Button>
					</Stack>
				</form>
			</Modal>
		</>
	)
}
