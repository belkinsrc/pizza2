import type { Metadata } from "next";
import { Nunito } from "next/font/google";

import "@pizza/ui/globals.css";
import "../styles/app.css";
import { AppContainer } from "@/shared/components";
import { getQueryClient, Providers } from "@/app";
import { Header } from "@/widgets/header";
import { getMe } from "@/entities/session";
import { cookies } from "next/headers";
import { COOKIES } from "@pizza/contracts/cookies";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const metadata: Metadata = {
  title: "Next Pizza",
  description: "Доставка пиццы",
};

const RootLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get(COOKIES.sessionToken)?.value;
  const queryClient = getQueryClient();

  if (sessionToken) {
    await queryClient.prefetchQuery({
      queryKey: ["session"],
      queryFn: async () =>
        await getMe({
          headers: { Cookie: `${COOKIES.sessionToken}=${sessionToken}` },
        }),
    });
  } else {
    queryClient.setQueryData(["session"], false);
  }

  return (
    <html lang="ru" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <Providers>
          <HydrationBoundary state={dehydrate(queryClient)}>
            <AppContainer header={<Header />}>{children}</AppContainer>
          </HydrationBoundary>
        </Providers>
      </body>
    </html>
  );
};

export { RootLayout, metadata };
