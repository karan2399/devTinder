import { Link } from "react-router";

const PaymentSuccess = () => {
  return (
    <main className="flex flex-1 items-center justify-center bg-base-200 px-4 py-12">
      <section className="card w-full max-w-xl border border-success/20 bg-base-100 text-center shadow-xl">
        <div className="card-body items-center p-8 sm:p-12">
          <span
            aria-hidden="true"
            className="flex h-20 w-20 items-center justify-center rounded-full bg-success/10 text-4xl font-bold text-success">
            ✓
          </span>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-success">
            Payment complete
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Welcome to Premium!
          </h1>
          <p className="mt-3 max-w-md leading-relaxed text-base-content/65">
            Your checkout was completed. Your premium benefits will be
            available with your account.
          </p>
          <Link to="/" className="btn btn-primary mt-6 rounded-full px-6">
            Continue to DevTinder
          </Link>
        </div>
      </section>
    </main>
  );
};

export default PaymentSuccess;
