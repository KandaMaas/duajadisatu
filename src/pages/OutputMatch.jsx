import { useEffect, useState } from "react";
import "../assets/style/output.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faCommentDots } from "@fortawesome/free-solid-svg-icons";
import { initializeRealChat } from "../assets/formula/chatUtils";
import { getFirestore, collection, getDocs, doc, getDoc, updateDoc, onSnapshot } from "firebase/firestore";

export default function OutputMatch({ engine, currentUserId, handleLogout, onOpenChat, onOpenChatRoom, onRecommendationsLoaded, db }) {
  const [recommendations, setRecommendations] = useState([]);
  const [allUsersData, setAllUsersData] = useState([]);
  const [currentUserData, setCurrentUserData] = useState(null);
  const [totalUnreadCount, setTotalUnreadCount] = useState(0);
  const firestoreDb = db || getFirestore();

  useEffect(() => {
    async function fetchUserDataAndCandidates() {
      try {
        if (currentUserId) {
          const userDocRef = doc(firestoreDb, "users", currentUserId);
          const userDocSnap = await getDoc(userDocRef);
          if (userDocSnap.exists()) {
            const userData = userDocSnap.data();
            setCurrentUserData({ uid: currentUserId, ...userData });
          }
        }

        const querySnapshot = await getDocs(collection(firestoreDb, "users"));
        const firebaseUsers = [];
        querySnapshot.forEach((docSnap) => {
          const uData = docSnap.data();
          const userId = uData.uid || docSnap.id;
          firebaseUsers.push({ 
            ...uData, 
            id: userId, 
            uid: userId 
          });
        });
        
        setAllUsersData(firebaseUsers);
      } catch (error) {
        console.error("LOG [OutputMatch] - Gagal mengambil data dari Firestore:", error);
        setAllUsersData([]);
      }
    }

    fetchUserDataAndCandidates();
  }, [firestoreDb, currentUserId]);

  useEffect(() => {
    if (!firestoreDb || !currentUserId || recommendations.length === 0) return;

    const unsubscribes = [];
    const unreadMap = {};

    recommendations.forEach((item) => {
      const targetId = item.uid || item.id;
      if (!targetId) return;

      const chatId = currentUserId < targetId 
        ? `${currentUserId}_${targetId}` 
        : `${targetId}_${currentUserId}`;

      const chatRef = doc(firestoreDb, "chats", chatId);
      
      const unsubscribe = onSnapshot(chatRef, (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          const dotKey = `unreadCount.${currentUserId}`;
          const unreadRaw = (data.unreadCount && typeof data.unreadCount === 'object') 
            ? data.unreadCount[currentUserId] 
            : data[dotKey];

          unreadMap[targetId] = typeof unreadRaw === 'number' ? unreadRaw : 0;
        } else {
          unreadMap[targetId] = 0;
        }

        const total = Object.values(unreadMap).reduce((acc, curr) => acc + curr, 0);
        setTotalUnreadCount(total);
      });

      unsubscribes.push(unsubscribe);
    });

    return () => {
      unsubscribes.forEach((unsub) => unsub());
    };
  }, [firestoreDb, currentUserId, recommendations]);
  
  useEffect(() => {
    if (!allUsersData || allUsersData.length === 0 || !engine) return;

    const results = engine.generateMatching(allUsersData);
    const currentUserMatch = results.find(
      (item) => item.user.uid === currentUserId || item.user.id === currentUserId
    ) || results[0];

    if (currentUserMatch) {
      const userRecs = currentUserMatch.recommendations || [];
      setRecommendations(userRecs);

      const recommendationUIDs = userRecs
        .map((rec) => rec.uid || rec.id)
        .filter(Boolean)
        .slice(0, 3);

      if (currentUserId && recommendationUIDs.length > 0) {
        const userDocRef = doc(firestoreDb, "users", currentUserId);
        updateDoc(userDocRef, {
          rekomendasi: recommendationUIDs
        }).catch((err) => {
          console.error("LOG [OutputMatch] - Gagal update 'rekomendasi' ke Firestore:", err);
        });
      }

      if (typeof onRecommendationsLoaded === "function") {
        onRecommendationsLoaded(userRecs);
      }
    }
  }, [allUsersData, engine, currentUserId, firestoreDb]);

  const handleCardChatClick = async (matchUser) => {
    try {
      const chatId = await initializeRealChat(firestoreDb, currentUserId, matchUser);
      if (typeof onOpenChatRoom === "function") {
        onOpenChatRoom(matchUser, chatId);
      }
    } catch (error) {
      console.error("Gagal membuka chat real-time:", error);
    }
  };

  const renderAvatar = (name, userObject) => {
    const imageUrl = 
      userObject?.photoUrl || 
      userObject?.photo || 
      userObject?.image || 
      userObject?.foto || 
      userObject?.avatar;

    if (imageUrl) {
      return (
        <img 
          src={imageUrl} 
          alt={name || "User"} 
          style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} 
        />
      );
    }
    
    const initial = name ? name.charAt(0).toUpperCase() : "?";
    return (
      <div style={{ 
        width: "100%", 
        height: "100%", 
        backgroundColor: "#ff4d6d", 
        color: "#fff", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        borderRadius: "50%", 
        fontSize: "24px", 
        fontWeight: "bold" 
      }}>
        {initial}
      </div>
    );
  };

  return (
    <main className="output-main">
      <header className="output-header">
        <h1>Meet Your Top Matches!</h1>

        <div
          onClick={onOpenChat}
          role="button"
          tabIndex={0}
          style={{ cursor: 'pointer', position: 'relative', display: 'inline-block' }}
        > 
          <FontAwesomeIcon icon={faCommentDots} className="chat-icon" />
          {totalUnreadCount > 0 && (
            <span className="header-unread-badge">
              {totalUnreadCount}
            </span>
          )}
        </div>
      </header>

      {/* Slider Container untuk Kartu Rekomendasi */}
      <div className="slider-container">
        {recommendations.length > 0 ? (
          <div className="slider-track">
            {recommendations.map((matchUser) => (
              <section className="card-container" key={matchUser.uid || matchUser.id}>
                {/* Foto Profil Melayang di Atas Card */}
                <div className="user-photo-wrapper">
                  <div className="user-photo">
                    {renderAvatar(matchUser.nama, matchUser)}
                  </div>
                </div>

                <span className="title">
                  {matchUser.nama}
                </span>

                <div className="details-list">
                  <div className="detail-row">
                    <span className="detail-label">Age</span>
                    <span className="detail-value">{matchUser.umur}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Height</span>
                    <span className="detail-value">{matchUser.tinggi} cm</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Instagram</span>
                    <span className="detail-value">{matchUser.ig || matchUser.instagram || "@instagram"}</span>
                  </div>
                </div>

                <div className="traits-section-title">Match Traits</div>
                <div className="traits-label">
                  {matchUser.reason && matchUser.reason.length > 0 ? (
                    matchUser.reason.map((trait, index) => (
                      <div className="trait" key={index}>
                        {trait.length > 12 ? (
                          <marquee scrollamount="4" className="trait-marquee">
                            <span className="trait-text">{trait}</span>
                          </marquee>
                        ) : (
                          <p className="trait-text">{trait}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="trait">
                      <p className="trait-text">Compatible</p>
                    </div>
                  )}
                </div>

                <button 
                  className="chat-btn-action"
                  onClick={() => handleCardChatClick(matchUser)}
                >
                  Chat Now
                </button>
              </section>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: "center", marginTop: "40px", color: "#fff" }}>
            Belum ada pasangan yang cocok ditemukan di Firestore.
          </p>
        )}
      </div>

      {/* Tombol Mailbox / Chat di Bagian Bawah */}
      <button className="mailbox-btn-action" onClick={onOpenChat}>
        Mailbox
      </button>

      <button className="signOut-btn" onClick={handleLogout}>sign out</button>
    </main>
  );
}