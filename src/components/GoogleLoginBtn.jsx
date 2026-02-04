import { Button, Avatar } from "@material-ui/core";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useUser } from "../UserContext";
import { useState } from "react";
import ProfileModal from "./profileModal";

const GoogleLoginBtn = () => {
  const { user, setUser } = useUser();
  const [open, setOpen] = useState(false);

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await axios.get(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          }
        );
        setUser(res.data);
      } catch (error) {
        console.error("Google login error", error);
      }
    },
    onError: () => {
      alert("Google Login Failed");
    },
  });

  // 👉 IF USER LOGGED IN → SHOW PROFILE IMAGE
  if (user) {
    return (
      <>
        <Avatar
          src={user.picture}
          alt={user.email}
          onClick={() => setOpen(true)}
          style={{ marginLeft: 15, cursor: "pointer" }}
        />

        <ProfileModal
          open={open}
          handleClose={() => setOpen(false)}
        />
      </>
    );
  }

  // 👉 IF USER NOT LOGGED IN → SHOW LOGIN BUTTON
  return (
    <Button
      variant="contained"
      color="primary"
      onClick={() => login()}
      style={{ marginLeft: 15 }}
    >
      Login
    </Button>
  );
};

export default GoogleLoginBtn;
