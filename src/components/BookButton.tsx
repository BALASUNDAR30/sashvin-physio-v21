"use client";

import { useBooking } from "./BookingProvider";

interface Props {
  children: React.ReactNode;
  className?: string;
  service?: string;
}

/** Replaces the PHP site's `<button class="open-booking">` triggers. */
export function BookButton({ children, className = "btn btn-primary", service }: Props) {
  const { open } = useBooking();
  return (
    <button type="button" className={`${className} open-booking`} onClick={() => open(service)}>
      {children}
    </button>
  );
}
