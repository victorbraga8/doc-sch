'use client'
import { doctorPageHeader } from "@/app/provider/data";
import DialogAction from "@/components/generics/dialog";
import HeaderContainer from "@/components/generics/header/container";

export default function DoctorsPage() {
  return (
    <>
      <HeaderContainer content={doctorPageHeader} />
      <DialogAction dialog={doctorPageHeader.dialog || []} />
    </>
  )
}