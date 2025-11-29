'use client'
import { clinicPageHeader } from "@/app/provider/data";
import HeaderContainer from ".";

export default function HeaderWrapper() {
  return (
    <HeaderContainer content={clinicPageHeader} />
  )
}