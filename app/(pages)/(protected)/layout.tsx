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
            <main className="flex flex-1 flex-col bg-slate-700">
                {/* <ActionBar /> */}
                <SidebarTrigger className="absolute text-white top-2 z-10" />
                {children}
            </main>
        </SidebarProvider>
    );
} 