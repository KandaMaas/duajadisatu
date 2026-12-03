import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import "../assets/style/countdown.css";

function CountDown({ db, onComplete }) {
  const [count, setCount] = useState(null);

  useEffect(() => {
    let interval;

    async function getAnnouncementTime() {
      try {
        const announcementRef = doc(db, "setting", "announcetime");
        const announcementSnapshot = await getDoc(announcementRef);

        if (!announcementSnapshot.exists()) {
          setCount(0);
          return;
        }

        const data = announcementSnapshot.data();
        const rawDeadline = data["waktu deadline"];
        const targetTime = rawDeadline?.toMillis
          ? rawDeadline.toMillis()
          : rawDeadline?.toDate
          ? rawDeadline.toDate().getTime()
          : typeof rawDeadline === "number"
          ? rawDeadline
          : Date.now();

        const updateCountdown = () => {
          const difference = Math.max(0, targetTime - Date.now());
          setCount(difference);

          if (difference <= 0) {
            clearInterval(interval);
            if (onComplete) onComplete();
          }
        };

        updateCountdown();
        interval = setInterval(updateCountdown, 1000);
      } catch (error) {
        console.error("Failed to fetch deadline time:", error);
        setCount(0);
      }
    }

    getAnnouncementTime();

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [db, onComplete]);

  if (count === null) {
    return (
      <div className="countdown-screen">
        <div className="countdown-content">
          <div className="countdown-spinner" aria-hidden="true" />
          <p className="countdown-loading-text">Loading...</p>
        </div>
      </div>
    );
  }

  const totalSeconds = Math.max(0, Math.floor(count / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    <div className="countdown-screen">
      <div className="countdown-content">
        <h2 className="countdown-title">Matching Session in Progress</h2>
        <p className="countdown-subtitle">
          Your match results will be revealed automatically when the countdown ends:
        </p>

        <div className="countdown-timer-box">
          {hours > 0 && (
            <>
              <div className="countdown-unit">
                <span className="countdown-number">
                  {hours.toString().padStart(2, "0")}
                </span>
                <span className="countdown-label">HRS</span>
              </div>
              <span className="countdown-colon">:</span>
            </>
          )}

          <div className="countdown-unit">
            <span className="countdown-number">
              {minutes.toString().padStart(2, "0")}
            </span>
            <span className="countdown-label">MIN</span>
          </div>

          <span className="countdown-colon">:</span>

          <div className="countdown-unit">
            <span className="countdown-number">
              {seconds.toString().padStart(2, "0")}
            </span>
            <span className="countdown-label">SEC</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CountDown;