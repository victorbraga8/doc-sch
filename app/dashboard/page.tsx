import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import SignOut from "./sign-out-button";
import { redirect } from "next/navigation";

const dashboard = async () => {

    const session = await auth.api.getSession({
        headers: await headers(),
    })
    if (!session) {
        redirect("/authentication")
    }
    return (
        <>
            <div className="text-white flex justify-center flex-col text-center gap-4">
                <h1>Dashboard Page</h1>
                <p>{session?.user.name}</p>
                <SignOut />
            </div>
        </>
    )
}

export default dashboard;