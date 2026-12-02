import type { Metadata } from "next";
import "./article.css";

const path = "/case-studies/private-label-feminine-wipes";
const canonical = "https://www.twowellwipes.com" + path;
const photos = "/assets/case-studies/feminine-wipes/";
const cover = photos + "finished-pack.webp";
const title = "10-Count Private Label Feminine Wipes | Twowell Case Study";
const headline = "How we packaged 10-count private label feminine wipes";
const description = "See two wrapper layouts, a peel-back label and real production photos from a 10-count feminine wipes project. Learn what to specify when requesting a sample.";
const published = "2026-12-02";
const author = { "@type": "Organization", name: "Twowell", url: "https://www.twowellwipes.com" };

export const metadata: Metadata = {
  title, description,
  alternates: { canonical },
  openGraph: { type: "article", url: canonical, title, description, publishedTime: published, images: [{ url: cover, width: 900, height: 1200, alt: "Finished 10-count feminine wipes soft pack with a peel-back label" }] },
  twitter: { card: "summary_large_image", title, description, images: [cover] },
};

const articleSchema = {
  "@context": "https://schema.org", "@type": "Article",
  headline, description, mainEntityOfPage: canonical, datePublished: published,
  image: ["https://www.twowellwipes.com" + cover], author, publisher: author, inLanguage: "en",
};

