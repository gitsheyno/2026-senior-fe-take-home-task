import type { TripSummaryData } from "@/lib/types";
import { steps } from "@/lib/bookingSteps";
import { useState } from "react";
import BookingForm from "./BookingFrom";
import StepIndicator from "./StepIndicator";
import TripSummary from "./TripSummary";

type BookingPageProps = {
  message: string;
  trip: TripSummaryData;
};

const BookingFlow = ({ message, trip }: BookingPageProps) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(2);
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
              Step 1
            </h1>
            <p className="mt-1 text-sm text-gray-500">Step 1 – coming soon.</p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
              >
                Continue
              </button>
            </div>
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
                  onBack={() => setCurrentStep(1)}
                  onSubmitSuccess={() => setCurrentStep(3)}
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
            <p className="mt-1 text-sm text-gray-500">Step 3 – coming soon.</p>

            <div className="mt-6 flex justify-start">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Back
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default BookingFlow;
