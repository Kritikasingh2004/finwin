import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import { Metadata } from "next";
import { neobrutalism } from "@clerk/themes";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FinWin",
  description: "One stop Finance Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        theme: neobrutalism,
        variables: {
          colorPrimary: "#8AE500",
          colorMuted: "#E7F7CFFF",
          colorNeutral: "#000000",
        },
        elements: {
          avatarBox:
            " shadow-shadow border-2 border-border hover:translate-x-boxShadowX hover:translate-y-boxShadowY" +
            " hover:shadow-none min-h-9! min-w-9!",
          avatarImageActions: "my-1!",
          profileSectionPrimaryButton: "bg-main! text-main-foreground! my-1!",
          navbarButton: " text-foreground! bg-main! my-1!",
          button:
            "hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none",
        },
      }}
    >
      <html lang="en">
        <body className={`${inter.className} antialiased text-foreground`}>
          {children}
          <Toaster richColors />
        </body>
      </html>
    </ClerkProvider>
  );
}
