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
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import z from "zod"
import { authClient } from "../../../lib/auth-client"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { LoaderCircle } from "lucide-react"
import { useAppDispatch } from "@/app/store/hooks"
import { SessionType, setSession } from "@/app/store/sessionSlice"

export default function LoginForm() {
    const router = useRouter();
    const dispatch = useAppDispatch()
    const loginSchema = z.object({
        email: z.email({ message: 'Use a valid email address' }).trim().nonempty({ message: 'Email is required' }),
        password: z.string().trim().nonempty({ message: 'Password is required' })
    })

    const form = useForm<z.infer<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: ""
        },
    })

    async function onSubmit(values: z.infer<typeof loginSchema>) {
        await authClient.signIn.email({
            email: values.email,
            password: values.password,

        }, {
            onSuccess: async (ctx) => {
                const sessionData = ctx.data as SessionType;
                if (sessionData) {

                    const cleneadsessionData = {
                        ...sessionData,
                        user: {
                            ...sessionData.user,
                            createdAt: String(sessionData?.user?.createdAt),
                            updatedAt: String(sessionData?.user?.updatedAt),
                            expiresAt: String(sessionData?.user?.expiresAt)
                        }
                    };

                    await dispatch(setSession(cleneadsessionData))
                    router.push('/dashboard');
                }
            },
            onError: () => {
                toast.error("Verifique os seus dados.")
            }
        })
    }

    return (
        <>
            <CardContent className="grid gap-6 h-72">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>E-mail</FormLabel>
                                    <FormControl>
                                        <Input type="email" placeholder="Your E-mail" {...field} />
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
                                        <Input type="password" placeholder="Your password" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <CardFooter className="flex flex-row justify-center items-center">
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {
                                    form.formState.isSubmitting && (<LoaderCircle className="animate-spin w-4 h-4" />)
                                } Login
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </CardContent>
        </>
    )
}