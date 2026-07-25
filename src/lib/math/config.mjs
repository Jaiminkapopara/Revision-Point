/**
 * Math configuration — the ONE place that defines which delimiters/environments
 * mark math. Consumed by <MathText>, which renders using KaTeX's OFFICIAL
 * `auto-render` extension (renderMathInElement) — the same maintained tool
 * Khan Academy / KaTeX ship. We do NOT hand-roll a parser.
 *
 * Pure module (no KaTeX, no React) so hasMath / normalizeMathEnvironments are
 * trivially unit-testable.
 *
 * IMPORTANT — how math is detected: math must be MARKED with delimiters. Every
 * engine (KaTeX, MathJax) works this way; bare text like `\int_0^1 x\,dx` cannot
 * auto-render because a renderer can't tell math from prose. Authors either wrap
 * it (\( \) inline, \[ \] block) or use the one-click wrap buttons in the form.
 */

// `$ ... $` / `$$ ... $$`. OFF by default: this is a primary-school math app
// where money ("$5 + $3") is common and would collide. Flip to true to enable
// dollar math (authors must then escape a literal dollar as "\$").
export const DOLLAR_MATH = false;

// Display (block) environments KaTeX renders natively — verified against katex
// 0.18. Passed to auto-render as delimiter pairs.
const ENVIRONMENT_DELIMITERS = [
    { left: "\\begin{equation}", right: "\\end{equation}", display: true },
    { left: "\\begin{equation*}", right: "\\end{equation*}", display: true },
    { left: "\\begin{align}", right: "\\end{align}", display: true },
    { left: "\\begin{align*}", right: "\\end{align*}", display: true },
    { left: "\\begin{gather}", right: "\\end{gather}", display: true },
    { left: "\\begin{gather*}", right: "\\end{gather*}", display: true },
    { left: "\\begin{CD}", right: "\\end{CD}", display: true },
];

// Delimiter set handed to renderMathInElement. Order matters: $$ before $.
export const DELIMITERS = [
    ...(DOLLAR_MATH ? [{ left: "$$", right: "$$", display: true }] : []),
    { left: "\\[", right: "\\]", display: true },
    { left: "\\(", right: "\\)", display: false },
    ...ENVIRONMENT_DELIMITERS,
    ...(DOLLAR_MATH ? [{ left: "$", right: "$", display: false }] : []),
];

// KaTeX has no `math`/`displaymath`/`multline` environments. Rewrite them to
// equivalents KaTeX (and our delimiter set) DO understand, so pasted content
// using them still renders. This is a tiny fixed alias table, not a parser.
const ENV_NORMALIZATIONS = [
    ["\\begin{displaymath}", "\\["], ["\\end{displaymath}", "\\]"],
    ["\\begin{math}", "\\("], ["\\end{math}", "\\)"],
    ["\\begin{multline*}", "\\begin{gather*}"], ["\\end{multline*}", "\\end{gather*}"],
    ["\\begin{multline}", "\\begin{gather}"], ["\\end{multline}", "\\end{gather}"],
];

export const normalizeMathEnvironments = (text) => {
    if (typeof text !== "string") return text;
    let out = text;
    for (const [from, to] of ENV_NORMALIZATIONS) out = out.split(from).join(to);
    return out;
};

/** Cheap check: is there any MARKED math in this string worth rendering? */
export const hasMath = (value) =>
    typeof value === "string" &&
    (value.includes("\\(") ||
        value.includes("\\[") ||
        value.includes("\\begin{") ||
        (DOLLAR_MATH && value.includes("$")));
