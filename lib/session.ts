import { cookies } from "next/headers";
import { getMockUserById, UserRole } from "@/lib/mockAuth";
import { createSessionClient } from "@/lib/appwrite/server";

export interface SessionUser {
  id: string;
  name: string;
  role: UserRole;
  email: string;
  avatar?: string;
  organizationId?: string;
  companyId?: string;
  departmentId?: string;
  isMockMode: boolean;
}

/**
 * Common logic to retrieve the current session user from cookies (mock or Appwrite).
 * Returns null if no valid session is found.
 */
export async function getSessionUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const mockSessionId = cookieStore.get("mock-session")?.value;

    if (mockSessionId) {
      const mockUser = getMockUserById(mockSessionId);
      if (mockUser) {
        return {
          id: mockUser.id,
          name: mockUser.name,
          role: mockUser.role,
          email: mockUser.email,
          organizationId: mockUser.organizationId,
          companyId: mockUser.companyId,
          departmentId: mockUser.departmentId,
          isMockMode: true,
        };
      }
    }

    const { account } = await createSessionClient();
    const accountData = await account.get();
    
    return {
      id: accountData.$id,
      name: accountData.name,
      role: ((accountData.prefs as any)?.role || "Employee") as UserRole,
      email: accountData.email,
      isMockMode: false,
    };
  } catch (error) {
    return null;
  }
}
