import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";

type User = {
  name: string;
  email: string;
  token: string;
};

type UserContextType = {
  user: User | null;
  loading: boolean;
  login: (u: User) => Promise<void>;
  logoff: () => Promise<void>;
};

const UserContext = createContext<UserContextType>({} as UserContextType);

export const PersistentUserProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem("user")
      .then((val) => {
        if (val) setUser(JSON.parse(val));
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (u: User) => {
    await AsyncStorage.setItem("user", JSON.stringify(u));
    setUser(u);
  };

  const logoff = async () => {
    await AsyncStorage.removeItem("user");
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, loading, login, logoff }}>
      {children}
    </UserContext.Provider>
  );
};

export const usePersistentUser = () => useContext(UserContext);