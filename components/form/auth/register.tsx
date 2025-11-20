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
import { authClient } from "../../../lib/auth-client"
import { LoaderCircle } from 'lucide-react';
import { useRouter } from "next/navigation"
import { toast } from "sonner"


export default function RegisterForm() {
    const router = useRouter();
    const registerSchema = z.object({
        name: z.string().trim().nonempty({ message: 'Name is required' }).min(1, { message: "Name must have at least 3 letters" }).regex(/^[A-Za-zÀ-ÿ\s]+$/, { message: "Use only letters for username" }),
        email: z
            .email({ message: 'Use a valid email address' })
            .trim()
            .nonempty({ message: 'Email is required' }),
        password: z.string().trim().nonempty({ message: "Password is required" }).min(6, { message: "Minimum length is 6" })
    })

    const form = useForm<z.infer<typeof registerSchema>>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: ""
        },
    })
    async function onSubmit(values: z.infer<typeof registerSchema>) {
        await authClient.signUp.email({
            name: values.name,
            email: values.email,
            password: values.password,
        }, {
            onSuccess: () => {
                router.push('/dashboard');
            },
            onError: (ctx) => {
                console.log("Ctx: ", ctx)
                if (ctx.error.code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
                    toast.error("E-mail já utilizado")
                    return
                }

            }
        }
        );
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
                                    <FormLabel>Username</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Your username" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex flex-row justify-between gap-6">
                            <div className="w-full">
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>email</FormLabel>
                                            <FormControl>
                                                <Input type="E-mail" placeholder="Your e-mail" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="w-full">
                                <FormField
                                    control={form.control}
                                    name="password"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Password</FormLabel>
                                            <FormControl>
                                                <Input type="password" placeholder="Your Password" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <CardFooter className="flex flex-row justify-center items-center">
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {
                                    form.formState.isSubmitting && (<LoaderCircle className="animate-spin w-4 h-4" />)
                                } Register
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </CardContent>
        </>
    )
}