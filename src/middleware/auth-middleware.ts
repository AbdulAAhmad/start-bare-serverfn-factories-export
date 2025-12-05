import { createMiddleware } from "@tanstack/react-start";

const MOCK_USER = {
  id: "mock-user-id",
  name: "Mock User",
  email: "mock@example.com",
  image: null,
};

const MOCK_SESSION = {
  id: "mock-session-id",
  userId: "mock-user-id",
  expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24 hours
};

export const authMiddleware = createMiddleware({ type: "request" }).server(
  async ({ next }) => {
    console.log("AUTH MIDDLEWARE RUNNING");

    return next({
      context: { user: MOCK_USER, session: MOCK_SESSION },
    });
  }
);
