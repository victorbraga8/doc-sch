import SignOut from "../buttons/sign-out-button";
import DialogClinic from "../generics/dialog";

export default function ActionBar() {
  return (
    <>
      <div className="bg-cyan-900 h-12 w-full flex justify-between items-center px-80 fixed">
        <DialogClinic />
        <SignOut />
      </div>
    </>
  )
}