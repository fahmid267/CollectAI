import {
  brainstormingCategory,
  codeCategory,
  fileCategory,
  imageCategory,
  researchCategory,
  textCategory,
} from "../assets";

export const categories = [
  {
    slug: "text-generation",
    title: "Text Generation",
    button: "Browse tools",
    src: textCategory,
  },
  {
    slug: "code-generation",
    title: "Code Generation",
    button: "Browse tools",
    src: codeCategory,
  },
  {
    slug: "image-generation",
    title: "Image Generation",
    button: "Browse tools",
    src: imageCategory,
  },
  {
    slug: "research",
    title: "Research",
    button: "Browse tools",
    src: researchCategory,
  },
  {
    slug: "brainstorming",
    title: "Brainstorming",
    button: "Browse tools",
    src: brainstormingCategory,
  },
  {
    slug: "file-analysis",
    title: "File Analysis",
    button: "Browse tools",
    src: fileCategory,
  },
];
