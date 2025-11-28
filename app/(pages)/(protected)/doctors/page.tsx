import { PageHeader, PageHeaderActions, PageHeaderContent } from "@/components/generics/page-container";
import { Button } from "@/components/ui/button";

export default function DoctorsPage() {
  return (
    <>
      {/* <PageHeader>
        <PageHeaderContent>
          <h1 className="text-white">TEXTO</h1>
          <PageHeaderActions>
            <Button>TESTE</Button>
          </PageHeaderActions>
        </PageHeaderContent>
      </PageHeader> */}

      <div className=" bg-black w-full h-50 flex items-center justify-between space-y-5">
        <div className="text-white space-y-1">
          <h1 className="text-2xl">Page Medical</h1>
          <span className="text-sm">Page Description</span>
        </div>
        <Button>TESTE</Button>
      </div>
    </>
  )
}