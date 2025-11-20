import NavBar from "@/components/nav";
import { AppSidebar } from "@/components/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default async function ProtectedLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <SidebarProvider>
            <AppSidebar />
            <main className="overflow-hidden">
                <SidebarTrigger className="absolute" />
                <div className="w-screen overflow-hidden  bg-slate-700 h-full">
                    {children}
                </div>
            </main>
        </SidebarProvider>
    );
} 