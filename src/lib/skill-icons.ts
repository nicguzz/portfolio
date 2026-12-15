import {
  siClaude,
  siConfluence,
  siGit,
  siJavascript,
  siJira,
  siMeteor,
  siMongodb,
  siMysql,
  siNextdotjs,
  siReact,
  siTypescript,
} from "simple-icons";

export type SkillIcon = {
  /** SVG path in a 24×24 viewBox */
  path: string;
  /** Color shown on hover. Brands too dark for the dark background use a lighter tone. */
  color: string;
};

const brand = (icon: { path: string; hex: string }, color?: string): SkillIcon => ({
  path: icon.path,
  color: color ?? `#${icon.hex}`,
});

// Highcharts is not in simple-icons, so it gets a generic line-chart glyph.
const chartIcon: SkillIcon = {
  path: "M3 3h2v16h16v2H3V3Zm16.3 3.3 1.4 1.4-6.2 6.2-3.5-3.5-3.8 3.8-1.4-1.4 5.2-5.2 3.5 3.5 4.8-4.8Z",
  color: "var(--accent)",
};

export const skillIcons: Record<string, SkillIcon> = {
  JavaScript: brand(siJavascript),
  TypeScript: brand(siTypescript),
  React: brand(siReact),
  "Next.js": brand(siNextdotjs, "var(--fg)"),
  "Blaze (Meteor)": brand(siMeteor),
  MongoDB: brand(siMongodb),
  MySQL: brand(siMysql, "#5d93c2"),
  Highcharts: chartIcon,
  Git: brand(siGit),
  Jira: brand(siJira, "#2684ff"),
  Confluence: brand(siConfluence, "#2684ff"),
  "Claude Code": brand(siClaude),
};
