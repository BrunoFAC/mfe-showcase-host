import type { FormEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import { isRole } from "shared/helpers";
import { Paths } from "shared/navigation";
import { useSessionStore } from "shared/stores";
import { useSelectRoleModel } from "./selectRole.model";

const PATH_PREFIX = "/";

/** The page the gate redirected from (location.state.from), or the catalog. */
const toReturnPath = (state: unknown) => {
	const from =
		typeof state === "object" && state !== null && "from" in state ? state.from : undefined;
	return typeof from === "string" && from.startsWith(PATH_PREFIX) && from !== Paths.selectRole
		? from
		: Paths.catalog;
};

/** Role selection: the employee's roles, the form and the submit that activates the role. */
export const useSelectRoleHelper = () => {
	const roles = useSessionStore((store) => store.roles);
	const activeRole = useSessionStore((store) => store.activeRole);
	const setActiveRole = useSessionStore((store) => store.setActiveRole);
	const navigate = useNavigate();
	const location = useLocation();
	const model = useSelectRoleModel({ role: activeRole ?? "" });

	const submit = model.handleSubmit(({ role }) => {
		if (!isRole(role)) return;
		setActiveRole(role);
		void navigate(toReturnPath(location.state), { replace: true });
	});

	const onSubmit = (event: FormEvent<HTMLFormElement>) => {
		void submit(event);
	};

	return { model, onSubmit, roles };
};
