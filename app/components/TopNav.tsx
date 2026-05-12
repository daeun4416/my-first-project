import Link from "next/link";

const links = [
  { href: "/pos", label: "주문" },
  { href: "/kitchen", label: "주방" },
  { href: "/admin", label: "관리" },
];

export function TopNav() {
  return (
    <nav className="mb-6 flex flex-wrap gap-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="rounded-md border border-stone-300 bg-white px-5 py-4 text-base font-semibold text-stone-900 shadow-sm transition hover:border-emerald-700 hover:text-emerald-800 sm:px-5 sm:py-3"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
