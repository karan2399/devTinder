import { Link, useLocation } from "react-router";

const PaymentFailure = () => {
  const { state } = useLocation();
  const checkoutStartFailed = state?.checkoutStartFailed;

  return (
    <main className="flex flex-1 items-center justify-center bg-base-200 px-4 py-12">
      <section className="card w-full max-w-xl border border-error/20 bg-base-100 text-center shadow-xl">
        <div className="card-body items-center p-8 sm:p-12">
          <span
            aria-hidden="true"
            className="flex h-20 w-20 items-center justify-center rounded-full bg-error/10 text-4xl font-bold text-error">
            !
          </span>
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-error">
            {checkoutStartFailed ? "Checkout unavailable" : "Checkout not completed"}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {checkoutStartFailed
              ? "We couldn’t start checkout."
              : "No charge was made."}
          </h1>
          <p className="mt-3 max-w-md leading-relaxed text-base-content/65">
            {checkoutStartFailed
              ? "Something went wrong while opening checkout. Please try again in a moment."
              : "Your payment was canceled or didn’t go through. You can try again whenever you’re ready."}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link to="/premium" className="btn btn-primary rounded-full px-6">
              Try again
            </Link>
            <Link to="/" className="btn btn-ghost rounded-full">
              Back to DevTinder
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PaymentFailure;
