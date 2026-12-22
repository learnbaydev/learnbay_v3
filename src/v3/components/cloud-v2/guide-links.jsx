import Link from "next/link";
const GUIDES = {
    network: { label: "Network engineer to cloud engineer", href: "/blogs/network-engineer-to-cloud-engineer" },
    qa: { label: "QA to DevOps engineer", href: "/blogs/qa-to-devops-engineer" },
    dba: { label: "DBA to cloud engineer", href: "/blogs/dba-to-cloud-engineer" },
    sysadmin: { label: "Sysadmin to DevOps engineer", href: "/blogs/sysadmin-to-devops-engineer" },
    itops: { label: "IT support to cloud engineer", href: "/blogs/it-support-to-cloud-engineer" },
};
/** the page's own guide first, then the others */
export function roleGuides(role) {
    const order = [role, ...Object.keys(GUIDES).filter((r) => r !== role)];
    return order.map((r) => GUIDES[r]);
}
export function CloudV2GuideLinks({ items }) {
    if (!items.length)
        return null;
    return (<nav aria-label="Cloud career guides" className="mx-auto mt-10 flex max-w-[65rem] flex-wrap items-center justify-center gap-x-3 gap-y-2.5">
      <p className="mr-1 text-sm font-semibold text-[#a1a1a6]">Career guides:</p>
      <ul className="contents">
        {items.map((c) => (<li key={c.href}>
            <Link href={c.href} className="inline-flex min-h-9 items-center rounded-full bg-[#1d1d1f] px-4 text-sm font-medium text-[#f5f5f7] ring-1 ring-white/10 transition-[box-shadow,color] hover:text-white hover:ring-[#6e8bff] focus-visible:ring-2 focus-visible:ring-[#6e8bff] focus-visible:outline-none">
              {c.label}
            </Link>
          </li>))}
      </ul>
    </nav>);
}
