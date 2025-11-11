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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ClinicPage() {
    return (
        <Dialog open>
            <form>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Create your first Clinic</DialogTitle>
                        <DialogDescription>
                            Create your first clinic and start now.
                        </DialogDescription>
                    </DialogHeader>
                    <RegisterClinic />
                </DialogContent>
            </form>
        </Dialog>
    )
}
