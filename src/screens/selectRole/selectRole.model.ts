import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const resources = {
	required: "screens.selectRole.required",
} as const;

export const selectRoleSchema = z.object({
	role: z.string().min(1, resources.required),
});

export type SelectRoleForm = z.infer<typeof selectRoleSchema>;

export const SELECT_ROLE_DEFAULTS: SelectRoleForm = { role: "" };

/** Role selection form (one required radio choice). */
export const useSelectRoleModel = (defaultValues: SelectRoleForm = SELECT_ROLE_DEFAULTS) =>
	useForm<SelectRoleForm>({ defaultValues, resolver: zodResolver(selectRoleSchema) });
