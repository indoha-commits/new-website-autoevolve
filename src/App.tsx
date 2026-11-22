import { AutoEvolveWebsite } from "@/components/autoevolve";
import { AuthPage } from "@/components/auth";

// No router dependency: these three deep links are the only non-marketing
// pages, and each is a full page load (including the post-verification redirect).
export function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/signup") return <AuthPage mode="signup" />;
  if (path === "/signin" || path === "/login") return <AuthPage mode="signin" />;
  if (path === "/verify") return <AuthPage mode="verify" />;
  return <AutoEvolveWebsite />;
}
