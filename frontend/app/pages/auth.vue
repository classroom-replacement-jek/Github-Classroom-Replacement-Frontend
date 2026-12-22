<template>
    <main class="flex min-h-dvh items-center justify-center px-4 py-10 sm:px-6">
        <section class="grid w-full max-w-4xl gap-8 rounded-3xl border border-white/10 bg-slate-800/80 p-6 shadow-2xl shadow-black/30 sm:p-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:p-10">
            <div class="flex flex-col">
                <NuxtLink to="/" class="inline-flex items-center gap-3 text-white no-underline">
                    <span class="flex size-10 items-center justify-center rounded-xl bg-[#22c9e3] text-lg font-extrabold text-[#10252c] shadow-lg shadow-cyan-950/30">C</span>
                    <span class="text-lg font-extrabold tracking-tight">Classroom</span>
                </NuxtLink>

                <div class="mt-8 md:mt-16">
                    <h1 class="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                        {{ isSignUp ? 'Create an account' : 'Log in to Classroom' }}
                    </h1>
                    <p class="mt-3 max-w-sm text-sm leading-6 text-slate-300">
                        {{ isSignUp ? `Set up your ${roleLabel.toLowerCase()} account to get started.` : `Enter your details to continue as a ${roleLabel.toLowerCase()}.` }}
                    </p>
                </div>

                <NuxtLink to="/" class="mt-auto hidden pt-10 text-sm font-semibold text-slate-400 no-underline transition-colors hover:text-white md:block">
                    ← Back to home
                </NuxtLink>
            </div>

            <div>
                <div class="grid grid-cols-2 rounded-xl border border-white/10 bg-[#262D35]/70 p-1" role="group" aria-label="Account options">
                    <button
                        type="button"
                        :aria-pressed="!isSignUp"
                        class="rounded-lg px-3 py-2.5 text-sm font-bold transition-colors"
                        :class="!isSignUp ? 'bg-[#22c9e3] text-[#10252c] shadow-sm' : 'text-slate-300 hover:text-white'"
                        @click="isSignUp = false"
                    >
                        Log in
                    </button>
                    <button
                        type="button"
                        :aria-pressed="isSignUp"
                        class="rounded-lg px-3 py-2.5 text-sm font-bold transition-colors"
                        :class="isSignUp ? 'bg-[#22c9e3] text-[#10252c] shadow-sm' : 'text-slate-300 hover:text-white'"
                        @click="isSignUp = true"
                    >
                        Sign up
                    </button>
                </div>

                <section v-if="!isSignUp" class="mt-6 space-y-5">
                    <label class="block space-y-2">
                        <span class="text-sm font-semibold text-slate-200">Username</span>
                        <input
                            type="text"
                            autocomplete="username"
                            class="w-full rounded-xl border border-white/10 bg-[#262D35] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                            placeholder="Enter your username"
                        >
                    </label>

                    <label class="block space-y-2">
                        <span class="text-sm font-semibold text-slate-200">Password</span>
                        <input
                            type="password"
                            autocomplete="current-password"
                            class="w-full rounded-xl border border-white/10 bg-[#262D35] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                            placeholder="Enter your password"
                        >
                    </label>

                    <div class="mt-8">
                        <button
                            type="button"
                            class="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#22c9e3] px-5 py-3 text-sm font-bold text-[#10252c] shadow-lg shadow-cyan-950/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0cbecf] active:translate-y-0"
                        >
                            Log in as {{ roleLabel.toLowerCase() }}
                        </button>
                    </div>
                </section>

                <section v-else class="mt-6 grid gap-4 sm:grid-cols-2">
                    <label class="block space-y-2">
                        <span class="text-sm font-semibold text-slate-200">Email</span>
                        <input
                            type="email"
                            autocomplete="email"
                            class="w-full rounded-xl border border-white/10 bg-[#262D35] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                            placeholder="you@example.com"
                        >
                    </label>

                    <label class="block space-y-2">
                        <span class="text-sm font-semibold text-slate-200">Username</span>
                        <input
                            type="text"
                            autocomplete="username"
                            class="w-full rounded-xl border border-white/10 bg-[#262D35] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                            placeholder="Choose a username"
                        >
                    </label>

                    <label class="block space-y-2">
                        <span class="text-sm font-semibold text-slate-200">Password</span>
                        <input
                            type="password"
                            autocomplete="new-password"
                            class="w-full rounded-xl border border-white/10 bg-[#262D35] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                            placeholder="Create a password"
                        >
                    </label>

                    <label class="block space-y-2">
                        <span class="text-sm font-semibold text-slate-200">Confirm password</span>
                        <input
                            type="password"
                            autocomplete="new-password"
                            class="w-full rounded-xl border border-white/10 bg-[#262D35] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-300 focus:outline-none"
                            placeholder="Enter it again"
                        >
                    </label>

                    <button
                        type="button"
                        class="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#22c9e3] px-5 py-3 text-sm font-bold text-[#10252c] shadow-lg shadow-cyan-950/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0cbecf] active:translate-y-0 sm:col-span-2"
                    >
                        Sign up as {{ roleLabel.toLowerCase() }}
                    </button>
                </section>

                <NuxtLink to="/" class="mt-6 block text-center text-sm font-semibold text-slate-400 no-underline transition-colors hover:text-white md:hidden">
                    ← Back to home
                </NuxtLink>
            </div>
        </section>
    </main>
</template>

<script setup lang="ts">
const route = useRoute()
const isSignUp = ref(route.query.mode === 'signup')
const role = computed(() => route.query.role === 'teacher' ? 'teacher' : 'student')
const roleLabel = computed(() => role.value === 'teacher' ? 'Teacher' : 'Student')
</script>
