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
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl);
  const [showToast, setShowToast] = useState(false);
  const [saveError, setSaveError] = useState("");

  const handleSave = async () => {
    setSaveError("");
    try {
      await axios.patch(
        BASE_URL + "profile/edit",
        { firstName, lastName, about, skills, age, photoUrl },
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
      <div className="flex justify-center my-12">
        {user && (
          <div>
            <div className="card bg-base-100 shadow-sm flex justify-center items-center">
              <div className="card-body">
                {/* <h2 className="card-title">{}</h2> */}
                <div>
                  <div className="fieldset-legend">First Name</div>
                  <input
                    type="text"
                    className="input"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                    }}
                  />
                </div>
                <div>
                  <div className="fieldset-legend">Photo Url</div>
                  <input
                    type="text"
                    className="input"
                    value={photoUrl}
                    onChange={(e) => {
                      setPhotoUrl(e.target.value);
                    }}
                  />
                </div>
                <div>
                  <div className="fieldset-legend">Last Name</div>
                  <input
                    type="text"
                    className="input"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                    }}
                  />
                </div>

                <div>
                  <div className="fieldset-legend">Last Name</div>
                  <input
                    type="text"
                    className="input"
                    value={age}
                    onChange={(e) => {
                      setAge(e.target.value);
                    }}
                  />
                </div>
                <div>
                  <div className="fieldset-legend">About</div>
                  <textarea
                    rows={4}
                    className="textarea textarea-bordered min-h-32 w-full resize-y"
                    value={about}
                    onChange={(e) => {
                      setAbout(e.target.value);
                    }}
                  />
                </div>

                <div>
                  <div className="fieldset-legend">Skills</div>
                  <input
                    type="text"
                    className="input"
                    value={skills}
                    onChange={(e) => {
                      setSkills(e.target.value);
                    }}
                  />
                </div>

                <div className="card-actions justify-center">
                  <button className="btn btn-primary" onClick={handleSave}>
                    Save Profile
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        <div>
          <UserCard
            user={{
              firstName,
              lastName,
              age,
              photoUrl,
              skills,
              about,
            }}></UserCard>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
