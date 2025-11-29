
'use client'
import { Button } from "@/components/ui/button";
import { PageHeader, PageHeaderActions, PageHeaderContent } from "./page-container";
import { HeaderContentContainer } from "@/app/types";
import { usePathname } from "next/navigation";

export default function HeaderContainer({ content }: { content: HeaderContentContainer }) {
  return (
    <>
      <PageHeader>
        <PageHeaderContent>
          <span className="capitalize">Doc Shc | {usePathname().replace("/", "")}</span>
          <div>
            <h1 className="text-2xl">{content.title}</h1>
            <span className="text-sm">{content.description}</span>
          </div>
        </PageHeaderContent>
        <PageHeaderActions>
          {content?.actions && Object.values(content.actions).map((action, i) => {
            return (
              <Button key={i} onClick={action.method}>{action.name}</Button>
            )
          })}
        </PageHeaderActions>
      </PageHeader>
    </>
  )
}