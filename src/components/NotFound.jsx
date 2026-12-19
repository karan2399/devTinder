import { Link } from "react-router";

const NotFound = () => {
  return (
    <main className="flex min-h-[calc(100dvh-8rem)] items-center justify-center bg-base-200 px-4 py-12">
      <section className="card w-full max-w-lg border border-base-content/10 bg-base-100 text-center shadow-xl">
        <div className="card-body items-center p-8 sm:p-12">
          <span className="text-6xl font-black text-primary">404</span>
          <h1 className="mt-2 text-2xl font-bold">Page not found</h1>
          <p className="text-base-content/65">
            This page may have moved or the address might be incorrect.
          </p>
          <Link className="btn btn-primary mt-4" to="/home">
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
};

export default NotFound;
