'use client'
import SignOut from "@/app/dashboard/sign-out-button";
import { useAppSelector } from "@/app/store/hooks";

export default function NavBar() {
    const session = useAppSelector((s) => s.session.value)
    const name = session?.user?.name || "Sem nome";
    console.log("name: ", name)
    return (
        <div className="bg-cyan-900 flex">
            <div className=" flex flex-row w-full h-12 items-center gap-2 justify-end">
                Home | Dashboard
            </div>
            <div className="flex flex-row w-[80%] h-12 items-center gap-2 justify-end pr-8">
                <p>{name}</p>   <SignOut />
            </div>
        </div>
    )
}