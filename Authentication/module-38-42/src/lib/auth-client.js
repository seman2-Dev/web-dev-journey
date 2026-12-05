import { createAuthClient } from "better-auth/react";

export const {
  signIn,
  signUp,
  signOut,
  updateUser,
  requestPasswordReset,
  resetPassword,
  useSession,
} = createAuthClient();
