'use server'
import { db } from "@/app/db"
import ActionBar from "./action-bar";

export async function List() {
  const res = await db.query.clinicsTable.findMany();
  return (
    <>
      <ActionBar />
      <div className="flex flex-row ">
        <div className="w-screen text-white mx-auto text-center">
          <h1 className="font-bold text-2xl">
            List Server
          </h1>
          <div>
            <ul>
              {res ? res.map((r, i) =>
                <li key={i}>
                  <span className="text-amber-600">{r.name}</span>
                </li>
              ) : 'No Data'}
            </ul>
          </div>
        </div>

      </div>
    </>
  )
}