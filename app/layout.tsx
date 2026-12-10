import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://olaflab.com"),
  title: "올라플랩 — 일상에 가까운 웹 서비스를 만드는 팀",
  description:
    "올라플랩(Olaflab)은 어려운 것을 쉽고 재미있게 풀어주는 웹 서비스를 만듭니다. 첫 서비스 손사주를 만나보세요.",
  alternates: { canonical: "https://olaflab.com" },
  openGraph: {
    title: "올라플랩 — 일상에 가까운 웹 서비스를 만드는 팀",
    description:
      "올라플랩(Olaflab)은 어려운 것을 쉽고 재미있게 풀어주는 웹 서비스를 만듭니다. 첫 서비스 손사주를 만나보세요.",
    url: "https://olaflab.com",
    siteName: "올라플랩",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <head>
        {/* AdSense 소유권 확인 + 광고 로딩 (pub-2511202825036362) */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2511202825036362"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
