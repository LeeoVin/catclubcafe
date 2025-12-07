import Layout from '@/Layouts/Layout'
import { Head, Link, useForm } from '@inertiajs/react'
import { Anchor, Button, Group, Text } from '@mantine/core'

type VerifyEmailProps = {
	status?: string
}

export default function VerifyEmail(props: VerifyEmailProps) {
	const { status } = props

	const { post, processing } = useForm({})

	const submit: React.FormEventHandler = (e) => {
		e.preventDefault()

		post(route('verification.send'))
	}

	return (
		<>
			<Head title="Email Verification" />

			<Layout>
				<Text c={'dimmed'}>
					Thanks for signing up! Before getting started, could you verify your
					email address by clicking on the link we just emailed to you? If you
					didn't receive the email, we will gladly send you another.
				</Text>

				{status === 'verification-link-sent' && (
					<Text
						c={'green'}
						fw={500}
					>
						A new verification link has been sent to the email address you
						provided during registration.
					</Text>
				)}

				<form onSubmit={submit}>
					<Group justify="space-between">
						<Button loading={processing}>Resend Verification Email</Button>

						<Anchor
							component={Link}
							href={route('logout')}
							method="post"
							as="button"
						>
							Logout
						</Anchor>
					</Group>
				</form>
			</Layout>
		</>
	)
}
