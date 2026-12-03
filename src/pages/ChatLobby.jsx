import { useState, useEffect } from "react"
import { doc, onSnapshot } from "firebase/firestore"
import ChatRoom from "./ChatRoom"
import "../assets/style/chatLobby.css"

export default function ChatLobby({ onBack, currentUserId, db, recommendations = [] }) {
  const [selectedUser, setSelectedUser] = useState(null)
  const [chatRoomsData, setChatRoomsData] = useState({})

  useEffect(() => {
    if (!db || !currentUserId || recommendations.length === 0) return
    const unsubscribes = []
    const chatsMap = {}
    recommendations.forEach((item) => {
      const targetId = item.uid || item.id
      if (!targetId) return
      const chatId = currentUserId < targetId 
        ? `${currentUserId}_${targetId}` 
        : `${targetId}_${currentUserId}`
      const chatRef = doc(db, "chats", chatId)
      const unsubscribe = onSnapshot(chatRef, (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data()
          
          // Mendukung pembacaan baik Nested Map maupun Dot Notation dari Firestore
          const dotKey = `unreadCount.${currentUserId}`
          const unreadRaw = (data.unreadCount && typeof data.unreadCount === 'object') 
            ? data.unreadCount[currentUserId] 
            : data[dotKey]

          const unread = typeof unreadRaw === 'number' ? unreadRaw : 0

          const hasLastMsg = data.lastMessage && data.lastMessage.trim() !== ""

          let formattedTime = ""
          if (data.lastUpdated?.toDate) {
            formattedTime = data.lastUpdated.toDate().toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
              hour12: false
            }).replace(':', '.')
          }

          chatsMap[targetId] = {
            lastMessage: hasLastMsg ? data.lastMessage : `Chat now with ${item.nama}`,
            lastTime: formattedTime,
            unreadCount: unread,
            lastSenderId: data.lastSenderId
          }
        } else {
          chatsMap[targetId] = {
            lastMessage: `Chat now with ${item.nama}`,
            lastTime: "",
            unreadCount: 0,
            lastSenderId: null
          }
        }
        setChatRoomsData({ ...chatsMap })
      })

      unsubscribes.push(unsubscribe)
    })

    return () => {
      unsubscribes.forEach((unsub) => unsub())
    }
  }, [db, currentUserId, recommendations])

  if (selectedUser) {
    const targetId = selectedUser.uid || selectedUser.id;
    const chatId = currentUserId < targetId 
      ? `${currentUserId}_${targetId}` 
      : `${targetId}_${currentUserId}`;

    return (
      <ChatRoom
        activeUser={{
          id: targetId,
          nama: selectedUser.nama || selectedUser.name,
          photoUrl: selectedUser.photoUrl || selectedUser.photo || selectedUser.image || selectedUser.foto || selectedUser.avatar // <-- Di-drill dengan benar ke ChatRoom!
        }}
        chatId={chatId}
        currentUserId={currentUserId}
        db={db}
        onBack={() => setSelectedUser(null)}
      />
    )
  }

  return (
    <>
      <div className="message-container">
        <div className="message-header">
          <button className="back-btn" onClick={onBack} aria-label="Back">
            <img 
            src="../src/assets/images/Asset_UI_Icon_Back.png"
            style={
              {
                width:"90%",
                
              }}
            />
          </button>
          <h2 className="header-title">Message</h2>
        </div>

        <div className="message-list">
          {recommendations.length > 0 ? (
            recommendations.map((item) => {
              const targetId = item.uid || item.id;
              const chatInfo = chatRoomsData[targetId] || { 
                lastMessage: `Chat now with ${item.nama}`, 
                lastTime: "", 
                unreadCount: 0 
              };
              const initialLetter = item.nama ? item.nama.charAt(0).toUpperCase() : "U";

              const hasUnread = chatInfo.unreadCount > 0;

              return (
                <div 
                  key={targetId} 
                  className={`message-item ${hasUnread ? 'unread' : 'read'}`}
                  onClick={() => setSelectedUser(item)}
                >
                  {/* Avatar di Luar / Menjorok ke Kiri */}
                  <div className="avatar">
                    {item.photoUrl ? (
                      <img 
                        src={item.photoUrl} 
                        alt={item.nama} 
                        style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} 
                      />
                    ) : (
                      initialLetter
                    )}
                  </div>

                  {/* Bagian Konten (Nama & Preview Pesan) */}
                  <div className="message-content">
                    <span className="user-name">
                      {item.nama}
                    </span>
                    <p className="message-text">
                      {chatInfo.lastMessage}
                    </p>
                  </div>

                  {/* Bagian Kanan (Waktu & Badge Unread) */}
                  <div className="message-right-meta">
                    {chatInfo.lastTime && (
                      <span className="message-time">
                        {chatInfo.lastTime}
                      </span>
                    )}
                    {hasUnread && (
                      <div className="unread-badge">
                        {chatInfo.unreadCount}
                      </div>
                    )}
                  </div>
                </div>
              )
            })
          ) : (
            <p style={{ 
              textAlign: "center", color: "#888", 
              marginTop: "2rem" 
            }}>
              Belum ada pesan atau rekomendasi aktif.
            </p>
          )}
        </div>
      </div>
    </>
  )
}