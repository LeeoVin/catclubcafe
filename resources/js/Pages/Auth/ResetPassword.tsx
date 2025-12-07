import Panel from '@/Components/Panel'
import Layout from '@/Layouts/Layout'
import { Head, useForm } from '@inertiajs/react'
import {
	Button,
	Group,
	PasswordInput,
	Stack,
	TextInput,
	Title,
} from '@mantine/core'

export default function ResetPassword({
	token,
	email,
}: {
	token: string
	email: string
}) {
	const { data, setData, post, processing, errors, reset } = useForm({
		token: token,
		email: email,
		password: '',
		password_confirmation: '',
	})

	const submit: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('password.store'), {
			onFinish: () => reset('password', 'password_confirmation'),
		})
	}

	return (
		<>
			<Head title="Reset Password" />

			<Layout>
				<Panel
					renderRoot={(props) => (
						<Stack
							{...props}
							component={'section'}
							aria-labelledby="reset-password-title"
						/>
					)}
					w={'100%'}
					maw={450}
					mx={'auto'}
				>
					<header>
						<Title>Reset Password</Title>
					</header>

					<form onSubmit={submit}>
						<Stack>
							<Stack gap={'sm'}>
								<TextInput
									type="email"
									label="Email"
									value={data.email}
									error={errors.email}
									autoComplete="username"
									onChange={(e) => setData('email', e.target.value)}
								/>

								<PasswordInput
									label="Password"
									value={data.password}
									error={errors.password}
									autoComplete="new-password"
									autoFocus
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
							</Stack>

							<Group justify="end">
								<Button
									type="submit"
									loading={processing}
								>
									Reset Password
								</Button>
							</Group>
						</Stack>
					</form>
				</Panel>
			</Layout>
		</>
	)
}
