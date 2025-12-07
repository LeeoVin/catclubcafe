import Layout from '@/Layouts/Layout'
import { Head, useForm } from '@inertiajs/react'
import { Button, Group, PasswordInput, Text } from '@mantine/core'

export default function ConfirmPassword() {
	const { data, setData, post, processing, errors, reset } = useForm({
		password: '',
	})

	const submit: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('password.confirm'), {
			onFinish: () => reset('password'),
		})
	}

	return (
		<>
			<Head title="Confirm Password" />

			<Layout>
				<Text c={'dimmed'}>
					This is a secure area of the application. Please confirm your password
					before continuing.
				</Text>

				<form onSubmit={submit}>
					<PasswordInput
						label="Password"
						value={data.password}
						error={errors.password}
						autoFocus
						onChange={(e) => setData('password', e.target.value)}
					/>

					<Group justify="end">
						<Button loading={processing}>Confirm</Button>
					</Group>
				</form>
			</Layout>
		</>
	)
}
