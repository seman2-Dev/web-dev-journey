module.exports = [
"[next]/internal/font/google/geist_2ae47f08.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_2ae47f08$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/geist_2ae47f08.module.css [app-rsc] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_2ae47f08$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Geist', 'Geist Fallback'",
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_2ae47f08$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_2ae47f08$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[next]/internal/font/google/geist_2ae47f08.module.css [app-rsc] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "geist_2ae47f08-module__h69qWW__className",
  "variable": "geist_2ae47f08-module__h69qWW__variable",
});
}),
"[next]/internal/font/google/geist_mono_eb58308d.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_mono_eb58308d$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/geist_mono_eb58308d.module.css [app-rsc] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_mono_eb58308d$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Geist Mono', 'Geist Mono Fallback'",
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_mono_eb58308d$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_mono_eb58308d$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),
"[next]/internal/font/google/geist_mono_eb58308d.module.css [app-rsc] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "geist_mono_eb58308d-module__w_p2Lq__className",
  "variable": "geist_mono_eb58308d-module__w_p2Lq__variable",
});
}),
"[project]/node_modules/@heroui/react/dist/components/toast/constants.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEFAULT_EXIT_DURATION",
    ()=>DEFAULT_EXIT_DURATION,
    "DEFAULT_GAP",
    ()=>DEFAULT_GAP,
    "DEFAULT_HOTKEY",
    ()=>DEFAULT_HOTKEY,
    "DEFAULT_MAX_VISIBLE_TOAST",
    ()=>DEFAULT_MAX_VISIBLE_TOAST,
    "DEFAULT_RAC_MAX_VISIBLE_TOAST",
    ()=>DEFAULT_RAC_MAX_VISIBLE_TOAST,
    "DEFAULT_SCALE_FACTOR",
    ()=>DEFAULT_SCALE_FACTOR,
    "DEFAULT_TOAST_TIMEOUT",
    ()=>DEFAULT_TOAST_TIMEOUT,
    "DEFAULT_TOAST_WIDTH",
    ()=>DEFAULT_TOAST_WIDTH
]);
"use strict";
// Gap between toasts in pixels.
const DEFAULT_GAP = 12;
// Visual cap on rendered toasts; older ones fade out but keep running.
const DEFAULT_MAX_VISIBLE_TOAST = 3;
// The stately queue keeps every toast; visibility is applied per toast.
const DEFAULT_RAC_MAX_VISIBLE_TOAST = Number.MAX_SAFE_INTEGER;
// How much each toast behind the front one scales down.
const DEFAULT_SCALE_FACTOR = 0.05;
// Toast width in pixels.
const DEFAULT_TOAST_WIDTH = 460;
// Auto-dismiss timeout in milliseconds.
const DEFAULT_TOAST_TIMEOUT = 4000;
// How long a closing toast stays mounted for its exit animation, in milliseconds.
// Must be at least the longest exit transition in @heroui/styles, which is the
// frontmost toast's --toast-exit-duration (250ms); the rest is headroom.
const DEFAULT_EXIT_DURATION = 300;
// Modifiers match KeyboardEvent boolean props; other keys match event.code.
const DEFAULT_HOTKEY = [
    "altKey",
    "KeyT"
];
;
}),
"[project]/node_modules/@heroui/react/dist/components/toast/index.js [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toast",
    ()=>Toast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@heroui/react/dist/components/toast/toast.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2d$queue$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@heroui/react/dist/components/toast/toast-queue.js [app-rsc] (ecmascript)");
