<template>
    <button
        type="button"
        @click="navigateTo('/classes/1')"
        class="group relative flex min-h-48 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-800/75 p-5 text-left shadow-lg shadow-black/10 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-200/35 hover:bg-slate-800 active:translate-y-0"
    >
        <div class="absolute inset-y-0 left-0 w-1 bg-[#22c9e3] transition-all duration-200 group-hover:w-1.5"></div>
        <div class="flex w-full items-start justify-between gap-4 pl-1">
            <span class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-sm font-extrabold text-cyan-200">AP</span>
            <span class="rounded-full border border-white/10 px-2.5 py-1 text-xs font-semibold text-slate-400 transition-colors group-hover:border-cyan-200/20 group-hover:text-cyan-100">View class</span>
        </div>
        <div class="pl-1">
            <h2 class="text-xl font-extrabold tracking-tight text-white sm:text-2xl">APCSP 6</h2>
            <p class="mt-1 text-sm font-medium text-slate-400">with Teacher Name</p>
        </div>
    </button>
</template>

<script setup lang="ts">

</script>

<style scoped>

</style>