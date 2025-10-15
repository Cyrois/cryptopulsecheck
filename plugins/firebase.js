import { initializeApp } from "firebase/app"
import { addDoc, collection, getFirestore } from "firebase/firestore"
import {
	getAuth,
	onAuthStateChanged,
	createUserWithEmailAndPassword,
	signInWithEmailAndPassword,
	signOut,
} from "firebase/auth"
import { query, where, getDocs, orderBy, limit } from "firebase/firestore"
import { navigateTo } from "nuxt/app"

export default defineNuxtPlugin((nuxtApp) => {
	const { $utilities } = useNuxtApp()
	const pulseStore = usePulseStore()
	const macroStore = useMacroStore()
	const macroGoals = useMacroGoals()

	let firebaseApp
	let db
	let auth
	let currentUser

	// Your web app's Firebase configuration
	const firebaseConfig = {
		apiKey: "AIzaSyCjBq6J5cVT22ShjFn8SPLIYXY1bwu8tLA",
		authDomain: "crypto-pulse-check.firebaseapp.com",
		projectId: "crypto-pulse-check",
		storageBucket: "crypto-pulse-check.firebasestorage.app",
		messagingSenderId: "135804324962",
		appId: "1:135804324962:web:e5485c6ac51ee95b49153b",
		measurementId: "G-WT61G71R36",
	}

	const getCurrentUser = () => {
		if (!firebaseApp) {
			return null
		}

		return currentUser
	}

	nuxtApp.provide("firebase", {
		$init: () => {
			// TODO: Add SDKs for Firebase products that you want to use
			// https://firebase.google.com/docs/web/setup#available-libraries

			// Initialize Firebase
			firebaseApp = initializeApp(firebaseConfig)
			db = getFirestore(firebaseApp)
			auth = getAuth(firebaseApp)

			onAuthStateChanged(auth, (user) => {
				if (user) {
					currentUser = user
					navigateTo("/")
				} else {
					// User is signed out
					console.log("User is signed out")
					navigateTo("/login")
					// Navigate to the login screen or perform other actions
				}
			})
		},

		$getCurrentUser: getCurrentUser,

		$signUp: async (username, password) => {
			try {
				const userCredential = await createUserWithEmailAndPassword(auth, username, password)
				navigateTo("/")
			} catch (error) {
				console.error("Error signing up:", error)
			}
		},

		$signIn: async (username, password) => {
			try {
				const userCredential = await signInWithEmailAndPassword(auth, username, password)
			} catch (error) {
				console.error("Error signing in:", error)
			}
		},

		$storePulseCheck: async (pulseCheck) => {
			try {
				let doc = {
					...pulseCheck,
					user: getCurrentUser().uid,
					createdAt: $utilities.$getCurrentDate(),
				}
				// Add a new document with a generated id
				const docRef = await addDoc(collection(db, "pulse_checks"), doc)
				navigateTo("/")
				alert("Your pulse check was saved.")
			} catch (error) {
				alert("Error writing document: ", error)
			}
		},

		$getAllPulseChecksForUser: async () => {
			try {
				pulseStore.setLoading(true)
				const usersRef = collection(db, "pulse_checks")

				// Create a query with a where clause
				const q = query(usersRef, where("user", "==", getCurrentUser().uid))

				try {
					pulseStore.clear()
					const querySnapshot = await getDocs(q)
					let pulseChecks = querySnapshot.docs.map((doc) => ({
						id: doc.id,
						...doc.data(),
					}))
					pulseStore.storeChecksFromJson(pulseChecks)
					pulseStore.setLoading(false)
				} catch (error) {
					console.error("Error fetching users:", error)
				}
			} catch (error) {
				alert("Error writing document: ", error)
			}
		},

		$storeMacroPulseCheck: async (pulseCheck) => {
			try {
				let doc = {
					...pulseCheck,
					user: getCurrentUser().uid,
					createdAt: $utilities.$getCurrentDate(),
				}
				// Add a new document with a generated id
				const docRef = await addDoc(collection(db, "macro_pulse_checks"), doc)
				navigateTo("/")
				alert("Your pulse check was saved.")
			} catch (error) {
				alert("Error writing document: ", error)
			}
		},

		$getAllMacroChecksForUser: async () => {
			try {
				macroStore.setLoading(true)
				const usersRef = collection(db, "macro_pulse_checks")

				// Create a query with a where clause
				const q = query(usersRef, where("user", "==", getCurrentUser().uid))

				try {
					const querySnapshot = await getDocs(q)
					let pulseChecks = querySnapshot.docs.map((doc) => ({
						id: doc.id,
						...doc.data(),
					}))
					macroStore.storeChecksFromJson(pulseChecks)
					macroStore.setLoading(false)
				} catch (error) {
					console.error("Error fetching users:", error)
				}
			} catch (error) {
				alert("Error writing document: ", error)
			}
		},

		$storeMacroGoals: async (goals) => {
			try {
				macroGoals.setGoals(goals)
				let doc = {
					goals: goals,
					user: getCurrentUser().uid,
					createdAt: $utilities.$getCurrentDate(),
				}
				// Add a new document with a generated id
				const docRef = await addDoc(collection(db, "macro_goals"), doc)
				navigateTo("/")
			} catch (error) {
				alert("Error writing document: ", error)
			}
		},

		$getMacroGoals: async () => {
			try {
				const usersRef = collection(db, "macro_goals")

				// Create a query with a where clause
				const q = query(usersRef, where("user", "==", getCurrentUser().uid), orderBy("createdAt", "asc"), limit(1))

				try {
					const querySnapshot = await getDocs(q)
					let goal = querySnapshot.docs.map((doc) => ({
						id: doc.id,
						...doc.data(),
					}))
					macroGoals.setGoals(goal[0].goals)
				} catch (error) {
					console.error("Error fetching macro goals:", error)
				}
			} catch (error) {
				alert("Error writing document: ", error)
			}
		},
	})
})
