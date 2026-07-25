"use client";

/**
 * <MathText> — renders a string that may mix prose and LaTeX math, using KaTeX's
 * OFFICIAL auto-render extension (renderMathInElement). No custom parser.
 *
 * Math must be MARKED with delimiters: \( ... \) inline, \[ ... \] block, or a
 * supported environment (see src/lib/math/config.mjs). Bare LaTeX (no
 * delimiters) is shown as plain text — no engine can guess math from prose.
 * Authors can wrap in one click via <MathWrapButtons>.
 *
 *   <MathText>{`What is \\(\\frac{1}{2}\\) of 10?`}</MathText>
 */
import { useEffect, useRef } from "react";
import renderMathInElement from "katex/contrib/auto-render";
import { Button } from "@/components/ui/button";
import { DELIMITERS, hasMath, normalizeMathEnvironments } from "@/lib/math/config.mjs";
import { cn } from "@/lib/utils";

const RENDER_OPTIONS = {
    delimiters: DELIMITERS,
    throwOnError: false, // a bad expression shows in errorColor, never crashes
    errorColor: "#dc2626", // tailwind red-600
    strict: "ignore",
    trust: false, // disallow \href etc. — safe even for untrusted input
    maxExpand: 1000, // guard against macro-expansion DoS
};

const toText = (children) =>
    typeof children === "string" ? children : children == null || children === false ? "" : String(children);

export function MathText({ children, className, as: Tag = "span" }) {
    const ref = useRef(null);
    const normalized = normalizeMathEnvironments(toText(children));

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        // Reset to the raw string each run so re-renders / StrictMode double-invokes
        // are idempotent, then let KaTeX transform the marked math in place.
        el.textContent = normalized;
        if (normalized && hasMath(normalized)) {
            try {
                renderMathInElement(el, RENDER_OPTIONS);
            } catch {
                /* leave raw text visible rather than crash the card */
            }
        }
    }, [normalized]);

    if (!normalized) return null;
    return (
        <Tag ref={ref} className={className}>
            {normalized}
        </Tag>
    );
}

/**
 * <MathFieldPreview> — live preview shown under an admin input while they type.
 * Renders nothing until the value actually contains marked math.
 */
export function MathFieldPreview({ value, className, label = "Preview" }) {
    if (!hasMath(value)) return null;
    return (
        <div className={cn("mt-2 rounded-md border bg-muted/40 px-3 py-2 text-sm leading-relaxed", className)}>
            <span className="mr-2 text-xs font-medium text-muted-foreground">{label}:</span>
            <MathText>{value}</MathText>
        </div>
    );
}

/**
 * <MathWrapButtons> — one-click helpers so authors never have to remember
 * delimiter syntax. Wrap the WHOLE field value as inline or block math. Shown
 * only when the field looks like LaTeX (has a backslash) but isn't wrapped yet —
 * e.g. right after pasting a bare `\int_0^\infty ...` expression.
 */
export function MathWrapButtons({ value, onChange, className }) {
    const v = (value || "").trim();
    if (!v || hasMath(v) || !v.includes("\\")) return null;
    return (
        <div className={cn("mt-1 flex flex-wrap items-center gap-2", className)}>
            <span className="text-xs text-muted-foreground">Whole field is math?</span>
            <Button type="button" variant="outline" size="sm" onClick={() => onChange(`\\(${v}\\)`)}>
                Wrap inline \( \)
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => onChange(`\\[${v}\\]`)}>
                Wrap block \[ \]
            </Button>
        </div>
    );
}

export default MathText;
