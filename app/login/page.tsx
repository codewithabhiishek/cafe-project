import { redirect } from "next/navigation";

// In local-only mode, /login goes straight to dashboard
export default function LoginPage() {
  redirect("/dashboard");
}