<template>
    <div class="absolute right-0 top-[calc(100%+0.75rem)] z-20 w-[min(22rem,calc(100vw-2rem))]">
        <transition name="fade-left-up">
            <div v-if="open" class="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-800 p-4 shadow-2xl shadow-black/40">
                <template v-if="!isTeacher">
                <p class="px-1 text-sm font-bold text-white">Join a class</p>
                <div class="flex gap-2">
                    <input v-model="inputClassCode" type="text" class="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#262D35] px-3 py-2.5 text-sm font-medium text-white placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none" placeholder="Enter class code">
                    <button type="button" class="rounded-lg bg-white px-3 py-2.5 text-sm font-bold text-[#262D35] transition-colors hover:bg-cyan-100 active:bg-cyan-200">Join</button>
                </div>
                </template>
                <template v-else>
                <p class="px-1 text-sm font-bold text-white">Create a class</p>
                <div class="flex gap-2">
                    <input v-model="inputClassName" type="text" class="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#262D35] px-3 py-2.5 text-sm font-medium text-white placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none" placeholder="Enter class name">
                    <button type="button" class="rounded-lg bg-[#22c9e3] px-3 py-2.5 text-sm font-bold text-[#10252c] transition-colors hover:bg-[#0cbecf]">Create</button>
                </div>
                </template>
            </div>
        </transition>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    open: boolean
    isTeacher: boolean
}>()

const inputClassCode = ref<string>()
const inputClassName = ref<string>()

</script>

<style scoped>
.fade-left-up-enter-from,
.fade-left-up-leave-to {
    opacity: 0;
}

.fade-left-up-enter-active,
.fade-left-up-leave-active {
    transition: all 200ms ease-in-out;
}

.fade-left-up-enter-to,
.fade-left-up-leave-from {
    opacity: 1;
    translate: 0 0;
}

.fade-left-up-enter-from,
.fade-left-up-leave-to {
    translate: 0 -0.5rem;
}
</style>