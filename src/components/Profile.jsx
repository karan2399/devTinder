import { useState } from "react";
import { useSelector } from "react-redux";
import EditProfile from "./EditProfile";
import UserCard from "./UserCard";

const Profile = () => {
  const user = useSelector((store) => store.user);
  return (
    user && (
      <div className="flex justify-center">
        <div>
          <EditProfile user={user} />;
        </div>
      </div>
    )
  );
};

export default Profile;
