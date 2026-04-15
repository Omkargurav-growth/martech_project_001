export type UserRole = "Super Admin" | "Supervisor" | "Manager" | "Employee" | "Intern";

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  companyId?: string;
  departmentId?: string;
}

export const MOCK_USERS: Record<string, MockUser> = {
  "admin@dailypulse.com": {
    id: "mock_user_1",
    name: "Samantha Admin",
    email: "admin@dailypulse.com",
    role: "Super Admin",
  },
  "supervisor@dailypulse.com": {
    id: "mock_user_2",
    name: "Marcus Supervisor",
    email: "supervisor@dailypulse.com",
    role: "Supervisor",
    organizationId: "org-1",
  },
  "manager@dailypulse.com": {
    id: "mock_user_3",
    name: "Laura Manager",
    email: "manager@dailypulse.com",
    role: "Manager",
    organizationId: "org-1",
    companyId: "comp-1",
    departmentId: "dept-1",
  },
  "employee@dailypulse.com": {
    id: "mock_user_4",
    name: "Ethan Employee",
    email: "employee@dailypulse.com",
    role: "Employee",
    organizationId: "org-1",
    companyId: "comp-1",
    departmentId: "dept-1",
  },
  "intern@dailypulse.com": {
    id: "mock_user_5",
    name: "Chloe Intern",
    email: "intern@dailypulse.com",
    role: "Intern",
    organizationId: "org-1",
    companyId: "comp-1",
    departmentId: "dept-1",
  },
};

/**
 * Checks if the given email corresponds to a mocked user.
 * (In this mock setup, any password will be accepted).
 */
export function getMockUserByEmail(email: string): MockUser | undefined {
  return MOCK_USERS[email.toLowerCase()];
}

export function getMockUserById(id: string): MockUser | undefined {
  return Object.values(MOCK_USERS).find(user => user.id === id);
}
