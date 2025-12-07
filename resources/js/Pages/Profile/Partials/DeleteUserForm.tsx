import { useRef, useState } from 'react'
import { useForm } from '@inertiajs/react'
import {
	Button,
	Divider,
	Group,
	LoadingOverlay,
	Modal,
	PasswordInput,
	Stack,
	Text,
	Title,
} from '@mantine/core'
import Panel from '@/Components/Panel'

export default function DeleteUserForm() {
	const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false)
	const passwordInput = useRef<HTMLInputElement>(null)

	const {
		data,
		setData,
		delete: destroy,
		processing,
		reset,
		errors,
	} = useForm({
		password: '',
	})

	const confirmUserDeletion = () => {
		setConfirmingUserDeletion(true)
	}

	const handleDeleteUser: React.FormEventHandler = (e) => {
		e.preventDefault()

		destroy(route('profile.destroy'), {
			preserveScroll: true,
			replace: true,
			onSuccess: () => closeModal(),
			onError: () => passwordInput.current?.focus(),
			onFinish: () => reset(),
		})
	}

	const closeModal = () => {
		setConfirmingUserDeletion(false)

		reset()
	}

	return (
		<>
			<Panel component={'section'}>
				<Stack>
					<Title order={2}>Delete Account</Title>

					<Divider />

					<Text c={'dimmed'}>
						Once your account is deleted, all of its resources and data will be
						permanently deleted. Before deleting your account, please download
						any data or information that you wish to retain.
					</Text>

					<div>
						<Button
							color="red"
							onClick={confirmUserDeletion}
						>
							Delete Account
						</Button>
					</div>
				</Stack>
			</Panel>

			<Modal
				title="Are you sure you want to delete your account?"
				opened={confirmingUserDeletion}
				onClose={closeModal}
			>
				<LoadingOverlay visible={processing} />

				<Stack>
					<Text c={'dimmed'}>
						Once your account is deleted, all of its resources and data will be
						permanently deleted. Please enter your password to confirm you would
						like to permanently delete your account.
					</Text>

					<form onSubmit={handleDeleteUser}>
						<Stack>
							<PasswordInput
								ref={passwordInput}
								aria-label="Password"
								placeholder="Password"
								autoFocus
								value={data.password}
								error={errors.password}
								onChange={(e) => setData('password', e.target.value)}
							/>

							<Group justify="end">
								<Button
									variant="default"
									onClick={closeModal}
								>
									Cancel
								</Button>

								<Button
									type="submit"
									color="red"
								>
									Delete Account
								</Button>
							</Group>
						</Stack>
					</form>
				</Stack>
			</Modal>
		</>
	)
}
