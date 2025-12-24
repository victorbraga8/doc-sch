import { PageContainer } from "@/app/types";

export function PageHeader({ children }: PageContainer) {
  return (
    <div className="bg-gray-100 w-full h-50 flex items-center justify-between space-y-5 px-28 text-black">
      {children}
    </div>
  )
}

export function PageHeaderContent({ children }: PageContainer) {
  return (
    <div className="flex flex-col justify-between gap-10">
      {children}
    </div>
  )
}

export function PageHeaderActions({ children }: PageContainer) {
  return (
    <div className="space-x-2 flex">
      {children}
    </div>
  )
}