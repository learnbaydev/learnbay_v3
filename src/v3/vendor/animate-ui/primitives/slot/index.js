"use client";
import * as React from "react";
import { isMotionComponent, motion } from "motion/react";
import { jsx } from "react/jsx-runtime";
//#region src/primitives/slot/index.tsx
function mergeRefs(...refs) {
	return (node) => {
		refs.forEach((ref) => {
			if (!ref) return;
			if (typeof ref === "function") ref(node);
			else ref.current = node;
		});
	};
}
function mergeProps(childProps, slotProps) {
	const merged = {
		...childProps,
		...slotProps
	};
	for (const key in slotProps) {
		const slotHandler = slotProps[key];
		const childHandler = childProps[key];
		if (/^on[A-Z]/.test(key) && typeof slotHandler === "function" && typeof childHandler === "function") merged[key] = (...args) => {
			childHandler(...args);
			slotHandler(...args);
		};
	}
	if (childProps.className || slotProps.className) merged.className = [childProps.className, slotProps.className].filter(Boolean).join(" ");
	if (childProps.style || slotProps.style) merged.style = {
		...childProps.style,
		...slotProps.style
	};
	return merged;
}
// React 18: take the ref through forwardRef (refs are not props before React 19)
const Slot = React.forwardRef(function Slot({ children, ...props }, ref) {
	const child = React.isValidElement(children) ? children : null;
	const type = child?.type;
	const isAlreadyMotion = typeof type === "object" && type !== null && isMotionComponent(type);
	const Base = React.useMemo(() => type === void 0 ? null : isAlreadyMotion ? type : motion.create(type), [isAlreadyMotion, type]);
	if (!child || !Base) return null;
	// React 18: an element's ref lives on the element, not in props
	const childRef = child.ref;
	const childProps = child.props;
	const mergedProps = mergeProps(childProps, props);
	return /* @__PURE__ */ jsx(Base, {
		...mergedProps,
		ref: mergeRefs(childRef, ref)
	});
});
//#endregion
export { Slot };
