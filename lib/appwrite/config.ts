import { Client, Account, Databases, Storage } from "appwrite";

export const client = new Client()
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
    .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!);

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

// Helper for Database/Collection IDs
export const DB_ID = process.env.NEXT_PUBLIC_APPWRITE_DB_ID!;
export const COLLECTIONS = {
    ORGANIZATIONS: process.env.NEXT_PUBLIC_COL_ORGANIZATIONS!,
    COMPANIES: process.env.NEXT_PUBLIC_COL_COMPANIES!,
    DEPARTMENTS: process.env.NEXT_PUBLIC_COL_DEPARTMENTS!,
    USER_PROFILES: process.env.NEXT_PUBLIC_COL_USER_PROFILES!,
    TASKS: process.env.NEXT_PUBLIC_COL_TASKS!,
    TIMER_SESSIONS: process.env.NEXT_PUBLIC_COL_TIMER_SESSIONS!,
    EOD_REPORTS: process.env.NEXT_PUBLIC_COL_EOD_REPORTS!,
    NOTIFICATIONS: process.env.NEXT_PUBLIC_COL_NOTIFICATIONS!,
};
