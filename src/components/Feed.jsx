import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../redux/slices/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const feedData = useSelector((store) => store.feed);
  const dispatch = useDispatch();
  const [actionLoading, setActionLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const loadFeed = async () => {
    if (feedData.length) return;
    try {
      const response = await axios.get(BASE_URL + "user/feed", {
        withCredentials: true,
      });
      if (response) {
        dispatch(addFeed(response?.data?.data));
      }
    } catch (err) {}
  };

  useEffect(() => {
    loadFeed();
  }, []);

  const handleRequest = async (status) => {
    const user = feedData[0];
    if (!user || actionLoading) return;

    setActionLoading(true);
    try {
      await axios.post(
        `${BASE_URL}request/send/${status}/${user._id}`,
        {},
        { withCredentials: true },
      );
      dispatch(addFeed(feedData.slice(1)));
      setToast({
        type: "success",
        message:
          status === "interested"
            ? `Connection request sent to ${user.firstName}.`
            : `${user.firstName}'s profile was ignored.`,
      });
    } catch (err) {
      setToast({
        type: "error",
        message:
          err.response?.data?.message ||
          err.response?.data ||
          "Unable to update this profile. Please try again.",
      });
    } finally {
      setActionLoading(false);
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    feedData && (
      <>
        {toast && (
          <div className="toast toast-top toast-center z-50">
            <div
              className={`alert ${toast.type === "success" ? "alert-success" : "alert-error"}`}
              role="status">
              <span>{toast.message}</span>
            </div>
          </div>
        )}

        <main className="flex min-h-[calc(100dvh-8rem)] items-center justify-center bg-base-200 px-4 py-8 sm:px-6 sm:py-10">
          <section className="w-full max-w-2xl">
            <div className="mb-8 text-center sm:mb-10">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Find your people
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Discover developers
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-base-content/65">
                Meet people who share your interests, exchange ideas, and build
                something great together.
              </p>
            </div>

            <div className="flex justify-center">
              {feedData.length > 0 ? (
                <UserCard
                  user={feedData[0]}
                  onAction={handleRequest}
                  actionLoading={actionLoading}
                />
              ) : (
                <p className="text-center text-base-content/65">
                  No more profiles to show right now.
                </p>
              )}
            </div>
          </section>
        </main>
      </>
    )
  );
};

export default Feed;
