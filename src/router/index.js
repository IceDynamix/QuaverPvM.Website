import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";
import Faq from "@/views/Faq.vue";
import Play from "@/views/Play.vue";
import UserLeaderboards from "@/views/UserLeaderboards.vue";
import MapLeaderboards from "@/views/MapLeaderboards.vue";
import Random from "@/views/Random.vue";
import User from "@/views/User.vue";
import Map from "@/views/Map.vue";
import MapRate from "@/views/MapRate.vue";
import MapSearch from "@/views/SearchMap.vue";
import UserSearch from "@/views/SearchUser.vue";

const routes = [
    {
        path: "/",
        name: "Home",
        component: Home
    },
    {
        path: "/faq",
        name: "Frequently asked questions",
        component: Faq
    },
    {
        path: "/play",
        name: "Play",
        component: Play
    },
    {
        path: "/leaderboards/user",
        name: "User Leaderboards",
        component: UserLeaderboards
    },
    {
        path: "/leaderboards/map",
        name: "Map Leaderboards",
        component: MapLeaderboards
    },
    {
        path: "/random",
        name: "Random",
        component: Random
    },
    {
        path: "/user/:id",
        name: "User",
        component: User
    },
    {
        path: "/map/:id",
        name: "Map",
        component: Map
    },
    {
        path: "/map/:id/:rate",
        name: "MapRate",
        component: MapRate
    },
    {
        path: "/search/map",
        name: "Map Search",
        component: MapSearch
    },
    {
        path: "/search/user",
        name: "User Search",
        component: UserSearch
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

export default router
