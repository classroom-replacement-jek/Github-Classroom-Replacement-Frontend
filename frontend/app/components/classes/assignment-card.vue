<template>
    <article class="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 rounded-xl border border-white/5 bg-[#0E1B38]/70 px-4 py-4 transition-colors hover:border-white/10 hover:bg-[#0E1B38] sm:grid-cols-[minmax(0,1fr)_minmax(9rem,0.6fr)_auto_auto] sm:gap-5 sm:px-5">
        <div class="min-w-0">
            <h3 class="truncate text-sm font-bold text-white sm:text-base">Assignment Name</h3>
            <p class="mt-1 text-xs text-slate-400 sm:hidden">Due 00/00/0000</p>
        </div>
        <p class="hidden text-sm font-medium text-slate-300 sm:block">Due 00/00/0000</p>
        <classes-assignment-status :status="'Submitted'" v-if="!isTeacher"></classes-assignment-status>
        <button type="button" aria-label="View assignment" @click="navigateTo('/classes/1/assignments/1')" class="col-span-2 flex min-h-9 items-center justify-center gap-2 rounded-lg bg-[#22c9e3] px-3 py-2 text-sm font-bold text-[#10252c] transition-colors hover:bg-[#0cbecf] sm:col-span-1">
            <EyeOpen :size="18"/>
            View
        </button>
    </article>
</template>

<script setup lang="ts">
import { EyeOpen } from 'reicon-vue';
defineProps<{ isTeacher: boolean }>()
</script>

<style scoped>

</style>