import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Điện Nhà | Xe máy điện & xe đạp điện",
  description: "Website MVP giới thiệu, tư vấn và đặt lịch xem xe máy điện, xe đạp điện tại cửa hàng.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "An tâm chọn xe | Điện Nhà",
    description: "Xe máy điện và xe đạp điện — tư vấn rõ ràng, trải nghiệm thuận tiện.",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "An tâm chọn xe — xe máy điện và xe đạp điện" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "An tâm chọn xe | Điện Nhà",
    description: "Xe máy điện và xe đạp điện — tư vấn rõ ràng, trải nghiệm thuận tiện.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