"use strict";
;
;
;
;
;
/* -------------------------------------------------------------------------------------------------
 * Compound Component
 * -----------------------------------------------------------------------------------------------*/ const Toast = Object.assign(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Toast"], {
    Provider: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ToastProvider"],
    Content: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ToastContent"],
    Indicator: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ToastIndicator"],
    Title: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ToastTitle"],
    Description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ToastDescription"],
    ActionButton: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ToastActionButton"],
    CloseButton: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ToastCloseButton"],
    Queue: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2d$queue$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ToastQueue"],
    toast: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2d$queue$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toast"]
});
;
}),
"[project]/node_modules/@heroui/react/dist/components/toast/toast-queue.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ToastQueue",
    ()=>ToastQueue,
    "isExitAwareToastQueue",
    ()=>isExitAwareToastQueue,
    "toast",
    ()=>toast,
    "toastQueue",
    ()=>toastQueue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$toast$2f$useToastState$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__ToastQueue__as__UNSTABLE_ToastQueue$3e$__ = __turbopack_context__.i("[project]/node_modules/react-stately/dist/private/toast/useToastState.mjs [app-rsc] (ecmascript) <export ToastQueue as UNSTABLE_ToastQueue>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$constants$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@heroui/react/dist/components/toast/constants.js [app-rsc] (ecmascript)");
"use strict";
;
;
/* ------------------------------------------------------------------------------------------------
 * Toast Queue Options
 * --------------------------------------------------------------------------------------------- */ /* ------------------------------------------------------------------------------------------------
 * Toast Queue
 * --------------------------------------------------------------------------------------------- */ // The underlying react-stately queue passed to ToastRegion (not the HeroUI wrapper).
