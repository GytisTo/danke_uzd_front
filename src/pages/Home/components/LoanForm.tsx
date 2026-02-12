import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  EMPLOYMENT_TYPES,
  PROPERTY_TYPES,
  CO_APPLICANT_OPTIONS,
  type LoanApplicationFormValues,
} from "../types";
import { loanApplicationSchema } from "../schema";
import { preQualify } from "../../../api/preQualification";
import { toastMessage } from "../../../hooks/toastMessage";
import FormInput from "../../../components/FormInput";
import FormSelect from "../../../components/FormSelect";
import { Field } from "../../../components/Field";

export const LoanForm = () => {
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoanApplicationFormValues>({
    resolver: zodResolver(loanApplicationSchema),
    defaultValues: {
      coApplicant: "No",
    },
    mode: "onBlur",
  });

  const coApplicant = useWatch({ control, name: "coApplicant" });
  const showCoApplicant = coApplicant === "Yes";

  const onSubmit = async (data: LoanApplicationFormValues) => {
    try {
      const response = await preQualify(data);

      if (response.status === "approved") {
        toastMessage("success", response.message);
      } else if (response.status === "review") {
        toastMessage("warning", response.message);
      } else {
        toastMessage("error", response.message);
      }
    } catch (e) {
      const err = e as Error & { field?: string };

      const field = err.field as
        | FieldPath<LoanApplicationFormValues>
        | undefined;

      if (field) {
        setError(field, { type: "server", message: err.message });
      }

      toastMessage("error", err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Field
          label="Personal Number (personalNumber)"
          error={errors.personalNumber?.message}
        >
          <FormInput
            placeholder="YYYYMMDD-XXXX"
            {...register("personalNumber")}
          />
        </Field>

        <Field label="Email" error={errors.email?.message}>
          <FormInput
            type="email"
            placeholder="name@example.com"
            {...register("email")}
          />
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Phone" error={errors.phone?.message}>
          <FormInput
            placeholder="+46701234567 or 0701234567"
            {...register("phone")}
          />
        </Field>

        <Field
          label="Monthly Income (before tax)"
          error={errors.monthlyIncome?.message}
        >
          <FormInput
            type="number"
            placeholder="15000"
            {...register("monthlyIncome", { valueAsNumber: true })}
          />
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Employment Type" error={errors.employmentType?.message}>
          <FormSelect {...register("employmentType")}>
            <option value="">Select...</option>
            {EMPLOYMENT_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </FormSelect>
        </Field>

        <Field
          label="Requested Loan Amount"
          error={errors.requestedLoanAmount?.message}
        >
          <FormInput
            type="number"
            placeholder="100000"
            {...register("requestedLoanAmount", { valueAsNumber: true })}
          />
        </Field>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Property Type" error={errors.propertyType?.message}>
          <FormSelect {...register("propertyType")}>
            <option value="">Select...</option>
            {PROPERTY_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </FormSelect>
        </Field>

        <Field label="Co-applicant" error={errors.coApplicant?.message}>
          <FormSelect {...register("coApplicant")}>
            {CO_APPLICANT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </FormSelect>
        </Field>
      </div>

      {/* Conditional block */}
      {showCoApplicant && (
        <div className="rounded-xl border p-4 space-y-4">
          <div className="font-semibold">Co-applicant details</div>

          <div className="grid gap-4 md:grid-cols-2">
            <Field
              label="Co-applicant Monthly Income"
              error={errors.coApplicantMonthlyIncome?.message}
            >
              <FormInput
                type="number"
                placeholder="10000"
                {...register("coApplicantMonthlyIncome", {
                  valueAsNumber: true,
                })}
              />
            </Field>

            <Field
              label="Co-applicant Employment Type"
              error={errors.coApplicantEmploymentType?.message}
            >
              <FormSelect {...register("coApplicantEmploymentType")}>
                <option value="">Select...</option>
                {EMPLOYMENT_TYPES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </FormSelect>
            </Field>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-60"
      >
        Submit
      </button>
    </form>
  );
};
