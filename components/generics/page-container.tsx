import { PageContainer } from "@/app/types";

export function PageHeader({ children }: PageContainer) {
  return (
    <div className="bg-white">
      {children}
    </div>
  )
}

export function PageHeaderContent({ children }: PageContainer) {
  return (
    <div>
      {children}
    </div>
  )
}

export function PageHeaderActions({ children }: PageContainer) {
  return (
    <div>
      {children}
    </div>
  )
}