# Taste
- User writes in casual, informal English with typos and non-standard grammar (e.g., "apelling", "bestest view", "shwon"). Expect brief, loosely-worded requests rather than precise specs. Confidence: 0.85
- User wants visually impressive, polished, "appealing" UI — repeatedly emphasizes making things look premium and impressive ("very impressive, appealing, user bestest view"), with a strong focus on the end-user's viewing experience. Confidence: 0.75
- User values high-contrast, clearly readable text and foreground elements, and flags "dull" or low-contrast text/colors as a defect to fix. Confidence: 0.7
- User cares about the light/white theme being polished and impressive too, not just the dark theme. Confidence: 0.6
- User wants images (photos, thumbnails, and content overlaid on them) to stay clearly visible and legible — not obscured by dark overlays or low-contrast overrides — especially in the light/white theme. Confidence: 0.6
- User expects site-wide color changes to be applied comprehensively and consistently — when specifying a color (sometimes with hex/rgba/hsl variants), wants every instance replaced and the shade/gradient hierarchy kept coherent with the new hue. Confidence: 0.5
 User prefers surgical, minimal-scope edits: when they say "only change X", they want exactly that item changed and everything else left untouched. Confidence: 0.7
- User reports bugs/errors as terse one-liners with no reproduction details or context (e.g., "the all images and logo are not shwon , solve this error"), expecting the agent to investigate the codebase and diagnose the root cause autonomously. Confidence: 0.5
- User references files/directories with @-mentions (e.g., "refer @DDGrp_logo") to point the agent at assets or locations. Confidence: 0.6
- User expects assets (images, logos) to be placed by matching their filename or context to the right section/venture, rather than giving explicit per-file placement instructions — provides a folder of assets and wants semantic mapping. Confidence: 0.5
