'use client'
import { db } from "@/app/db"
import RegisterClinic from "@/components/form/clinic/register"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react"

interface Dialog {
    open: boolean
}

export default function ClinicPage({ open }: Dialog) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    // const clinics = await db.query.
    return (
        <>
            <div className="mx-auto my-auto flex flex-row w-2xl items-center justify-center top-auto">
                <Button variant="outline" onClick={() => setIsOpen(!isOpen)}>Open Dialog</Button>
            </div>
            <Dialog open={isOpen || open}>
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
