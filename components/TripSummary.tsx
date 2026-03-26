import { Calendar, MapPin } from "lucide-react";
import tripHero from "@/public/trip-hero.jpg";
import Image from "next/image";
import type { TripSummaryData } from "@/lib/types";

type TripSummaryProps = {
  trip: TripSummaryData;
};
/**
 * TripSummary
 *
 * Displays server-provided trip information.
 * Includes title, dates, and location overview.
 */
const TripSummary = ({ trip }: TripSummaryProps) => {
  return (
    <section
      aria-labelledby="trip-summary-title"
      className="overflow-hidden rounded-xl bg-white shadow-md"
    >
      <div className="relative h-40 sm:h-48">
        <Image
          property="true"
          src={tripHero}
          alt={trip.image.alt}
          className="h-full w-full object-cover"
          width={1200}
          height={600}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"
        />

        <div className="absolute bottom-4 left-4 right-4">
          <h2
            id="trip-summary-title"
            className="text-xl font-semibold text-white sm:text-2xl"
          >
            {trip.title}
          </h2>
          <p className="mt-0.5 text-sm text-white/80">{trip.subtitle}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 px-4 py-3 text-sm text-gray-600 sm:gap-6 sm:px-6">
        <span className="flex items-center gap-1.5">
          <Calendar aria-hidden="true" className="h-4 w-4 text-teal-600" />
          {trip.dates.label}
        </span>

        <span className="flex items-center gap-1.5">
          <MapPin aria-hidden="true" className="h-4 w-4 text-teal-600" />
          {trip.location}
        </span>
      </div>
    </section>
  );
};
export default TripSummary;
