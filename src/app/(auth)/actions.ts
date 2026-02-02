"use server";

import { randomUUID } from "crypto";

import { prisma } from "@/lib/db";
import { signIn } from "@/auth";

export async function signInAsGuest() {
  const user = await prisma.user.create({
    data: {
      name: `Guest-${randomUUID().slice(0, 8)}`,
      isGuest: true,
    },
  });

  await signIn("credentials", {
    guestId: user.id,
    redirectTo: "/dashboard",
  });
}

export async function signInWithCredentials(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (typeof email !== "string" || typeof password !== "string") {
    return;
  }

  await signIn("credentials", {
    email,
    password,
    redirectTo: "/dashboard",
  });
}
