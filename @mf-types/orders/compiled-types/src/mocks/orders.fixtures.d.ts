import { type OrderDto } from "@apiClient";
/** An order as the mock DB stores it: the DTO plus its owner, which never leaves the mock API. */
export type OrderRecord = OrderDto & {
    createdBy: string;
};
/** Another employee of the mock company: owns orders the session employee may not see (§12.5). */
export declare const OTHER_EMPLOYEE_ID = "E002";
/**
 * Seed of the orders mock DB (product names and prices are snapshots taken at order time). The
 * session employee owns 1001-1010; another employee owns 1011-1012.
 */
export declare const ORDER_FIXTURES: OrderRecord[];
