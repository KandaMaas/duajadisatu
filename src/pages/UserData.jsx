import { useState, useEffect } from "react"
import "../assets/style/user.css"
import { uploadUserPhoto } from "../assets/formula/uploadUtils"
import { doc, getDoc, getFirestore } from "firebase/firestore"

function UserData({ setData, hasDone, db }) {
  const [formData, setFormData] = useState({
    gender: "",
    nama: "",
    umur: "",
    tinggi: "",
    instagram: ""
  })
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null) // State khusus untuk preview foto
  const [loading, setLoading] = useState(false)
  const firestoreDb = db || getFirestore()

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  function handleChange(event) {
    const name = event.target.name
    const value = event.target.value

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  function handleFileChange(event) {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0]
      setSelectedFile(file)
      // Buat URL preview sekali saja saat file dipilih dan simpan ke state
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)

    try {
      const announcementRef = doc(firestoreDb, "setting", "announcetime")
      const announcementSnapshot = await getDoc(announcementRef)

      if (announcementSnapshot.exists()) {
        const data = announcementSnapshot.data()
        const targetTime = data["waktu deadline"]?.toMillis ? data["waktu deadline"].toMillis() : (data["waktu deadline"]?.toDate ? data["waktu deadline"].toDate().getTime() : 0)
        const now = Date.now()

        if (targetTime > 0 && now >= targetTime) {
          alert("Anda terlambat! Waktu pendaftaran dan pengisian data telah habis.")
          setLoading(false)
          window.location.reload()
          return
        }
      }

      if (!selectedFile) {
        alert("Peringatan: Harap unggah foto profil kamu terlebih dahulu!")
        setLoading(false)
        return
      }
      if (!formData.gender) {
        alert("Peringatan: Harap pilih jenis kelamin (Gender) terlebih dahulu!")
        setLoading(false)
        return
      }
      if (!formData.nama.trim()) {
        alert("Peringatan: Nama lengkap wajib diisi!")
        setLoading(false)
        return
      }
      if (!formData.umur || Number(formData.umur) < 18) {
        alert("Peringatan: Umur wajib diisi dan minimal 18 tahun!")
        setLoading(false)
        return
      }
      if (!formData.tinggi || Number(formData.tinggi) < 140) {
        alert("Peringatan: Tinggi badan wajib diisi dengan benar!")
        setLoading(false)
        return
      }
      if (!formData.instagram.trim()) {
        alert("Peringatan: Username Instagram wajib diisi!")
        setLoading(false)
        return
      }

      let photoUrl = ""
      const tempUserId = formData.nama || "user"

      if (selectedFile) {
        console.log("LOG [UserData] - Mulai upload foto...")
        photoUrl = await uploadUserPhoto(selectedFile, tempUserId)
        console.log("LOG [UserData] - Upload foto selesai:", photoUrl)
      }

      console.log("LOG [UserData handleSubmit] - photoUrl yang akan dikirim:", photoUrl)

      setData((prev) => ({
        ...prev,
        nama: formData.nama,
        umur: Number(formData.umur),
        gender: formData.gender,
        tinggi: Number(formData.tinggi),
        instagram: formData.instagram,
        photoUrl: photoUrl
      }))

      console.log("LOG [UserData] - Pindah ke halaman berikutnya...")
      hasDone(true)
    } catch (error) {
      console.error("Gagal mengupload foto / memeriksa deadline:", error)
      alert("Terjadi kesalahan, silakan coba lagi.")
    } finally {
      setLoading(false)
    }
  }

  const isFormFilled = Boolean(
    selectedFile &&
    formData.gender &&
    formData.nama.trim() &&
    formData.umur &&
    formData.tinggi &&
    formData.instagram.trim()
  )

  return (
    <div className="container">

      <div className="header">
        <h1>
          A Little About You
        </h1>
        <p>
          Share a quick sneak peek about you!
        </p>
      </div>

      <div className="photo-section">
        <div className="profile-photo">
          {previewUrl && (
            <img 
              src={previewUrl} 
              alt="Preview" 
              className="preview-photo-img"
            />
          )}
        </div>

        <label className={`camera-button ${previewUrl ? "has-photo" : ""}`}>
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M9 3L7.17 5H4C2.9 5 2 5.9 2 7V19C2 20.1 2.9 21 4 21H20C21.1 21 22 20.1 22 19V7C22 5.9 21.1 5 20 5H16.83L15 3H9ZM12 17C9.79 17 8 15.21 8 13C8 10.79 9.79 9 12 9C14.21 9 16 10.79 16 13C16 15.21 14.21 17 12 17ZM12 10.8C10.79 10.8 9.8 11.79 9.8 13C9.8 14.21 10.79 15.2 12 15.2C13.21 15.2 14.2 14.21 14.2 13C14.2 11.79 13.21 10.8 12 10.8Z" />
          </svg>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleFileChange} 
            className="photo-file-input"
          />
        </label>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>
            Gender
          </label>
          <div className="gender-container">
            <label className="gender male">
              <input
                type="radio"
                id="male"
                name="gender"
                value="male"
                checked={formData.gender === "male"}
                onChange={handleChange}
              />
              Male
            </label>
            <label className="gender female">
              <input
                type="radio"
                id="wanita"
                name="gender"
                value="female"
                className="female"
                checked={formData.gender === "female"}
                onChange={handleChange}
              />
              <span>
                Female
              </span>
            </label>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="nama">
            Name
          </label>
          <input
            type="text"
            id="nama"
            name="nama"
            placeholder="Your name"
            value={formData.nama}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="umur">
            Age
          </label>
          <input
            type="number"
            id="umur"
            name="umur"
            placeholder="Example : 23"
            value={formData.umur ?? ""}
            min={18}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="tinggi">
            Height
          </label>
          <div className="input-with-unit">
            <input
              type="number"
              id="tinggi"
              name="tinggi"
              placeholder="170"
              value={formData.tinggi ?? ""}
              onChange={handleChange}
              min={140}
            />
            <span>
              cm
            </span>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="instagram">
            Username Instagram
          </label>
          <div className="instagram-input">
            <span>
              @
            </span>
            <input
              type="text"
              id="instagram"
              name="instagram"
              placeholder="Your User Name"
              value={formData.instagram ?? ""}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className={`next-button ${isFormFilled ? "is-ready" : ""}`}
          disabled={loading}
        >
          {loading ? "Saving..." : "Next"}
        </button>

      </form>

    </div>
  )
}

export default UserData