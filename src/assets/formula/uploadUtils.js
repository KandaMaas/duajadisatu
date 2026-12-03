import { supabase } from './supabase_config'

export async function uploadUserPhoto(file, userId) {
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${userId}-${Date.now()}.${fileExt}`

    const { error } = await supabase.storage
      .from('user-photos')
      .upload(fileName, file)

    if (error) throw error

    const { data } = supabase.storage
      .from('user-photos')
      .getPublicUrl(fileName)

    return data.publicUrl
  } catch (error) {
    console.error("Upload gagal:", error.message)
    throw error
  }
  
}