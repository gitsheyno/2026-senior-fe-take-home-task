import { GetServerSideProps } from "next";
import { mockTripSummary } from "@/lib/mockData";
import type { TripSummaryData } from "@/lib/types";
import BookingFlow from "@/components/BookingFlow";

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

export default function BookingPage(props: BookingPageProps) {
  return <BookingFlow {...props} />;
}
