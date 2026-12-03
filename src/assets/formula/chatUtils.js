import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

/**
 * Menghasilkan ID chat yang konsisten berdasarkan dua UID (bebas urutan).
 */
export default function getConsistentChatId(uid1, uid2) {
  if (!uid1 || !uid2) return '';
  return [uid1, uid2].sort().join('_');
}

/**
 * Mengecek apakah user tujuan ada di Firestore, lalu menginisialisasi room chat real-time.
 */
export async function initializeRealChat(db, currentUserId, targetUser) {
  const targetId = targetUser.uid || targetUser.id;
  if (!currentUserId || !targetId) {
    throw new Error("ID Pengirim atau Penerima tidak valid.");
  }

  try {
    const targetUserRef = doc(db, "users", targetId);
    const targetSnapshot = await getDoc(targetUserRef);

    let targetPhotoUrl = targetUser.photoUrl || targetUser.photo || targetUser.image || targetUser.foto || targetUser.avatar || "";

    if (targetSnapshot.exists()) {
      const targetData = targetSnapshot.data();
      // Ambil juga dari Firestore jika ada
      if (!targetPhotoUrl) {
        targetPhotoUrl = targetData.photoUrl || targetData.photo || "";
      }
    }

    const chatId = getConsistentChatId(currentUserId, targetId);
    const chatDocRef = doc(db, "chats", chatId);
    const chatSnapshot = await getDoc(chatDocRef);

    if (!chatSnapshot.exists()) {
      await setDoc(chatDocRef, {
        participants: [currentUserId, targetId].sort(),
        participantDetails: {
          [currentUserId]: {
            nama: currentUserId,
          },
          [targetId]: {
            nama: targetUser.nama || "User",
            ig: targetUser.ig || "",
            photoUrl: targetPhotoUrl // <-- Menyimpan URL Supabase di sini!
          }
        },
        createdAt: serverTimestamp(),
        lastMessage: "",
        lastUpdated: serverTimestamp()
      });
      console.log(`Room chat baru berhasil dibuat di Firestore dengan ID: ${chatId}`);
    } else {
      console.log(`Room chat sudah ada di Firestore: ${chatId}`);
    }

    return chatId;
  } catch (error) {
    console.error("Gagal menginisialisasi chat real-time:", error);
    throw error;
  }
}