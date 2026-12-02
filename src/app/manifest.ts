import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Octa Education Consultants",
    short_name: "Octa Education",
    description:
      "Premier College Discovery, Entrance Exams & Admission Guidance in India.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#343c68",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
