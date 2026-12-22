"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSession, destroySession, getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { hit, peek, reset } from "@/lib/rate-limit";

export interface AuthState {
  error?: string;
  success?: string;
  /** echoed back so React 19's post-action form reset doesn't wipe what the user typed */
  values?: { fullName?: string; username?: string };
}

const APPT_STATUSES = ["pending", "confirmed", "completed", "cancelled"];
const ENQ_STATUSES = ["new", "in_progress", "resolved", "closed"];

async function ip() {
  return ((await headers()).get("x-forwarded-for")?.split(",")[0] ?? "local").trim();
}

export async function loginAction(_: AuthState, form: FormData): Promise<AuthState> {
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const key = `login:${await ip()}`;

  // 5 failed attempts → locked for 15 minutes
  if (!peek(key, 5, 15 * 60 * 1000)) return { error: "Too many failed attempts. Login locked for 15 minutes.", values: { username } };

  try {
    const admin = await prisma.admin.findUnique({ where: { username } });
    // constant-ish time: always run a compare
    const ok = await bcrypt.compare(password, admin?.passwordHash ?? "$2b$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidi");
    if (!admin || !ok) {
      hit(key, 5, 15 * 60 * 1000);
      return { error: "Invalid username or password.", values: { username } };
    }
    reset(key);
    await createSession({ id: admin.id, name: admin.fullName, username: admin.username });
  } catch (err) {
    console.error("Admin auth error:", err);
    return { error: "Authentication service unavailable.", values: { username } };
  }
  redirect("/admin/");
}

export async function setupAction(_: AuthState, form: FormData): Promise<AuthState> {
  const fullName = String(form.get("full_name") ?? "").trim();
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm_password") ?? "");

  try {
    if ((await prisma.admin.count()) > 0) return { error: "An admin account already exists. Please sign in.", values: { fullName, username } };
    if (fullName.length < 2 || !/^[a-zA-Z0-9_.-]{4,50}$/.test(username))
      return { error: "Enter your full name and a username (4–50 letters, numbers, or underscores).", values: { fullName, username } };
    if (password.length < 10 || password !== confirm)
      return { error: "Password must be at least 10 characters and match confirmation.", values: { fullName, username } };

    await prisma.admin.create({
      data: { fullName, username, passwordHash: await bcrypt.hash(password, 12) },
    });
  } catch (err) {
    console.error("Admin setup error:", err);
    return { error: "Unable to create admin account. Check database schema.", values: { fullName, username } };
  }
  redirect("/admin/login/?created=1");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login/?logged_out=1");
}

async function requireAdmin() {
  if (!(await getSession())) redirect("/admin/login/");
}

const id = (f: FormData) => Number(f.get("id"));

export async function updateAppointmentStatus(form: FormData) {
  await requireAdmin();
  const status = String(form.get("status"));
  if (id(form) > 0 && APPT_STATUSES.includes(status)) {
    await prisma.appointment.update({ where: { id: id(form) }, data: { status } });
    revalidatePath("/admin");
  }
}

export async function deleteAppointment(form: FormData) {
  await requireAdmin();
  if (id(form) > 0) {
    await prisma.appointment.delete({ where: { id: id(form) } }).catch(() => {});
    revalidatePath("/admin");
  }
}

export async function updateEnquiryStatus(form: FormData) {
  await requireAdmin();
  const status = String(form.get("status"));
  if (id(form) > 0 && ENQ_STATUSES.includes(status)) {
    await prisma.enquiry.update({ where: { id: id(form) }, data: { status } });
    revalidatePath("/admin");
  }
}

export async function deleteEnquiry(form: FormData) {
  await requireAdmin();
  if (id(form) > 0) {
    await prisma.enquiry.delete({ where: { id: id(form) } }).catch(() => {});
    revalidatePath("/admin");
  }
}
