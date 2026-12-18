<template>
    <transition name="fade-below">
        <section v-if="mounted" class="overflow-hidden rounded-2xl border border-white/10 bg-slate-800/45 shadow-xl shadow-black/10">
            <div class="flex flex-col gap-1 border-b border-white/10 px-4 py-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
                <div>
                    <h2 class="text-lg font-bold text-white">Assignments</h2>
                </div>
                <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">10 assignments</span>
            </div>
            <div class="flex flex-col gap-3 p-3 sm:gap-2 sm:p-4">
                <classes-assignment-card v-for="i in 10" :key="i" :is-teacher="isTeacher"></classes-assignment-card>
            </div>
        </section>
    </transition>
</template>

<script setup lang="ts">
defineProps<{ isTeacher: boolean }>()
const mounted = ref<boolean>(false)
onMounted((() => mounted.value = true))
</script>

<style scoped>
.fade-below-enter-from,
.fade-below-leave-to {
    opacity: 0;
    translate: 0 0.5rem
}

.fade-below-enter-to,
.fade-below-leave-from {
    opacity: 1
}

.fade-below-enter-active,
.fade-below-leave-active {
    transition: all 200ms ease-in-out
}
</style>