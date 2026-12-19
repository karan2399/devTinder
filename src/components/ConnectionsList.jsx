import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../redux/slices/connectionSlice";
import ConnectionCard from "./ConnectionCard";

const ConnectionsList = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadConnections = async () => {
      try {
        const response = await axios.get(BASE_URL + "user/connections", {
          withCredentials: true,
        });
        const data = response.data?.data;
        if (!Array.isArray(data)) {
          throw new Error("The server returned an invalid connections list.");
        }
        dispatch(addConnections(data));
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.response?.data ||
            err.message ||
            "Unable to load your connections.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadConnections();
  }, [dispatch]);

  return (
    <main className="min-h-[calc(100dvh-8rem)] bg-base-200 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <section className="mx-auto max-w-6xl">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Your network
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Connections
          </h1>
          <p className="mt-2 text-base-content/65">
            Developers you’ve connected with on DevTinder.
          </p>
        </header>

        {loading ? (
          <div className="flex justify-center py-16">
            <span className="loading loading-spinner loading-lg text-primary" />
          </div>
        ) : error ? (
          <div className="alert alert-error" role="alert">
            <span>{error}</span>
          </div>
        ) : connections.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-base-content/20 bg-base-100 px-6 py-16 text-center">
            <h2 className="text-xl font-semibold">No connections yet</h2>
            <p className="mt-2 text-base-content/65">
              When you connect with developers, they’ll show up here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {connections.map((connection) => (
              <ConnectionCard
                connection={connection}
                key={connection._id}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default ConnectionsList;
