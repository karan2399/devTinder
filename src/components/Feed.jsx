import axios from "axios";
import { useEffect } from "react";
import { BASE_URL } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../redux/slices/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const feedData = useSelector((store) => store.feed);

  const dispatch = useDispatch();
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

  return (
    feedData && (
      <main className="flex min-h-[calc(50vh-8rem)] items-center justify-center bg-base-200 px-4 py-10 sm:px-6">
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
            <UserCard user={feedData[0]} />
          </div>
        </section>
      </main>
    )
  );
};

export default Feed;
