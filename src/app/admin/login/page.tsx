import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm, SetupForm } from "@/components/admin/AuthForms";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { CLINIC } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; logged_out?: string }>;
}) {
  const sp = await searchParams;
  const notice = sp.created ? "Admin account created securely. Please sign in below." : sp.logged_out ? "You have been signed out." : undefined;
  if (await getSession()) redirect("/admin/");

  let needsSetup = false;
  let dbError = false;
  try {
    needsSetup = (await prisma.admin.count()) === 0;
  } catch (err) {
    console.error("Admin login DB check error:", err);
    dbError = true;
  }

  return (
    <div className="login-shell">
      <div className="login-card">
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <Image src="/images/logo.png" alt="Sashvin Physio" width={46} height={46} style={{ objectFit: "contain" }} />
          <div>
            <strong style={{ display: "block", fontSize: 18, color: "#18181B" }}>Sashvin Physio Admin</strong>
            <span style={{ fontSize: 13, color: "#6B7280" }}>{CLINIC.subtitle}</span>
          </div>
        </div>

        {dbError ? (
          <div className="admin-alert error">Database connection is not ready. Run <code>npx prisma db push</code> first.</div>
        ) : needsSetup ? (
          <SetupForm />
        ) : (
          <LoginForm notice={notice} />
        )}

        <p style={{ marginTop: 18, textAlign: "center", fontSize: 13 }}>
          <Link href="/" style={{ color: "#6B7280" }}>&larr; Return to Public Website</Link>
        </p>
      </div>
    </div>
  );
}
