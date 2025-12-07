import { useRef } from 'react'
import { useForm } from '@inertiajs/react'
import {
	Button,
	Divider,
	LoadingOverlay,
	PasswordInput,
	SimpleGrid,
	Stack,
	Text,
	Title,
} from '@mantine/core'
import { IconEdit } from '@tabler/icons-react'
import Panel from '@/Components/Panel'
import { notifications } from '@mantine/notifications'

export default function UpdatePasswordForm() {
	const passwordInput = useRef<HTMLInputElement>(null)
	const currentPasswordInput = useRef<HTMLInputElement>(null)

	const { data, setData, errors, put, reset, processing, recentlySuccessful } =
		useForm({
			current_password: '',
			password: '',
			password_confirmation: '',
		})

	const updatePassword: React.FormEventHandler = (e) => {
		e.preventDefault()

		put(route('password.update'), {
			preserveScroll: true,
			onSuccess: ({ props }: any) => {
				reset()

				notifications.show({
					title: 'Profile Password Updated',
					message: props.message,
					color: 'green',
				})
			},
			onError: (errors) => {
				if (errors.password) {
					reset('password', 'password_confirmation')
					passwordInput.current?.focus()
				}

				if (errors.current_password) {
					reset('current_password')
					currentPasswordInput.current?.focus()
				}
			},
		})
	}

	return (
		<Panel component="section">
			<LoadingOverlay />

			<Stack>
				<header>
					<Title order={2}>Update Password</Title>

					<Text c={'dimmed'}>
						Ensure your account is using a long, random password to stay secure.
					</Text>
				</header>

				<Divider />

				<form onSubmit={updatePassword}>
					<Stack>
						<PasswordInput
							ref={currentPasswordInput}
							label="Current Password"
							value={data.current_password}
							error={errors.current_password}
							autoFocus
							autoComplete="current-password"
							onChange={(e) => setData('current_password', e.target.value)}
						/>

						<SimpleGrid cols={2}>
							<PasswordInput
								ref={passwordInput}
								label="New Password"
								value={data.password}
								error={errors.password}
								autoComplete="new-password"
								onChange={(e) => setData('password', e.target.value)}
							/>

							<PasswordInput
								label="Confirm Password"
								value={data.password_confirmation}
								error={errors.password_confirmation}
								autoComplete="new-password"
								onChange={(e) =>
									setData('password_confirmation', e.target.value)
								}
							/>
						</SimpleGrid>

						<div>
							<Button
								type="submit"
								leftSection={<IconEdit />}
							>
								Save
							</Button>

							{/* <Transition
						show={recentlySuccessful}
						enter="transition ease-in-out"
						enterFrom="opacity-0"
						leave="transition ease-in-out"
						leaveTo="opacity-0"
					>
						<p className="text-sm text-gray-600">Saved.</p>
					</Transition> */}
						</div>
					</Stack>
				</form>
			</Stack>
		</Panel>
	)
}
