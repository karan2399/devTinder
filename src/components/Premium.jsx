import { useState } from "react";
import { BASE_URL } from "../utils/constant";
import axios from "axios";
import { useNavigate } from "react-router";

const benefits = [
  {
    icon: "↗",
    title: "Be seen by more developers",
    description:
      "Get a profile spotlight so the right people can find you sooner.",
  },
  {
    icon: "♡",
    title: "See who’s interested",
    description: "Know who wants to connect and spend less time guessing.",
  },
  {
    icon: "∞",
    title: "More ways to connect",
    description:
      "Send unlimited connection requests and keep growing your network.",
  },
  {
    icon: "⌕",
    title: "Find your kind of people",
    description:
      "Use advanced filters to discover developers by skills and interests.",
  },
];

const Premium = () => {
  const [yearlyBilling, setYearlyBilling] = useState(true);
  const [isStartingCheckout, setIsStartingCheckout] = useState(false);
  const navigate = useNavigate();
  const price = yearlyBilling ? 8 : 12;

  const handlePremium = async () => {
    if (isStartingCheckout) return;

    setIsStartingCheckout(true);
    try {
      const response = await axios.post(BASE_URL + "payments/create-order", {
        price: price,
        successUrl: `${window.location.origin}/success`,
        cancelUrl: `${window.location.origin}/failure`,
      });

      if (!response.data?.url) {
        throw new Error("Checkout URL was not returned by the server.");
      }

      window.location.href = response.data.url;
    } catch (error) {
      console.error("Payment error:", error);
      navigate("/failure", { state: { checkoutStartFailed: true } });
    } finally {
      setIsStartingCheckout(false);
    }
  };

  return (
    <main className="flex-1 bg-base-200 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto w-full max-w-6xl">
        <section className="relative overflow-hidden rounded-[2rem] bg-secondary px-6 py-10 text-secondary-content shadow-xl sm:px-10 sm:py-14 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[40px] border-accent/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 right-40 h-72 w-72 rounded-full bg-primary/30 blur-3xl"
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <span className="badge border-accent/40 bg-accent/15 px-4 py-3 font-semibold text-accent">
                ✦ DevTinder Premium
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Make your next
                <span className="block text-accent">connection count.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary-content/75 sm:text-lg">
                More visibility, better discoveries, and a little less
                wondering. Make room for the connections that move you forward.
              </p>
            </div>
            <div className="hidden items-center justify-center lg:flex">
              <div className="flex h-48 w-48 rotate-3 items-center justify-center rounded-[2.5rem] border border-accent/30 bg-base-100/10 shadow-2xl backdrop-blur-sm">
                <div className="flex h-32 w-32 -rotate-6 items-center justify-center rounded-full bg-accent text-6xl text-secondary shadow-lg">
                  ✦
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_21rem] lg:items-start lg:gap-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">
              A better way to connect
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Your community, with more possibility.
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-base-content/65">
              Premium gives you the tools to show up, find your people, and
              build a network that goes beyond the usual scroll.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="card border border-base-content/10 bg-base-100 shadow-sm transition-shadow hover:shadow-md">
                  <div className="card-body flex-row gap-4 p-5 sm:p-6">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-2xl font-bold text-primary">
                      {benefit.icon}
                    </span>
                    <div>
                      <h3 className="font-bold">{benefit.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-base-content/65">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="card border border-accent/50 bg-base-100 shadow-xl shadow-secondary/10">
            <div className="card-body p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
                    Premium
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold">
                    Your next step
                  </h2>
                </div>
                <span className="badge badge-accent px-3 py-3 font-semibold">
                  Best value
                </span>
              </div>

              <div className="mt-5 flex items-end gap-2">
                <span className="text-5xl font-extrabold tracking-tight">
                  ${price}
                </span>
                <span className="pb-1 text-sm text-base-content/60">
                  / month
                </span>
              </div>
              <p className="mt-1 text-sm text-base-content/60">
                {yearlyBilling ? "Billed yearly at $96" : "Billed monthly"}
              </p>

              <div
                role="group"
                className="mt-6 grid grid-cols-2 rounded-full bg-base-200 p-1"
                aria-label="Choose billing period">
                <button
                  type="button"
                  aria-pressed={!yearlyBilling}
                  onClick={() => setYearlyBilling(false)}
                  className={`rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                    !yearlyBilling
                      ? "bg-base-100 text-base-content shadow-sm"
                      : "text-base-content/65 hover:text-base-content"
                  }`}>
                  Monthly
                </button>
                <button
                  type="button"
                  aria-pressed={yearlyBilling}
                  onClick={() => setYearlyBilling(true)}
                  className={`rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                    yearlyBilling
                      ? "bg-base-100 text-base-content shadow-sm"
                      : "text-base-content/65 hover:text-base-content"
                  }`}>
                  Yearly <span className="text-primary">−33%</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handlePremium}
                disabled={isStartingCheckout}
                className="btn btn-primary mt-6 w-full rounded-full">
                {isStartingCheckout ? "Opening checkout…" : "Get Premium"}
                <span aria-hidden="true">→</span>
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-base-content/55">
                Choose the plan that fits you. Cancel anytime.
              </p>

              <div className="my-2 border-t border-base-content/10" />
              <ul className="space-y-3 text-sm">
                {[
                  "Profile spotlight",
                  "See who’s interested",
                  "Unlimited connection requests",
                  "Advanced discovery filters",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
};

export default Premium;
