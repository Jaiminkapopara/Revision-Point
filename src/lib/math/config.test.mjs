/**
 * Tests for the pure math config helpers (no KaTeX, no DOM).
 * The actual rendering is done by KaTeX's official auto-render extension, which
 * needs a browser DOM and is exercised in the app, not here.
 *
 * Run with:  node src/lib/math/config.test.mjs   (from the frontend/ dir)
 * or:        bun run test:math
 */
import { hasMath, normalizeMathEnvironments, DELIMITERS } from "./config.mjs";

let passed = 0;
const failures = [];
const ok = (cond, msg) => { if (cond) passed++; else failures.push(msg); };
const eq = (actual, expected, msg) =>
    ok(actual === expected, `${msg} — got ${JSON.stringify(actual)}`);

// ── hasMath: only MARKED math counts ─────────────────────────────────────────
ok(hasMath("What is \\(\\frac{1}{2}\\)?") === true, "hasMath true for inline \\( \\)");
ok(hasMath("\\[x^2=9\\]") === true, "hasMath true for block \\[ \\]");
ok(hasMath("\\begin{align*}a&=b\\end{align*}") === true, "hasMath true for environment");
ok(hasMath("Just plain text") === false, "hasMath false for prose");
ok(hasMath("It costs $5 and $3") === false, "hasMath false for money");
// Bare LaTeX with no delimiters is NOT detectable math — this is why it must be wrapped.
ok(hasMath("\\int_0^\\infty \\frac{x^3}{e^x-1}\\,dx") === false, "hasMath false for BARE (unwrapped) LaTeX");
ok(hasMath(null) === false, "hasMath false for null");

// ── normalizeMathEnvironments: rewrite envs KaTeX lacks ──────────────────────
eq(normalizeMathEnvironments("\\begin{math}x\\end{math}"), "\\(x\\)", "math -> \\( \\)");
eq(normalizeMathEnvironments("\\begin{displaymath}x\\end{displaymath}"), "\\[x\\]", "displaymath -> \\[ \\]");
eq(
    normalizeMathEnvironments("\\begin{multline*}a\\\\b\\end{multline*}"),
    "\\begin{gather*}a\\\\b\\end{gather*}",
    "multline* -> gather*"
);
eq(normalizeMathEnvironments("plain text"), "plain text", "prose unchanged");
eq(normalizeMathEnvironments("\\(\\frac{1}{2}\\)"), "\\(\\frac{1}{2}\\)", "already-delimited unchanged");

// ── DELIMITERS wired up ──────────────────────────────────────────────────────
ok(Array.isArray(DELIMITERS) && DELIMITERS.some((d) => d.left === "\\(" && d.display === false), "inline \\( \\) delimiter present");
ok(DELIMITERS.some((d) => d.left === "\\[" && d.display === true), "block \\[ \\] delimiter present");
ok(DELIMITERS.some((d) => d.left === "\\begin{align*}"), "align* environment delimiter present");

console.log(`\nmath config: ${passed} passed, ${failures.length} failed`);
if (failures.length) {
    failures.forEach((f) => console.error("  ✗ " + f));
    process.exit(1);
}
