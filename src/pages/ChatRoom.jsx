import { useEffect, useState, useRef } from 'react'
import { 
  getFirestore, 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  onSnapshot, 
  serverTimestamp,
  doc,
  getDoc,
  setDoc,
  increment
} from 'firebase/firestore'
import EmojiPicker from 'emoji-picker-react'
import '../assets/style/chatRoom.css'

export default function ChatRoom({ activeUser, currentUserId, onBack, db }) {
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState('')
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [recipientData, setRecipientData] = useState({ name: 'Cinnamon', photo: null })
  const messagesEndRef = useRef(null)

  const firestoreDb = db || getFirestore()

  // 1. DEBUG: Cek props yang masuk ke ChatRoom
  useEffect(() => {
    console.log("LOG [ChatRoom] - activeUser props:", activeUser);
    console.log("LOG [ChatRoom] - currentUserId:", currentUserId);
  }, [activeUser, currentUserId]);

  const recipientId = typeof activeUser === 'object' ? activeUser?.id || activeUser?.uid : activeUser

  // Mengambil data nama dan foto profil (Supabase URL)
  useEffect(() => {
    if (typeof activeUser === 'object' && activeUser !== null) {
      const extractedPhoto = activeUser.photoUrl || activeUser.photo || activeUser.image || activeUser.foto || activeUser.avatar || null;
      console.log("LOG [ChatRoom] - Foto berhasil diekstrak dari activeUser object:", extractedPhoto);
      
      setRecipientData({
        name: activeUser.nama || activeUser.name || 'Cinnamon',
        photo: extractedPhoto
      });
    } else if (recipientId) {
      console.log("LOG [ChatRoom] - activeUser berupa ID/String, melakukan fetch ke Firestore untuk ID:", recipientId);
      async function fetchUserDetail() {
        try {
          const userDocRef = doc(firestoreDb, "users", recipientId);
          const userSnap = await getDoc(userDocRef);
          if (userSnap.exists()) {
            const uData = userSnap.data();
            console.log("LOG [ChatRoom] - Data Firestore berhasil diambil:", uData);
            setRecipientData({
              name: uData.nama || uData.name || recipientId,
              photo: uData.photoUrl || uData.photo || uData.image || uData.foto || uData.avatar || null
            });
          } else {
            console.warn("LOG [ChatRoom] - Dokumen user tidak ditemukan di Firestore untuk ID:", recipientId);
          }
        } catch (err) {
          console.error("LOG [ChatRoom] - Error saat fetch user dari Firestore:", err);
        }
      }
      fetchUserDetail();
    } else {
      console.error("LOG [ChatRoom] - ERROR: recipientId bernilai null atau undefined!");
    }
  }, [activeUser, recipientId, firestoreDb]);

  const getChatId = () => {
    if (!currentUserId || !recipientId) return 'default_chat'
    return currentUserId < recipientId 
      ? `${currentUserId}_${recipientId}` 
      : `${recipientId}_${currentUserId}`
  }

  const chatId = getChatId()

  useEffect(() => {
    if (!chatId || !currentUserId) return;
    const chatRef = doc(firestoreDb, 'chats', chatId);
    setDoc(chatRef, {
      [`unreadCount.${currentUserId}`]: 0
    }, { merge: true }).catch(err => console.error("Gagal reset unread:", err));
  }, [firestoreDb, chatId, currentUserId]);

  useEffect(() => {
    if (!chatId) return

    const messagesRef = collection(firestoreDb, 'chats', chatId, 'messages')
    const q = query(messagesRef, orderBy('createdAt', 'asc'))

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedMessages = snapshot.docs.map((docItem) => {
        const data = docItem.data()
        
        let formattedTime = '12:00 pm'
        if (data.createdAt?.toDate) {
          formattedTime = data.createdAt.toDate().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).toLowerCase()
        }

        return {
          id: docItem.id,
          text: data.text,
          time: formattedTime,
          sender: data.senderId === currentUserId ? 'me' : 'them',
        }
      })

      console.log("LOG [ChatRoom] - Pesan berhasil dimuat:", fetchedMessages.length);
      setMessages(fetchedMessages)
    })

    return () => unsubscribe()
  }, [firestoreDb, chatId, currentUserId])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputText.trim()) return

    const textToSend = inputText
    setInputText('')
    setShowEmojiPicker(false)

    try {
      const messagesRef = collection(firestoreDb, 'chats', chatId, 'messages')

      await addDoc(messagesRef, {
        text: textToSend,
        senderId: currentUserId,
        receiverId: recipientId,
        createdAt: serverTimestamp(),
      })

      const chatRef = doc(firestoreDb, 'chats', chatId)
      await setDoc(chatRef, {
        lastMessage: textToSend,
        lastUpdated: serverTimestamp(),
        lastSenderId: currentUserId,
        [`unreadCount.${recipientId}`]: increment(1)
      }, { merge: true })

    } catch (error) {
      console.error('Error mengirim pesan:', error)
    }
  }

  const handleEmojiClick = (emojiData) => {
    setInputText((prev) => prev + emojiData.emoji)
  }

  const hasUserReplied = messages.some((msg) => msg.sender === 'me')

  const renderRecipientAvatar = () => {
    if (recipientData.photo) {
      return (
        <img 
          src={recipientData.photo} 
          alt={recipientData.name} 
          style={{ 
            width: "36px", 
            height: "36px", 
            minWidth: "36px", 
            minHeight: "36px", 
            objectFit: "cover", 
            borderRadius: "50%",
            display: "block"
          }} 
          onLoad={() => console.log("LOG [ChatRoom] - Gambar Supabase BERHASIL dimuat browser!")}
          onError={(e) => {
            console.error("LOG [ChatRoom] - ERROR Gagal render gambar:", recipientData.photo);
            e.target.style.display = 'none';
          }}
        />
      );
    }
    const initial = recipientData.name ? recipientData.name.charAt(0).toUpperCase() : "U";
    return (
      <div style={{ 
        width: "36px", 
        height: "36px", 
        minWidth: "36px", 
        minHeight: "36px",
        backgroundColor: "#b03a7c", 
        color: "#fff", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center", 
        borderRadius: "50%", 
        fontSize: "14px", 
        fontWeight: "bold" 
      }}>
        {initial}
      </div>
    );
  };

  return (
    <div className="chatroom-container">
      <div className="chatroom-header">
        <button className="chatroom-back-btn" onClick={onBack} aria-label="Back">
          <img 
            src="../src/assets/images/Asset_UI_Icon_Back.png"
            style={
              {
                width:"90%",
                
              }}
            />
        </button>
        <h2 className="chatroom-title">{recipientData.name}</h2>
      </div>

      <div className="chatroom-body">
        {messages.map((msg, index) => {
          const isThem = msg.sender === 'them';
          const prevMsg = index > 0 ? messages[index - 1] : null;

          // Avatar muncul jika:
          // 1. Pesan ini dari 'them'
          // 2. DAN pesan sebelumnya BUKAN dari 'them' (artinya ini awal sesi pesan dari mereka setelah kita membalas atau pesan pertama)
          const showAvatarForThisMessage = isThem && (!prevMsg || prevMsg.sender !== 'them');

          return (
            <div
              key={msg.id}
              className={`chat-bubble-wrapper ${msg.sender === 'me' ? 'me' : 'them'}`}
            >
              {showAvatarForThisMessage && (
                <div className="chatroom-avatar-initial">
                  {renderRecipientAvatar()}
                </div>
              )}

              <div className={`message-bubble ${msg.sender === 'me' ? 'me' : 'them'}`} style={{ marginLeft: (!showAvatarForThisMessage && isThem) ? '46px' : '0' }}>
                <p className="message-text">{msg.text}</p>
                <span className="message-time">{msg.time}</span>
              </div>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>

      {showEmojiPicker && (
        <div style={{ position: 'absolute', bottom: '70px', left: '10px', zIndex: 100 }}>
          <EmojiPicker onEmojiClick={handleEmojiClick} theme="dark" width={320} height={350} />
        </div>
      )}

      <div className="chatroom-footer">
        <form className="chatroom-input-wrapper" onSubmit={handleSendMessage}>
          <button 
            type="button" 
            className="chatroom-icon-btn" 
            aria-label="Emoji"
            onClick={() => setShowEmojiPicker((prev) => !prev)}
          >
            &#9786;
          </button>
          <input
            type="text"
            placeholder="Write a message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button type="submit" className="chatroom-icon-btn" aria-label="Send">
            &#10148;
          </button>
        </form>
      </div>
    </div>
  )
}