export default function FeminineWipesCaseStudy() {
  return (
    <div className="tw-case">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <header className="case-header"><div className="case-wrap">
        <a href="/" aria-label="Twowell home"><img className="case-logo" src="/assets/brand/twowell-logo-transparent.png" width="1162" height="864" alt="Twowell" /></a>
        <a className="case-nav" href="/#products">Wet wipes products</a><a className="case-action" href="/#contact">Request a quote</a>
      </div></header>
      <main>
        <article>
          <header className="case-hero"><div className="case-wrap case-hero-grid">
            <div className="case-opening">
              <p className="case-kicker">Packaging case study</p>
              <h1>How we packaged <span>10-count</span> private label feminine wipes</h1>
              <p className="case-deck">Where does the peel-back label go when the front of a travel pack gets 10 mm narrower? Two wrapper drawings for the same ten wipes show the trade-off. Follow the white pull tab and magenta ribbon from the artwork to the physical sample and the finished packs.</p>
              <p className="case-byline">Twowell <span aria-hidden="true">·</span> <time dateTime={published}>2 December 2026</time></p>
            </div>
            <figure className="case-cover"><img src={cover} width="900" height="1200" alt="Finished mint-green soft pack with a white peel-back label, a 10-wipe count and a disposal mark above the bottom seal." fetchPriority="high" /><figcaption>Finished production pack · 10 wipes</figcaption></figure>
          </div></header>
          <div className="case-wrap case-body">
            <aside className="case-contents" aria-label="In this case study"><b>In this case study</b>
              <a href="#artwork">Wrapper dimensions</a><a href="#sample">The physical sample</a><a href="#production">Packing the cartons</a><a href="#quote">Request a sample quote</a>
            </aside>
            <div className="case-story">
              <section id="artwork">
                <h2>Two wrapper widths for the same 10-count pack</h2>
                <p>Both drawings show a mint wrapper with a magenta ribbon, but they give the artwork different amounts of space. One lays the film out at 205 × 150 mm, with a 90 mm front panel. The other keeps the 150 mm length and reduces the width to 180 mm, leaving an 80 mm front panel.</p>
                <table><caption>Measurements marked on the packaging drawings</caption><thead><tr><th scope="col">Flat film layout</th><th scope="col">Front panel</th><th scope="col">Side panels</th></tr></thead><tbody>
                  <tr><th scope="row">205 × 150 mm</th><td>90 mm wide</td><td>45 mm each</td></tr>
                  <tr><th scope="row">180 × 150 mm</th><td>80 mm wide</td><td>40 mm each</td></tr>
                </tbody></table>
                <p>The wider drawing also specifies a <strong>42 × 84 mm peel-back label</strong>. Center a 42 mm label on a 90 mm panel and you have 24 mm on either side. On an 80 mm panel, that margin drops to 19 mm. Those five millimetres on each side are where the floral illustration and ribbon have to fit.</p>
                <figure className="case-art"><div className="case-proofs">
                  <img src={photos + "label-detail.webp"} width="440" height="853" loading="lazy" alt="Label detail from the wider drawing with dimensions of 42 mm across and 84 mm high." />
                  <img src={photos + "front-panel.webp"} width="440" height="867" loading="lazy" alt="Front of the narrower wrapper drawing showing the white label centered within the 80 mm panel." />
                </div><figcaption>Left, the label detail from the 205 mm layout. Right, the front panel from the 180 mm layout.</figcaption></figure>
                <p>If you request a similar pack, specify the unfolded wipe size separately. The figures in the table describe the flat packaging film. To set a shelf or travel-kit size limit, give the supplier the maximum length, width and thickness of the <em>filled pack</em> as well.</p>
              </section>
              <section id="sample">
                <h2>What to check on a peel-back sample</h2>
                <p>On the pre-production sample, the “10” count sits near the bottom of the white label. The rounded lifting tab extends below it, with the disposal mark printed on the film underneath. A flat proof shows their alignment. Holding the pack lets a buyer check how those details work together when someone takes out a wipe.</p>
                <figure className="case-photo-row"><img src={photos + "sample-front.webp"} width="720" height="960" loading="lazy" alt="Physical pre-production sample showing the rounded label tab, 10-wipe count and disposal symbol." /><div>
                  <h3>Try the sample in this order</h3>
                  <ol><li>Find the tab with the pack in one hand. Can you lift it without catching the sealed end?</li>
                  <li>Pull out a wipe, press the label down and look for an exposed corner of the opening.</li>
                  <li>Repeat near the end of the pack. As the stack gets thinner, check that the label still lies flat and the count and disposal mark remain legible.</li></ol>
                </div><figcaption>Pre-production sample with printed guide lines visible near the edges.</figcaption></figure>
              </section>
              <section id="production">
                <h2>From one sample to a carton of finished packs</h2>
                <p>The production photo at the top shows the crimped end seals on the finished wrapper. In the carton below, the same white label and magenta ribbon are visible across rows of packs. For a repeat order, keep both views with the approved film drawing and a physical sample so the packing team can match the individual unit and its carton arrangement.</p>
                <figure className="case-photo-row"><img src={photos + "carton.webp"} width="720" height="960" loading="lazy" alt="Open shipping carton with rows of finished mint and magenta feminine wipe packs." /><div>
                  <h3>Quote in retail packs</h3>
                  <p>For example, an inquiry for 10,000 wipes in this 10-count format means 1,000 retail packs. An inquiry for 10,000 <em>packs</em> means 100,000 wipes. Put the unit next to the quantity on the brief.</p>
                  <p>For a freight estimate, ask for the packs per carton, outer carton dimensions and gross weight for your order.</p>
                </div><figcaption>Finished soft packs arranged in an open shipping carton.</figcaption></figure>
              </section>
              <section id="quote" className="case-rfq">
                <h2>Request a private label feminine wipes sample</h2>
                <p>Tell Twowell your destination market, first order quantity in packs, wipes per pack and unfolded wipe size. If the pack must fit a particular pouch or shelf, include those dimensions. An existing label drawing or reference photo will help us assess the fit and quote the packaging MOQ and sample lead time.</p>
                <a className="case-action" href="/#contact">Request a sample quote</a><a className="case-text-link" href="/#customization">Explore wipe customization</a>
              </section>
            </div>
          </div>
        </article>
      </main>
      <footer className="case-footer"><div className="case-wrap"><a href="/">Twowell</a><span>Haining Twowell Daily Commodity Co., Ltd.</span><a href="mailto:allen@twowell.net">allen@twowell.net</a></div></footer>
    </div>
  );
}
