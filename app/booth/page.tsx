import Link from "next/link";

const entryLinks = [
  {
    href: "/pos",
    title: "홀 - 주문 입력",
  },
  {
    href: "/kitchen",
    title: "주방 - 주문 목록",
  },
  {
    href: "/admin",
    title: "전체 주문 목록 확인",
  },
];

export default function BoothPage() {
  return (
    <main className="min-h-screen bg-stone-100 px-4 py-8 text-stone-950 sm:px-6 lg:px-8">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-4xl flex-col justify-center">
        <header className="mb-8 text-center">
          <p className="text-sm font-semibold text-emerald-700">Pub POS</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
            주점 포스기
          </h1>
        </header>

        <div className="grid gap-4">
          {entryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="w-full rounded-lg border border-stone-300 bg-white p-6 text-2xl font-bold shadow-sm transition hover:border-emerald-700 hover:shadow-md sm:p-8"
            >
              {link.title}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
