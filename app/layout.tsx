import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const origin = `${protocol}://${host}`;

  return {
    title: "우리 사이 연구소 | 나와 닮은 캐릭터 테스트",
    description: "12개의 질문으로 나와 닮은 포켓몬, 마블, 귀멸의 칼날, 지브리, 해리포터 캐릭터를 찾아보세요.",
    icons: {
      icon: [{ url: "/icon.png", type: "image/png", sizes: "256x256" }],
      shortcut: "/icon.png",
      apple: [{ url: "/icon.png", sizes: "256x256", type: "image/png" }],
    },
    openGraph: {
      title: "우리 사이 연구소",
      description: "나는 어떤 캐릭터를 닮았을까? 친구와 결과를 비교해보세요.",
      type: "website",
      images: [{ url: `${origin}/og-kraken.png`, width: 1731, height: 909, alt: "우리 사이 연구소" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "우리 사이 연구소",
      description: "나는 어떤 캐릭터를 닮았을까? 친구와 결과를 비교해보세요.",
      images: [`${origin}/og-kraken.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
