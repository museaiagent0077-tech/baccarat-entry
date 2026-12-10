import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Original inspired-by home recipe for the Baccarat Rouge 540 scent,
// built from its public notes only. Deterministic: same text every run.
const text = `DIY Baccarat Rouge 540 — inspired-by home recipe, not the commercial formula.

YOU NEED (perfume-supply shops online or Etsy): saffron, jasmine absolute, amberwood, ambergris tincture (or ambrette seed), fir balsam, cedarwood oil, sugar-cane absolute, ambroxan, oakmoss absolute, perfumer's alcohol, amber glass spray bottle, pipettes.

BLEND — base, then heart, then top (51 drops, about 2.5 ml): oakmoss 3, ambroxan 4, fir balsam 6, cedar 8, sugar cane 6; amberwood 10, ambergris 4; saffron 2, jasmine 8. Stir after each layer and rest 10 minutes between layers.

DILUTE: add 10 ml perfumer's alcohol — 12.5 ml at 20%, eau de parfum strength.

MACERATE: 4 weeks, cool and dark, shaking once a week. Chill-filter through a coffee filter if cloudy.

WEAR AND STORE: 2 sprays on pulse points, never rub. Keep in the amber bottle, cool and dark; use within a year. Ready when the sharp alcohol edge is gone and the scent smells round and warm.`;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
