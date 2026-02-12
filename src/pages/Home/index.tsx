import { LoanForm } from "./components/LoanForm";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="w-full max-w-3xl p-6">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold">Loan Application</h1>
          <p className="mt-1 text-sm text-gray-600">
            Fill in your details to request a loan.
          </p>

          <div className="mt-6">
            <LoanForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
