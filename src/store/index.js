import { createLogger, createStore } from "vuex";
import axios from "axios";
import { toasted } from "@/toast.js";

export default createStore({
    state: {
        user: null,
        match: null,
        matchLoading: false
    },
    actions: {
        async login({ commit }) {
            try {
                const { data: user } = await axios.get("me");
                if (!user.userId) return; // Not logged in

                commit("setUser", { user });
            } catch (err) {
                console.error(err.response.data.err);
                toasted.show(err.response.data.err, { type: "error" });
            }
        },
        async fetchOngoingMatch({ commit }) {
            commit("setMatchLoading", true);
            try {
                const { data } = await axios.get("match/ongoing");
                if (data) {
                    let { match, map } = data;
                    match.map = map;
                    commit("setMatch", match);
                }
            } catch (err) {
                console.error(err.response.data.err);
                toasted.show(err, { type: "error" });
            } finally {
                commit("setMatchLoading", false);
            }
        },
        async createNewMatch({ commit }) {
            commit("setMatchLoading", true);
            try {
                const { data } = await axios.get("match/new");
                if (data.error) {
                    toasted.show(data.error, { type: "error" });
                } else {
                    let { match, map } = data;
                    match.map = map;
                    commit("setMatch", match);
                }
            } catch (err) {
                console.error(err.response.data.err);

            } finally {
                commit("setMatchLoading", false);
            }
        },
    },
    mutations: {
        setUser(state, { user }) {
            state.user = user;
        },
        setMatch(state, match) {
            state.match = match;
        },
        setMatchLoading(state, loading) {
            state.loading = loading;
        }
    },
    plugins: import.meta.env.DEV ? [createLogger()] : []
})
