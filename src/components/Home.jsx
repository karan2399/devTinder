import { Link } from "react-router";

const Home = () => {
  return (
    <main className="flex min-h-[calc(100dvh-8rem)] items-center justify-center bg-gradient-to-br from-primary/10 via-base-200 to-accent/10 px-4 py-10 sm:px-6 sm:py-16">
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="badge badge-primary badge-outline px-4 py-3">
            DevTinder · Developer community
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Find your people.
            <span className="block text-primary">Build together.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-base-content/70">
            Meet developers who share your interests, discover new
            collaborations, and grow your network one connection at a time.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/register"
              className="btn btn-primary rounded-full sm:btn-lg">
              Get started
            </Link>
            <Link
              to="/login"
              className="btn btn-outline btn-secondary rounded-full sm:btn-lg">
              Login
            </Link>
          </div>
        </div>

        <div className="card border border-base-content/10 bg-base-100 shadow-2xl">
          <div className="card-body p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              A community for builders
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Good things happen when developers connect.
            </h2>
            <div className="mt-5 space-y-4">
              <div className="flex gap-4 rounded-2xl bg-base-200 p-4">
                <span className="text-xl" aria-hidden="true">01</span>
                <div>
                  <h3 className="font-semibold">Discover developers</h3>
                  <p className="mt-1 text-sm text-base-content/65">
                    Find people with skills and interests like yours.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 rounded-2xl bg-base-200 p-4">
                <span className="text-xl" aria-hidden="true">02</span>
                <div>
                  <h3 className="font-semibold">Make meaningful connections</h3>
                  <p className="mt-1 text-sm text-base-content/65">
                    Say hello and grow your professional network.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 rounded-2xl bg-base-200 p-4">
                <span className="text-xl" aria-hidden="true">03</span>
                <div>
                  <h3 className="font-semibold">Build what’s next</h3>
                  <p className="mt-1 text-sm text-base-content/65">
                    Turn shared ideas into something real.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
