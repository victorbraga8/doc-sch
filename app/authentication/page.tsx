import {
    Card,
    CardDescription,
    CardHeader,
} from "@/components/ui/card"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import LoginForm from "@/components/form/auth/login"
import RegisterForm from "@/components/form/auth/register"
import Image from "next/image"
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation"

const AuthtenticationPage = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    })
    if (session) {
        redirect("/dashboard")
    } else {
        return (
            <div className="flex w-full flex-col gap-6 h-screen justify-center bg-gray-950">
                <div className="w-3/12 mx-auto">
                    <Tabs defaultValue="login">
                        <TabsList>
                            <TabsTrigger value="login">Login</TabsTrigger>
                            <TabsTrigger value="register">Register</TabsTrigger>
                        </TabsList>
                        <TabsContent value="login">
                            <Card>
                                <CardHeader className="flex items-center justify-center">
                                    <CardDescription>
                                        <Image src="/logo-doc.png" height={120} width={120} alt="logo" />
                                    </CardDescription>
                                </CardHeader>
                                <LoginForm />
                            </Card>
                        </TabsContent>
                        <TabsContent value="register">
                            <Card>
                                <CardHeader className="flex items-center justify-center">
                                    <CardDescription>
                                        <Image src="/logo-doc.png" height={120} width={120} alt="logo" />
                                    </CardDescription>
                                </CardHeader>
                                <RegisterForm />
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        )
    }
}
export default AuthtenticationPage;