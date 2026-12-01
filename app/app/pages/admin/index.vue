<script setup lang="ts">
import type { Booking } from '~/composables/useAdmin'

// Owner dashboard: enquiries from the site + car availability. Client-only (routeRules), noindex, Serbian.
definePageMeta({ layout: 'admin', i18n: false })
useHead({ title: 'Upravljanje', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })

const route = useRoute()
const router = useRouter()
const { authed, api } = useAdminApi()

const tab = computed<'upiti' | 'raspolozivost'>({
  get: () => (route.query.tab === 'raspolozivost' ? 'raspolozivost' : 'upiti'),
  set: v => router.replace({ query: { ...route.query, tab: v } }),
})
const newCount = ref(0)
const reload = ref(0)
const dialog = ref<{ open: (b?: Partial<Booking>) => void }>()

onMounted(async () => {
  try { authed.value = (await $fetch<{ admin: boolean }>('/api/admin/me')).admin }
  catch { authed.value = false }
})

// Login
const password = ref('')
const loginError = ref('')
const loggingIn = ref(false)
async function login() {
  loggingIn.value = true; loginError.value = ''
  try {
    await $fetch('/api/admin/login', { method: 'POST', body: { password: password.value } })
    password.value = ''
    authed.value = true
  }
  catch (e) {
    const code = (e as { statusCode?: number }).statusCode
    loginError.value = code === 401
      ? 'Pogrešna lozinka.'
      : code === 503 ? 'Prijava trenutno ne radi (server nije podešen).' : 'Prijava nije uspela. Proverite internet vezu i pokušajte ponovo.'
  }
  finally { loggingIn.value = false }
}
async function logout() {
  await api('/api/admin/logout', { method: 'POST' }).catch(() => {})
  authed.value = false
}

function openBooking(b: Partial<Booking> = {}) { dialog.value?.open(b) }
</script>

<template>
  <div>
    <!-- Top bar -->
    <header class="on-field bg-field text-on-field">
      <div class="wrap flex h-16 items-center justify-between gap-4">
        <span class="flex items-center gap-3">
          <Logo />
          <span class="hidden text-[0.875rem] text-muted-on-field sm:inline">Upiti i raspoloživost</span>
        </span>
        <div v-if="authed" class="flex items-center gap-2">
          <NuxtLink to="/" class="hidden min-h-11 items-center px-2 text-[0.875rem] text-muted-on-field hover:text-on-field sm:inline-flex">Sajt</NuxtLink>
          <button type="button" class="min-h-11 rounded-[var(--radius-s)] px-3 text-[0.875rem] font-semibold ring-1 ring-line-on-field hover:bg-field-2" @click="logout">Odjava</button>
        </div>
      </div>
    </header>

    <!-- Checking session -->
    <p v-if="authed === null" class="wrap py-16 text-ink-muted">Učitavanje…</p>

    <!-- Login -->
    <form v-else-if="!authed" class="wrap mx-auto grid max-w-[400px] gap-4 py-16" @submit.prevent="login">
      <h1 class="text-step-2 font-semibold">Prijava</h1>
      <label class="grid gap-1.5">
        <span class="text-[0.8125rem] font-medium text-ink-muted">Lozinka</span>
        <input v-model="password" type="password" autocomplete="current-password" required class="block h-12 w-full rounded-[var(--radius-s)] border border-line bg-surface px-3.5 outline-none focus:border-ink focus:shadow-[0_0_0_1px_var(--ink)]">
      </label>
      <p v-if="loginError" class="text-[0.875rem] text-danger" role="alert">{{ loginError }}</p>
      <button type="submit" class="btn btn-accent min-h-12" :disabled="loggingIn">Prijavi se</button>
    </form>

    <!-- Dashboard -->
    <main v-else class="wrap grid grid-cols-[minmax(0,1fr)] py-6 sm:py-8">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <nav class="flex gap-1 rounded-[var(--radius-s)] bg-surface p-1 ring-1 ring-line" aria-label="Pregled">
          <button type="button" class="tab" :class="tab === 'upiti' ? 'on' : ''" :aria-current="tab === 'upiti' ? 'page' : undefined" @click="tab = 'upiti'">
            Upiti<span v-if="newCount" class="ml-2 rounded-full bg-accent px-2 py-0.5 text-[0.75rem] text-on-accent tnum">{{ newCount }}</span>
          </button>
          <button type="button" class="tab" :class="tab === 'raspolozivost' ? 'on' : ''" :aria-current="tab === 'raspolozivost' ? 'page' : undefined" @click="tab = 'raspolozivost'">Raspoloživost</button>
        </nav>
        <button type="button" class="btn btn-accent min-h-11" @click="openBooking()"><Icon name="plus" class="size-4" />Novi termin</button>
      </div>

      <div class="mt-6">
        <AdminInquiries v-show="tab === 'upiti'" :reload="reload" @count="newCount = $event" @book="openBooking" />
        <AdminCalendar v-if="tab === 'raspolozivost'" :reload="reload" @edit="openBooking" @add="openBooking" />
      </div>
    </main>

    <AdminBookingDialog v-if="authed" ref="dialog" @saved="reload++" />
  </div>
</template>

<style scoped>
.tab { display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 7px; font-size: 0.9375rem; font-weight: 600; color: var(--ink-muted); }
.tab:hover { color: var(--ink); }
.tab.on { background: var(--ink); color: var(--ground); }
</style>
