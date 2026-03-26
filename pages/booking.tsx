import { GetServerSideProps } from "next";
import { mockTripSummary } from "@/lib/mockData";
import type { TripSummaryData } from "@/lib/types";
import BookingFlow from "@/components/BookingFlow";

/**
 * Booking Page (SSR)
 *
 * This page uses Next.js getServerSideProps to fetch initial data on the server.
 * In this implementation, a mocked trip summary and a message are resolved on the server
 * and passed to the client as props.
 *
 */
type BookingPageProps = {
  message: string;
  trip: TripSummaryData;
};

export const getServerSideProps: GetServerSideProps<
  BookingPageProps
> = async () => {
  return {
    props: {
      message: "Welcome to the booking page",
      trip: mockTripSummary,
    },
  };
};

export default function BookingPage(props: BookingPageProps) {
  return <BookingFlow {...props} />;
}
