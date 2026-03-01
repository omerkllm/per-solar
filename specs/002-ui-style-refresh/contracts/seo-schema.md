# SEO & Metadata Contracts

## Page-level Metadata Formats
Any page within the `app/` directory MUST export a strongly typed `Metadata` object if it intends to be indexed, or override the global `metadata` export.

- **Title Schema**: `<PageName> | Photon Engineering Realm`
- **Description Schema**: Target between 120-150 characters strictly describing the context of the page for search engine results pages (SERPs).
- **Robots Schema**:
  - Valid: `index: true`, `follow: true`
  - Valid (No-index scenarios): `index: false`, `follow: false`

## Image Accessibility
- All `<Image>` components MUST possess a detailed `alt` text attribute explaining the image to screen readers. Empty `alt=""` is permitted ONLY for purely decorative elements like SVGs or abstract backgrounds.
