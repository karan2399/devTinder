import { useState } from "react";
import { useDispatch } from "react-redux";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { addUser } from "../redux/slices/userSlice";

const EditProfile = ({ user }) => {
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState(user?.firstName);
  const [lastName, setLastName] = useState(user?.lastName);
  const [about, setAbout] = useState(user?.about);
  const [skills, setSkills] = useState(user?.skills);
  const [age, setAge] = useState(user?.age);
  const [gender, setGender] = useState(user?.gender);
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl);
  const [showToast, setShowToast] = useState(false);
  const [saveError, setSaveError] = useState("");

  const handleSave = async () => {
    setSaveError("");
    try {
      await axios.patch(
        BASE_URL + "profile/edit",
        { firstName, lastName, about, skills, age, photoUrl, gender },
        { withCredentials: true },
      );
      dispatch(
        addUser({ ...user, firstName, lastName, about, skills, age, photoUrl }),
      );
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      setSaveError(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to save your profile. Please try again.",
      );
    }
  };

  return (
    <div>
      {showToast && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-info">
            <span>Your profile was saved successfully.</span>
          </div>
        </div>
      )}
      {saveError && (
        <div className="toast toast-top toast-center" role="alert">
          <div className="alert alert-error">
            <span>{saveError}</span>
          </div>
        </div>
      )}
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        {user && (
          <section className="card border border-base-content/10 bg-base-100 shadow-xl">
            <div className="card-body p-5 sm:p-8">
              <div className="mb-2">
                <h2 className="card-title text-xl">Edit your details</h2>
                <p className="mt-1 text-sm text-base-content/60">
                  Your information helps others find and connect with you.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="form-control">
                  <span className="label-text mb-2 font-medium">
                    First name
                  </span>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                    }}
                  />
                </label>
                <label className="form-control">
                  <span className="label-text mb-2 font-medium">Last name</span>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                    }}
                  />
                </label>
                <label className="form-control sm:col-span-2">
                  <span className="label-text mb-2 font-medium">Photo URL</span>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={photoUrl}
                    onChange={(e) => {
                      setPhotoUrl(e.target.value);
                    }}
                  />
                </label>
                <label className="form-control">
                  <span className="label-text mb-2 font-medium">Age</span>
                  <input
                    type="number"
                    className="input input-bordered w-full"
                    value={age}
                    onChange={(e) => {
                      setAge(e.target.value);
                    }}
                  />
                </label>
                <label className="form-control">
                  <span className="label-text mb-2 font-medium">Gender</span>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={gender}
                    onChange={(e) => {
                      setGender(e.target.value);
                    }}
                  />
                </label>
                <label className="form-control sm:col-span-2">
                  <span className="label-text mb-2 font-medium">About</span>
                  <textarea
                    rows={4}
                    className="textarea textarea-bordered min-h-32 w-full resize-y"
                    value={about}
                    onChange={(e) => {
                      setAbout(e.target.value);
                    }}
                    placeholder="Tell others a little about yourself"
                  />
                </label>
                <label className="form-control sm:col-span-2">
                  <span className="label-text mb-2 font-medium">Skills</span>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={skills}
                    onChange={(e) => {
                      setSkills(e.target.value);
                    }}
                    placeholder="Add your skills"
                  />
                  <span className="mt-2 text-xs text-base-content/60">
                    Separate skills with commas
                  </span>
                </label>
              </div>
              <div className="card-actions mt-3 justify-end">
                <button className="btn btn-primary px-6" onClick={handleSave}>
                  Save profile
                </button>
              </div>
            </div>
          </section>
        )}
        <section className="card border border-base-content/10 bg-base-100 shadow-xl">
          <div className="card-body items-center p-5 sm:p-8">
            <div className="mb-2 w-full text-left">
              <h2 className="card-title text-xl">Preview</h2>
              <p className="mt-1 text-sm text-base-content/60">
                This is how your profile appears to others.
              </p>
            </div>
            <UserCard
              user={{
                firstName,
                lastName,
                age,
                photoUrl,
                skills,
                about,
              }}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default EditProfile;
