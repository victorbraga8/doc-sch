
'use client'
import { Button } from "@/components/ui/button";
import { PageHeader, PageHeaderActions, PageHeaderContent } from "./page-container";
import { HeaderContentContainer } from "@/app/types";
import { usePathname } from "next/navigation";
import DialogAction from "../../dialog";
import SignOut from "@/components/buttons/sign-out-button";

export default function HeaderContainer({ content }: { content: HeaderContentContainer }) {
  console.log('Content: ', content)
  return (
    <>
      <PageHeader>
        <PageHeaderContent>
          <span className="capitalize text-gray-500 font-semibold">Doc Shc | {usePathname().replace("/", "")}</span>
          <div>
            <h1 className="text-2xl font-bold text-gray-700">{content?.title}</h1>
            <span className="text-sm">{content?.description}</span>
          </div>
        </PageHeaderContent>
        <PageHeaderActions>
          <SignOut />
          <DialogAction dialog={content?.dialog || []} />
          {content?.actions && Object.values(content?.actions).map((action, i) => {
            return (
              <Button key={i} onClick={action.method}>{action.name}</Button>
            )
          })}
        </PageHeaderActions>
      </PageHeader>
    </>
  )
}