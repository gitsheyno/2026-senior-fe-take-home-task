import type { TripSummaryData } from "@/lib/types";
import { steps } from "@/lib/bookingSteps";
import { useState } from "react";
import BookingForm from "./BookingFromStep";
import StepIndicator from "./StepIndicator";
import TripSummary from "./TripSummary";
import TripDetails from "./TripDetailsStep";
import ReviewBookingStep from "./ReviewBookingStep";
import { BookingFormValues } from "@/lib/bookingFormSchema";

type BookingPageProps = {
  message: string;
  trip: TripSummaryData;
};

const initialTravellerDetails: BookingFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  travellers: "",
  phone: "",
  specialRequests: "",
};

const BookingFlow = ({ message, trip }: BookingPageProps) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(2);
  const [travellerDetails, setTravellerDetails] = useState<BookingFormValues>(
    initialTravellerDetails
  );
  return (
    <div className="min-h-screen bg-teal-50/60">
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <span className="text-xl font-semibold tracking-tight text-gray-900">
            Voyageur
          </span>
          <span className="text-xs text-gray-500">Secure booking</span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
        <div className="mb-10">
          <StepIndicator steps={steps} currentStep={currentStep} />
        </div>

        {currentStep === 1 && (
          <div className="rounded-xl bg-white p-6 shadow-md sm:p-8">
            <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Trip Details
            </h1>
            <TripDetails onNext={() => setCurrentStep(2)} />
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <TripSummary trip={trip} />
            <div className="rounded-xl bg-white p-6 shadow-md sm:p-8">
              <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
                Traveller details
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Please fill in the details for the lead traveller.
              </p>

              <div className="mt-6">
                <BookingForm
                  defaultValues={travellerDetails}
                  onBack={() => setCurrentStep(1)}
                  onSubmitSuccess={(values) => {
                    setTravellerDetails(values);
                    setCurrentStep(3);
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="rounded-xl bg-white p-6 shadow-md sm:p-8">
            <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              Payment
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Review your traveller details before payment.
            </p>
            <ReviewBookingStep
              travellerDetails={travellerDetails}
              onBack={() => setCurrentStep(2)}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default BookingFlow;
