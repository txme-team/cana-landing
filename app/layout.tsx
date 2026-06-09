import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "카나 - 크리스천끼리 설레는 이상형 매칭",
  description: "왜 교회 밖에서는 안전하게 크리스천 이성을 만날 방법이 없을까요? 카나에서 깐깐하게 검증된 크리스천과 안심하고 연애하세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
