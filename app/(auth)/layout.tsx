"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import ProfileMenu from "@/app/comp/ProfileMenu";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  const handleMuncul = () => setActive(!active);

  // ⬇️ Ambil user + listen perubahan login/logout
  useEffect(() => {
    const fetchUser = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        setUser(data.session.user);
      } else {
        router.push("/homepage");
      }
    };

    fetchUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (!session) router.push("/homepage");
        setUser(session?.user ?? null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <>
      {/* MENU PROFILE */}
      {active && (
        <ProfileMenu
          user={user}
          handleLogout={async () => {
            await supabase.auth.signOut();
            router.push("/homepage");
          }}
        />
      )}

      {/* TOP NAV BAR */}
      <div className="bg-graysmooth border-b border-black w-full flex justify-between px-3 py-4 bg-white items-center fixed top-0 left-0 z-50">
        <Link href={"/homepage"}>
          <Image
            src={"/logo/Liora-big.png"}
            height={40}
            width={90}
            alt="Liora"
          />
        </Link>

        <div
          onClick={handleMuncul}
          className="bg-slate-600 overflow-hidden bg-gray-500 rounded-full w-[48px] h-[48px] cursor-pointer"
        >
          {user && (
            <Image
              src={"/photo/demo-profile.jpg"}
              height={100}
              width={100}
              alt="profile"
              className="w-full h-full object-cover rounded-full"
            />
          )}
        </div>
      </div>

      {/* HALAMAN ASLINYA */}
      <div className="">{children}</div>
    </>
  );
}
