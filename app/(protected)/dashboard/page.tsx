import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { eq } from "drizzle-orm";

import NavBar from "@/components/nav";
import { db } from "@/app/db";
import { usersToClinic } from "@/app/db/schema";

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
    console.log("Session: ", session)
    return (
        <>
            <div className="">

                <div className="w-full">
                    <h1>Dashboard Page</h1>
                </div>
            </div>
        </>
    )
}

export default dashboard;