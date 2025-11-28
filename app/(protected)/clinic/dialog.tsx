'use client'
import RegisterClinic from "@/components/form/clinic/register"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { HeartPlus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function DialogClinic() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleRegister = useSearchParams().has('rc')

  useEffect(() => {
    setIsOpen(toggleRegister);
  }, [toggleRegister]);

  return (
    <>
      <div className="mx-auto my-auto flex flex-row w-full ml-48 items-center top-auto">
        <Button variant="secondary" onClick={() => setIsOpen(!isOpen)}><HeartPlus />Add Clinic</Button>
      </div>

      <Dialog open={isOpen}>
        <form>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create your first Clinic</DialogTitle>
              <DialogDescription>
                Create your first clinic and start now.
              </DialogDescription>
            </DialogHeader>

            <RegisterClinic />
            <Button variant="destructive" onClick={() => setIsOpen(!isOpen)}>Close Dialog</Button>
          </DialogContent>
        </form>
      </Dialog>
    </>
  )
}