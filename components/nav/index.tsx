'use client'

import SignOut from "@/app/(protected)/dashboard/sign-out-button";
import { useAppSelector } from "@/app/store/hooks";
import Link from "next/link";

export default function NavBar() {
    const routes = ["dashboard", "clinic"]
    const session = useAppSelector((s) => s.session.value)
    const name = session?.user?.name || "Sem nome";

    function verify(arr: any, i: any) {
        if (Number(i) !== Number(arr.length - 1)) {
            return "|"
        }
        return
    }

    return (
        <div className="bg-cyan-500 flex h-12">
            {session && (
                <>
                    <div className="flex flex-row w-full  h-12  items-center gap-2 justify-end">
                        {
                            routes.map((route, i) => (
                                <Link href={route} className="flex gap-2 capitalize justify-center items-center text-center text-white">
                                    <span className="hover:bg-cyan-900 transition-colors py-0.5 px-2 rounded-full">{route}</span>
                                    <span>{verify(routes, i)}</span>
                                </Link>
                            ))}
                    </div>
                    <div className="flex flex-row w-[80%] h-12 items-center gap-2 justify-end pr-8">
                        {name}<SignOut />
                    </div>
                </>
            )}
        </div>
    )
}