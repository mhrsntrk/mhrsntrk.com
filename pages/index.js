import Container from '@/components/Container';
import BlogPost from '@/components/BlogPost';
import SwissKnifeCard from '@/components/SwissKnifeCard';
import ReportCard from '@/components/ReportCard';
import PodcastCard from '@/components/PodcastCard';
import ContactCard from '@/components/ContactCard';
import ContactInfo from '@/components/ContactInfo';
import StructuredData, {
  PersonSchema,
  WebsiteSchema
} from '@/components/StructuredData';
import Link from 'next/link';
import dynamic from 'next/dynamic';

import { getAllPostsForBlog } from '@/lib/strapi';
import { getAllReports } from '@/lib/reports';

// Reports shown on the homepage. The registry is the source of truth, so a new
// report appears here automatically and the oldest drops off.
const HOME_REPORT_COUNT = 4;
const HOME_POST_COUNT = 5;

// Dynamically import the animation component for better performance
const PixelAnimation = dynamic(() => import('@/components/PixelAnimation'), {
  ssr: false, // Disable server-side rendering for better performance
  loading: () => <div className="h-32" /> // Placeholder while loading
});

export default function Home({ allPosts, totalPosts, reports, totalReports }) {
  return (
    <>
      <StructuredData data={PersonSchema} />
      <StructuredData data={WebsiteSchema} />
      <Container>
        <div className="flex flex-col items-start justify-center max-w-2xl mx-auto mb-16">
          <PixelAnimation />
          <h1 className="mb-4 text-4xl font-bold text-black md:text-6xl dark:text-white">
            hello, world.
          </h1>
          <div className="mb-8 space-y-4 text-gray-600 dark:text-gray-400">
            <p>
              <strong>product + engineering.</strong> I co-founded{' '}
              <a
                href="https://su.engineering"
                className="text-black underline dark:text-white hover:text-red-500 dark:hover:text-red-500"
              >
                su.engineering
              </a>
              , an independent product and engineering studio. We build
              software for digital identity, EUDI and privacy, and I still
              write about the identity layer for AI agents. Before that, I
              built IDTrust at The Hashgraph Group, serving dozens of projects
              and tens of thousands of users, and at Energy Web I led
              Switchboard, one of the early production SSI deployments.
            </p>
            <p>
              A decade of trying to make decentralized identity work in
              production has convinced me of one thing: verified identity should
              belong to the person it describes, not the institutions that check
              it.
            </p>
            <p>
              This is where I keep notes for my future self: on identity, web3,
              the tools I build, and what I'm learning along the way.
            </p>
          </div>
          <Link
            href="/blog"
            className="flex mb-6 text-3xl font-bold tracking-tight text-black md:text-4xl dark:text-white group"
          >
            <h3>
              <span className="hover:underline">Recent Posts</span>{' '}
              {Number.isInteger(totalPosts) && (
                <span className="text-lg font-normal transition-opacity duration-200 opacity-0 group-hover:opacity-100">
                  [{totalPosts} posts]
                </span>
              )}
            </h3>
          </Link>

          {allPosts.map((post) => (
            <BlogPost
              key={post.slug}
              title={post.title}
              excerpt={post.excerpt}
              slug={post.slug}
            />
          ))}

          <Link
            href="/speaking"
            className="flex mt-2 mb-6 text-3xl font-bold tracking-tight text-black md:text-4xl dark:text-white"
          >
            <h3 className="hover:underline">Speaking</h3>
          </Link>
          <PodcastCard
            title="Next-Gen Tech for Health Data Privacy 2025"
            description="Speaking on next-generation technologies shaping health data privacy and decentralized identity in healthcare."
            icon="health-privacy"
            width={80}
            height={80}
          />
          <PodcastCard
            title="London Blockchain Conference 2025"
            description="The UK's biggest enterprise blockchain event. Shared insights on SSI and digital trust."
            icon="london-blockchain"
            width={120}
            height={120}
          />
          <PodcastCard
            title="DID:UNCONF Africa 2026"
            description="Unconference in Stellenbosch on digital identity and SSI in Africa."
            icon="did-unconf-africa"
            width={120}
            height={120}
          />
          <PodcastCard
            title="Üretim Bandı Podcast"
            description="Bu bölümde, Mahir Senturk ile birlikte Energy Web'i keşfediyoruz."
            href="https://uretimbandi.com/podcast/mahir-senturk-energy-web-blockchainle-enerji-problemini-cozmek/"
            icon="uretimbandi"
            width={120}
            height={120}
          />
          <PodcastCard
            title="Üretim Bandı Podcast"
            description="Mahir Senturk ile birlikte Self Sovereign Identity (Öz Kimlik) konusunu konuştuk."
            href="https://uretimbandi.com/podcast/mahir-senturk-edevlet-blokzincirinde-olsaydi/"
            icon="uretimbandi"
            width={120}
            height={120}
          />
          {reports.length > 0 && (
            <>
              <Link
                href="/reports"
                className="flex mt-2 mb-6 text-3xl font-bold tracking-tight text-black md:text-4xl dark:text-white group"
              >
                <h3>
                  <span className="hover:underline">Reports</span>{' '}
                  <span className="text-lg font-normal transition-opacity duration-200 opacity-0 group-hover:opacity-100">
                    [{totalReports} report{totalReports === 1 ? '' : 's'}]
                  </span>
                </h3>
              </Link>

              <div className="w-full mb-8 space-y-10">
                {reports.map((report) => (
                  <ReportCard key={report.slug} report={report} />
                ))}
              </div>
            </>
          )}

          <Link
            href="/swissknife"
            className="flex mt-2 mb-6 text-3xl font-bold tracking-tight text-black md:text-4xl dark:text-white"
          >
            <h3 className="hover:underline">Swiss Knife </h3>
          </Link>
          <SwissKnifeCard
            title="Bino — Kids Safe Image Search"
            description="A native iOS app for kids ages 4–9: a safe, Camera Roll-style image browser with SafeSearch permanently enforced. Tap to view on the App Store."
            href="https://apps.apple.com/us/app/bino-kids-safe-image-search/id6764813350"
            icon="bino"
            target="_blank"
            width="120"
            height="120"
          />
          <SwissKnifeCard
            title="Bino — Kids Read Along"
            description="An iPhone and iPad app for young bilingual readers ages 6–8: photograph a page of your own book, tap any printed word to hear it, and sound out hard words syllable by syllable. On-device OCR and speech, nothing uploaded. Tap to view on the App Store."
            href="https://apps.apple.com/us/app/bino-kids-read-along/id6788398289"
            icon="bino-reader"
            target="_blank"
            width="120"
            height="120"
          />
          <SwissKnifeCard
            title="Palmares — Car Service History"
            description="An iPhone and iPad app for classic car owners: scan the binder of receipts, get an odometer-indexed service history, and export a PDF dossier for the next owner. On-device reading, no account. Tap to view on the App Store."
            href="https://apps.apple.com/us/app/palmares-car-service-history/id6799980228"
            icon="palmares"
            target="_blank"
            width="120"
            height="120"
          />
          <SwissKnifeCard
            title="Landline: Terminal over Tailscale"
            description="An iPhone and iPad terminal for your own Mac, Linux and Windows machines. Resume a shell over Tailscale, with a customizable key bar and tmux shortcuts. Tap to view on the App Store."
            href="https://apps.apple.com/app/id6808344753"
            icon="landline"
            target="_blank"
            width="120"
            height="120"
          />
          <SwissKnifeCard
            title="Super App: One Menu-Bar App for Your Mac"
            description="Gestures, window shortcuts, screenshots, clipboard history and a drag shelf in one free, open source Mac app. Desk Handoff moves your trackpad, mouse and headphones between two Macs on one monitor."
            href="/apps/super-app"
            icon="super-app"
            width="120"
            height="120"
          />
          <SwissKnifeCard
            title="Light Wallet — SSI Developer Wallet"
            description="A free iOS wallet for SSI developers: OID4VCI 1.0 and OID4VP 1.0 with dc+sd-jwt, did:key, and a live protocol trace that hides nothing. Tap to view on the App Store."
            href="https://apps.apple.com/app/id6755690506"
            icon="lightwallet"
            target="_blank"
            width="120"
            height="120"
          />
          <SwissKnifeCard
            title="Fortune Cookie VC"
            description="Get your fortune cookie Verifiable Credential! Scan the QR code with an OIDC4VCI-compatible wallet to receive a random fortune."
            href="swissknife/fortune-cookie"
            icon="fortune-cookie"
            width="120"
            height="106"
          />
          <SwissKnifeCard
            title="Cipher Desk"
            description="Encode and decode Caesar, Vigenere, Atbash, keyword, rail fence, A1Z26 and Morse in the browser, then break them with frequency analysis. Turn the wheel, watch the alphabet map, share a puzzle by link."
            href="swissknife/cipher-desk"
            icon="cipher-desk"
            width="120"
            height="120"
          />
          <SwissKnifeCard
            title="DID Resolver"
            description="This tool will allow you to fetch the DID document of the given a DID."
            href="swissknife/did-resolver"
            icon="fingerprint"
            width="120"
            height="120"
          />
          {/* qroxy, ENS Resolver and Crypto Ticker live on /swissknife. They
              were dropped from this page to keep it short; the section heading
              above links to the full set. */}
          <div id="contact">
            <h3 className="flex mt-8 mb-6 text-3xl font-bold tracking-tight text-black md:text-4xl dark:text-white">
              Contact me{' '}
            </h3>
            <div className="grid w-full grid-cols-1 gap-4 my-2 sm:grid-cols-2">
              <ContactInfo
                icon="linkedin"
                title="Linkedin"
                href="https://www.linkedin.com/in/mahirsenturk"
              />
              <ContactInfo
                icon="github"
                title="Github"
                href="https://github.com/mhrsntrk"
              />
            </div>
            <div className="grid w-full grid-cols-1 gap-4 my-2 mb-4 sm:grid-cols-2">
              <ContactInfo
                icon="twitter"
                title="Twitter"
                href="https://twitter.com/mhrsntrk"
              />
              <ContactInfo
                icon="telegram"
                title="Telegram"
                href="https://t.me/mhrsntrk"
              />
            </div>
            <div className="grid w-full grid-cols-1 gap-0 mb-6 sm:gap-4 sm:grid-cols-2">
              <ContactCard
                title="Meet me!"
                description="You can use this link to book a meeting with me at the time you choose."
                href="https://cal.com/mhrsntrk"
              />
              <ContactCard
                title="Drop me an email!"
                description="m@mhrsntrk.com"
                href="mailto:m@mhrsntrk.com?subject=Website Contact"
              />
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

// Shared by both return paths below so the homepage never loses its reports
// just because the CMS was unreachable.
function reportProps() {
  const all = getAllReports();
  return {
    reports: all.slice(0, HOME_REPORT_COUNT),
    totalReports: all.length
  };
}

export async function getStaticProps() {
  try {
    // During initial build, wait for Strapi to wake up
    // During ISR revalidation, use shorter timeouts (cached page served if fails)
    const isBuildTime = process.env.NEXT_PHASE === 'phase-production-build';
    // Derive the list and count from the same result so a separate failed
    // request cannot show zero posts beside a populated list.
    const allBlogPosts = await getAllPostsForBlog(isBuildTime);

    // The CMS helper returns an empty array on failure. Keep the stale page
    // during revalidation, or omit the unknown count in the build fallback.
    if (!allBlogPosts || allBlogPosts.length === 0) {
      throw new Error('Failed to fetch homepage posts');
    }

    return {
      props: {
        allPosts: allBlogPosts.slice(0, HOME_POST_COUNT),
        totalPosts: allBlogPosts.length,
        ...reportProps()
      },
      // Revalidate every hour, but serve cached page if revalidation fails
      // Longer interval reduces wake-up frequency for sleeping Strapi
      revalidate: 3600 // 1 hour
    };
  } catch (error) {
    console.warn('Failed to fetch blog posts:', error.message);

    // During build time, return empty arrays (we need to build the page)
    // During revalidation, throw error to keep stale cache
    const isBuildTime = process.env.NEXT_PHASE === 'phase-production-build';
    if (!isBuildTime) {
      // Re-throw error during revalidation so Next.js serves stale cached page
      throw error;
    }

    // Reports are local, so they still render even when Strapi is asleep.
    return {
      props: {
        allPosts: [],
        totalPosts: null,
        ...reportProps()
      },
      revalidate: 60
    };
  }
}
