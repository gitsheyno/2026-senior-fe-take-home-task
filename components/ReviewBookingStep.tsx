type ReviewBookingStepProps = {
  travellerDetails: {
    firstName: string;
    lastName: string;
    email: string;
    travellers: string;
    phone?: string;
    specialRequests?: string;
  };
  onBack: () => void;
};

/**
 * ReviewBookingStep
 *
 * Displays entered traveller details for review
 * before proceeding to payment.
 */
const ReviewBookingStep = ({
  travellerDetails,
  onBack,
}: ReviewBookingStepProps) => {
  return (
    <>
      <div className="mt-6 rounded-lg border border-gray-200 p-4 text-sm text-gray-700">
        <p>
          <strong>Name:</strong> {travellerDetails.firstName}{" "}
          {travellerDetails.lastName}
        </p>
        <p>
          <strong>Email:</strong> {travellerDetails.email}
        </p>
        <p>
          <strong>Travellers:</strong> {travellerDetails.travellers}
        </p>
        {travellerDetails.phone && (
          <p>
            <strong>Phone:</strong> {travellerDetails.phone}
          </p>
        )}
        {travellerDetails.specialRequests && (
          <p>
            <strong>Special requests:</strong>
            {travellerDetails.specialRequests}
          </p>
        )}
      </div>

      <div className="mt-6 flex justify-start">
        <button
          type="button"
          onClick={() => onBack()}
          className="rounded-lg cursor-pointer border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Back
        </button>
      </div>
    </>
  );
};

export default ReviewBookingStep;
