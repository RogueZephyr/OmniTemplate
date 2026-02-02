import NextAuth, { type NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { PrismaAdapter } from "@auth/prisma-adapter";
type UserRole = "ADMIN" | "USER";

import { prisma } from "@/lib/db";

const providers: NextAuthConfig["providers"] = [];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  );
}

providers.push(
  Credentials({
    name: "Credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
      guestId: { label: "Guest ID", type: "text" },
    },
    async authorize(credentials) {
      if (!credentials) return null;

      // Guest sign-in path
      if (credentials.guestId) {
        const user = await prisma.user.findUnique({
          where: { id: credentials.guestId as string },
        });

        if (!user || user.banned) {
          return null;
        }

        return user;
      }

      const email = credentials.email as string | undefined;
      const password = credentials.password as string | undefined;

      if (!email || !password) {
        return null;
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user || !user.password) {
        return null;
      }

      if (user.banned) {
        throw new Error("This account has been banned.");
      }

      const isValid = await compare(password, user.password);
      if (!isValid) {
        return null;
      }

      return user;
    },
  }),
);

export const authConfig = {
  secret: process.env.AUTH_SECRET,
  trustHost: true,
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  providers,
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const typedUser = user as {
          id: string;
          role?: UserRole;
          isGuest?: boolean;
          banned?: boolean;
        };

        token.id = typedUser.id;
        token.role = typedUser.role ?? "USER";
        token.isGuest = typedUser.isGuest ?? false;
        token.banned = typedUser.banned ?? false;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as UserRole) ?? "USER";
        session.user.isGuest = Boolean(token.isGuest);
        session.user.banned = Boolean(token.banned);
      }

      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
} satisfies NextAuthConfig;

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
