<template>
    <transition name="fade-above">
        <section v-if="mounted" class="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <div>
                <h1 class="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Your classes</h1>
            </div>
            <div class="relative">
                <button
                    type="button"
                    class="flex min-h-11 items-center gap-2 rounded-xl bg-[#22c9e3] px-4 py-2.5 text-sm font-bold text-[#10252c] shadow-lg shadow-cyan-950/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0cbecf] active:translate-y-0"
                    :aria-expanded="newClassModal"
                    @click="newClassModal = !newClassModal"
                >
                    <Add :size="20" :class="newClassModal ? '-rotate-45' : ''" class="transition-transform duration-150" />
                    {{ isTeacher ? 'Create a class' : 'Join a class' }}
                </button>
                <transition name="new-modal">
                    <classes-new-modal :open="newClassModal" :is-teacher="isTeacher"></classes-new-modal>
                </transition>
            </div>
        </section>
    </transition>
</template>

<script setup lang="ts">
import { Add } from 'reicon-vue';

defineProps<{ isTeacher: boolean }>()
const mounted = ref<boolean>(false)
const newClassModal = ref<boolean>(false)
onMounted((() => mounted.value = true))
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
    transition: all 200ms ease-in-out
}

.new-modal-enter-from,
.new-modal-leave-to {
    opacity: 0
}

.new-modal-leave-from,
.new-modal-enter-to {
    opacity: 1
}

.new-modal-enter-active,
.new-modal-leave-active {
    transition: 50ms
}
</style>