"use client";

import { useActionState } from "react";
import { loginAction, setupAction, type AuthState } from "@/app/admin/actions";

const init: AuthState = {};

function Alerts({ state }: { state: AuthState }) {
  return (
    <>
      {state.error && <div className="admin-alert error">{state.error}</div>}
      {state.success && <div className="admin-alert success">{state.success}</div>}
    </>
  );
}

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState(loginAction, init);
  return (
    <>
      <Alerts state={notice && !state.error ? { success: notice } : state} />
      <h1 style={{ fontSize: 20, margin: "0 0 16px" }}>Sign In to Dashboard</h1>
      <form action={action}>
        <div className="form-group">
          <label htmlFor="lg_user">Username</label>
          <input type="text" id="lg_user" name="username" required autoComplete="username" defaultValue={state.values?.username} />
        </div>
        <div className="form-group">
          <label htmlFor="lg_pass">Password</label>
          <input type="password" id="lg_pass" name="password" required autoComplete="current-password" />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={pending}>
          {pending ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </>
  );
}

export function SetupForm() {
  const [state, action, pending] = useActionState(setupAction, init);
  return (
    <>
      <Alerts state={state} />
      <h1 style={{ fontSize: 20, margin: "0 0 8px" }}>Initial Admin Setup</h1>
      <p style={{ fontSize: 14, color: "#4B5563", margin: "0 0 18px" }}>
        No admin user exists yet. Create your primary clinic administrator account below.
      </p>
      <form action={action} autoComplete="off">
        <div className="form-group">
          <label htmlFor="st_name">Full Name *</label>
          <input type="text" id="st_name" name="full_name" required maxLength={120} placeholder="Dr. Prakash Saminathan" defaultValue={state.values?.fullName} />
        </div>
        <div className="form-group">
          <label htmlFor="st_user">Admin Username *</label>
          <input type="text" id="st_user" name="username" required maxLength={50} placeholder="sashvin_admin" defaultValue={state.values?.username} />
        </div>
        <div className="form-group">
          <label htmlFor="st_pass">Password (min 10 characters) *</label>
          <input type="password" id="st_pass" name="password" required minLength={10} />
        </div>
        <div className="form-group">
          <label htmlFor="st_conf">Confirm Password *</label>
          <input type="password" id="st_conf" name="confirm_password" required minLength={10} />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={pending}>
          {pending ? "Creating..." : "Create Admin Account"}
        </button>
      </form>
    </>
  );
}
