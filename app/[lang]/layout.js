import { BIZ_UDPGothic, Zen_Maru_Gothic } from "next/font/google";
import config from "#infra/config.js";
import { getMeteorologicalSeason } from "#models/season.js";
import "#styles/tokens.css";
import "#styles/seasons.css";
import "#styles/base.css";
import SiteHeader from "#components/SiteHeader/SiteHeader.js";
import SiteTopBar from "#components/SiteTopBar/SiteTopBar.js";
import SiteFooter from "#components/SiteFooter/SiteFooter.js";
import styles from "./layout.module.css";

const DESCRIPTIONS = new Map([
  [
    "pt",
    // cspell:disable-next-line
    "Tecnologia, programação, qualidade de software, inovação, inteligência artificial (IA) e superinteligência (SI).",
  ],
  [
    "en",
    "Technology, programming, software quality, innovation, artificial intelligence (AI) and super intelligence (SI).",
  ],
]);

const bizUd = BIZ_UDPGothic({
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-biz-ud",
});

const zenMaru = Zen_Maru_Gothic({
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-zen-maru",
});

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return config.locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;

  return {
    title: {
      template: `%s · ${config.appName}`,
      default: config.appName,
    },
    description: DESCRIPTIONS.get(lang),
  };
}

export const viewport = {
  themeColor: "#26407a",
};

export default async function RootLayout({ children, params }) {
  const currentSeason = getMeteorologicalSeason(new Date());
  const { lang } = await params;

  return (
    <html
      lang={lang}
      data-season={currentSeason}
      className={`${bizUd.variable} ${zenMaru.variable}`}
    >
      <body>
        <SiteTopBar lang={lang} season={currentSeason} />
        <SiteHeader lang={lang} />
        <main className={styles.main}>{children}</main>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
