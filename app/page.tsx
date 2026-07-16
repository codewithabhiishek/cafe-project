import { redirect } from "next/navigation";

// QR code lands here → send straight to Cafe Mocha review page
export default function Home() {
  redirect("/r/cafe-mocha");
}
