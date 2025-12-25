'use client'

import HeaderContainer from ".";
import { clinicPageHeader } from "@/app/provider/data";

export default function HeaderWrapper() {
  return (
    <HeaderContainer content={clinicPageHeader} />
  )
}