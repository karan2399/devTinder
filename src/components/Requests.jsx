import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constant";

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [activeRequestId, setActiveRequestId] = useState("");

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const response = await axios.get(BASE_URL + "user/requests", {
          withCredentials: true,
        });
        const data = response.data?.data;
        if (!Array.isArray(data)) {
          throw new Error("The server returned an invalid requests list.");
        }
        setRequests(data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.response?.data ||
            err.message ||
            "Unable to load your requests.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadRequests();
  }, []);

  const reviewRequest = async (requestId, status) => {
    setActiveRequestId(requestId);
    setActionError("");
    try {
      await axios.post(
        `${BASE_URL}request/review/${status}/${requestId}`,
        {},
        { withCredentials: true },
      );
      setRequests((currentRequests) =>
        currentRequests.filter((request) => request._id !== requestId),
      );
    } catch (err) {
      setActionError(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to update this request. Please try again.",
      );
    } finally {
      setActiveRequestId("");
    }
  };

  return (
    <main className="min-h-[calc(100dvh-8rem)] bg-base-200 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <section className="mx-auto max-w-6xl">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Grow your network
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Connection requests
          </h1>
          <p className="mt-2 text-base-content/65">
            Review developers who would like to connect with you.
          </p>
        </header>

        {actionError && (
          <div className="alert alert-error mb-6" role="alert">
            <span>{actionError}</span>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-16">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        ) : error ? (
          <div className="alert alert-error" role="alert">
            <span>{error}</span>
          </div>
        ) : requests.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-base-content/20 bg-base-100 px-6 py-16 text-center">
            <h2 className="text-xl font-semibold">You’re all caught up</h2>
            <p className="mt-2 text-base-content/65">
              New connection requests will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {requests.map((request) => {
              const requester = request.fromUserId;
              const isBusy = activeRequestId === request._id;

              return (
                <article
                  className="card overflow-hidden border border-base-content/10 bg-base-100 shadow-lg"
                  key={request._id}>
                  {requester?.photoUrl ? (
                    <figure className="h-56 bg-base-300">
                      <img
                        className="h-full w-full object-cover"
                        src={requester.photoUrl}
                        alt={`${requester.firstName || "Developer"}'s profile`}
                      />
                    </figure>
                  ) : (
                    <div className="flex h-56 items-center justify-center bg-primary/10 text-5xl font-bold text-primary">
                      {requester?.firstName?.[0]?.toUpperCase() || "?"}
                    </div>
                  )}
                  <div className="card-body gap-3">
                    <div>
                      <h2 className="card-title text-xl">
                        {[requester?.firstName, requester?.lastName]
                          .filter(Boolean)
                          .join(" ") || "DevTinder member"}
                      </h2>
                      {(requester?.age || requester?.gender) && (
                        <p className="mt-1 text-sm capitalize text-base-content/60">
                          {[requester.age, requester.gender]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}
                    </div>
                    {requester?.about && (
                      <p className="line-clamp-3 text-sm leading-relaxed text-base-content/70">
                        {requester.about}
                      </p>
                    )}
                    {Array.isArray(requester?.skills) &&
                      requester.skills.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {requester.skills.map((skill) => (
                            <span className="badge badge-outline" key={skill}>
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    <div className="card-actions mt-2">
                      <button
                        className="btn btn-outline btn-error flex-1 rounded-full"
                        type="button"
                        disabled={isBusy}
                        onClick={() => reviewRequest(request._id, "rejected")}>
                        {isBusy ? "Updating..." : "Reject"}
                      </button>
                      <button
                        className="btn btn-success flex-1 rounded-full"
                        type="button"
                        disabled={isBusy}
                        onClick={() => reviewRequest(request._id, "accepted")}>
                        {isBusy ? "Updating..." : "Accept"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};

export default Requests;
