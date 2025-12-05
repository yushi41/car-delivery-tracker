import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  const icon = {
    src: "/icon.png",
    sizes: "1024x1024",
    type: "image/png",
    purpose: "any maskable",
  };

  return {
    name: "納車待ち管理アプリ",
    short_name: "納車管理",
    description: "中古車の納車待ち状況を美しく管理",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [icon],
  };
}
