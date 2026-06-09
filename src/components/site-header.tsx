import Link from "next/link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/employees", label: "Employees" },
  { href: "/availability", label: "Availability" },
  { href: "/schedule", label: "Schedule" },
];

export function SiteHeader() {
  return (
    <header>
      <div className="retro-titlebar px-3 py-2">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold tracking-tight text-[#003366]">
            Bar Manager 2000
          </span>
          <span className="text-[11px] text-[#555]">
            &mdash; staff &amp; scheduling tool
          </span>
        </div>
      </div>
      <nav className="border-b border-[#999] bg-[#ececec] px-3 py-1 text-[12px]">
        {nav.map((item, i) => (
          <span key={item.href}>
            {i > 0 && <span className="mx-1 text-[#999]">|</span>}
            <Link href={item.href}>{item.label}</Link>
          </span>
        ))}
      </nav>
    </header>
  );
}
