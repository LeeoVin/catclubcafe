import Panel from '@/Components/Panel'
import Layout from '@/Layouts/Layout'
import { Head, Link, useForm } from '@inertiajs/react'
import {
	Alert,
	Anchor,
	Button,
	Checkbox,
	Group,
	PasswordInput,
	Stack,
	TextInput,
	Title,
} from '@mantine/core'

type LoginProps = {
	status?: string
	canResetPassword: boolean
}

export default function Login(props: LoginProps) {
	const { status, canResetPassword } = props

	const { data, setData, post, processing, errors } = useForm({
		email: '',
		password: '',
		remember: false,
	})

	const handleLogin: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('login'), {
			replace: true,
		})
	}

	return (
		<>
			<Head title="Login" />

			<Layout>
				<Panel
					renderRoot={(props) => (
						<Stack
							{...props}
							component={'section'}
							aria-labelledby="login-title"
						/>
					)}
					w={'100%'}
					maw={450}
					mx={'auto'}
				>
					<header>
						<Title id="login-title">Login</Title>
					</header>

					{status && (
						<Alert
							variant="light"
							color="green"
						>
							{status}
						</Alert>
					)}

					<form onSubmit={handleLogin}>
						<Stack>
							<Stack gap={'sm'}>
								<TextInput
									type="email"
									label="Email"
									value={data.email}
									error={errors.email}
									autoComplete="username"
									autoFocus
									onChange={(e) => setData('email', e.target.value)}
								/>

								<PasswordInput
									label="Password"
									value={data.password}
									error={errors.password}
									autoComplete="current-password"
									onChange={(e) => setData('password', e.target.value)}
								/>
							</Stack>

							<Checkbox
								label="Remember me"
								checked={data.remember}
								onChange={(e) => setData('remember', e.target.checked)}
							/>

							<Group justify="end">
								{canResetPassword && (
									<Anchor
										component={Link}
										href={route('password.request')}
										size="sm"
										fw={500}
									>
										Forgot your password?
									</Anchor>
								)}

								<Button
									type="submit"
									loading={processing}
								>
									Login
								</Button>
							</Group>
						</Stack>
					</form>
				</Panel>
			</Layout>
		</>
	)
}
