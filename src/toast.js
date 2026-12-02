import { reactive } from "vue";

export const toastState = reactive({ items: [] });

let nextId = 0;

function normalize(message) {
    if (message === null || message === undefined) return "";
    if (typeof message === "string") return message;
    if (message instanceof Error) return message.message;
    if (typeof message === "object" && "message" in message) {
        return String(message.message);
    }
    return String(message);
}

export function dismiss(id) {
    const index = toastState.items.findIndex((item) => item.id === id);
    if (index !== -1) toastState.items.splice(index, 1);
}

export function show(message, options = {}) {
    const id = ++nextId;
    toastState.items.push({
        id,
        message: normalize(message),
        type: options.type || "default",
    });

    const duration = options.duration ?? 10 * 1000;
    if (duration > 0) {
        setTimeout(() => dismiss(id), duration);
    }

    return id;
}

export const toasted = { show, dismiss };
