import { collection, config, fields, singleton } from "@keystatic/core";

// ── Shared building blocks ───────────────────────────────────────────────────
const bi = (label: string, multiline = false) =>
  fields.object(
    {
      en: fields.text({ label: `${label} (English)`, multiline }),
      ar: fields.text({ label: `${label} (Arabic)`, multiline }),
    },
    { label }
  );

const biItem = (label: string) =>
  fields.array(bi(label), {
    label: `${label}s`,
    itemLabel: (props) => props.fields.en.value || label,
  });

const order = fields.integer({
  label: "Display order",
  description: "Lower numbers appear first.",
  defaultValue: 100,
});

const published = fields.checkbox({
  label: "Published",
  description: "Untick to hide this entry from the public website.",
  defaultValue: true,
});

const imageDir = (name: string) => ({
  directory: `public/images/${name}`,
  publicPath: `/images/${name}/`,
});

const externalImage = (label = "External image URL (fallback)") =>
  fields.url({
    label,
    description: "Optional. Used only when no image is uploaded above.",
  });

const mediaVideo = (label: string) =>
  fields.object(
    {
      video: fields.file({
        label: "Video file (MP4/WebM)",
        description: "Short, muted, looping clip. Keep under ~15 MB; 1080p H.264 MP4 recommended.",
        directory: "public/videos",
        publicPath: "/videos/",
      }),
      externalUrl: fields.url({
        label: "Or external video URL",
        description: "Direct .mp4/.webm link (used when no file is uploaded).",
      }),
      poster: fields.image({
        label: "Poster image",
        description: "Shown while the video loads and for visitors who prefer reduced motion.",
        ...imageDir("posters"),
      }),
    },
    { label }
  );

const projectSectors = [
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Office", value: "office" },
  { label: "Hospitality", value: "hospitality" },
];

// ── Configuration ────────────────────────────────────────────────────────────
// Edits are committed to the GitHub repo on a branch (ionic-content/*) and merged via
// pull request — the same workflow as the Makka Corp editors.
export default config({
  storage: {
    kind: "github",
    repo: { owner: "ws0x", name: "ionic-studio" },
    branchPrefix: "ionic-content/",
  },
  ui: {
    brand: { name: "Ionic Content Studio" },
    navigation: {
      "Landing & media": ["siteMedia", "stats", "services"],
      Portfolio: ["gallery", "projects"],
      "People & proof": ["founders", "testimonials"],
    },
  },
  singletons: {
    stats: singleton({
      label: "Landing stats bar",
      path: "content/stats",
      format: { data: "json" },
      schema: {
        items: fields.array(
          fields.object({
            value: fields.text({ label: 'Value (e.g. "180+")' }),
            label: bi("Label"),
          }),
          {
            label: "Stats",
            itemLabel: (props) => props.fields.value.value || "Stat",
          }
        ),
      },
    }),
    siteMedia: singleton({
      label: "Site media (videos)",
      path: "content/site-media",
      format: { data: "json" },
      schema: {
        heroVideo: mediaVideo("Landing page hero video"),
        foundersVideo: mediaVideo("Founders page video"),
      },
    }),
  },
  collections: {
    gallery: collection({
      label: "Project gallery",
      path: "content/gallery/*",
      slugField: "slug",
      format: { data: "json" },
      columns: ["order", "category"],
      schema: {
        slug: fields.slug({ name: { label: "Image identifier" } }),
        order,
        published,
        title: bi("Image title"),
        description: bi("Caption", true),
        alt: bi("Accessible image description", true),
        category: fields.select({
          label: "Gallery filter",
          options: [
            { label: "Interior", value: "interior" },
            { label: "Architecture", value: "architecture" },
          ],
          defaultValue: "interior",
        }),
        image: fields.image({ label: "Gallery image", ...imageDir("projects/gallery") }),
        externalImage: externalImage(),
      },
    }),
    projects: collection({
      label: "Projects",
      path: "content/projects/*",
      slugField: "slug",
      format: { data: "json" },
      columns: ["order", "categoryKey"],
      schema: {
        slug: fields.slug({ name: { label: "Slug (URL id)" } }),
        order,
        published,
        title: bi("Title"),
        desc: bi("Description", true),
        category: bi("Category label"),
        categoryKey: fields.select({
          label: "Sector (powers the portfolio filters)",
          options: projectSectors,
          defaultValue: "residential",
        }),
        location: bi("Location"),
        area: fields.text({ label: "Area", description: 'e.g. "380 m²"' }),
        image: fields.image({ label: "Cover image", ...imageDir("projects") }),
        externalImage: externalImage(),
      },
    }),
    services: collection({
      label: "Services",
      path: "content/services/*",
      slugField: "slug",
      format: { data: "json" },
      columns: ["order"],
      schema: {
        slug: fields.slug({ name: { label: "Slug (URL id)" } }),
        order,
        title: bi("Title"),
        desc: bi("Description", true),
        icon: fields.text({
          label: "Icon (SVG path data)",
          description: "The `d` attribute of a 24x24 SVG path. Leave the existing value unless you have a new icon.",
          multiline: true,
        }),
      },
    }),
    founders: collection({
      label: "Founders",
      path: "content/founders/*",
      slugField: "slug",
      format: { data: "json" },
      columns: ["order"],
      schema: {
        slug: fields.slug({ name: { label: "Slug (URL id)" } }),
        order,
        name: bi("Name"),
        title: bi("Title"),
        bio1: bi("Biography — paragraph 1", true),
        bio2: bi("Biography — paragraph 2", true),
        quote: bi("Signature quote", true),
        credentials: biItem("Credential"),
        photo: fields.image({ label: "Portrait photo", ...imageDir("founders") }),
        externalPhoto: externalImage("External photo URL (fallback)"),
      },
    }),
    testimonials: collection({
      label: "Testimonials",
      path: "content/testimonials/*",
      slugField: "slug",
      format: { data: "json" },
      columns: ["order", "stars"],
      schema: {
        slug: fields.slug({ name: { label: "Slug (URL id)" } }),
        order,
        stars: fields.integer({
          label: "Stars",
          defaultValue: 5,
          validation: { min: 1, max: 5, isRequired: true },
        }),
        quote: bi("Quote", true),
        name: bi("Client name"),
        role: bi("Client role"),
      },
    }),
  },
});
