import Panel from '@/Components/Panel'
import Layout from '@/Layouts/Layout'
import { Head, useForm } from '@inertiajs/react'
import {
	Alert,
	Button,
	Group,
	Stack,
	Text,
	TextInput,
	Title,
} from '@mantine/core'

export default function ForgotPassword({ status }: { status?: string }) {
	const { data, setData, post, processing, errors } = useForm({
		email: '',
	})

	const submit: React.FormEventHandler = (e) => {
		e.preventDefault()
		post(route('password.email'))
	}

	return (
		<>
			<Head title="Forgot Password" />

			<Layout>
				<Panel
					renderRoot={(props) => (
						<Stack
							{...props}
							component={'section'}
							aria-labelledby="forgot-password-title"
						/>
					)}
					w={'100%'}
					maw={450}
					mx={'auto'}
				>
					<Stack
						component={'header'}
						gap={8}
					>
						<Title id="forgot-password-title">Forgot Password</Title>

						<Text
							c={'dimmed'}
							size="sm"
						>
							Forgot your password? No problem. Just let us know your email
							address and we will email you a password reset link that will
							allow you to choose a new one.
						</Text>
					</Stack>

					{status && (
						<Alert
							variant="light"
							color="green"
						>
							{status}
						</Alert>
					)}

					<form onSubmit={submit}>
						<Stack>
							<TextInput
								type="email"
								aria-label="Email"
								placeholder="Email"
								value={data.email}
								error={errors.email}
								autoFocus
								onChange={(e) => setData('email', e.target.value)}
							/>

							<Group justify="end">
								<Button
									type="submit"
									loading={processing}
								>
									Email Password Reset Link
								</Button>
							</Group>
						</Stack>
					</form>
				</Panel>
			</Layout>
		</>
	)
}
