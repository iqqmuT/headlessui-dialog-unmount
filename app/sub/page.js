import Link from "next/link";

export default function SubPage() {
  return (
    <div className="flex w-full flex-col items-center justify-between py-32 px-16">
      <Link href="/">Go back</Link>
    </div>
  );
}
