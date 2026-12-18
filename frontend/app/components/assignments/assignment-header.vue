<template>
    <transition name="fade-above">
        <section v-if="mounted" class="flex items-center gap-3 sm:gap-4">
            <button type="button" aria-label="Back to class" class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-cyan-200/40 hover:bg-white/10" @click="goBack">
                <BackSquare :size="22" />
            </button>
            <div class="relative shrink-0">
                <button type="button" aria-label="Assignment options" :aria-expanded="viewingOptions" v-if="isTeacher" class="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-cyan-200/40 hover:bg-white/10" @click="viewingOptions = !viewingOptions">
                    <Menu :size="22" />
                </button>
                <transition name="fade-above">
                    <assignments-teacher-options @edit-assignment="editingAssignment = true; viewingOptions = false"
                    v-if="viewingOptions"></assignments-teacher-options>
                </transition>
            </div>
            <div class="min-w-0">
                <h1 class="truncate text-xl font-extrabold tracking-tight text-white sm:text-2xl">Assignment Name</h1>
                <p class="text-sm text-slate-400">Due 00/00/0000</p>
            </div>
        </section>
    </transition>
    <transition name="fade-above">
        <assignments-assignment-editor @close="editingAssignment = false"
        v-if="editingAssignment"></assignments-assignment-editor>
        <!-- this needs to accept a prop that is the current assignment -->
    </transition>
</template>

<script setup lang="ts">
import { BackSquare, Menu } from 'reicon-vue';
defineProps<{ isTeacher: boolean }>()
const mounted = ref<boolean>(false)
const viewingOptions = ref<boolean>(false)
const editingAssignment = ref<boolean>(false)

onMounted((() => mounted.value = true))

function goBack() {
    const classId = useRoute().params.class_id
    return navigateTo(`/classes/${classId}`)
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
    transition: all 200ms ease-in-out
}
</style>