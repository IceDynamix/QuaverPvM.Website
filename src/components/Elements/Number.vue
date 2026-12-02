<template>
    <AnimatedNumber
        :value="value"
        :duration="1000"
        :delay="100"
        :format-value="trim"
    />
</template>

<script>
import AnimatedNumber from "./AnimatedNumber.vue";

export default {
    components: {
        AnimatedNumber,
    },
    props: {
        value: Number,
    },
    methods: {
        trim: function (n) {
            return n.toFixed(0);
        },
    },
};
</script>
