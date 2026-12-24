import { ROLE_DESCRIPTION_KEYS, ROLE_LABEL_KEYS } from "@constants";
import { useTranslationHost } from "@hooks";
import { type Control, Controller } from "react-hook-form";
import { AppRadioGroup } from "shared/components";
import type { Role } from "shared/stores";
import type { SelectRoleForm } from "../selectRole.model";

export type RoleOptionsBlockProps = {
	control: Control<SelectRoleForm>;
	roles: Role[];
};

const resources = { label: "screens.selectRole.label" } as const;

/** Radio list of the employee's roles, each with what it allows. */
export function RoleOptionsBlock({ control, roles }: RoleOptionsBlockProps) {
	const { t } = useTranslationHost();
	const options = roles.map((role) => ({
		description: t(ROLE_DESCRIPTION_KEYS[role]),
		label: t(ROLE_LABEL_KEYS[role]),
		value: role,
	}));

	return (
		<Controller
			control={control}
			name="role"
			render={({ field, fieldState }) => (
				<AppRadioGroup
					error={fieldState.error?.message ? t(fieldState.error.message) : undefined}
					label={t(resources.label)}
					name={field.name}
					onChange={field.onChange}
					options={options}
					required
					value={field.value}
				/>
			)}
		/>
	);
}
