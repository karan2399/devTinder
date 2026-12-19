import { useSelector } from "react-redux";
import EditProfile from "./EditProfile";

const Profile = () => {
  const user = useSelector((store) => store.user);
  return (
    user && (
      <main className="min-h-[calc(100dvh-8rem)] bg-base-200 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <header className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Your account
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Profile settings
            </h1>
            <p className="mt-2 max-w-2xl text-base-content/65">
              Keep your profile up to date so other developers can get to know
              you.
            </p>
          </header>
          <EditProfile user={user} />
        </div>
      </main>
    )
  );
};

export default Profile;
