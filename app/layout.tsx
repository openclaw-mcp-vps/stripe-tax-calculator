import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Tax Calculator – Calculate Stripe Fees Across Countries",
  description: "Calculate exact Stripe fees for 40+ countries instantly. See net amounts and tax implications for international freelancers and consultants."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fc096187-9b6b-4641-b6d5-4ca182db92ab"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
