import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/app/db";
import { schema, usersToClinic } from "@/app/db/schema";
import { eq } from "drizzle-orm";
import { customSession } from "better-auth/plugins"

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
        schema,
    }),
    user: {
        modelName: "usersTable",
    },
    emailAndPassword: {
        enabled: true,
    },
    plugins: [
        customSession(async ({ user, session }: any) => {
            const clinics = await db.query.usersToClinic.findMany({
                where: eq(usersToClinic.userId, user.id),
                with: { clinic: true }
            })

            const clinic = clinics[0]

            return { user: { ...user, clinic }, session }
        })
    ]
});
