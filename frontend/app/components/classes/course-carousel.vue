<template>
    <transition name="fade-below">
        <section v-if="mounted" class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            <classes-course-card v-for="i in 10" :key="i"></classes-course-card>
        </section>
    </transition>
</template>

<script setup lang="ts">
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