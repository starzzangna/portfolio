import type { Metadata } from "next";

import { SiteShell } from "@/components/site-shell";
import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/lib/site-data";
import { withBasePath } from "@/lib/app-path";

import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: withBasePath('/mark.svg') },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-haseon.vercel.app",
  ),
  title: `${profile.name} | ${profile.role}`,
  description:
    "타이드스퀘어에서 여행 서비스와 프로모션 배포 관리자, AI 페이지 빌더, Figma 이메일 자동화 도구를 개발한 조정민의 포트폴리오입니다.",
  keywords: [
    "조정민",
    "포트폴리오",
    "프론트엔드 개발자",
    "React",
    "Next.js",
    "TypeScript",
    "디자인 시스템",
    "업무 자동화",
    "웹 퍼블리셔",
    "반응형 웹",
    "웹 접근성",
  ],
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description:
      "조정민 | Frontend Developer · AI 페이지 빌더, 배포 로그 복구, 비회원 여행 견적 서비스 개발 사례를 소개합니다.",
    images: ["/images/me.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
            <SiteShell>{children}</SiteShell>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
