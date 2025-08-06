"use client";

import React, { useState, useEffect } from "react";
import { LoginForm } from "@/components/login";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUserEmail(user?.email || null);
    });
    return () => unsubscribe();
  }, []);

  async function handleSignOut() {
    try {
      await signOut(auth);
      setUserEmail(null);
    } catch (error) {
      console.error("Sign out error:", error);
    }
  }

  if (userEmail) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-8">
        <h1 className="text-2xl font-bold text-center">
          Hey, <span className="underline">{userEmail}</span>! You’re
          successfully logged in.
        </h1>
        <p className="text-sm font-bold text-center pt-4">
          Refresh, you will still be logged in! #onAuthStateChanged from
          "firebase/auth" handles it
        </p>
        <p className="text-sm font-bold text-center pt-4">
          I used shadCN pre-made forms for this since I did not have much time
        </p>

        <Button
          onClick={handleSignOut}
          className="mt-6 rounded bg-red-600 px-6 py-2 text-white hover:bg-red-700"
        >
          Sign Out
        </Button>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm
          onLoginSuccess={(email) => {
            setUserEmail(email);
          }}
        />
      </div>
    </div>
  );
}