// Runtime shape of react-stately's unexported Timer. Neither resume() nor reset() guards against an already-running timeout, which guardTimer() compensates for.
// Monotonic clock: Date.now() can jump on wall-clock adjustments.
const now = typeof performance !== "undefined" && typeof performance.now === "function" ? ()=>performance.now() : ()=>Date.now();
// Already-wrapped timers; a WeakSet avoids mutating possibly frozen objects.
const guardedTimers = new WeakSet();
// Replica of react-stately's Timer for timers attached by updateToast().
// The shape must match: React Aria calls reset() on timer identity change and the queue's pauseAll/resumeAll duck-type toast.timer.
class ManagedToastTimer {
    startTime = null;
    constructor(callback, delay){
        this.remaining = delay;
        this.callback = callback;
    }
    reset(delay) {
        this.remaining = delay;
        this.resume();
    }
    pause() {
        if (this.timerId == null) {
            return;
        }
        clearTimeout(this.timerId);
        this.timerId = null;
        this.remaining -= now() - (this.startTime ?? now());
    }
    resume() {
        if (this.remaining <= 0) {
            return;
        }
        this.startTime = now();
        this.timerId = setTimeout(()=>{
            this.timerId = null;
            this.remaining = 0;
            this.callback();
        }, this.remaining);
    }
}
// A react-stately ToastQueue that keeps closing toasts mounted for exitDuration (so CSS exit animations can play), supports in-place updates, and centralizes timer pausing. Every close path funnels through close().
class ExitAwareToastQueue extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$toast$2f$useToastState$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__ToastQueue__as__UNSTABLE_ToastQueue$3e$__["UNSTABLE_ToastQueue"] {
    static didWarnMissingNotify = false;
    exitTimers = new Map();
    exitingSnapshot = new Set();
    exitSubscriptions = new Set();
    suspensions = new Set();
    // True while clear() drains the queue; close() then defers snapshot rebuilds and subscriber notifications so they happen once per batch.
    isBatchingExits = false;
    constructor(options, exitDuration = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$constants$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_EXIT_DURATION"]){
        super(options);
        this.exitDuration = exitDuration;
    }
    // Sources form a set, not a refcount: timers pause once when the set becomes non-empty and resume once when it empties.
    suspendTimers(source) {
        const wasEmpty = this.suspensions.size === 0;
        this.suspensions.add(source);
        if (wasEmpty) {
            super.pauseAll();
        }
    }
    resumeTimers(source) {
        this.suspensions.delete(source);
        // Pass through on an empty set so userland resumeAll() keeps its "kick the timers" semantics (safe via the per-timer running guard).
        if (this.suspensions.size === 0) {
            super.resumeAll();
        }
    }
    pauseAll() {
        this.suspendTimers("external");
    }
    resumeAll() {
        this.resumeTimers("external");
    }
    // React Aria starts timers itself (useToast calls timer.reset on mount).
    // The wrap parks a timer while suspended and stops a resume-while-running from scheduling a second, orphaned timeout.
    guardTimer(timer) {
        if (guardedTimers.has(timer)) {
            return;
        }
        guardedTimers.add(timer);
        const originalResume = timer.resume.bind(timer);
        const originalReset = timer.reset.bind(timer);
        timer.resume = ()=>{
            if (this.suspensions.size > 0 || timer.timerId != null) {
                return;
            }
            originalResume();
        };
        // reset() ends with resume(), but it does not clear a running timeout first,
        // so the guard above would refuse to start the new delay and the old one would
        // stick. Pausing makes reset mean "restart on this delay" in every case.
        timer.reset = (delay)=>{
            timer.pause();
            originalReset(delay);
        };
    }
    add(content, options) {
        const key = super.add(content, options);
        const timer = this.visibleToasts.find((t)=>t.key === key)?.timer;
        if (timer) {
            this.guardTimer(timer);
        }
        return key;
    }
    // Updates a toast in place: same key, same DOM node, same stack position.
    // options.timeout replaces the countdown (0 = persistent); omitting it keeps the current countdown. Returns false when the key is unknown or the toast is animating out.
    updateToast(key, content, options) {
        if (this.exitTimers.has(key)) {
            return false;
        }
        const queuedToast = this.visibleToasts.find((t)=>t.key === key);
        if (!queuedToast) {
            return false;
        }
        queuedToast.content = content;
        if (options && "onClose" in options) {
            queuedToast.onClose = options.onClose;
        }
        if (options?.timeout !== undefined) {
            // A fresh timer identity makes React Aria's [timer, timeout] effect restart the countdown.
            queuedToast.timer?.pause();
            queuedToast.timeout = options.timeout;
            if (options.timeout > 0) {
                const timer = new ManagedToastTimer(()=>this.close(key), options.timeout);
                this.guardTimer(timer);
                // Stately's Timer type is unexported and nominally typed.
                queuedToast.timer = timer;
            } else {
                queuedToast.timer = undefined;
            }
        }
        // React reads the queue through useSyncExternalStore, so a mutation alone would not re-render. updateVisibleToasts is TypeScript-private but a plain method at runtime; stately has no "update" action.
        const notify = this.updateVisibleToasts;
        if (typeof notify === "function") {
            notify.call(this, "add");
        } else {
            // Unstable API drifted. Best effort: a fresh exiting snapshot still re-renders the provider, which re-renders the mutated content.
            if (!ExitAwareToastQueue.didWarnMissingNotify) {
                ExitAwareToastQueue.didWarnMissingNotify = true;
                // eslint-disable-next-line no-console
                console.warn("[HeroUI Toast] react-stately no longer exposes updateVisibleToasts; " + "toast updates fall back to a partial re-render.");
            }
            this.exitingSnapshot = new Set(this.exitTimers.keys());
            this.notifyExitSubscribers();
        }
        return true;
    }
    // Stable snapshot of the keys currently in their exit animation.
    getExitingKeys = ()=>this.exitingSnapshot;
    // Subscribe to exiting-key changes (for useSyncExternalStore).
    subscribeExiting = (fn)=>{
        this.exitSubscriptions.add(fn);
        return ()=>{
            this.exitSubscriptions.delete(fn);
        };
    };
    notifyExitSubscribers() {
        for (const fn of this.exitSubscriptions){
            fn();
        }
    }
    close(key) {
        const queuedToast = this.visibleToasts.find((t)=>t.key === key);
        // Already exiting or already removed.
        if (this.exitTimers.has(key) || !queuedToast) {
            return;
        }
        const canAnimate = this.exitDuration > 0 && ("TURBOPACK compile-time value", "undefined") !== "undefined" && !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        if ("TURBOPACK compile-time truthy", 1) {
            super.close(key);
            return;
        }
        //TURBOPACK unreachable
        ;
        // Fire onClose at dismissal, not at removal: super.close() runs after the exit animation and would delay the callback by exitDuration.
        // Nulling it on the queued toast keeps super.close() from re-firing it.
        const onClose = undefined;
    }
    clear() {
        // Route through close() so exits animate and each onClose fires (stately's clear() does neither). Batching defers the snapshot rebuild and subscriber notification to a single flush at the end.
        this.isBatchingExits = true;
        try {
            for (const t of [
                ...this.visibleToasts
            ]){
                this.close(t.key);
            }
        } finally{
            this.isBatchingExits = false;
            this.exitingSnapshot = new Set(this.exitTimers.keys());
            this.notifyExitSubscribers();
        }
    }
    // Releases pending exit timeouts, subscriptions, suspension state, and running timers, for HMR and test teardown. The queue stays usable.
    destroy() {
        for (const timeoutId of this.exitTimers.values()){
            clearTimeout(timeoutId);
        }
        this.exitTimers.clear();
        this.exitingSnapshot = new Set();
        this.exitSubscriptions.clear();
        this.suspensions.clear();
        for (const t of this.visibleToasts){
            t.timer?.pause();
        }
    }
}
const isExitAwareToastQueue = (queue)=>queue instanceof ExitAwareToastQueue;
// Manages toast state outside React so toasts can be triggered from anywhere.
class ToastQueue {
    constructor(options){
        this.maxVisibleToasts = options?.maxVisibleToasts;
        this.queue = new ExitAwareToastQueue({
            // The stately queue keeps every toast; maxVisibleToasts is applied visually by the provider.
            maxVisibleToasts: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$constants$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_RAC_MAX_VISIBLE_TOAST"],
            wrapUpdate: options?.wrapUpdate
        }, options?.exitDuration ?? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$constants$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_EXIT_DURATION"]);
    }
    // Adds a toast and returns its key; explicit timeout 0 keeps it open.
    add(content, options) {
        return this.queue.add(content, {
            ...options,
            timeout: options?.timeout ?? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$constants$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_TOAST_TIMEOUT"]
        });
    }
    close(key) {
        this.queue.close(key);
    }
    // Updates a toast in place, preserving its stack position. timeout restarts the countdown (0 keeps it open); omit it to keep the current countdown. Returns false if the toast no longer exists.
    update(key, content, options) {
        return this.queue.updateToast(key, content, options);
    }
    pauseAll() {
        this.queue.pauseAll();
    }
    resumeAll() {
        this.queue.resumeAll();
    }
    // Closes all toasts; each animates out and fires its onClose.
    clear() {
        this.queue.clear();
    }
    subscribe(fn) {
        return this.queue.subscribe(fn);
    }
    // The currently rendered toasts, newest first.
    get visibleToasts() {
        return this.queue.visibleToasts;
    }
    // The underlying react-stately queue consumed by ToastRegion.
    getQueue() {
        return this.queue;
    }
    // Releases pending timeouts, subscriptions, and running timers, for HMR and test teardown.
    destroy() {
        this.queue.destroy();
    }
}
/* ------------------------------------------------------------------------------------------------
 * Toast Queue Instance
 * --------------------------------------------------------------------------------------------- */ function createToastFunction(queue) {
    const createContent = (message, options)=>({
            title: message,
            description: options?.description,
            indicator: options?.indicator,
            variant: options?.variant || "default",
            actionProps: options?.actionProps,
            isLoading: options?.isLoading
        });
    const createAddOptions = (options)=>({
            timeout: options?.timeout ?? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$constants$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_TOAST_TIMEOUT"],
            onClose: options?.onClose
        });
    // update() distinguishes an absent key from an explicit undefined: it keeps the
    // current countdown and the current onClose for anything the caller left out. So
    // only forward keys that were actually passed, rather than resolving defaults the
    // way createAddOptions does.
    const createUpdateOptions = (options)=>({
            ...options && "timeout" in options ? {
                timeout: options.timeout
            } : null,
            ...options && "onClose" in options ? {
                onClose: options.onClose
            } : null
        });
    const toastFn = (message, options)=>{
        return queue.add(createContent(message, options), createAddOptions(options));
    };
    toastFn.success = (message, options)=>{
        return toastFn(message, {
            ...options,
            variant: "success"
        });
    };
    toastFn.danger = (message, options)=>{
        return toastFn(message, {
            ...options,
            variant: "danger"
        });
    };
    // Maps to the accent variant.
    toastFn.info = (message, options)=>{
        return toastFn(message, {
            ...options,
            variant: "accent"
        });
    };
    toastFn.warning = (message, options)=>{
        return toastFn(message, {
            ...options,
            variant: "warning"
        });
    };
    // Updates a toast in place (same key, same stack position); falls back to a new toast when the id no longer exists.
    // Omitting timeout keeps the existing countdown; omitting onClose keeps the existing handler.
    toastFn.update = (id, message, options)=>{
        const content = createContent(message, options);
        if (queue.update(id, content, createUpdateOptions(options))) {
            return id;
        }
        // A brand new toast has nothing to inherit, so it resolves the defaults instead.
        return queue.add(content, createAddOptions(options));
    };
    // Shows a loading toast that settles in place when the promise resolves or rejects; the auto-dismiss countdown starts at that point.
    toastFn.promise = (promise, options)=>{
        const promiseFn = typeof promise === "function" ? promise() : promise;
        const loadingId = queue.add(createContent(options.loading, {
            isLoading: true
        }), {
            timeout: 0
        });
        promiseFn.then((data)=>{
            const message = typeof options.success === "function" ? options.success(data) : options.success;
            // The loading toast was added persistent, so settling has to start the
            // countdown explicitly now that an omitted timeout is inherited.
            return toastFn.update(loadingId, message, {
                isLoading: false,
                timeout: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$constants$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_TOAST_TIMEOUT"],
                variant: "success"
            });
        }).catch((error)=>{
            const message = typeof options.error === "function" ? options.error(error) : options.error;
            return toastFn.update(loadingId, message, {
                isLoading: false,
                timeout: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$constants$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DEFAULT_TOAST_TIMEOUT"],
                variant: "danger"
            });
        });
        return loadingId;
    };
    toastFn.getQueue = ()=>queue.getQueue();
    toastFn.close = (key)=>queue.close(key);
    toastFn.pauseAll = ()=>queue.pauseAll();
    toastFn.resumeAll = ()=>queue.resumeAll();
    toastFn.clear = ()=>queue.clear();
    return toastFn;
}
const toastQueue = new ToastQueue();
// Global helper bound to the default queue used by <Toast.Provider>.
const toast = createToastFunction(toastQueue);
;
}),
"[project]/node_modules/@heroui/react/dist/components/toast/toast.js [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toast",
    ()=>Toast,
    "ToastActionButton",
    ()=>ToastActionButton,
    "ToastCloseButton",
    ()=>ToastCloseButton,
    "ToastContent",
    ()=>ToastContent,
    "ToastDescription",
    ()=>ToastDescription,
    "ToastIndicator",
    ()=>ToastIndicator,
    "ToastProvider",
    ()=>ToastProvider,
    "ToastQueue",
    ()=>ToastQueue,
    "ToastTitle",
    ()=>ToastTitle
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Toast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Toast() from the server but Toast is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js", "Toast");
const ToastActionButton = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastActionButton() from the server but ToastActionButton is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js", "ToastActionButton");
const ToastCloseButton = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastCloseButton() from the server but ToastCloseButton is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js", "ToastCloseButton");
const ToastContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastContent() from the server but ToastContent is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js", "ToastContent");
const ToastDescription = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastDescription() from the server but ToastDescription is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js", "ToastDescription");
const ToastIndicator = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastIndicator() from the server but ToastIndicator is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js", "ToastIndicator");
const ToastProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastProvider() from the server but ToastProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js", "ToastProvider");
const ToastQueue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastQueue() from the server but ToastQueue is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js", "ToastQueue");
const ToastTitle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastTitle() from the server but ToastTitle is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js", "ToastTitle");
}),
"[project]/node_modules/@heroui/react/dist/components/toast/toast.js [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toast",
    ()=>Toast,
    "ToastActionButton",
    ()=>ToastActionButton,
    "ToastCloseButton",
    ()=>ToastCloseButton,
    "ToastContent",
    ()=>ToastContent,
    "ToastDescription",
    ()=>ToastDescription,
    "ToastIndicator",
    ()=>ToastIndicator,
    "ToastProvider",
    ()=>ToastProvider,
    "ToastQueue",
    ()=>ToastQueue,
    "ToastTitle",
    ()=>ToastTitle
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const Toast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call Toast() from the server but Toast is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js <module evaluation>", "Toast");
const ToastActionButton = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastActionButton() from the server but ToastActionButton is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js <module evaluation>", "ToastActionButton");
const ToastCloseButton = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastCloseButton() from the server but ToastCloseButton is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js <module evaluation>", "ToastCloseButton");
const ToastContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastContent() from the server but ToastContent is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js <module evaluation>", "ToastContent");
const ToastDescription = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastDescription() from the server but ToastDescription is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js <module evaluation>", "ToastDescription");
const ToastIndicator = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastIndicator() from the server but ToastIndicator is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js <module evaluation>", "ToastIndicator");
const ToastProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastProvider() from the server but ToastProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js <module evaluation>", "ToastProvider");
const ToastQueue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastQueue() from the server but ToastQueue is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js <module evaluation>", "ToastQueue");
const ToastTitle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ToastTitle() from the server but ToastTitle is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/node_modules/@heroui/react/dist/components/toast/toast.js <module evaluation>", "ToastTitle");
}),
"[project]/node_modules/@heroui/react/dist/components/toast/toast.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/node_modules/@heroui/react/dist/components/toast/toast.js [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/node_modules/@heroui/react/dist/components/toast/toast.js [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$toast$2e$js__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-rsc] (ecmascript)").vendored['react-rsc'].ReactJsxDevRuntime;
}),
"[project]/node_modules/react-stately/dist/private/toast/useToastState.mjs [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ToastQueue",
    ()=>$ac6ee1e83ff78022$export$f1f8569633bbbec4,
    "useToastQueue",
    ()=>$ac6ee1e83ff78022$export$84726ef35ca2129a,
    "useToastState",
    ()=>$ac6ee1e83ff78022$export$c7b26b20d3ced9c5
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$sync$2d$external$2d$store$2f$shim$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/use-sync-external-store/shim/index.js [app-rsc] (ecmascript)");
;
;
/*
 * Copyright 2020 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */ function $ac6ee1e83ff78022$export$c7b26b20d3ced9c5(props = {}) {
    let { maxVisibleToasts: maxVisibleToasts = 1, wrapUpdate: wrapUpdate } = props;
    let queue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useMemo"])(()=>new $ac6ee1e83ff78022$export$f1f8569633bbbec4({
            maxVisibleToasts: maxVisibleToasts,
            wrapUpdate: wrapUpdate
        }), [
        maxVisibleToasts,
        wrapUpdate
    ]);
    return $ac6ee1e83ff78022$export$84726ef35ca2129a(queue);
}
function $ac6ee1e83ff78022$export$84726ef35ca2129a(queue) {
    let subscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useCallback"])((fn)=>queue.subscribe(fn), [
        queue
    ]);
    let getSnapshot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useCallback"])(()=>queue.visibleToasts, [
        queue
    ]);
    let visibleToasts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$sync$2d$external$2d$store$2f$shim$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, getSnapshot, getSnapshot);
    return {
        visibleToasts: visibleToasts,
        add: (content, options)=>queue.add(content, options),
        close: (key)=>queue.close(key),
        pauseAll: ()=>queue.pauseAll(),
        resumeAll: ()=>queue.resumeAll()
    };
}
class $ac6ee1e83ff78022$export$f1f8569633bbbec4 {
    constructor(options){
        this.queue = [];
        this.subscriptions = new Set();
        /** The currently visible toasts. */ this.visibleToasts = [];
        this.maxVisibleToasts = options?.maxVisibleToasts ?? Infinity;
        this.wrapUpdate = options?.wrapUpdate;
    }
    runWithWrapUpdate(fn, action) {
        if (this.wrapUpdate) this.wrapUpdate(fn, action);
        else fn();
    }
    /** Subscribes to updates to the visible toasts. */ subscribe(fn) {
        this.subscriptions.add(fn);
        return ()=>this.subscriptions.delete(fn);
    }
    /** Adds a new toast to the queue. */ add(content, options = {}) {
        let toastKey = '_' + Math.random().toString(36).slice(2);
        let toast = {
            ...options,
            content: content,
            key: toastKey,
            timer: options.timeout ? new $ac6ee1e83ff78022$var$Timer(()=>this.close(toastKey), options.timeout) : undefined
        };
        this.queue.unshift(toast);
        this.updateVisibleToasts('add');
        return toastKey;
    }
    /**
   * Closes a toast.
   */ close(key) {
        let index = this.queue.findIndex((t)=>t.key === key);
        if (index >= 0) {
            this.queue[index].onClose?.();
            this.queue.splice(index, 1);
        }
        this.updateVisibleToasts('remove');
    }
    updateVisibleToasts(action) {
        this.visibleToasts = this.queue.slice(0, this.maxVisibleToasts);
        this.runWithWrapUpdate(()=>{
            for (let fn of this.subscriptions)fn();
        }, action);
    }
    /** Pauses the timers for all visible toasts. */ pauseAll() {
        for (let toast of this.visibleToasts)if (toast.timer) toast.timer.pause();
    }
    /** Resumes the timers for all visible toasts. */ resumeAll() {
        for (let toast of this.visibleToasts)if (toast.timer) toast.timer.resume();
    }
    clear() {
        this.queue = [];
        this.updateVisibleToasts('clear');
    }
}
class $ac6ee1e83ff78022$var$Timer {
    constructor(callback, delay){
        this.startTime = null;
        this.remaining = delay;
        this.callback = callback;
    }
    reset(delay) {
        this.remaining = delay;
        this.resume();
    }
    pause() {
        if (this.timerId == null) return;
        clearTimeout(this.timerId);
        this.timerId = null;
        this.remaining -= Date.now() - this.startTime;
    }
    resume() {
        if (this.remaining <= 0) return;
        this.startTime = Date.now();
        this.timerId = setTimeout(()=>{
            this.timerId = null;
            this.remaining = 0;
            this.callback();
        }, this.remaining);
    }
}
;
}),
"[project]/node_modules/react-stately/dist/private/toast/useToastState.mjs [app-rsc] (ecmascript) <export ToastQueue as UNSTABLE_ToastQueue>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UNSTABLE_ToastQueue",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$toast$2f$useToastState$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ToastQueue"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$stately$2f$dist$2f$private$2f$toast$2f$useToastState$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-stately/dist/private/toast/useToastState.mjs [app-rsc] (ecmascript)");
}),
"[project]/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/**
 * @license React
 * use-sync-external-store-shim.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function is(x, y) {
        return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
    }
    function useSyncExternalStore$2(subscribe, getSnapshot) {
        didWarnOld18Alpha || void 0 === React.startTransition || (didWarnOld18Alpha = !0, console.error("You are using an outdated, pre-release alpha of React 18 that does not support useSyncExternalStore. The use-sync-external-store shim will not work correctly. Upgrade to a newer pre-release."));
        var value = getSnapshot();
        if (!didWarnUncachedGetSnapshot) {
            var cachedValue = getSnapshot();
            objectIs(value, cachedValue) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), didWarnUncachedGetSnapshot = !0);
        }
        cachedValue = useState({
            inst: {
                value: value,
                getSnapshot: getSnapshot
            }
        });
        var inst = cachedValue[0].inst, forceUpdate = cachedValue[1];
        useLayoutEffect(function() {
            inst.value = value;
            inst.getSnapshot = getSnapshot;
            checkIfSnapshotChanged(inst) && forceUpdate({
                inst: inst
            });
        }, [
            subscribe,
            value,
            getSnapshot
        ]);
        useEffect(function() {
            checkIfSnapshotChanged(inst) && forceUpdate({
                inst: inst
            });
            return subscribe(function() {
                checkIfSnapshotChanged(inst) && forceUpdate({
                    inst: inst
                });
            });
        }, [
            subscribe
        ]);
        useDebugValue(value);
        return value;
    }
    function checkIfSnapshotChanged(inst) {
        var latestGetSnapshot = inst.getSnapshot;
        inst = inst.value;
        try {
            var nextValue = latestGetSnapshot();
            return !objectIs(inst, nextValue);
        } catch (error) {
            return !0;
        }
    }
    function useSyncExternalStore$1(subscribe, getSnapshot) {
        return getSnapshot();
    }
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react.js [app-rsc] (ecmascript)"), objectIs = "function" === typeof Object.is ? Object.is : is, useState = React.useState, useEffect = React.useEffect, useLayoutEffect = React.useLayoutEffect, useDebugValue = React.useDebugValue, didWarnOld18Alpha = !1, didWarnUncachedGetSnapshot = !1, shim = ("TURBOPACK compile-time truthy", 1) ? useSyncExternalStore$1 : "TURBOPACK unreachable";
    exports.useSyncExternalStore = void 0 !== React.useSyncExternalStore ? React.useSyncExternalStore : shim;
    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
}();
}),
"[project]/node_modules/use-sync-external-store/shim/index.js [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.development.js [app-rsc] (ecmascript)");
}
}),
"[project]/src/app/components/Navbar.jsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/app/components/Navbar.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/app/components/Navbar.jsx", "default");
}),
"[project]/src/app/components/Navbar.jsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/src/app/components/Navbar.jsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/app/components/Navbar.jsx <module evaluation>", "default");
}),
"[project]/src/app/components/Navbar.jsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Navbar$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/src/app/components/Navbar.jsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Navbar$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/app/components/Navbar.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Navbar$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/src/app/layout.js [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RootLayout,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_2ae47f08$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/geist_2ae47f08.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_mono_eb58308d$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/geist_mono_eb58308d.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Navbar$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/Navbar.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@heroui/react/dist/components/toast/index.js [app-rsc] (ecmascript) <locals>");
;
;
;
;
;
;
const metadata = {
    title: "Create Next App",
    description: "Generated by create next app"
};
function RootLayout({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: "en",
        className: `${__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_2ae47f08$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].variable} ${__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$geist_mono_eb58308d$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].variable} h-full antialiased`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
            className: "min-h-full flex flex-col",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$heroui$2f$react$2f$dist$2f$components$2f$toast$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Toast"].Provider, {}, void 0, false, {
                    fileName: "[project]/src/app/layout.js",
                    lineNumber: 28,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Navbar$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/src/app/layout.js",
                    lineNumber: 29,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    children: children
                }, void 0, false, {
                    fileName: "[project]/src/app/layout.js",
                    lineNumber: 30,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/layout.js",
            lineNumber: 27,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/layout.js",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/layout.js [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.js [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0mr-1wi._.js.map