'use client'
import { Button } from "@/components/ui/button"
import {
    CardContent,
    CardFooter,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { LoaderCircle } from 'lucide-react';
import { createClinic } from "@/app/actions/create/clinic"


export default function RegisterClinic() {
    const registerSchema = z.object({
        name: z.string().trim().min(1, { message: "Nome é obrigatorio" }),
    })

    const form = useForm<z.infer<typeof registerSchema>>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
        },
    })
    async function onSubmit(values: z.infer<typeof registerSchema>) {
        try {
            await createClinic(values.name)
        } catch (error) {
            console.log('Erro')
        }
    }

    return (
        <>
            <CardContent className="grid gap-6 h-72">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Clinic Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Clinic Name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <CardFooter className="flex flex-row justify-center items-center">
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {
                                    form.formState.isSubmitting ? (<LoaderCircle className="animate-spin mr-2 w-4 h-4" />) : 'Register'
                                }
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </CardContent>
        </>
    )
}