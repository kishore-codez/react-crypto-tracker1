import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Store wishlist as array of coin IDs or names
  const [wishlist, setWishlist] = useState([]);

  return (
    <UserContext.Provider value={{ user, setUser, wishlist, setWishlist }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook
export const useUser = () => useContext(UserContext);
