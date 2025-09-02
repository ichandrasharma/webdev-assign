import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center space-y-4">
      <h1 className="text-3xl font-bold">School App</h1>
      <div className="space-x-4">
        <Link href="/addSchool" className="text-blue-600 underline">
          Add School
        </Link>
        <br></br>
        <Link href="/showSchools" className="text-blue-600 underline">
          Show Schools
        </Link>
      </div>
    </main>
  );
}
