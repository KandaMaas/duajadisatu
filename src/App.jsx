import { useEffect, useState } from 'react'
import './App.css'
import { initializeApp } from "firebase/app"

import LoginPage from './pages/LoginPage'
import UserData from './pages/UserData'
import Questionnaire from './pages/Questionnaire'
import PreferenceUser from './pages/PreferenceUser'
import ReviewData from './pages/ReviewData'
import OutputMatch from './pages/OutputMatch'
import ChatLobby from './pages/ChatLobby.jsx'
import ChatRoom from './pages/ChatRoom.jsx'
import LandingPage from './pages/LandingPage'
import CountDown from './pages/CountDown'
import MatchEngine from "../src/assets/formula/secondformula"

import {
  doc,
  getDoc,
  getFirestore,
  setDoc
} from "firebase/firestore"

import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "firebase/auth"
import { faSprayCan } from '@fortawesome/free-solid-svg-icons'

function App() {
  const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app)
  const db = getFirestore(app)
  const googleProvider = new GoogleAuthProvider()
  
  const [isStart, SetisStart] = useState(() => {
    return sessionStorage.getItem("isStart") === "true";
  })
  const [userData, SetUserData] = useState({})
  const [hasUserData, SethasUserData] = useState(false)
  const [hasPreference, SethasPreference] = useState(false)
  const [userState, SetuserState] = useState(null)
  const [hasQuestionnare, SetHasQuestionnare] = useState(false)
  const [isCheckingUser, setIsCheckingUser] = useState(true)

  const [currentPage, setCurrentPage] = useState(0)

  const [activeChatUser, setActiveChatUser] = useState(null)
  const [activeChatId, setActiveChatId] = useState(null)
  const [recommendations, setRecommendations] = useState([])

  const nextPage = () => setCurrentPage((prev) => Number(prev) + 1);
  const backPage = () => setCurrentPage((prev) => Number(prev) - 1);
  
  function switchStart() {
    SetisStart(true)
    sessionStorage.setItem("isStart", "true")
  }

  async function loginBygoogle() {
    try {
      googleProvider.setCustomParameters({
        prompt: 'select_account'
      })

      const result = await signInWithPopup(auth, googleProvider)
      console.log(result.user)
    } catch (error) {
      console.log("CODE:", error.code)
      console.log("MESSAGE:", error.message)
    }
  }
  
  async function handleSignout() {
    try {
      await signOut(auth)
      SetuserState(null)
      SetUserData({})
      SethasUserData(false)
      SetHasQuestionnare(false)
      SethasPreference(false)
      setCurrentPage(0)
      SetisStart(false)
      sessionStorage.removeItem("isStart")
      setActiveChatUser(null)
      setActiveChatId(null)
      setRecommendations([])
    } catch (error) {
      console.error(error)
    }
  }

  // Fungsi helper untuk mengambil waktu deadline secara aman dari Firestore[cite: 1]
  async function getTargetDeadlineTime() {
    try {
      const announcementRef = doc(db, "setting", "announcetime");
      const announcementSnapshot = await getDoc(announcementRef);

      if (announcementSnapshot.exists()) {
        const data = announcementSnapshot.data();
        const rawDeadline = data["waktu deadline"];
        
        if (rawDeadline?.toMillis) return rawDeadline.toMillis();
        if (rawDeadline?.toDate) return rawDeadline.toDate().getTime();
        if (typeof rawDeadline === "number") return rawDeadline;
        if (rawDeadline?.seconds) return rawDeadline.seconds * 1000;
      }
    } catch (e) {
      console.error("Error fetching deadline:", e);
    }
    return 0;
  }

  // addUserToDB: Jika waktu habis, batalkan pengiriman data TANPA melakukan sign out
  async function addUserToDB(userDB) {
    try {
      const targetTime = await getTargetDeadlineTime();
      const now = Date.now();

      if (targetTime > 0 && now >= targetTime) {
        alert("Waktu pendaftaran telah habis! Data Anda tidak dapat dikirim.");
        return; // Hanya hentikan proses simpan, jangan panggil handleSignout()
      }

      await setDoc(doc(db, "users", userState.uid), {
        nama: userDB.nama,
        umur: userDB.umur,
        gender: userDB.gender,
        tinggi: userDB.tinggi,
        ig: userDB.instagram,
        preference: userDB.preference,
        uid: userState.uid,
        questionnaire: userDB.questionnaire,
        photoUrl: userDB.photoUrl
      });

      console.log("User berhasil disimpan");
      checkDeadlineAndNavigate();
    } catch (error) {
      console.error("Error menyimpan user:", error);
    }
  }

  // checkDeadlineAndNavigate: Jika waktu habis, arahkan ke halaman Output (10) tanpa signout
  async function checkDeadlineAndNavigate() {
    try {
      const targetTime = await getTargetDeadlineTime();
      const now = Date.now();

      if (targetTime > 0 && now >= targetTime) {
        setCurrentPage(10); // Arahkan ke halaman utama/match, bukan signout
      } else if (targetTime > 0) {
        setCurrentPage(9.5); // Tampilkan CountDown
        const timeLeft = targetTime - now;
        
        setTimeout(() => {
          setCurrentPage(10); // Otomatis ke halaman output saat countdown live habis
        }, timeLeft);
      } else {
        setCurrentPage(10);
      }
    } catch (e) {
      console.error("Error checking deadline:", e);
      setCurrentPage(10);
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      SetuserState(user)

      if (!user) {
        SethasUserData(false)
        setIsCheckingUser(false)
        setCurrentPage(0)
        return
      }

      setIsCheckingUser(true)
      
      const userRef = doc(db, "users", user.uid)
      const userSnapshot = await getDoc(userRef)

      if (userSnapshot.exists()) {
        const firebaseUserData = userSnapshot.data()
        SetUserData(firebaseUserData)
        SethasUserData(true)
        SetHasQuestionnare(true)
        SethasPreference(true)
        SetisStart(true)
        sessionStorage.setItem("isStart", "true")
        await checkDeadlineAndNavigate()
      } else {
        const targetTime = await getTargetDeadlineTime();
        const now = Date.now();

        if (targetTime > 0 && now >= targetTime) {
          alert("Waktu pendaftaran & pengisian data telah habis!");
          // Karena data belum ada dan waktu habis, keluarkan sesi atau arahkan ke CountDown / Landing
          await handleSignout();
          setIsCheckingUser(false);
          return;
        }

        SetUserData({})
        SethasUserData(false)
        SetHasQuestionnare(false)
        SethasPreference(false)
        
        SetisStart(true)
        sessionStorage.setItem("isStart", "true")
        setCurrentPage(2)
      }

      setIsCheckingUser(false)
    })

    return () => unsubscribe()
  }, [])

  if (isCheckingUser) {
    return (
      <div style={{ textAlign: "center", color: "#fff", marginTop: "50px", fontSize: "18px" }}>
        Checking session...
      </div>
    )
  }

  if (!isStart && !userState) {
    return <LandingPage click={switchStart} />
  }

  if (isStart && !userState) {
    return <LoginPage loginGoogle={loginBygoogle} />
  }

  return (
    <>

      {/* Komponen: UserData (currentPage === 2) */}
      {currentPage === 2 && (
        <UserData
          setData={SetUserData}
          dataUser={userData}
          nextStep={nextPage}
          backStep={backPage}
          db={db}
          hasDone={(value) => {
            SethasUserData(value)
            if (value) nextPage()
          }}
        />
      )}

      {/* Komponen: Questionnaire (currentPage 3 s.d 6) */}
      {currentPage >= 3 && currentPage <= 6 && (
        <Questionnaire
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          setData={SetUserData}
          dataUser={userData}
          nextStep={nextPage}
          backStep={backPage}
          hasDone={(value) => {
            SetHasQuestionnare(value)
            if (value) setCurrentPage(7)
          }}
        />
      )}

      {/* Komponen: PreferenceUser (currentPage 7 s.d 8) */}
      {currentPage >= 7 && currentPage <= 8 && (
        <PreferenceUser
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          setData={SetUserData}
          dataUser={userData}
          nextStep={nextPage}
          backStep={backPage}
          hasPreference={(value) => {
            SethasPreference(value)
            if (value) setCurrentPage(9)
          }}
        />
      )}

      {/* Komponen: ReviewData (currentPage === 9) */}
      {currentPage === 9 && (
        <ReviewData
          srcData={userData}
          setData={SetUserData}
          submitting={addUserToDB}
          backStep={backPage}
          nextStep={nextPage}
        />
      )}

      {/* Komponen: CountDown (currentPage === 9.5) */}
      {currentPage === 9.5 && (
        <CountDown 
          db={db} 
          onComplete={async () => {
            setCurrentPage(10);
          }} 
        />
      )}

      {/* Komponen: OutputMatch (currentPage === 10) */}
      {currentPage === 10 && (
        <OutputMatch
          engine={MatchEngine}
          currentUserId={userState.uid}
          handleLogout={handleSignout}
          onOpenChat={() => setCurrentPage(11)}
          onOpenChatRoom={(targetUser, chatId) => {
            setActiveChatUser(targetUser)
            setActiveChatId(chatId)
            setCurrentPage(12)
          }}
          onRecommendationsLoaded={setRecommendations}
          db={db}
        />
      )}

      {/* Komponen: ChatLobby (currentPage === 11) */}
      {currentPage === 11 && (
        <ChatLobby
          currentUserId={userState.uid}
          db={db}
          recommendations={recommendations}
          onBack={backPage}
          onSelectChat={(targetUser, chatId) => {
            setActiveChatUser(targetUser)
            setActiveChatId(chatId)
            setCurrentPage(12)
          }}
        />
      )}

      {/* Komponen: ChatRoom (currentPage === 12) */}
      {currentPage === 12 && (
        <ChatRoom
          currentUserId={userState.uid}
          chatId={activeChatId}
          activeUser={activeChatUser}
          db={db}
          onBack={backPage}
        />
      )}
    </>
  )
}

export default App