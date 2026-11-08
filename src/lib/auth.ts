import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

import { env } from "@/lib/env";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  // session: { strategy: "jwt" }, // default; add callbacks here later,
  // e.g. to attach a subscription or stripe customer id to the session.
  callbacks: {
    // async jwt({ token, user }) { return token; },
    // async session({ session, token }) { return session; },
  },
});
