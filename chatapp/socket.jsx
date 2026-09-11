import { createContext, useMemo, useContext, useEffect } from "react";
import io from "socket.io-client";
import { server } from "./src/constants/config";


const SocketContext = createContext();

const getSocket = () => useContext(SocketContext);

const SocketProvider = ({ children }) => {
  const socket = useMemo(() => io(server, { withCredentials: true }), []);

  useEffect(() => {
    const handleConnectError = (error) => {
      console.error("Socket connection failed:", error.message);
    };

    socket.on("connect_error", handleConnectError);

    return () => socket.off("connect_error", handleConnectError);
  }, [socket]);

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};

export { SocketProvider, getSocket };