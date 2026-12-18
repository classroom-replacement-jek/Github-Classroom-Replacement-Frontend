<template>
    <div class="min-h-dvh">
        <header class="border-b border-white/10 bg-[#262D35]/85 backdrop-blur-xl">
            <div class="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
                <NuxtLink to="/classes" class="flex items-center gap-3 rounded-lg text-white no-underline">
                    <span class="flex size-10 items-center justify-center rounded-xl bg-[#22c9e3] text-lg font-extrabold text-[#10252c] shadow-lg shadow-cyan-950/30">C</span>
                    <span class="hidden text-lg font-extrabold tracking-tight sm:block">Classroom</span>
                </NuxtLink>
                <div class="flex items-center gap-3 sm:gap-5">
                    <button
                        type="button"
                        class="hidden rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-cyan-100 transition-colors hover:bg-cyan-300/20 sm:block"
                        @click="toggleRole"
                    >
                        {{ isTeacher ? 'Teacher' : 'Student' }}
                    </button>
                    <div class="relative flex min-w-0 items-center gap-3">
                        <div class="flex size-10 shrink-0 items-center justify-center rounded-full border border-cyan-200/20 bg-slate-700 text-sm font-bold text-cyan-100">U</div>
                        <button
                            type="button"
                            class="max-w-32 truncate rounded-md text-left text-sm font-semibold text-slate-100 transition-colors hover:text-cyan-200 sm:max-w-48"
                            aria-label="Change display name"
                            @click="changingDisplayName = !changingDisplayName"
                        >username</button>
                        <transition name="fade" appear mode="out-in">
                            <div v-if="changingDisplayName" class="absolute right-0 top-[calc(100%+0.5rem)] z-10 flex w-[min(22rem,calc(100vw-2rem))] items-center gap-2 rounded-xl border border-white/10 bg-slate-800 p-3 shadow-2xl">
                                <input
                                    type="text"
                                    class="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm font-medium text-white placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none"
                                    placeholder="Change display name"
                                >
                                <button
                                    type="button"
                                    aria-label="Cancel name change"
                                    class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
                                    @click="changingDisplayName = false"
                                >
                                    <X :size="18" />
                                </button>
                                <button
                                    type="button"
                                    aria-label="Save display name"
                                    class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#22c9e3] text-white transition-colors hover:bg-[#0cbecf]"
                                    @click="changingDisplayName = false"
                                >
                                    <Check :size="18" />
                                </button>
                            </div>
                        </transition>
                    </div>
                    <span class="hidden h-8 w-px bg-white/10 sm:block"></span>
                    <button
                        type="button"
                        class="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-300/40 hover:bg-white/5 hover:text-white sm:px-4"
                        @click="logOut"
                    >
                        <ArrowDoorOut :color="'currentColor'" :size="18" />
                        <span class="hidden sm:inline">Log out</span>
                    </button>
                </div>
            </div>
        </header>
        <slot></slot>
    </div>
</template>

<script setup lang="ts">
import { ArrowDoorOut, X, Check } from 'reicon-vue';

const mounted = ref<boolean>(false)
const changingDisplayName = ref<boolean>(false)
const { isTeacher } = useUserRole()
onMounted((() => mounted.value = true))

function toggleRole() {
    return navigateTo({
        path: useRoute().path,
        query: {
            ...useRoute().query,
            role: isTeacher.value ? 'student' : 'teacher',
        },
    })
}

function logOut() {
    return navigateTo('/')
}
</script>

<style scoped>
.fade-above-enter-from,
.fade-above-leave-to {
    opacity: 0;
    translate: 0 -0.5rem
}

.fade-above-enter-to,
.fade-above-leave-from {
    opacity: 1
}

.fade-above-enter-active,
.fade-above-leave-active {
    transition: all 150ms ease-in-out
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 150ms ease-in-out;
}

.fade-enter-to,
.fade-leave-from {
    opacity: 1;
}
</style>