import type { Metadata } from "next";
import Studio from "@/components/Studio";
import Schema from "@/components/Schema";
import { ConnecxDB, supabase } from "@/lib/supabase";
import { getPublishedVideos } from "@/lib/video-portfolio.server";
import { saveLead } from "./lead";
import "./studio.css";

export async function generateMetadata(): Promise<Metadata> {
  const config = supabase ? await ConnecxDB.getSiteConfig() : null;

  return {
    title: config?.meta_title || "Connecx — Sites Premium para Seu Negócio",
    description:
      config?.meta_description ||
      "Sites sob medida para restaurantes, micro e grandes empresas.",
    metadataBase: new URL("https://connecx.com.br"),
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: config?.meta_title || "Connecx — Sites Premium para Seu Negócio",
      description:
        config?.meta_description ||
        "Sites sob medida para restaurantes, micro e grandes empresas.",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
        },
      ],
      type: "website",
      locale: "pt_BR",
    },
    twitter: {
      card: "summary_large_image",
      title: config?.meta_title,
      description: config?.meta_description,
      images: ["/og-image.png"],
    },
  };
}

export const revalidate = 0; // Disable cache to show live admin updates

export default async function Home() {
  if (!supabase) return <Studio sites={[]} phone="" steps={[]} videos={[]} />;
  const [config, targetCards, processSteps, differentials, projects, videos] =
    await Promise.all([
      ConnecxDB.getSiteConfig(),
      ConnecxDB.getTargetCards(),
      ConnecxDB.getProcessSteps(),
      ConnecxDB.getDifferentials(),
      ConnecxDB.getPortfolioProjects(),
      getPublishedVideos(),
    ]);

  return (
    <>
      <Schema />
      <Studio
        sites={projects}
        videos={videos ?? []}
        phone={String(config?.whatsapp_number ?? "").replace(/\D/g, "")}
        steps={processSteps}
        audiences={targetCards}
        benefits={differentials}
        save={saveLead}
      />
    </>
  );
}
