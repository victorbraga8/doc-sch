import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "../db";
import { eq } from "drizzle-orm";
import { usersToClinic } from "../db/schema";
import NavBar from "@/components/nav";

const dashboard = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    })
    if (!session) {
        redirect("/authentication")
    }
    const clinics = db.query.usersToClinic.findMany({ where: eq(usersToClinic.userId, session.user.id) })

    if ((await clinics).length === 0) {
        redirect("/clinic")
    }

    return (
        <>
            <div className="text-white bg-gray-600 flex flex-col text-center gap-4 w-screen h-screen mx-auto">

                <div className="w-full">
                    <h1>Dashboard Page</h1>
                </div>
            </div>
        </>
    )
}

export default dashboard;