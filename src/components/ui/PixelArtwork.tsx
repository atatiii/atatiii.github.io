import type { SVGProps } from "react";

export type PixelArtworkSlug =
  | "property-manager"
  | "wooforge"
  | "freelance-sniper"
  | "bloodborne-showcase";

export interface PixelArtworkProps extends Omit<SVGProps<SVGSVGElement>, "viewBox"> {
  readonly slug: string;
}

type ArtComponent = (props: SVGProps<SVGSVGElement>) => React.ReactElement;

const PALETTE = {
  ink: "#111111",
  paper: "#ffffff",
  teal: "#006c7f",
  tealLight: "#5dadc0",
  cream: "#f4ead5",
  indigo: "#151648",
  amber: "#e1aa2b",
  white: "#ffffff",
  charcoal: "#18181a",
  charcoalSoft: "#212b36",
  mint: "#1ade99",
  red: "#ff0044",
  slate: "#212b36",
  slateDeep: "#18181a",
  crimson: "#8f1d2c",
  crimsonBright: "#c41e3a",
  bone: "#e8dcc4",
  boneDim: "#b8a888",
} as const;

/**
 * Isometric pixel apartment block with lit windows + floating pixel key.
 * Teal / cream / ink palette — matches `property-manager` accent `#006c7f`.
 */
function PropertyManagerArt(props: SVGProps<SVGSVGElement>) {
  const c = PALETTE;
  return (
    <svg viewBox="0 0 64 48" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      {/* sky strip */}
      <rect width="64" height="48" fill={c.cream} />
      {/* distant block silhouette */}
      <rect x="4" y="14" width="10" height="30" fill={c.teal} opacity="0.35" />
      <rect x="50" y="10" width="10" height="34" fill={c.teal} opacity="0.3" />
      {/* main iso building — front face */}
      <rect x="14" y="12" width="36" height="30" fill={c.ink} />
      <rect x="15" y="13" width="34" height="28" fill={c.teal} />
      {/* roof lip */}
      <rect x="12" y="10" width="40" height="4" fill={c.ink} />
      <rect x="13" y="11" width="38" height="1" fill={c.tealLight} />
      {/* isometric side face (right) */}
      <polygon points="50,12 58,7 58,37 50,42" fill={c.ink} />
      <polygon points="51,13 57,9 57,36 51,40" fill={c.teal} opacity="0.85" />
      {/* windows — lit amber/cream grid on front */}
      {[
        [18, 16], [24, 16], [30, 16], [36, 16], [42, 16],
        [18, 22], [24, 22], [30, 22], [36, 22], [42, 22],
        [18, 28], [24, 28], [30, 28], [36, 28], [42, 28],
        [18, 34], [24, 34], [30, 34], [36, 34], [42, 34],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="3" height="4" fill={c.cream} opacity="0.9" />
      ))}
      {/* door */}
      <rect x="28" y="36" width="8" height="6" fill={c.ink} />
      <rect x="29" y="37" width="6" height="5" fill={c.amber} />
      {/* floating pixel key glyph upper-right */}
      <g>
        <rect x="52" y="4" width="6" height="2" fill={c.ink} />
        <rect x="56" y="4" width="2" height="4" fill={c.ink} />
        <rect x="58" y="6" width="2" height="2" fill={c.ink} />
        <rect x="53" y="6" width="2" height="6" fill={c.ink} />
        <rect x="55" y="8" width="2" height="2" fill={c.amber} />
      </g>
      {/* ground line */}
      <rect x="0" y="44" width="64" height="4" fill={c.ink} />
      <rect x="0" y="44" width="64" height="1" fill={c.teal} />
    </svg>
  );
}

/**
 * Glowing pixel anvil & hammer above a retro storefront cartridge.
 * Indigo / amber / white palette — matches `wooforge` accent `#151648`.
 */
