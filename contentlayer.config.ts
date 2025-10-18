import { defineDocumentType, makeSource } from "contentlayer/source-files";

export const Service = defineDocumentType(() => ({
  name: "Service",
  filePathPattern: `services/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    slug: { type: "string", required: true },
    tagline: { type: "string", required: true },
    description: { type: "string", required: true },
    features: { type: "list", of: { type: "string" }, required: true },
    ctaText: { type: "string", required: true },
    ctaHref: { type: "string", required: true }
  },
  computedFields: {
    url: { type: "string", resolve: (doc) => `/services/${doc.slug}` }
  }
}));

export const GalleryImage = defineDocumentType(() => ({
  name: "GalleryImage",
  filePathPattern: `gallery/**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: { type: "string", required: true },
    src: { type: "string", required: true },
    alt: { type: "string", required: true }
  }
}));

export default makeSource({
  contentDirPath: "content",
  documentTypes: [Service, GalleryImage],
  mdx: {}
});
