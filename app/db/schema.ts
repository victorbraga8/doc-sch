import { relations } from "drizzle-orm";
import {
    integer,
    pgTable,
    uuid,
    varchar,
    text,
    timestamp,
    time,
    pgEnum,
    boolean,
} from "drizzle-orm/pg-core";

/* ===========================================================
   CLINICS
=========================================================== */
export const clinicsTable = pgTable("clinics", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
});

/* ===========================================================
   USERS
=========================================================== */
export const usersTable = pgTable("user", {
    id: text("id").primaryKey(),
    name: varchar({ length: 255 }).notNull(),
    age: integer("age").default(0),
    email: varchar({ length: 255 }).notNull().unique(),
    emailVerified: boolean("email_verified").default(false).notNull(),
    image: text("image"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull(),
});

/* ===========================================================
   USERS TO CLINIC (MANY-TO-MANY)
=========================================================== */
export const usersToClinic = pgTable("usersClinic", {
    userId: text("user_id").notNull().references(() => usersTable.id),
    clinicId: uuid("clinic_id").notNull().references(() => clinicsTable.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
});

/* ===========================================================
   DOCTORS
=========================================================== */
export const doctorsTable = pgTable("doctors", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    avatarImageUrl: text("avatar_image_url"),
    specialty: text("specialty").notNull(),
    clinicId: uuid("clinic_id")
        .notNull()
        .references(() => clinicsTable.id, { onDelete: "cascade" }),
    appointmentsPriceInCents: integer("appointments_price_in_cents").notNull(),
    availableFromWeekDay: integer("available_from_week_day").notNull(),
    availableToWeekDay: integer("available_to_week_day").notNull(),
    availableFromTime: time("available_from_time").notNull(),
    availableToTime: time("available_to_time").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
});

/* ===========================================================
   PATIENTS
=========================================================== */
export const patientsGender = pgEnum("patient_sex", ["male", "female"]);

export const patientsTable = pgTable("patients", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    clinicId: uuid("clinic_id")
        .notNull()
        .references(() => clinicsTable.id, { onDelete: "cascade" }),
    email: text("email").notNull().unique(),
    gender: patientsGender("gender").notNull(),
    phoneNumber: text("phone_number").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
});

/* ===========================================================
   APPOINTMENTS
=========================================================== */
export const appointmentsTable = pgTable("appointments", {
    id: uuid("id").defaultRandom().primaryKey(),
    date: timestamp("data").notNull(),
    clinicId: uuid("clinic_id")
        .notNull()
        .references(() => clinicsTable.id, { onDelete: "cascade" }),
    patientId: uuid("patient_id").notNull().references(() => patientsTable.id),
    doctorId: uuid("doctor_id").notNull().references(() => doctorsTable.id),
});

/* ===========================================================
   RELATIONS
=========================================================== */

// Clinics → many
export const clinicTableRelations = relations(clinicsTable, ({ many }) => ({
    doctors: many(doctorsTable),
    patients: many(patientsTable),
    appointments: many(appointmentsTable),
    users: many(usersToClinic),
}));

// Users → many
export const usersTableRelations = relations(usersTable, ({ many }) => ({
    clinicsUser: many(usersToClinic),
}));

// Doctors → one & many
export const doctorsTableRelations = relations(doctorsTable, ({ one, many }) => ({
    clinic: one(clinicsTable, {
        fields: [doctorsTable.clinicId],
        references: [clinicsTable.id],
    }),
    appointments: many(appointmentsTable),
}));

// Patients → one & many
export const patientTableRelations = relations(patientsTable, ({ one, many }) => ({
    clinic: one(clinicsTable, {
        fields: [patientsTable.clinicId],
        references: [clinicsTable.id],
    }),
    appointments: many(appointmentsTable),
}));

// Appointments → one
export const appointmentsTableRelations = relations(appointmentsTable, ({ one }) => ({
    clinic: one(clinicsTable, {
        fields: [appointmentsTable.clinicId],
        references: [clinicsTable.id],
    }),
}));

// Users ↔ Clinics (junction)
export const usersToClinicRelations = relations(usersToClinic, ({ one }) => ({
    user: one(usersTable, {
        fields: [usersToClinic.userId],
        references: [usersTable.id],
    }),
    clinic: one(clinicsTable, {
        fields: [usersToClinic.clinicId],
        references: [clinicsTable.id],
    }),
}));

/* ===========================================================
   AUTH TABLES
=========================================================== */
export const session = pgTable("session", {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
        .$onUpdate(() => new Date())
        .notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
        .notNull()
        .references(() => usersTable.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
        .notNull()
        .references(() => usersTable.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
        .$onUpdate(() => new Date())
        .notNull(),
});

export const verification = pgTable("verification", {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull(),
});

export const schema = {
    usersTable,
    usersTableRelations,
    clinicsTable,
    clinicTableRelations,
    doctorsTable,
    doctorsTableRelations,
    patientsTable,
    patientTableRelations,
    appointmentsTable,
    appointmentsTableRelations,
    usersToClinic,
    usersToClinicRelations,
    account,
    session,
    verification,
};

