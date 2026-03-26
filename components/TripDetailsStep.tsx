type TripDetailsProps = {
  onNext: () => void;
};
/**
 * TripDetails
 *
 * Placeholder for step 1 of the booking flow.
 * Allows navigation to the next step.
 */
const TripDetails = ({ onNext }: TripDetailsProps) => {
  return (
    <>
      <p className="mt-1 text-sm text-gray-500">coming soon.</p>
      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={() => onNext()}
          className="rounded-lg cursor-pointer bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
        >
          Continue
        </button>
      </div>
    </>
  );
};

export default TripDetails;
