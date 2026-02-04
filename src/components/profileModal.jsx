import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Typography,
} from "@material-ui/core";
import { useUser } from "../UserContext";
import { useHistory } from "react-router-dom";

const ProfileModal = ({ open, handleClose }) => {
  const { user, setUser, wishlist, setWishlist } = useUser();
  const history = useHistory();

  if (!user) return null;

  const logout = () => {
    setUser(null);
    setWishlist([]);
    handleClose();
  };

  const goToCoin = (coinId) => {
    history.push(`/coins/${coinId}`);
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
      <DialogTitle style={{ textAlign: "center" }}>
        <Avatar
          src={user.picture}
          alt={user.email}
          style={{
            margin: "0 auto",
            width: 80,
            height: 80,
            border: "2px solid #FFD700",
          }}
        />
        <Typography variant="subtitle1" style={{ marginTop: 10 }}>
          {user.email}
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Typography
          variant="h6"
          style={{ textAlign: "center", marginBottom: 10, fontWeight: "bold" }}
        >
          Wishlist
        </Typography>

        <Box
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
          }}
        >
          {wishlist.length === 0 && (
            <Typography variant="body2" color="textSecondary">
              No coins in wishlist
            </Typography>
          )}
          {wishlist.map((coin) => (
            <Box
              key={coin.id || coin.name}
              onClick={() => goToCoin(coin.id)}
              style={{
                padding: "8px 12px",
                border: "1px solid #FFD700",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: "bold",
                backgroundColor: "#14161a",
                color: "#FFD700",
              }}
            >
              {coin.symbol ? coin.symbol.toUpperCase() : coin.name}
            </Box>
          ))}
        </Box>

        <Box
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 20,
          }}
        >
          <Button variant="contained" color="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="contained" color="error" onClick={logout}>
            Logout
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileModal;
