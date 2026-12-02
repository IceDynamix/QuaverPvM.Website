const config = {
    apiUrl: import.meta.env.VUE_APP_API_URL || "http://localhost:5001",
    quaverBaseUrl: import.meta.env.VUE_APP_QUAVER_BASE_URL || "https://quavergame.com",
    quaverCdnUrl: import.meta.env.VUE_APP_QUAVER_CDN_URL || "https://cdn.quavergame.com"
};

export default config;
