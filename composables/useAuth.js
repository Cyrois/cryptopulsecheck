// composables/useAuth.js
import { ref, onMounted } from 'vue'
import { auth } from '~/plugins/firebase'
import { onAuthStateChanged } from "firebase/auth"

export const useAuth = () => {
  const user = ref(null)

  onMounted(() => {
    onAuthStateChanged(auth, (firebaseUser) => {
      user.value = firebaseUser
    })
  })

  return { user }
}
