<template>
    <span>{{ formatted }}</span>
</template>

<script>
function easeInOutQuint(t) {
    return t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2;
}

export default {
    props: {
        value: { type: Number, default: 0 },
        duration: { type: Number, default: 1000 },
        delay: { type: Number, default: 0 },
        formatValue: { type: Function, default: (n) => String(n) },
    },
    data() {
        return {
            current: 0,
        };
    },
    computed: {
        formatted() {
            return this.formatValue(this.current);
        },
    },
    watch: {
        value: {
            immediate: true,
            handler(value) {
                this.animateTo(value ?? 0);
            },
        },
    },
    beforeUnmount() {
        this.cancelAnimation();
    },
    methods: {
        cancelAnimation() {
            if (this.frame) cancelAnimationFrame(this.frame);
            if (this.timeout) clearTimeout(this.timeout);
            this.frame = null;
            this.timeout = null;
        },
        animateTo(target) {
            this.cancelAnimation();

            const start = this.current;
            if (start === target) return;

            const run = () => {
                const startTime = performance.now();
                const step = (now) => {
                    const progress = Math.min(
                        (now - startTime) / this.duration,
                        1
                    );
                    this.current =
                        start + (target - start) * easeInOutQuint(progress);

                    if (progress < 1) {
                        this.frame = requestAnimationFrame(step);
                    } else {
                        this.current = target;
                        this.frame = null;
                    }
                };
                this.frame = requestAnimationFrame(step);
            };

            if (this.delay > 0) this.timeout = setTimeout(run, this.delay);
            else run();
        },
    },
};
</script>
