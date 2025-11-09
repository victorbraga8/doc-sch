import { Button } from "@/components/ui/button"
import {
    CardContent,
    CardFooter,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import z from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { authClient } from "./auth-client"

export default function RegisterForm() {

    const registerSchema = z.object({
        name: z.string().trim().min(1, { message: "Nome é obrigatorio" }),
        email: z.string().trim().email({ message: 'Email inválido' }),
        password: z.string().trim().min(1, { message: 'Senha é obrigatorio' })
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
            callbackURL: '/dashboard',
        });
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
                        <div className="flex gap-3">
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

                        <CardFooter className="flex flex-row justify-center items-center">
                            <Button type="submit">Register</Button>
                        </CardFooter>
                    </form>
                </Form>
            </CardContent>
        </>
    )
}