"use client";

import { SignUp, useSignIn, useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function SignUpPage() {
  const { signIn } = useSignIn();
  const { setActive } = useClerk();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const DEMO_EMAIL = "demo@yourapp.com";
  const DEMO_PASSWORD = "Unique86278316";

  const handleDemoLogin = async () => {
    if (!signIn) {
      setError("Please wait a moment and try again.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await signIn.create({
        identifier: DEMO_EMAIL,
        strategy: "password",
        password: DEMO_PASSWORD,
      });

      const sessions = window.Clerk?.client?.sessions;
      const sessionId = sessions?.[0]?.id;

      if (!sessionId) {
        throw new Error("No session found. Please try again.");
      }

      await setActive({ session: sessionId });
      router.push("/dashboard");
    } catch (err) {
      console.error("Demo login failed:", err);
      setError(
        err?.errors?.[0]?.message || err?.message || "Demo login failed.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center text-white">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="text-center">
          <p className="mb-3">Explore the app instantly:</p>
          <Button
            onClick={handleDemoLogin}
            disabled={loading}
            className="w-full bg-yellow-300 text-black hover:bg-yellow-200 cursor-pointer"
          >
            {loading ? "Signing in..." : "Continue as Demo User"}
          </Button>
          {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
        </div>

        <div>
          <SignUp
            appearance={{
              elements: {
                card: "bg-transparent shadow-none",
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
