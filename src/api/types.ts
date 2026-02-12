export type PreQualificationResponse = {
  status: "approved" | "review" | "declined";
  message: string;
  maxLoanAmount: number;
  requestedAmount: number;
};

export type ApiError = {
  ok: false;
  field?: string;
  message: string;
};
