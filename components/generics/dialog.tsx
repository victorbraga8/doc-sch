'use client'

import { DialogBody } from "@/app/types";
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

export default function DialogAction({ dialog }: { dialog: DialogBody[] }) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleRegister = useSearchParams().has('rc')

  const DialogComponent = dialog[0]?.component

  useEffect(() => {
    setIsOpen(toggleRegister);
  }, [toggleRegister]);

  return (
    <>
      {dialog[0]?.title && (
        <>
          <Button variant="default" className="text-white" onClick={() => setIsOpen(!isOpen)}><HeartPlus />Add {dialog[0]?.buttonTitle} </Button>
          <Dialog open={isOpen}>
            <form>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>{dialog[0]?.title} </DialogTitle>
                  <DialogDescription>
                    {dialog[0]?.description}
                  </DialogDescription>
                </DialogHeader>
                {DialogComponent && <DialogComponent />}
                <Button variant="destructive" onClick={() => setIsOpen(!isOpen)}>Close Dialog</Button>
              </DialogContent>
            </form>
          </Dialog>
        </>
      )}
    </>
  )
}