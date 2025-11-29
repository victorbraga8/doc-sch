'use client'
import { doctorPageHeader } from "@/app/provider/data";
import HeaderContainer from "@/components/generics/header/container";


export default function DoctorsPage() {
  return (
    <HeaderContainer content={doctorPageHeader} />
  )
}