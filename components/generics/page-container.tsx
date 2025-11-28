import { PageContainer } from "@/app/types";

export function PageHeader({ children }: PageContainer) {
  return (
    <div className="bg-black w-full h-50 flex items-center flex-row justify-between space-y-5">
      {children}
    </div>
  )
}

export function PageHeaderContent({ children }: PageContainer) {
  return (
    <div className="w-full h-auto">
      {children}
    </div>
  )
}

export function PageHeaderActions({ children }: PageContainer) {
  return (
    <div className="w-full h-auto">
      {children}
    </div>
  )
}