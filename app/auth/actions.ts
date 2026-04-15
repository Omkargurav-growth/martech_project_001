"use server";

import { createAdminClient, createSessionClient, createAuthClient } from "@/lib/appwrite/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getMockUserByEmail } from "@/lib/mockAuth";

export async function signIn(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    // --- MOCK AUTH INTERCEPTOR ---
    const mockUser = getMockUserByEmail(email);
    if (mockUser) {
      // For development, we allow any password for mock users
      /*
      if (password !== "password123") {
        return { success: false, error: "Invalid password for mock account. Use: password123" };
      }
      */
      
      const cookieStore = await cookies();
      cookieStore.set("mock-session", mockUser.id, {
        path: "/",
        httpOnly: true,
        sameSite: "strict",
      });
      return { success: true };
    }
    // -----------------------------

    const { account } = await createAuthClient();
    const session = await account.createEmailPasswordSession(email, password);

    (await cookies()).set("appwrite-session", session.secret, {
      path: "/",
      httpOnly: true,
      sameSite: "strict",
      secure: true,
    });

    return { success: true };
  } catch (error: any) {
    console.error("Login failed:", error);
    return { success: false, error: error.message };
  }
}

export async function signOut() {
  try {
    const cookieStore = await cookies();
    
    // --- MOCK AUTH INTERCEPTOR ---
    if (cookieStore.get("mock-session")) {
      cookieStore.delete("mock-session");
      redirect("/login");
    }
    // -----------------------------

    const { account } = await createSessionClient();
    cookieStore.delete("appwrite-session");
    await account.deleteSession("current");
  } catch (error) {
    console.error("Logout failed:", error);
  } finally {
    redirect("/login");
  }
}

export async function getUser() {
  try {
    const { account } = await createSessionClient();
    return await account.get();
  } catch (error) {
    return null;
  }
}
