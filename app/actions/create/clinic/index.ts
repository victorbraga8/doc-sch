'use server'

import { db } from "@/app/db"
import { clinicsTable, usersToClinic } from "@/app/db/schema"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export const createClinic = async (name: string) => {
    const session = await auth.api.getSession({
        headers: await headers(),
    })
    if (session) {
        const [clinic] = await db.insert(clinicsTable).values({ name }).returning();
        await db.insert(usersToClinic).values({
            userId: session.user.id,
            clinicId: clinic.id
        })
    }
    return
}