export default defineNuxtRouteMiddleware((to, from) => {
	const { $firebase } = useNuxtApp()

	const unguardedRoutes = ["/login", "/signUp", "/macro"]

	if (!$firebase.$getCurrentUser() && !unguardedRoutes.includes(to.path)) {
		console.log("no user")
		return navigateTo("/login")
	}
})
