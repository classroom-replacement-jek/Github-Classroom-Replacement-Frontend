<template>
    <main class="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <classes-course-title :is-teacher="isTeacher"></classes-course-title>
        <classes-assignments-list :is-teacher="isTeacher"></classes-assignments-list>
    </main>
</template>

<script setup lang="ts">
const { isTeacher } = useUserRole()
</script>

<style scoped>

</style>