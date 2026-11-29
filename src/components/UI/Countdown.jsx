import React, { useEffect, useState } from "react";

const Countdown = ({ expiryDate }) => {
  const [timeLeft, setTimeLeft] = useState(expiryDate - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = expiryDate - Date.now();
      setTimeLeft(remaining);
      if (remaining <= 0) clearInterval(interval); // stop ticking once expired
    }, 1000);

    return () => clearInterval(interval); // cleanup when the card unmounts
  }, [expiryDate]);

  if (timeLeft <= 0) {
    return <div className="de_countdown">Expired</div>;
  }

  const hours = Math.floor(timeLeft / 3600000);
  const minutes = Math.floor((timeLeft / 60000) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return (
    <div className="de_countdown">
      {hours}h {minutes}m {seconds}s
    </div>
  );
};

export default Countdown;