function WooForgeArt(props: SVGProps<SVGSVGElement>) {
  const c = PALETTE;
  return (
    <svg viewBox="0 0 64 48" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      {/* night sky */}
      <rect width="64" height="48" fill={c.ink} />
      {/* stars */}
      {[
        [4, 4], [10, 8], [16, 3], [22, 6], [30, 4], [38, 7], [46, 3], [54, 6], [60, 10],
        [8, 14], [14, 18], [26, 12], [34, 16], [44, 14], [52, 18], [58, 22],
        [6, 24], [18, 26], [28, 22], [40, 26], [50, 24], [62, 28],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={c.white} opacity="0.7" />
      ))}
      {/* storefront cartridge (retro ROM cart) bottom-left */}
      <g>
        <rect x="4" y="34" width="20" height="12" fill={c.indigo} />
        <rect x="5" y="35" width="18" height="10" fill={c.charcoalSoft} />
        <rect x="6" y="36" width="16" height="2" fill={c.amber} />
        <rect x="6" y="40" width="10" height="1" fill={c.mint} opacity="0.8" />
        <rect x="6" y="42" width="14" height="1" fill={c.white} opacity="0.5" />
        {/* cartridge notch */}
        <rect x="10" y="46" width="8" height="2" fill={c.ink} />
      </g>
      {/* anvil — glowing pixel silhouette center-right */}
      <g>
        {/* anvil base */}
        <rect x="34" y="38" width="20" height="4" fill={c.amber} />
        <rect x="36" y="36" width="16" height="2" fill={c.amber} />
        <rect x="38" y="34" width="12" height="2" fill={c.amber} />
        {/* anvil horn (right taper) */}
        <rect x="48" y="35" width="4" height="1" fill={c.amber} />
        <rect x="52" y="36" width="4" height="1" fill={c.amber} opacity="0.7" />
        <rect x="56" y="37" width="3" height="1" fill={c.amber} opacity="0.5" />
        {/* anvil waist */}
        <rect x="40" y="32" width="6" height="2" fill={c.amber} />
        {/* anvil top face */}
        <rect x="36" y="30" width="14" height="2" fill={c.white} />
        <rect x="38" y="29" width="10" height="1" fill={c.white} />
        {/* glow pixels around anvil */}
        <rect x="32" y="30" width="2" height="2" fill={c.amber} opacity="0.6" />
        <rect x="52" y="28" width="2" height="2" fill={c.amber} opacity="0.5" />
        <rect x="30" y="34" width="2" height="2" fill={c.amber} opacity="0.4" />
      </g>
      {/* hammer raised upper-right, striking pose */}
      <g>
        {/* handle */}
        <rect x="50" y="14" width="2" height="14" fill={c.boneDim} />
        <rect x="49" y="16" width="4" height="1" fill={c.boneDim} opacity="0.6" />
        {/* hammer head */}
        <rect x="46" y="10" width="10" height="4" fill={c.white} />
        <rect x="46" y="10" width="10" height="1" fill={c.amber} />
        <rect x="44" y="11" width="2" height="2" fill={c.white} opacity="0.85" />
        <rect x="56" y="11" width="2" height="2" fill={c.white} opacity="0.85" />
        {/* impact spark pixels */}
        <rect x="42" y="8" width="2" height="2" fill={c.amber} />
        <rect x="60" y="12" width="2" height="2" fill={c.amber} opacity="0.8" />
        <rect x="40" y="12" width="1" height="1" fill={c.white} />
        <rect x="62" y="10" width="1" height="1" fill={c.white} opacity="0.7" />
      </g>
      {/* ground */}
      <rect x="0" y="44" width="64" height="4" fill={c.indigo} />
    </svg>
  );
}

/**
 * Dark radar / crosshair terminal grid + pixel paper-plane alert.
 * Charcoal / mint / red palette — matches `freelance-sniper` accent `#18181a`.
 */
