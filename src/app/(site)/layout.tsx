import { BookingProvider } from "@/components/BookingProvider";
import { PhysioFX } from "@/components/PhysioFX";
import { PageLoader } from "@/components/PageLoader";
import { MotionEffects } from "@/components/MotionEffects";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CLINIC, SERVICES } from "@/lib/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <BookingProvider
      services={SERVICES.map((s) => s.listTitle)}
      shifts={CLINIC.shifts}
      clinicLabel={CLINIC.clinicLabel}
      phoneHref={CLINIC.phoneHref}
      phoneText={CLINIC.phoneDisplay}
    >
      <PageLoader />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <MotionEffects />
      <PhysioFX />
    </BookingProvider>
  );
}
