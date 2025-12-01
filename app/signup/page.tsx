"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getSession();
      const currentUser = data.session?.user ?? null;
      console.log("Current user:", currentUser); // langsung ada
      if (currentUser != null) {
        redirect("/homepage");
      }
    };
    load();
  }, []);

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user ?? null;

      if (user) {
        // Sudah login → redirect ke homepage
        router.replace("/homepage");
      } else {
        setCheckingSession(false); // belum login → render form
      }
    };
    checkSession();
  }, [router]);

  const handleSignup = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      // Signup berhasil → arahkan ke signin page
      router.push("/signin");
    }

    setLoading(false);
  };

  if (checkingSession) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-300 border-t-black"></div>
      </div>
    );
  }

  return (
    <div className="h-screen fixed w-full bg-white">
      <div className="flex flex-col items-center gap-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <h1 className="font-figtree text-[32px] font-bold">Join Liora</h1>

        <div className="w-[226px] relative h-[46px] border-black border rounded-[30px] flex items-center px-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full h-full text-center rounded-[30px] outline-none text-[16px] font-figtree"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="w-[226px] relative h-[46px] border-black border rounded-[30px] flex items-center px-2">
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full h-full text-center rounded-[30px] outline-none text-[16px] font-figtree"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className="w-[226px] h-[46px] border-black border rounded-[30px] flex justify-center items-center"
          onClick={handleSignup}
          disabled={loading}
        >
          <p className="text-center">{loading ? "Loading..." : "Submit"}</p>
        </button>

        {error && <p className="text-red-500">{error}</p>}

        <p className="font-figtree text-[11px] w-[289px] text-center mt-10">
          By clicking{" "}
          <Link href={"/signin"} className="text-blue-500 underline">
            Signin
          </Link>
          , you accept Liora&apos;s Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