function FreelanceSniperArt(props: SVGProps<SVGSVGElement>) {
  const c = PALETTE;
  return (
    <svg viewBox="0 0 64 48" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      {/* terminal background */}
      <rect width="64" height="48" fill={c.charcoal} />
      {/* subtle grid lines */}
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={`v${i}`} x={i * 8} y="0" width="1" height="48" fill={c.mint} opacity="0.08" />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={`h${i}`} x="0" y={i * 8} width="64" height="1" fill={c.mint} opacity="0.08" />
      ))}
      {/* radar sweep concentric rings (pixelated circles) */}
      <g opacity="0.5">
        <rect x="18" y="18" width="28" height="1" fill={c.mint} />
        <rect x="18" y="45" width="28" height="1" fill={c.mint} />
        <rect x="18" y="18" width="1" height="28" fill={c.mint} />
        <rect x="45" y="18" width="1" height="28" fill={c.mint} />
        <rect x="22" y="22" width="20" height="1" fill={c.mint} opacity="0.6" />
        <rect x="22" y="41" width="20" height="1" fill={c.mint} opacity="0.6" />
        <rect x="22" y="22" width="1" height="20" fill={c.mint} opacity="0.6" />
        <rect x="41" y="22" width="1" height="20" fill={c.mint} opacity="0.6" />
      </g>
      {/* crosshair center */}
      <g>
        <rect x="30" y="20" width="4" height="1" fill={c.mint} />
        <rect x="30" y="43" width="4" height="1" fill={c.mint} />
        <rect x="20" y="31" width="1" height="4" fill={c.mint} />
        <rect x="43" y="31" width="1" height="4" fill={c.mint} />
        {/* center dot */}
        <rect x="31" y="31" width="2" height="2" fill={c.mint} />
        <rect x="30" y="30" width="4" height="1" fill={c.mint} opacity="0.7" />
        <rect x="30" y="33" width="4" height="1" fill={c.mint} opacity="0.7" />
        <rect x="29" y="31" width="1" height="2" fill={c.mint} opacity="0.7" />
        <rect x="34" y="31" width="1" height="2" fill={c.mint} opacity="0.7" />
      </g>
      {/* sweep arm (diagonal line of pixels) */}
      {[
        [46, 14], [44, 16], [42, 18], [40, 20], [38, 22], [36, 24], [34, 26],
      ].map(([x, y]) => (
        <rect key={`s${x}`} x={x} y={y} width="1" height="1" fill={c.mint} opacity="0.9" />
      ))}
      {/* red blips (detected targets) */}
      <rect x="8" y="10" width="2" height="2" fill={c.red} />
      <rect x="54" y="34" width="2" height="2" fill={c.red} opacity="0.8" />
      <rect x="12" y="36" width="1" height="1" fill={c.red} opacity="0.6" />
      {/* pixel paper-plane alert upper-right */}
      <g>
        {/* plane body — simple dart silhouette */}
        <rect x="48" y="6" width="8" height="1" fill={c.white} />
        <rect x="47" y="7" width="10" height="1" fill={c.white} />
        <rect x="46" y="8" width="12" height="2" fill={c.white} />
        <rect x="48" y="10" width="8" height="1" fill={c.white} opacity="0.85" />
        <rect x="50" y="11" width="4" height="1" fill={c.white} opacity="0.7" />
        {/* fold line */}
        <rect x="52" y="8" width="1" height="4" fill={c.mint} />
        {/* motion trail */}
        <rect x="42" y="6" width="3" height="1" fill={c.mint} opacity="0.5" />
        <rect x="40" y="7" width="2" height="1" fill={c.mint} opacity="0.3" />
        <rect x="38" y="8" width="2" height="1" fill={c.mint} opacity="0.2" />
      </g>
      {/* bottom status strip */}
      <rect x="0" y="46" width="64" height="2" fill={c.charcoalSoft} />
      <rect x="4" y="47" width="8" height="1" fill={c.mint} opacity="0.7" />
      <rect x="16" y="47" width="4" height="1" fill={c.red} opacity="0.8" />
    </svg>
  );
}

/**
 * Gothic Yharnam cathedral spire silhouetted against a crimson blood moon
 * + glowing hunter lantern. Slate / crimson / bone palette — matches
 * `bloodborne-showcase` accent `#212b36`.
 */
