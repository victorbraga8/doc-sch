import { relations } from "drizzle-orm";
import { integer, pgTable, uuid, varchar, text, timestamp, time, pgEnum } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar({ length: 255 }).notNull(),
    age: integer().notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
});

export const usersToClinic = pgTable("usersClinic", {
    userId: uuid('user_id').notNull().references(() => usersTable.id),
    clinicId: uuid('clinic_id').notNull().references(() => clinicsTable.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
})

export const clinicsTable = pgTable("clinics", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
});

export const clinicTableRelations = relations(clinicsTable, ({ many }) => ({
    doctors: many(doctorsTable),
    patients: many(patientsTable),
    appointments: many(appointmentsTable),
    users: many(usersToClinic)
}))

export const usersTableRelations = relations(usersTable, ({ many }) => ({
    clinicsUser: many(usersToClinic)
}))

export const doctorsTable = pgTable("doctors", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    avatarImageUrl: text('avatar_image_url'),
    specialty: text("specialty").notNull(),
    clinicId: uuid("clinic_id").notNull().references(() => clinicsTable.id, { onDelete: 'cascade' }),
    appointmentsPriceInCents: integer("appointments_price_in_cents").notNull(),
    availableFromWeekDay: integer("available_from_week_day").notNull(),
    availableToWeekDay: integer("available_to_week_day").notNull(),
    availableFromTime: time("available_from_time").notNull(),
    availableToTime: time("available_to_time").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
})

export const doctorsTableRelations = relations(doctorsTable, ({ one, many }) => ({
    clinic: one(clinicsTable, {
        fields: [doctorsTable.clinicId],
        references: [clinicsTable.id]
    }),
    appointments: many(appointmentsTable)
}))

export const patientsGender = pgEnum("patient_sex", ["male", "female"])

export const patientsTable = pgTable("patients", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    clinicId: uuid("clinic_id").notNull().references(() => clinicsTable.id, { onDelete: 'cascade' }),
    email: text("email").notNull().unique(),
    gender: patientsGender("gender").notNull(),
    phoneNumber: text("phone_number").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
})

export const patientTableRelations = relations(patientsTable, ({ one, many }) => ({
    clinic: one(clinicsTable, {
        fields: [patientsTable.clinicId],
        references: [clinicsTable.id]
    }),
    appointments: many(appointmentsTable)
}))

export const appointmentsTable = pgTable("appointments", {
    id: uuid("id").defaultRandom().primaryKey(),
    date: timestamp("data").notNull(),
    clinicId: uuid("clinic_id").notNull().references(() => clinicsTable.id, { onDelete: 'cascade' }),
    patientId: uuid("patient_id").notNull().references(() => patientsTable.id),
    doctorId: uuid("doctor_id").notNull().references(() => doctorsTable.id)
})

export const appointmentsTableRelations = relations(appointmentsTable, ({ one }) => ({
    clinic: one(clinicsTable, {
        fields: [appointmentsTable.clinicId],
        references: [clinicsTable.id]
    })
}))


export const usersToClinicRelation = relations(usersToClinic,
    ({ one }) => ({
        user: one(usersTable, {
            fields: [usersToClinic.userId],
            references: [usersTable.id],
        }),
        clinic: one(clinicsTable, {
            fields: [usersToClinic.clinicId],
            references: [clinicsTable.id]
        })
    })
);