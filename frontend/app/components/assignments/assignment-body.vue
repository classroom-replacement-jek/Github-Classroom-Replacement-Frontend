<template>
    <transition name="fade-below">
        <div v-if="mounted && isTeacher" class="bg-slate-800/60 shadow-xl w-full h-[67vh] rounded-2xl flex flex-col gap-6 overflow-y-scroll p-[2%] scrollbar-thumb-black/0">
            <assignments-student-submission v-for="i in 10" :repositoryUrl="repositories[Math.floor(Math.random()*repositories.length)]"></assignments-student-submission>
        </div>
        <assignments-student-view v-else-if="mounted"></assignments-student-view>
    </transition>
</template>

<script setup lang="ts">
defineProps<{ isTeacher: boolean }>()
const mounted = ref<boolean>(false)
onMounted((() => mounted.value = true))

const repositories:string[] = ['https://github.com/classroom-replacement-jek/Github-Classroom-Replacement-Backend',
    'https://github.com/classroom-replacement-jek/Github-Classroom-Replacement-Frontend'
]
</script>

<style scoped>
.fade-below-enter-from,
.fade-below-leave-to {
    opacity: 0;
    translate: 0 6%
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