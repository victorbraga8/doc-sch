'use server'

import HeaderWrapper from "@/components/generics/header/container/header-wrapper";
import { List } from "@/components/generics/list";

export default async function ClinicPage() {
    return (
        <>
            <HeaderWrapper />
            <List />
        </>
    )
}
