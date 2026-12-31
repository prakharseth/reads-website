import { ArrowRight, UserRound } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { TeamMember } from "@/lib/team";
import { cn } from "@/lib/utils";

/** Round photo, or the standard avatar for people without one. */
export function MemberAvatar({ member, className }: { member: TeamMember; className?: string }) {
  const frame = cn("shrink-0 rounded-full border-4 border-card bg-secondary ring-1 ring-border", className);
  if (member.photo) {
    return (
      <img
        src={member.photo}
        alt={`Portrait of ${member.name}`}
        width={720}
        height={720}
        loading="lazy"
        decoding="async"
        className={cn(frame, "object-cover")}
      />
    );
  }
  return (
    <span aria-hidden className={cn(frame, "grid place-items-center overflow-hidden text-primary/55")}>
      <UserRound className="h-1/2 w-1/2" strokeWidth={1.5} />
    </span>
  );
}

/**
 * "Read more" link that opens the full profile in a pop-up. The nearest `relative`
 * parent becomes the click area, so the whole card opens it.
 */
function ReadMore({ member, className }: { member: TeamMember; className?: string }) {
  if (!member.bio) return null;
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 font-display text-sm font-bold text-primary after:absolute after:inset-0 after:rounded-2xl hover:underline focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring",
          className,
        )}
      >
        Read more<span className="sr-only"> about {member.name}</span>
        <ArrowRight className="h-4 w-4" aria-hidden />
      </DialogTrigger>
      <DialogContent className="flex max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl flex-col gap-0 overflow-hidden rounded-2xl p-0 sm:rounded-2xl">
        <div className="flex shrink-0 items-center gap-4 border-b bg-secondary p-5 pr-12 sm:gap-6 sm:p-7 sm:pr-14">
          <MemberAvatar member={member} className="h-20 w-20 sm:h-28 sm:w-28" />
          <div className="min-w-0">
            <DialogTitle className="text-xl font-extrabold leading-tight sm:text-2xl">{member.name}</DialogTitle>
            <DialogDescription className="mt-1.5 text-sm font-semibold leading-snug text-primary sm:text-base">
              {member.title ?? member.role}
            </DialogDescription>
          </div>
        </div>
        <div
          tabIndex={0}
          className="min-h-0 space-y-4 overflow-y-auto p-5 text-base leading-relaxed text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:p-7"
        >
          {member.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** The President: large photo beside the name and the opening lines of the profile. */
export function PresidentFeature({ member }: { member: TeamMember }) {
  return (
    <div className="relative grid items-center gap-6 text-center sm:grid-cols-[auto_1fr] sm:gap-10 sm:text-left lg:gap-14">
      <MemberAvatar member={member} className="mx-auto h-44 w-44 sm:h-52 sm:w-52 lg:h-60 lg:w-60" />
      <div className="max-w-3xl">
        <p className="font-display text-base font-bold text-primary">{member.role}</p>
        <h2 className="mt-1 text-3xl font-extrabold sm:text-4xl">{member.name}</h2>
        {member.bio?.[0] && (
          <p className="mt-4 line-clamp-3 text-lg leading-relaxed text-muted-foreground">{member.bio[0]}</p>
        )}
        <ReadMore member={member} className="mt-5 text-base" />
      </div>
    </div>
  );
}

/** Secretary, Treasurer and the About Us leaders: photo beside name and role. */
export function OfficerCard({ member }: { member: TeamMember }) {
  return (
    <div className="relative flex h-full items-center gap-5 rounded-2xl border bg-card p-5 transition-shadow hover:shadow-md sm:p-6">
      <MemberAvatar member={member} className="h-24 w-24" />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-primary">{member.role}</p>
        <h3 className="mt-0.5 text-lg font-extrabold leading-snug">{member.name}</h3>
        <ReadMore member={member} className="mt-3" />
      </div>
    </div>
  );
}

/** Management: photo or avatar above name and role. */
export function ManagementCard({ member }: { member: TeamMember }) {
  return (
    <div className="relative flex h-full flex-col items-center rounded-2xl border bg-card p-6 text-center transition-shadow hover:shadow-md">
      <MemberAvatar member={member} className="h-28 w-28" />
      <h3 className="mt-4 text-lg font-extrabold leading-snug">{member.name}</h3>
      <p className="mt-1 max-w-60 text-sm font-semibold leading-snug text-primary">{member.role}</p>
      <ReadMore member={member} className="mt-auto pt-4" />
    </div>
  );
}
