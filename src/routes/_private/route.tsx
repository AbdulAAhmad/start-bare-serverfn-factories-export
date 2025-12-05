import { createFileRoute, Outlet } from "@tanstack/react-router";
import { authedServerFn } from "~/lib";

const getUser = authedServerFn().handler(async ({ context }) => {
  console.log("context", context); // => context {}
});

export const Route = createFileRoute("/_private")({
  beforeLoad: async () => {
    const user = await getUser();
    return { user };
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet />;
}
