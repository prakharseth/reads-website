import type { committee } from "@/lib/site";

type Member = (typeof committee)[number];

/** Two initials for the placeholder avatar, until real photographs are supplied. */
export const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/** One member: avatar, name, role and a short profile. Shared by About Us and Our Members. */
export function MemberCard({ member, compact }: { member: Member; compact?: boolean }) {
  return (
    <div className={`flex gap-4 rounded-2xl border bg-card ${compact ? "p-5" : "p-6"}`}>
      <span
        aria-hidden
        className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-secondary font-display text-lg font-extrabold text-primary ring-1 ring-border"
      >
        {initials(member.name)}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-lg font-extrabold leading-snug">{member.name}</span>
        <span className="mt-0.5 block text-sm font-semibold text-primary">{member.role}</span>
        {member.note && <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{member.note}</span>}
      </span>
    </div>
  );
}
