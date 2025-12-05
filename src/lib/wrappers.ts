import { createServerFn } from "@tanstack/react-start";

import { authMiddleware } from "~/middleware/auth-middleware";

export const authedServerFn = createServerFn().middleware([authMiddleware]);
