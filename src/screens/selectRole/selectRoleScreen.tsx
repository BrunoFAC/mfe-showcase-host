import { useTranslationHost } from "@hooks";
import { AppButton, AppCard, AppGroup, AppPageLayout, AppStack, AppText } from "shared/components";
import { RoleOptionsBlock } from "./blocks";
import { useSelectRoleHelper } from "./selectRole.helper";

const resources = {
	demoNotice: "screens.selectRole.demoNotice",
	description: "screens.selectRole.description",
	submit: "screens.selectRole.submit",
	title: "screens.selectRole.title",
} as const;

/** Lets an employee with several roles choose the one for this session. */
export function SelectRoleScreen() {
	const { t } = useTranslationHost();
	const { model, onSubmit, roles } = useSelectRoleHelper();

	return (
		<AppPageLayout title={t(resources.title)}>
			<AppCard maw={520}>
				<form noValidate onSubmit={onSubmit}>
					<AppStack gap="lg">
						<AppText c="dimmed">{t(resources.description)}</AppText>
						<AppText c="dimmed" size="sm">
							{t(resources.demoNotice)}
						</AppText>
						<RoleOptionsBlock control={model.control} roles={roles} />
						<AppGroup justify="flex-end">
							<AppButton type="submit">{t(resources.submit)}</AppButton>
						</AppGroup>
					</AppStack>
				</form>
			</AppCard>
		</AppPageLayout>
	);
}
