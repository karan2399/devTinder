import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constant";

const Feed = () => {
  const [feedData, setFeedData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    const loadFeed = async () => {
      try {
        const results = await axios.get(BASE_URL + "user/feed", {
          withCredentials: true,
        });

        const data = results.data?.data ?? results.data?.feed ?? results.data;
        setFeedData(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load profiles. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadFeed();
  }, []);

  const acknowledgeProfile = async (status) => {
    const profile = feedData[0];
    if (!profile || actionLoading) return;

    setActionLoading(true);
    setActionError("");

    try {
      await axios.post(
        `${BASE_URL}request/send/${status}/${profile._id}`,
        {},
        { withCredentials: true },
      );
      setFeedData((currentFeed) => currentFeed.slice(1));
    } catch (err) {
      setActionError(
        err.response?.data?.message ||
          "Unable to save your response. Please try again.",
      );
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center my-10">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center my-10">
        <div className="alert alert-error max-w-md">
          <span>{error}</span>
        </div>
      </div>
    );
  }

  if (!feedData.length) {
    return (
      <div className="flex justify-center my-10">
        <p className="text-lg text-base-content/70">
          No profiles available right now.
        </p>
      </div>
    );
  }

  const profile = feedData[0];

  return (
    <div className="flex justify-center px-4 py-10">
      <div className="card bg-base-300 w-80 shadow-lg">
        {profile.photoUrl && (
          <figure className="h-64">
            <img
              className="h-full w-full object-cover"
              src={profile.photoUrl}
              alt={`${profile.firstName || ""} ${profile.lastName || ""}`.trim()}
            />
          </figure>
        )}
        <div className="card-body">
          <h2 className="card-title">
            {[profile.firstName, profile.lastName].filter(Boolean).join(" ")}
          </h2>
          {profile.age != null && profile.gender && (
            <p className="text-sm text-base-content/70">
              {profile.age} &middot; {profile.gender}
            </p>
          )}
          {profile.about && <p>{profile.about}</p>}
          {profile.skills?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {profile.skills.map((skill) => (
                <span className="badge badge-outline" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          )}
          {actionError && (
            <p className="text-sm text-error mt-2" role="alert">
              {actionError}
            </p>
          )}
          <div className="card-actions justify-between mt-4">
            <button
              className="btn btn-outline"
              type="button"
              disabled={actionLoading}
              onClick={() => acknowledgeProfile("ignored")}>
              Ignore
            </button>
            <button
              className="btn btn-primary"
              type="button"
              disabled={actionLoading}
              onClick={() => acknowledgeProfile("interested")}>
              Interested
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feed;
