<template>
    <transition name="fade-above">
        <section v-if="mounted" class="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex min-w-0 items-center gap-3 sm:gap-4">
                <button type="button" aria-label="Back to classes" class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-cyan-200/40 hover:bg-white/10" @click="navigateTo('/classes')">
                    <BackSquare :size="22" />
                </button>
                <div class="relative shrink-0">
                    <button type="button" aria-label="Class options" :aria-expanded="viewingOptions" @click="viewingOptions = !viewingOptions" class="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:border-cyan-200/40 hover:bg-white/10">
                        <Menu :size="22" />
                    </button>
                    <transition name="fade-above">
                        <classes-class-options v-if="viewingOptions"
                        :is-teacher="isTeacher"
                        @view-students="viewingOptions = false; viewingStudents = true"
                        ></classes-class-options>
                    </transition>
                </div>
                <div class="min-w-0">
                    <h1 class="truncate text-xl font-extrabold tracking-tight text-white sm:text-2xl">APCSP Pd 6</h1>
                    <p class="truncate text-sm text-slate-400">with Teacher Name</p>
                </div>
            </div>
            <button type="button" @click="showAssignmentCreation = true" v-if="isTeacher" class="flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#22c9e3] px-4 py-2.5 text-sm font-bold text-[#10252c] shadow-lg shadow-cyan-950/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0cbecf] active:translate-y-0">
                <AddCircle :size="20"/>
                Create assignment
            </button>
        </section>
    </transition>
    <classes-manage-student @close="viewingStudents = false" v-if="viewingStudents"></classes-manage-student>
    <classes-assignment-creation 
    @close="showAssignmentCreation = false" @create-assignment="(assignmentDetails) => {}"
    v-if="showAssignmentCreation"></classes-assignment-creation>
</template>

<script setup lang="ts">
import { BackSquare, Menu, AddCircle } from 'reicon-vue';
defineProps<{ isTeacher: boolean }>()
const mounted = ref<boolean>(false)
const viewingOptions = ref<boolean>(false)
const viewingStudents = ref<boolean>(false)
onMounted((() => mounted.value = true))
const showAssignmentCreation = ref<boolean>(false)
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