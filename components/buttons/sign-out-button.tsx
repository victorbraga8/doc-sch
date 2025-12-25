'use client'
import { useAppDispatch } from "@/app/store/hooks";
import { logout } from "@/app/store/sessionSlice";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { LogOut } from "lucide-react";
import { redirect } from "next/navigation";


export default function SignOut() {
    const dispatch = useAppDispatch()
    return (
        <Button className=" pr-48 text-white" variant="default" onClick={() => authClient.signOut({
            fetchOptions: {
                onSuccess: async () => {
                    await dispatch(logout())
                    redirect("/authentication")
                }
            }
        })}><LogOut />Logout</Button>
    )
}