import React, { useEffect, useState } from "react";

const NetworkStatusBanner = () => {
  const [status, setStatus] = useState("online"); // online, offline, slow, restored

  useEffect(() => {
    const handleOnline = () => setStatus("restored");
    const handleOffline = () => setStatus("offline");

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Simulate slow network detection (basic)
    let lastPing = Date.now();
    const pingInterval = setInterval(() => {
      fetch(window.location.origin, { method: "HEAD" })
        .then(() => {
          const now = Date.now();
          if (now - lastPing > 2000) setStatus("slow");
          else if (status === "slow") setStatus("restored");
          lastPing = now;
        })
        .catch(() => setStatus("offline"));
    }, 5000);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      clearInterval(pingInterval);
    };
  }, [status]);

  if (status === "online") return null;

  let color = "bg-green-100 text-green-800 border-green-300";
  let message = "Network/Data connection restored.";

  if (status === "slow") {
    color = "bg-yellow-100 text-yellow-800 border-yellow-300";
    message = "Network is slow.";
  }
  if (status === "offline") {
    color = "bg-red-100 text-red-800 border-red-300";
    message = "Check your data connection.";
  }
  if (status === "restored") {
    color = "bg-green-100 text-green-800 border-green-300";
    message = "Network/Data connection restored.";
    setTimeout(() => setStatus("online"), 2000);
  }

  return (
    <div className={`fixed top-0 left-0 w-full z-50 border-b ${color} py-2 text-center text-sm transition-all`}>
      {message}
    </div>
  );
};

export default NetworkStatusBanner;