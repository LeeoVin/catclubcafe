import { router, usePage } from '@inertiajs/react'
import { Button, FileInput, Modal, Stack } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { notifications } from '@mantine/notifications'
import { useState } from 'react'

type ProductImagesUpdateFormButtonProps = {
	imageId: string
}

export default function ProductImagesUpdateFormButton(
	props: ProductImagesUpdateFormButtonProps,
) {
	const { imageId } = props

	const errors = usePage().props.errors

	const [image, setImage] = useState<File | null>(null)

	const [processing, setProcessing] = useState(false)

	const [opened, { open, close }] = useDisclosure(false)

	const handleSubmit: React.FormEventHandler = (e) => {
		e.preventDefault()

		setProcessing(true)

		router.post(
			route('authorized.products.images.update', imageId),
			{
				_method: 'put',
				image,
			},
			{
				preserveScroll: true,
				onSuccess: ({ props }: any) => {
					handleClose()

					notifications.show({
						title: 'Product Image Updated',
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
		setImage(null)
	}

	return (
		<>
			<Button
				size="xs"
				color="yellow"
				onClick={open}
			>
				Edit
			</Button>

			<Modal
				title="Edit Image"
				opened={opened}
				onClose={handleClose}
			>
				<form>
					<Stack>
						<FileInput
							aria-label="Image"
							placeholder="Image"
							value={image}
							error={errors.image}
							accept="image/jpeg,image/jpg,image/png"
							onChange={(value) => setImage(value)}
						/>

						<Button
							type="submit"
							loading={processing}
							onClick={handleSubmit}
						>
							Update
						</Button>
					</Stack>
				</form>
			</Modal>
		</>
	)
}
