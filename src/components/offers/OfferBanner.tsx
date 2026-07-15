"use client";

import { useEffect, useState } from "react";


export default function OfferBanner() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 12,
    minutes: 30,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;

          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;

            if (hours > 0) {
              hours--;
            } else {
              hours = 23;

              if (days > 0) {
                days--;
              }
            }
          }
        }

        return {
          days,
          hours,
          minutes,
          seconds,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="offer">
      <div className="gradient-bg"></div>

      <div className="glow glow1"></div>
      <div className="glow glow2"></div>
      <div className="glow glow3"></div>

      <div className="balloon balloon1">🎈</div>
      <div className="balloon balloon2">🎈</div>
      <div className="balloon balloon3">🎈</div>

      <div className="bag bag1">🛍️</div>
      <div className="bag bag2">🛒</div>
      <div className="bag bag3">🎁</div>

      <div className="particles">
        {Array.from({ length: 25 }).map((_, index) => (
          <span key={index}></span>
        ))}
      </div>

      <div className="offer-content">
        <span className="offer-tag">🎉 Limited Time Offer</span>

        <h1>Mega Summer Sale</h1>

        <h2>
          Up To <span>50% OFF</span>
        </h2>

        <p>
          Shop premium electronics, fashion, footwear and accessories at
          unbeatable prices.
        </p>

        <button className="offer-btn">Shop Now</button>

        <div className="timer">
          <div className="time-box">
            <h3>{String(timeLeft.days).padStart(2, "0")}</h3>
            <span>Days</span>
          </div>

          <div className="time-box">
            <h3>{String(timeLeft.hours).padStart(2, "0")}</h3>
            <span>Hours</span>
          </div>

          <div className="time-box">
            <h3>{String(timeLeft.minutes).padStart(2, "0")}</h3>
            <span>Minutes</span>
          </div>

          <div className="time-box">
            <h3>{String(timeLeft.seconds).padStart(2, "0")}</h3>
            <span>Seconds</span>
          </div>
        </div>
      </div>
    </section>
  );
}
