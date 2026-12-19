import React, { useState } from "react";
import ProfileLogin from "../../sections/profilesection/profilelogin/ProfileLogin";
import ProfileDashboard from "../../sections/profilesection/profiledashboard/ProfileDashboard";
import { createUser, loginUser } from "../../api/apiService";

const Profile = ({ onLogin, onLogout }) => {

    const [isLoggedIn, setIsLoggedIn] = useState(
        localStorage.getItem("stylematchLoggedIn") === "true"
    );

    const handleLogin = async (userData, mode) => {
        try {
            if (mode === "signup") {
                await createUser(userData);
                alert("Account created successfully. Please sign in.");
                return;
            }

            if (mode === "login") {
                await loginUser(userData);

                localStorage.setItem("stylematchLoggedIn", "true");
                setIsLoggedIn(true);

                if (onLogin) {
                    onLogin();
                }
            }
        } catch (err) {
            console.log(err);
            alert(
                err.response?.data?.message || "Authentication failed. Please try again."
            );
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("stylematchLoggedIn");
        localStorage.removeItem("token");
        localStorage.removeItem("stylematch-user");

        setIsLoggedIn(false);

        if (onLogout) {
            onLogout();
        }
    };

    return (
        <div>
            {!isLoggedIn ? (
                <ProfileLogin onLogin={handleLogin} />
            ) : (
                <ProfileDashboard onLogout={handleLogout} />
            )}
        </div>
    );
};

export default Profile;