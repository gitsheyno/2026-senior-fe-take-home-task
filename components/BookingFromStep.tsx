import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormField from "./FormField";
import {
  bookingFormSchema,
  type BookingFormValues,
} from "@/lib/bookingFormSchema";
import { useEffect } from "react";

type BookingFormProps = {
  defaultValues: BookingFormValues;
  onSubmitSuccess: (values: BookingFormValues) => void;
  onBack: () => void;
};

/**
 * BookingForm
 *
 * Handles traveller input, validation, and submission.
 * Uses React Hook Form + Zod for state and validation.
 */
const BookingForm = ({
  onSubmitSuccess,
  onBack,
  defaultValues,
}: BookingFormProps) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const onSubmit = async (data: BookingFormValues) => {
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Booking form submitted:", data);
    onSubmitSuccess(data);
  };

  const inputBase =
    "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600";

  const errorClass = "border-red-500 focus:ring-red-500 focus:border-red-500";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="firstName"
          label="First Name"
          error={errors.firstName?.message}
          required
        >
          <input
            required
            aria-required="true"
            id="firstName"
            type="text"
            {...register("firstName")}
            className={`${inputBase} ${errors.firstName ? errorClass : ""}`}
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
            autoComplete="given-name"
          />
        </FormField>

        <FormField
          id="lastName"
          label="Last Name"
          error={errors.lastName?.message}
          required
        >
          <input
            required
            aria-required="true"
            id="lastName"
            type="text"
            {...register("lastName")}
            className={`${inputBase} ${errors.lastName ? errorClass : ""}`}
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
            autoComplete="family-name"
          />
        </FormField>
      </div>

      <FormField
        id="email"
        label="Email"
        error={errors.email?.message}
        required
      >
        <input
          required
          aria-required="true"
          id="email"
          type="email"
          {...register("email")}
          className={`${inputBase} ${errors.email ? errorClass : ""}`}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          autoComplete="email"
        />
      </FormField>
      <FormField
        id="travellers"
        label="Number of travellers"
        error={errors.travellers?.message}
        required
      >
        <select
          required
          aria-required="true"
          id="travellers"
          {...register("travellers")}
          className={`${inputBase} ${errors.travellers ? errorClass : ""}`}
          aria-invalid={!!errors.travellers}
          aria-describedby={errors.travellers ? "travellers-error" : undefined}
        >
          <option value="">Select travellers</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <option key={n} value={String(n)}>
              {n} {n === 1 ? "traveller" : "travellers"}
            </option>
          ))}
        </select>
      </FormField>

      <div className="border-t border-gray-200 pt-5">
        <p className="mb-4 text-sm font-medium text-gray-600">
          Optional details
        </p>

        <div className="space-y-5">
          <FormField id="phone" label="Phone" error={errors.phone?.message}>
            <input
              id="phone"
              type="tel"
              {...register("phone")}
              className={`${inputBase} ${errors.phone ? errorClass : ""}`}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              autoComplete="tel"
            />
          </FormField>

          <FormField
            id="specialRequests"
            label="Special requests"
            error={errors.specialRequests?.message}
          >
            <textarea
              id="specialRequests"
              rows={3}
              {...register("specialRequests")}
              className={`${inputBase} resize-none`}
              aria-invalid={!!errors.specialRequests}
              aria-describedby={
                errors.specialRequests ? "specialRequests-error" : undefined
              }
            />
          </FormField>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Back
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="cursor-pointer flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing…
            </>
          ) : (
            "Continue to Payment"
          )}
        </button>
      </div>
    </form>
  );
};

export default BookingForm;
