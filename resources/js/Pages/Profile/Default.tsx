import Layout from '@/Layouts/Layout'
import { Head, usePage } from '@inertiajs/react'
import { Avatar, Group, Stack, Tabs, Text, Title } from '@mantine/core'
import UpdateProfileInformation from './Partials/UpdateProfileInformationForm'
import UpdatePasswordForm from './Partials/UpdatePasswordForm'
import { IconMail, IconPasswordUser, IconUserEdit } from '@tabler/icons-react'
import type { PageProps } from '@/types'
import { actionIconSize, menuIconSize } from '@/lib/icon-sizes'
import Panel from '@/Components/Panel'

type DefaultProps = {
	mustVerifyEmail: boolean
	status: string
}

export default function Default(props: DefaultProps) {
	const { mustVerifyEmail, status } = props

	const user = usePage<PageProps>().props.auth.user

	return (
		<>
			<Head>
				<title>Profile</title>
			</Head>

			<Layout>
				<Stack
					component={'section'}
					aria-labelledby="profile-title"
				>
					<Panel>
						<Stack align="center">
							<Avatar
								color="initials"
								name={user.fullName}
								size={160}
							/>

							<Stack
								align="center"
								gap={2}
							>
								<Title
									id="profiel-title"
									fw={700}
									fz={'xl'}
								>
									{user.fullName}
								</Title>

								<Text
									component={Group}
									gap={4}
									size="sm"
									c={'dimmed'}
								>
									<IconMail size={menuIconSize} /> {user.email}
								</Text>
							</Stack>
						</Stack>
					</Panel>

					<Tabs defaultValue={'information'}>
						<Tabs.List
							grow
							mb={'xs'}
						>
							{/* <Tabs.Tab
								value="home"
								leftSection={<IconHome size={actionIconSize} />}
							>
								Home
							</Tabs.Tab> */}

							<Tabs.Tab
								value="information"
								leftSection={<IconUserEdit size={actionIconSize} />}
							>
								Update Information
							</Tabs.Tab>

							<Tabs.Tab
								value="password"
								leftSection={<IconPasswordUser size={actionIconSize} />}
							>
								Update Password
							</Tabs.Tab>

							{/* <Tabs.Tab
								value="delete"
								color="red"
								leftSection={<IconTrash size={actionIconSize} />}
							>
								Delete Account
							</Tabs.Tab> */}
						</Tabs.List>

						<Tabs.Panel value="information">
							<UpdateProfileInformation
								mustVerifyEmail={mustVerifyEmail}
								status={status}
							/>
						</Tabs.Panel>

						<Tabs.Panel value="password">
							<UpdatePasswordForm />
						</Tabs.Panel>

						{/* <Tabs.Panel value="delete">
							<DeleteUserForm />
						</Tabs.Panel> */}
					</Tabs>
				</Stack>
			</Layout>
		</>
	)
}
