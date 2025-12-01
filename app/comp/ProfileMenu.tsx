import Image from "next/image";
import Link from "next/link";

export default function ProfileMenu({ user, userData, handleLogout }: any) {
  return (
    <div className="absolute top-20 pt-4 right-3 w-[260px] h-[320px] border rounded-[30px] shadow-sm bg-white z-90">
      {/* Profile Section */}
      <div className="w-12 h-12 mx-auto rounded-full overflow-hidden bg-gray-300 flex items-center justify-center">
        {user && userData?.avatar ? (
          <Image
            src={"/photo/demo-profile.jpg"}
            alt="profile"
            width={48}
            height={48}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-sm font-bold">U</span>
        )}
      </div>
      <div className="flex items-center gap-4 p-4 border-b border-black">
        <div>
          <h1 className="text-sm font-semibold">{user?.email || "User"}</h1>
          <Link href="/profile" className="text-xs text-blue-500">
            View profile
          </Link>
        </div>
      </div>

      {/* Menu Section */}
      <div className="flex flex-col gap-3 p-4">
        <div className="w-full items-center flex gap-4">
          <Image
            src={"/icon/write-black.png"}
            alt="write"
            width={28}
            height={28}
          />

          <Link href="/write" className="text-sm hover:text-blue-600">
            Write
          </Link>
        </div>
        <div className="w-full items-center flex gap-4">
          <Image src={"/icon/help.png"} alt="write" width={28} height={28} />
          <Link href="/help" className="text-sm hover:text-blue-600">
            Help
          </Link>
        </div>
      </div>

      {/* Logout / Signin */}
      <div className="flex flex-col gap-1 p-4 border-t border-black text-sm">
        {user ? (
          <>
            <button
              onClick={handleLogout}
              className="text-left hover:text-red-600 transition-colors"
            >
              Sign out
            </button>
            <span className="text-xs text-gray-600">{user?.email}</span>
          </>
        ) : (
          <Link
            href="/"
            className="text-left hover:text-blue-600 transition-colors"
          >
            Sign in
          </Link>
        )}
      </div>
    </div>
  );
}
