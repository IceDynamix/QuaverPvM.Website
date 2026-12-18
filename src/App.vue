<template>
    <div id="app">
        <div class="container">
            <Header />
            <hr />
            <router-view v-slot="{ Component }">
                <transition name="transition" mode="out-in">
                    <component :is="Component" :key="$route.fullPath" />
                </transition>
            </router-view>
            <hr />
        </div>
        <ToastContainer />
    </div>
</template>

<script>
import Header from "@/components/Elements/Header.vue";
import ToastContainer from "@/components/Elements/ToastContainer.vue";

export default {
    components: { Header, ToastContainer },
    data() {
        return {
            apiCheckInterval: null,
        };
    },
    created() {
        this.$store.dispatch("login");
        this.$store.dispatch("checkApi");
        this.apiCheckInterval = setInterval(() => {
            this.$store.dispatch("checkApi");
        }, 30000);
    },
    beforeUnmount() {
        clearInterval(this.apiCheckInterval);
    },
};
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Lexend+Deca&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Lexend&display=swap");

:root {
    --background-color: #232323;
    --foreground-color: white;
    --foreground-sub-color: gray;
    --main-font: Lexend, sans-serif;
}

.bold,
h1,
h2,
h3,
h4,
h5,
h6 {
    font-family: Lexend Deca, Lexend, sans-serif;
    font-weight: bold;
}

* {
    font-family: var(--main-font);
    background-color: var(--background-color);
    color: var(--foreground-color);
    hyphens: auto;
}

.container {
    margin: 0 auto;
    width: 700px;
    padding: 10px;
}

@media only screen and (max-width: 770px) {
    .container {
        margin: 0 auto;
        width: 90%;
    }
}

hr {
    display: block;
    height: 2px;
    border: 0;
    border-top: 2px solid white;
    padding: 0;
    margin: 25px 0;
}

.light-font {
    color: var(--foreground-sub-color);
    font-size: 14px;
}

input {
    border: none;
    font-size: 30px;
    text-align: center;
}
</style>
