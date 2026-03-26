import { GetServerSideProps } from "next";
import { mockTripSummary } from "@/lib/mockData";
import type { TripSummaryData } from "@/lib/types";

type BookingPageProps = {
  message: string;
  trip: TripSummaryData;
};

export const getServerSideProps: GetServerSideProps<
  BookingPageProps
> = async () => {
  return {
    props: {
      message: "Welcome to the booking page!",
      trip: mockTripSummary,
    },
  };
};

export default function BookingPage({ message, trip }: BookingPageProps) {
  console.log(message, trip);
  return (
    <main>
      <p>Your implementation goes here.</p>
    </main>
  );
}
