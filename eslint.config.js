import js from "@eslint/js";
import pluginVue from "eslint-plugin-vue";
import globals from "globals";

export default [
    { ignores: ["dist/**", "node_modules/**"] },
    js.configs.recommended,
    ...pluginVue.configs["flat/essential"],
    {
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.browser,
            },
        },
        rules: {
            // The site intentionally uses short, single-word component names.
            "vue/multi-word-component-names": "off",
            // "Map", "Header" and "Line" are component names here, not HTML tags.
            "vue/no-reserved-component-names": "off",
            "no-console": "off",
        },
    },
    {
        files: ["*.config.js"],
        languageOptions: {
            globals: {
                ...globals.node,
            },
        },
    },
];
