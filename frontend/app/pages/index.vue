<template>
    <main class="flex min-h-dvh flex-col px-5 py-6 sm:px-8 lg:px-12">
        <header class="mx-auto flex w-full max-w-7xl items-center justify-between">
            <div class="flex items-center gap-3">
            </div>
        </header>
        <section class="mx-auto flex w-full max-w-7xl flex-1 items-center py-16">
            <div class="grid w-full items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
                <transition name="fade-above">
                    <div v-if="mounted" class="max-w-3xl">
                        <h1 class="text-balance text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
                            Github Classroom
                            <span class="block text-[#B5FFF9]">2.</span>
                        </h1>
                        <div class="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                            <transition name="fade-left-a">
                                <button v-if="mounted" type="button" @click="logInAs('student')" class="flex min-h-13 items-center justify-center gap-3 rounded-xl bg-[#22c9e3] px-6 py-3 text-base font-bold text-[#10252c] shadow-lg shadow-cyan-950/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0cbecf] active:translate-y-0">
                                    <UserCheck2 :size="22" />
                                    Log in as student
                                </button>
                            </transition>
                            <transition name="fade-left-b">
                                <button v-if="mounted" type="button" @click="logInAs('teacher')" class="flex min-h-13 items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-200/50 hover:bg-white/10 active:translate-y-0">
                                    <UserCheck2 :size="22" />
                                    Log in as teacher
                                </button>
                            </transition>
                            <transition name="fade-left-b">
                                <button v-if="mounted" type="button" @click="signUpAsStudent" class="flex min-h-13 items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-200/50 hover:bg-white/10 active:translate-y-0">
                                    <UserAdd2 :size="22" />
                                    Sign up as student
                                </button>
                            </transition>
                        </div>
                    </div>
                </transition>
                <div class="relative hidden min-h-80 items-center justify-center lg:flex">
                    <div class="relative w-full max-w-md rotate-2 rounded-3xl border border-white/10 bg-slate-800/80 p-6 shadow-2xl shadow-black/30">
                        <div class="flex items-center justify-between border-b border-white/10 pb-5">
                            <div>
                                <p class="mt-1 text-xl font-bold text-white">APCSP · Period 6</p>
                            </div>
                            <span class="flex size-11 items-center justify-center rounded-xl bg-cyan-300/10 text-lg font-bold text-cyan-200">06</span>
                        </div>
                        <div class="mt-5 space-y-3">
                            <div v-for="item in ['Project: Number Guessing Game', 'Loops and Iteration', 'Getting started with GitHub']" :key="item" class="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-[#262D35] px-4 py-3">
                                <span class="truncate text-sm font-medium text-slate-200">{{ item }}</span>
                                <span class="size-2 shrink-0 rounded-full bg-[#22c9e3]"></span>
                            </div>
                        </div>
                        <div class="mt-5 flex items-center gap-3 rounded-xl bg-cyan-300/10 p-4">
                            <span class="flex size-9 items-center justify-center rounded-full bg-[#22c9e3] text-sm font-bold text-[#10252c]">✓</span>
                            <div>
                                <p class="text-sm font-bold text-white">You're all caught up</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
</template>

<script setup lang="ts">
import { UserAdd2, UserCheck2 } from 'reicon-vue';
const mounted = ref<boolean>(false)
onMounted((() => mounted.value = true))
function logInAs(role: 'student' | 'teacher') {
    return navigateTo({ path: '/classes', query: { role } })
}

function signUpAsStudent() {
    return logInAs('student')
}
</script>

<style scoped>
.fade-above-enter-from,
.fade-above-leave-to {
    opacity: 0;
    translate: 0 -0.75rem
}

.fade-above-enter-to,
.fade-above-leave-from {
    opacity: 1
}

.fade-above-enter-active,
.fade-above-leave-active {
    transition: all 600ms ease-in-out
}

.fade-left-a-enter-from,
.fade-left-a-leave-to {
    opacity: 0;
    translate: -0.75rem 0
}

.fade-left-a-enter-to,
.fade-left-a-leave-from {
    opacity: 1
}

.fade-left-a-enter-active,
.fade-left-a-leave-active {
    transition: all 800ms ease-in-out
}

.fade-left-b-enter-from,
.fade-left-b-leave-to {
    opacity: 0;
    translate: -0.75rem 0
}

.fade-left-b-enter-to,
.fade-left-b-leave-from {
    opacity: 1
}

.fade-left-b-enter-active,
.fade-left-b-leave-active {
    transition: all 600ms ease-in-out
}
</style>