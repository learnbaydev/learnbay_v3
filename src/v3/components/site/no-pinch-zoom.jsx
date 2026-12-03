"use client";

import { useEffect } from "react";

/**
 * Client request: no pinch-zoom on touch devices. iOS Safari ignores `user-scalable=no`, so on touch
 * screens we also cancel its pinch gestures and multi-finger touchmoves. Desktop (fine pointer) is untouched.
 */
export function NoPinchZoom() {
    useEffect(() => {
        if (!window.matchMedia("(pointer: coarse)").matches)
            return;
        const stop = (e) => e.preventDefault();
        const multi = (e) => {
            if (e.touches.length > 1)
                e.preventDefault();
        };
        document.addEventListener("gesturestart", stop, { passive: false });
        document.addEventListener("gesturechange", stop, { passive: false });
        document.addEventListener("touchmove", multi, { passive: false });
        return () => {
            document.removeEventListener("gesturestart", stop);
            document.removeEventListener("gesturechange", stop);
            document.removeEventListener("touchmove", multi);
        };
    }, []);
    return null;
}
