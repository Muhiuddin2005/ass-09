import React, { useContext, useRef, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import { toast } from "react-toastify";

const MyProfile = () => {
    const { user} = useContext(AuthContext);
    const nameref = useRef(null);
    const photoref = useRef(null);
    const [editing, setEditing] = useState(false);

    const handleUpdate = (e) => {
        e.preventDefault();
        const displayName = nameref.current.value;
        const photoURL = photoref.current.value;
        updateProfile(auth.currentUser, {
            displayName,
            photoURL
        }).then(() => {
            toast("Profile updated!");
        }).catch((error) => {
            toast(error.message);
        });
        setEditing(false);
        window.location.reload();
    }

    return (
        <div>
            {!editing ? (
                <>
                    <div className="min-h-screen flex flex-col items-center justify-center">
                        <h2 className="text-2xl font-semibold mb-4">My Profile</h2>

                        <div className="p-6 rounded-lg shadow-md w-80 text-center">
                            <img
                                src={user.photoURL || "https://avatar.iran.liara.run/public"}
                                className="w-20 h-20 rounded-full mx-auto mb-4"
                            />
                            <h3 className="text-lg font-bold">{user.displayName||"Anonymous!Update Name!"}</h3>
                            <p className="text-sm">{user.email}</p>
                        </div>
                        <button
              onClick={() => setEditing(true)}
              className="btn bg-green-300 mt-20"
            >
              Update Profile
            </button>
                    </div>

                </>
            ) : (
                    <form onSubmit={handleUpdate} className="min-h-screen flex flex-col items-center justify-center gap-3">
                    <input
                        ref={nameref}
                        type="text"
                        className="input"
                        placeholder="New display name"
                    />
                    <input
                        type="text"
                        ref={photoref}
                        className="input"
                        placeholder="New photo URL"
                    />
                    <div>
                        <button type="submit" className="btn">

                            Save
                        </button>
                    </div>
                </form>
            )}
        </div>


    );
};

export default MyProfile;
