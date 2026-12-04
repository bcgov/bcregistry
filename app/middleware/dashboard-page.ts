export default defineNuxtRouteMiddleware((to) => {
  const { kcUser } = useKeycloak()
  const rtc = useRuntimeConfig().public

  const isStaff = kcUser.value.roles.some(role => ['staff', 'contact_centre_staff'].includes(role))

  // Optional: `?useAccountView=true` lets a staff user open their own account dashboard
  // instead of being redirected to the staff dashboard. Default behavior when not present.
  const useAccountView = to.query.useAccountView === 'true'

  if (isStaff && !useAccountView) {
    return navigateTo(rtc.businessRegistryStaffDashboard, { external: true })
  }
})
