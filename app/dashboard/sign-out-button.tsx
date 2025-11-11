'use client'
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import { useAppDispatch } from "../store/hooks";
import { logout } from "../store/sessionSlice";

export default function SignOut() {
    // const dispatch = useAppDispatch()
    return (
        <Button onClick={() => authClient.signOut({
            fetchOptions: {
                onSuccess: async () => {
                    // await dispatch(logout())
                    redirect("/authentication")
                }
            }
        })}>Sair</Button>
    )
}