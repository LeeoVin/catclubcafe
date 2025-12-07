import { actionIconSize } from '@/lib/icon-sizes'
import { router, usePage } from '@inertiajs/react'
import {
	ActionIcon,
	Button,
	FileInput,
	Group,
	Modal,
	Stack,
	Tooltip,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'
import { IconX } from '@tabler/icons-react'
import type React from 'react'
import { useState } from 'react'

type ProductImagesAddFormButtonProps = {
	productId: string
}

export default function ProductImagesAddFormButton(
	props: ProductImagesAddFormButtonProps,
) {
	const { productId } = props

	const errors = usePage().props.errors

	const [images, setImages] = useState<{ image: File | null }[]>([
		{ image: null },
	])

	const [processing, setProcessing] = useState(false)

	const [opened, { open, close }] = useDisclosure(false)

	const handleAddImage = () => {
		setImages([...images, { image: null }])
	}

	const handleRemoveImage = (index: number) => {
		setImages(images.filter((_, i) => i !== index))
	}

	const handleAdd: React.FormEventHandler = (e) => {
		e.preventDefault()

		setProcessing(true)

		router.post(
			route('authorized.products.images.store'),
			{
				product_id: productId,
				images,
			},
			{
				preserveScroll: true,
				onSuccess: ({ props }: any) => {
					handleClose()

					notifications.show({
						title: 'Product Image Added',
						message: props.message,
						color: 'green',
					})
				},
				onFinish: () => {
					setProcessing(false)
				},
			},
		)
	}

	const handleClose = () => {
		close()
		setImages([{ image: null }])
	}

	return (
		<>
			<Button
				style={{ alignSelf: 'start' }}
				onClick={open}
			>
				Add Images
			</Button>

			<Modal
				title="Add Images"
				opened={opened}
				onClose={handleClose}
			>
				<form onSubmit={handleAdd}>
					<Stack py={4}>
						<Button
							variant="default"
							onClick={handleAddImage}
						>
							Add More Image
						</Button>

						<Stack gap={'xs'}>
							{images.map((image, i) => (
								<Group
									key={`image-${i}`}
									wrap="nowrap"
									gap={'xs'}
									align="flex-start"
								>
									<FileInput
										aria-label="Image"
										placeholder="Image"
										value={image.image}
										error={errors[`images.${i}.image`]?.replace(
											`images.${i}.`,
											'',
										)}
										accept="image/jpeg,image/jpg,image/png"
										flex={1}
										onChange={(value) =>
											setImages(
												images.map((image, j) =>
													i === j ? { ...image, image: value } : image,
												),
											)
										}
									/>
									<Tooltip label="Remove">
										<ActionIcon
											color="red"
											mt={7}
											size={'sm'}
											tabIndex={-1}
											onClick={() => handleRemoveImage(i)}
										>
											<IconX size={actionIconSize} />
										</ActionIcon>
									</Tooltip>
								</Group>
							))}
						</Stack>

						<Button
							type="submit"
							loading={processing}
						>
							Submit
						</Button>
					</Stack>
				</form>
			</Modal>
		</>
	)
}
