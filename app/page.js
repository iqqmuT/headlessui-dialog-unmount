import Link from "next/link";
import { DialogTest } from "./dialog";

export default function Home() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-white/90">
      <main className="flex min-h-screen w-full flex-col items-center justify-between py-32 px-16">
        <DialogTest />
        <Link href="sub">Go to another page</Link>
      </main>
    </div>
  );
}
