import { CalendarDays } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/** The scheduling link (Calendly/Cal.com) from NEXT_PUBLIC_BOOKING_URL, or "" when unset. */
export const bookingHref = site.contact.booking;

/** A quiet "or book a call" link for under a hero's buttons. Renders nothing without a booking URL. */
export function BookCallLink({ className, style }: { className?: string; style?: React.CSSProperties }) {
  if (!bookingHref) return null;
  return (
    <a
      href={bookingHref}
      target="_blank"
      rel="noopener noreferrer"
      style={style}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 text-sm text-text-2 transition-colors hover:text-text",
        className,
      )}
    >
      <CalendarDays aria-hidden className="size-4 text-lavender" />
      <span>
        Or <span className="underline decoration-line-strong underline-offset-4">book a free 30-min call</span>, in your time zone
      </span>
    </a>
  );
}
