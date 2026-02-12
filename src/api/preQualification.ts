import type { LoanApplicationFormValues } from "../pages/Home/types";
import type { ApiError, PreQualificationResponse } from "./types";

export async function preQualify(
  payload: LoanApplicationFormValues,
): Promise<PreQualificationResponse> {
  const res = await fetch("/api/pre-qualification", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = (await res.json()) as ApiError;
    const e = new Error(err.message) as Error & { field?: string };
    e.field = err.field;
    throw e;
  }

  return (await res.json()) as PreQualificationResponse;
}
