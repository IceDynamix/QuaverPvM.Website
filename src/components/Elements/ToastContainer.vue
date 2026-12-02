<template>
    <div class="toast-container">
        <transition-group name="toast">
            <div
                v-for="item in items"
                :key="item.id"
                class="toast"
                :class="`toast-${item.type}`"
                @click="dismiss(item.id)"
            >
                {{ item.message }}
            </div>
        </transition-group>
    </div>
</template>

<script>
import { dismiss, toastState } from "@/toast.js";

export default {
    computed: {
        items() {
            return toastState.items;
        },
    },
    methods: {
        dismiss,
    },
};
</script>

<style scoped>
.toast-container {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    z-index: 1000;
    pointer-events: none;
}
.toast {
    padding: 10px 20px;
    border-radius: 5px;
    background-color: var(--foreground-color);
    color: var(--background-color);
    font-family: Lexend Deca, sans-serif;
    cursor: pointer;
    pointer-events: auto;
}
.toast-error {
    background-color: salmon;
}
.toast-info {
    background-color: skyblue;
}
.toast-success {
    background-color: palegreen;
}
.toast-enter-active,
.toast-leave-active {
    transition: opacity 0.2s, transform 0.2s;
}
.toast-enter-from,
.toast-leave-to {
    opacity: 0;
    transform: translateY(10px);
}
</style>
