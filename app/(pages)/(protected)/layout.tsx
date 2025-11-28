import ActionBar from "@/components/nav/action-bar";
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
                <SidebarTrigger className="absolute text-white top-2 z-10" />
                <div className="w-screen overflow-hidden  bg-slate-700 h-full">
                    <ActionBar />
                    {children}
                </div>
            </main>
        </SidebarProvider>
    );
} 