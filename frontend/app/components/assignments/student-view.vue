<template>
    <section class="rounded-2xl border border-white/10 bg-slate-800/55 p-5 shadow-xl shadow-black/10 sm:p-7 lg:p-8">
        <div class="max-w-3xl">
            <h2 class="text-base font-medium leading-7 text-slate-200 sm:text-lg sm:leading-8">
                Sample Assignment Description, something like... In this project you will have to leverage a while loop in order to create a random number guessing game. The program should generate a random number, and then ask you to guess until you correctly guess what it is. It should give you hints (ex. "Higher" or "Lower") until it finally tells you "Correct!".
            </h2>
        </div>
        <div class="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
            <button v-if="false" type="button" @click="" class="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#22c9e3] px-5 py-3 text-sm font-bold text-[#10252c] transition-colors hover:bg-[#0cbecf] sm:w-auto">
                <!--this boolean is if the assignment is marked as 'not started'-->
                Accept this assignment
            </button>
            <template v-else>
                <button type="button" @click="" class="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#22c9e3] px-5 py-3 text-sm font-bold text-[#10252c] transition-colors hover:bg-[#0cbecf] active:bg-cyan-500 sm:w-auto">
                    <img class="size-5" src="/github-logo.svg" alt="">
                    Open your repository
                </button>
                <button v-if="true" type="button" @click="" class="flex min-h-11 w-full items-center justify-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 text-sm font-bold text-cyan-100 transition-colors hover:bg-cyan-300/20 active:bg-cyan-300/40 sm:w-auto">
                    <!--this boolean is if the assignment is marked as 'In Progress'-->
                    Submit
                </button>
            </template>
        </div>
    </section>
</template>

<script setup lang="ts">

</script>

<style scoped>

</style>