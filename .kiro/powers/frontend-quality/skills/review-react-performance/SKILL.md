---
name: review-react-performance
description: Review React performance for slow typing, repeated renders, excessive storage work, request waterfalls and large optional bundles.
---

# Investigate a slow interaction

Work read-only. Pick a specific action, fixture size and expected behavior.
Start with the caller and follow the state update down to its consumers.

1. Identify the state owner and which inputs change per keystroke or click.
   Look for copied derived state, effects that trigger extra updates, unstable
   keys and synchronous storage reads during render.
2. Trace expensive list passes and repeated network work. Check whether
   independent requests can overlap. For slow initial loads inspect eager
   optional imports and the existing production build summary if available.
3. Compare the same interaction on the same fixture before and after any
   proposed change if measurements are available. Use React Profiler evidence
   for commit counts. Browser network timings cannot establish render counts.
   Account for development StrictMode before attributing duplicate work.
4. Rank findings by user impact. Give the file and symbol, causal path,
   evidence, smallest change and a repeatable measurement. Label unmeasured
   hypotheses. Avoid adding memoization to cheap expressions by default.

Example: a submit-only field can keep draft text in the DOM. Verify whether
typing actually rerenders the list before proposing a change to its owner.