function BloodborneShowcaseArt(props: SVGProps<SVGSVGElement>) {
  const c = PALETTE;
  return (
    <svg viewBox="0 0 64 48" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      {/* night sky */}
      <rect width="64" height="48" fill={c.slateDeep} />
      {/* stars */}
      {[
        [4, 4], [12, 6], [20, 3], [28, 7], [36, 4], [44, 6], [56, 4], [60, 10],
        [8, 12], [16, 16], [26, 14], [38, 18], [50, 14], [58, 18],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={c.bone} opacity="0.5" />
      ))}
      {/* crimson blood moon */}
      <g>
        <rect x="38" y="6" width="20" height="20" fill={c.crimsonBright} />
        {/* moon pixel texture — carved craters */}
        <rect x="42" y="10" width="3" height="2" fill={c.crimson} opacity="0.6" />
        <rect x="50" y="14" width="4" height="3" fill={c.crimson} opacity="0.5" />
        <rect x="44" y="20" width="2" height="2" fill={c.crimson} opacity="0.7" />
        <rect x="52" y="22" width="3" height="2" fill={c.crimson} opacity="0.5" />
        {/* halo ring (stepped) */}
        <rect x="36" y="8" width="24" height="1" fill={c.crimsonBright} opacity="0.4" />
        <rect x="36" y="24" width="24" height="1" fill={c.crimsonBright} opacity="0.4" />
        <rect x="34" y="10" width="1" height="16" fill={c.crimsonBright} opacity="0.3" />
        <rect x="58" y="10" width="1" height="16" fill={c.crimsonBright} opacity="0.3" />
      </g>
      {/* cathedral spire silhouette — gothic stepped profile */}
      <g fill={c.ink}>
        {/* left tower */}
        <rect x="8" y="26" width="10" height="22" />
        <rect x="10" y="22" width="6" height="4" />
        <rect x="11" y="18" width="4" height="4" />
        <rect x="12" y="14" width="2" height="4" />
        {/* spire tip cross */}
        <rect x="12" y="10" width="2" height="4" />
        <rect x="10" y="12" width="6" height="1" />
        {/* main nave */}
        <rect x="18" y="32" width="30" height="16" />
        <rect x="20" y="28" width="26" height="4" />
        {/* roof peak */}
        <rect x="26" y="24" width="14" height="4" />
        <rect x="29" y="20" width="8" height="4" />
        <rect x="31" y="16" width="4" height="4" />
        <rect x="32" y="12" width="2" height="4" />
        {/* right tower */}
        <rect x="46" y="26" width="10" height="22" />
        <rect x="48" y="22" width="6" height="4" />
        <rect x="49" y="18" width="4" height="4" />
        <rect x="50" y="14" width="2" height="4" />
        <rect x="50" y="10" width="2" height="4" />
        <rect x="48" y="12" width="6" height="1" />
      </g>
      {/* lit gothic windows (bone glow) */}
      <g fill={c.bone} opacity="0.9">
        {/* left tower window */}
        <rect x="11" y="30" width="4" height="6" />
        <rect x="12" y="28" width="2" height="2" />
        {/* nave windows — 3 tall lancets */}
        <rect x="22" y="34" width="3" height="8" />
        <rect x="29" y="34" width="3" height="8" />
        <rect x="36" y="34" width="3" height="8" />
        <rect x="43" y="34" width="3" height="8" />
        {/* rose window hint */}
        <rect x="30" y="26" width="4" height="4" opacity="0.7" />
        {/* right tower window */}
        <rect x="49" y="30" width="4" height="6" />
        <rect x="50" y="28" width="2" height="2" />
      </g>
      {/* glowing hunter lantern on a spire ledge, lower-left */}
      <g>
        {/* lantern cage */}
        <rect x="14" y="40" width="4" height="5" fill={c.ink} />
        <rect x="15" y="41" width="2" height="3" fill={c.amber} />
        <rect x="15" y="41" width="2" height="1" fill={c.white} opacity="0.9" />
        {/* cap */}
        <rect x="14" y="39" width="4" height="1" fill={c.ink} />
        <rect x="15" y="38" width="2" height="1" fill={c.ink} />
        {/* glow halo */}
        <rect x="13" y="40" width="6" height="1" fill={c.amber} opacity="0.3" />
        <rect x="12" y="41" width="8" height="3" fill={c.amber} opacity="0.15" />
      </g>
      {/* ground mist */}
      <rect x="0" y="46" width="64" height="2" fill={c.slate} opacity="0.6" />
    </svg>
  );
}

const ART_REGISTRY: Readonly<Record<PixelArtworkSlug, ArtComponent>> = {
  "property-manager": PropertyManagerArt,
  wooforge: WooForgeArt,
  "freelance-sniper": FreelanceSniperArt,
  "bloodborne-showcase": BloodborneShowcaseArt,
};

/**
 * Hand-crafted, palette-locked pixel-art cover keyed by project slug.
 * Renders at viewBox `0 0 64 48` with `preserveAspectRatio="xMidYMid slice"`
 * so it crops cleanly into any bento card aspect ratio.
 *
 * Falls back to `property-manager` art for unknown slugs so the component
 * is safe to drop anywhere a project slug is available.
 */
export function PixelArtwork({ slug, ...rest }: PixelArtworkProps) {
  const key = (slug in ART_REGISTRY ? slug : "property-manager") as PixelArtworkSlug;
  const Art = ART_REGISTRY[key];
  return <Art {...rest} />;
}
