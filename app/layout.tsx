import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import AppwritePing from "@/components/AppwritePing";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { getSessionUser } from "@/lib/session";

const manrope = Manrope({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DailyPulse | Workforce Management",
  description: "Sync your team's rhythm with real-time productivity insights.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getSessionUser();
  const authUser = user ? { id: user.id, name: user.name, role: user.role, email: user.email, organizationId: user.organizationId, companyId: user.companyId, departmentId: user.departmentId } : null;

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" />
      </head>
      <body className="min-h-full flex flex-col font-body">
        <AuthProvider initialUser={authUser}>
          <AppwritePing />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
