import { createLogger, createStore } from "vuex";
import axios from "axios";
import { toasted } from "@/toast.js";

function errorMessage(err) {
    return err.response?.data?.err || err.response?.data?.error || err.message;
}

export default createStore({
    state: {
        user: null,
        match: null,
        matchLoading: false,
        apiUnreachable: false,
    },
    actions: {
        async checkApi({ commit }) {
            try {
                await axios.get("/", { timeout: 5000 });
                commit("setApiUnreachable", false);
            } catch (err) {
                commit("setApiUnreachable", !err.response);
            }
        },
        async login({ commit }) {
            try {
                const { data: user } = await axios.get("me");
                if (!user.userId) return; // Not logged in

                commit("setUser", { user });
            } catch (err) {
                const message = errorMessage(err);
                console.error(message);
                if (err.response) toasted.show(message, { type: "error" });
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
                const message = errorMessage(err);
                console.error(message);
                if (err.response) toasted.show(message, { type: "error" });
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
                const message = errorMessage(err);
                console.error(message);
                if (err.response) toasted.show(message, { type: "error" });
            } finally {
                commit("setMatchLoading", false);
            }
        },
    },
    mutations: {
        setApiUnreachable(state, unreachable) {
            state.apiUnreachable = unreachable;
        },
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
