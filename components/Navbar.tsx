"use client";

import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogOut, Wallet } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/login");
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/dashboard" className="flex items-center text-blue-600 font-bold text-xl">
              <Wallet className="h-6 w-6 mr-2" />
              บันทึกรายรับรายจ่าย
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {session?.user && (
              <>
                <span className="text-gray-700 text-sm hidden sm:block">
                  ยินดีต้อนรับ, {session.user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center text-gray-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="ml-1 hidden sm:block">ออกจากระบบ</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
