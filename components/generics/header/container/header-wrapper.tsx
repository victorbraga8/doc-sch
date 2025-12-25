'use client'

import { usePathname } from "next/navigation";
import HeaderContainer from ".";
import { dataProvider } from "@/app/provider/data";
import { DataKeys } from "@/app/types";

export default function HeaderWrapper() {
  return (
    <HeaderContainer content={dataProvider[usePathname().replace('/', '') as DataKeys]} />
  )
}


