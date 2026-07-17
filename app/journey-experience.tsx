"use client";

import { useMemo, useState } from "react";

type Confidence = "documented" | "supported" | "question";

type Stop = {
  id: string;
  place: string;
  years: string;
  eyebrow: string;
  title: string;
  story: string;
  people: string;
  evidence: string;
  confidence: Confidence;
  longitude: number;
  latitude: number;
};

const stops: Stop[] = [
  {
    id: "birmingham",
    place: "Birmingham",
    years: "c. 1835–1844",
    eyebrow: "Origins in iron",
    title: "A family shaped by the metal trade",
    story:
      "The earliest clear chapter begins with William Fox, born in Birmingham around 1795. By 1851 he was an iron merchant near Birkenhead. A Birmingham wire-working partnership offers a tantalising possible origin—but its William Fox is not yet securely identified.",
    people: "William Fox",
    evidence:
      "The 1851 census establishes William’s Birmingham birth and iron trade. The Speedwell Mill connection remains a research hypothesis.",
    confidence: "question",
    longitude: -1.9,
    latitude: 52.48,
  },
  {
    id: "scarborough",
    place: "Scarborough",
    years: "c. 1842–1863",
    eyebrow: "Helen’s beginnings",
    title: "The merchant’s daughter from the Yorkshire coast",
    story:
      "Helen Smith was born in Scarborough, the daughter of Thomas Smith, a merchant. Two census returns support the family’s Scarborough story. In 1863 she married Lawrence Busby Fox at Birkenhead.",
    people: "Helen Smith · Thomas Smith",
    evidence:
      "The 1863 marriage register names Thomas Smith. The 1871 and 1881 censuses independently record Scarborough as Helen’s birthplace.",
    confidence: "documented",
    longitude: -0.4,
    latitude: 54.28,
  },
  {
    id: "birkenhead",
    place: "Birkenhead",
    years: "1840s–1919",
    eyebrow: "The family centre",
    title: "Iron merchants beside the Mersey",
    story:
      "William moved his Birmingham-born household to the Birkenhead area around 1840–44. His son Lawrence Busby entered the same iron trade and, with Helen, raised the large household from which the Manila and Chicago branches emerged.",
    people: "William Fox · Lawrence Busby Fox · Helen Smith · Charles · Hubert",
    evidence:
      "The 1851 and 1861 censuses establish the migration and father-to-son occupation. Later returns trace the growing Tranmere and Claughton household.",
    confidence: "documented",
    longitude: -3.01,
    latitude: 53.39,
  },
  {
    id: "manila",
    place: "Manila",
    years: "1903–1945",
    eyebrow: "Commerce and family",
    title: "Hubert and Natividad build a life in Manila",
    story:
      "Hubert Thornton Fox married Natividad M. Perez Gomez in Manila in 1903. He rose within Smith, Bell & Co. and entered Manila’s commercial society. A 1936 diary preserves his confidence that the Philippines would remain exceptionally safe for investment.",
    people: "Hubert Thornton Fox · Natividad M. Perez Gomez Fox",
    evidence:
      "A Manila register, passenger record, Philippine Supreme Court judgment, trade journal and Francis Burton Harrison’s diary illuminate the couple’s life.",
    confidence: "documented",
    longitude: 120.98,
    latitude: 14.6,
  },
  {
    id: "vancouver",
    place: "Vancouver",
    years: "1916",
    eyebrow: "Across the Pacific",
    title: "A Manila child travels toward the British stage",
    story:
      "Five-year-old William H. Fox crossed the Pacific aboard the Empress of Russia with Hubert, Nattie and Marjorie. The Manila-born child later became actor and soldier William Hubert Fox.",
    people: "William Hubert Fox · Hubert · Natividad · Marjorie",
    evidence:
      "The original passenger manifest places the household together. It strongly supports the relationship but does not explicitly label William as Hubert’s son.",
    confidence: "supported",
    longitude: -123.12,
    latitude: 49.28,
  },
  {
    id: "legaspi",
    place: "Legaspi",
    years: "1937–1947",
    eyebrow: "Beneath Mayon",
    title: "Ren and Kay in the world of hemp and copra",
    story:
      "Lawrence ‘Ren’ Fox managed an English export-import business in the Albay Gulf world of hemp, copra, bamboo piers and international shipping. Kay remembered their San Roque home, sailing, tennis and Ren climbing Mayon.",
    people: "Lawrence ‘Ren’ Fox · Kathleen ‘Kay’ McGowan Fox",
    evidence:
      "Kay’s memoir supplies the lived detail. A 1947 court case places a Lawrence Fox back in the Legaspi copra trade, a strong but not conclusive identification.",
    confidence: "supported",
    longitude: 123.74,
    latitude: 13.14,
  },
  {
    id: "vito-cruz",
    place: "Vito Cruz, Manila",
    years: "12 February 1945",
    eyebrow: "The world destroyed",
    title: "The house on Vito Cruz",
    story:
      "During the Battle of Manila, Hubert and Natividad were among the civilians killed at the Perez Rubio residence. Survivor testimony describes the house being set alight and people escaping under gunfire and bayonets.",
    people: "Hubert Thornton Fox · Natividad Fox · the Perez Rubio household",
    evidence:
      "Yamashita trial testimony and admitted Exhibit 168 identify Mr and Mrs H. T. Fox among the bodies buried. Their individual causes of death cannot be assigned.",
    confidence: "documented",
    longitude: 120.99,
    latitude: 14.56,
  },
  {
    id: "isle-of-man",
    place: "Isle of Man",
    years: "1929–1956",
    eyebrow: "A second life",
    title: "Charles and Kathleen’s Manx chapter",
    story:
      "After a 1919 journey toward Chicago and the breakdown of his first marriage, Charles built a later life on the Isle of Man. Kathleen Graham Elliot was not merely his second wife: she was a Manx women’s golf champion and championship organiser.",
    people: "Charles Burleigh Fox · Kathleen Graham Elliot Fox",
    evidence:
      "Passenger, court-catalogue, obituary, probate and contemporary newspaper records establish the outline. The reasons behind Charles’s American journey remain unknown.",
    confidence: "supported",
    longitude: -4.48,
    latitude: 54.15,
  },
];

const confidenceLabels: Record<Confidence, string> = {
  documented: "Documented",
  supported: "Strongly supported",
  question: "Open question",
};

function mapPosition(stop: Stop) {
  return {
    left: `${((stop.longitude + 180) / 360) * 100}%`,
    top: `${((90 - stop.latitude) / 180) * 100}%`,
  };
}

export function JourneyExperience() {
  const [activeId, setActiveId] = useState(stops[0].id);
  const [showEvidence, setShowEvidence] = useState(false);
  const activeIndex = stops.findIndex((stop) => stop.id === activeId);
  const active = stops[activeIndex];

  const completedIds = useMemo(
    () => new Set(stops.slice(0, activeIndex + 1).map((stop) => stop.id)),
    [activeIndex],
  );

  function move(direction: number) {
    const next = (activeIndex + direction + stops.length) % stops.length;
    setActiveId(stops[next].id);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#journey" aria-label="The Fox Family Journey home">
          <span className="brand-mark">F</span>
          <span>The Fox Family Journey</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#journey">Journey</a>
          <a href="#line">Family line</a>
          <a href="#stories">Stories</a>
          <button
            className={showEvidence ? "evidence-toggle active" : "evidence-toggle"}
            type="button"
            onClick={() => setShowEvidence((current) => !current)}
            aria-pressed={showEvidence}
          >
            Evidence {showEvidence ? "on" : "off"}
          </button>
        </nav>
      </header>

      <section className="hero" id="journey">
        <div className="hero-copy">
          <p className="kicker">An evidence-led family history</p>
          <h1>From iron and the Mersey to Manila and the Pacific</h1>
          <p className="hero-intro">
            Follow one family through commerce, migration, theatre, war and reinvention—from the earliest documented Fox merchants to Lawrence “Ren” Fox.
          </p>
          <div className="hero-actions">
            <button type="button" className="primary-action" onClick={() => setActiveId("birmingham")}>
              Begin the journey <span aria-hidden="true">→</span>
            </button>
            <a href="#stories">Browse the major stories</a>
          </div>
        </div>
        <div className="hero-note">
          <span>1835</span>
          <div></div>
          <span>1956</span>
          <p>Four generations · three continents · one developing history</p>
        </div>
      </section>

      <section className="journey-layout" aria-label="Interactive family journey">
        <div className="map-shell">
          <div className="map-toolbar">
            <div>
              <span>Chapter {activeIndex + 1} of {stops.length}</span>
              <strong>{active.years}</strong>
            </div>
            <p>Choose a place or follow the journey</p>
          </div>
          <div className="world-map" role="img" aria-label="World map showing Fox family story locations">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/ad/NED_worldmap_110m.svg"
              alt=""
            />
            {stops.map((stop, index) => (
              <button
                key={stop.id}
                type="button"
                className={`map-pin ${stop.confidence} ${active.id === stop.id ? "selected" : ""} ${completedIds.has(stop.id) ? "visited" : ""}`}
                style={mapPosition(stop)}
                onClick={() => setActiveId(stop.id)}
                aria-label={`${stop.place}, ${stop.years}: ${stop.title}`}
              >
                <span>{index + 1}</span>
                <b>{stop.place}</b>
              </button>
            ))}
          </div>
          <div className="map-legend" aria-label="Evidence confidence legend">
            <span><i className="dot documented"></i> documented</span>
            <span><i className="dot supported"></i> strongly supported</span>
            <span><i className="dot question"></i> open question</span>
          </div>
        </div>

        <article className="story-panel" aria-live="polite">
          <div className="story-heading">
            <div>
              <p className="kicker">{active.eyebrow}</p>
              <h2>{active.title}</h2>
            </div>
            <span className={`confidence ${active.confidence}`}>{confidenceLabels[active.confidence]}</span>
          </div>
          <p className="place-line">{active.place} · {active.years}</p>
          <p className="story-text">{active.story}</p>
          <div className="people-block">
            <span>People in this chapter</span>
            <strong>{active.people}</strong>
          </div>
          {showEvidence && (
            <div className="evidence-drawer">
              <span>How we know</span>
              <p>{active.evidence}</p>
            </div>
          )}
          <div className="story-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous chapter">← Previous</button>
            <div className="progress-dots" aria-hidden="true">
              {stops.map((stop) => <i key={stop.id} className={stop.id === active.id ? "active" : ""}></i>)}
            </div>
            <button type="button" onClick={() => move(1)}>Next →</button>
          </div>
        </article>
      </section>

      <section className="family-line" id="line">
        <div className="section-heading">
          <p className="kicker">The line through the story</p>
          <h2>A merchant family becomes a global family</h2>
        </div>
        <div className="lineage">
          <div><span>Generation I</span><strong>William Fox</strong><p>Birmingham-born iron merchant</p></div>
          <b aria-hidden="true">→</b>
          <div><span>Generation II</span><strong>Lawrence Busby Fox</strong><p>Iron merchant, married Helen Smith</p></div>
          <b aria-hidden="true">→</b>
          <div><span>Generation III</span><strong>Charles and Hubert</strong><p>Banking, Manila and Smith, Bell</p></div>
          <b aria-hidden="true">→</b>
          <div><span>Generation IV</span><strong>Lawrence “Ren” Fox</strong><p>Philippine trade, war and survival</p></div>
        </div>
      </section>

      <section className="featured-stories" id="stories">
        <div className="section-heading">
          <p className="kicker">Stories that open from the map</p>
          <h2>Lives larger than a family tree</h2>
        </div>
        <div className="story-grid">
          <button type="button" onClick={() => { setActiveId("birkenhead"); location.hash = "journey"; }}>
            <span>01 · 1835–1895</span>
            <h3>Iron, the Mersey and the Wider World</h3>
            <p>A Birmingham merchant household moves toward the shipping economy of Birkenhead—and begins to disperse.</p>
            <b>Explore this route →</b>
          </button>
          <button type="button" onClick={() => { setActiveId("vito-cruz"); location.hash = "journey"; }}>
            <span>02 · 1903–1945</span>
            <h3>The House on Vito Cruz</h3>
            <p>Hubert and Natividad’s Manila life, reconstructed through commercial records, diaries and war-crimes evidence.</p>
            <b>Enter the story →</b>
          </button>
          <button type="button" onClick={() => { setActiveId("isle-of-man"); location.hash = "journey"; }}>
            <span>03 · 1919–1956</span>
            <h3>A Passage Out and a Manx Second Life</h3>
            <p>Charles’s uncertain American departure, marriage breakdown and later life with champion golfer Kathleen Elliot.</p>
            <b>Follow the chapter →</b>
          </button>
        </div>
      </section>

      <section className="research-note">
        <p className="kicker">History in progress</p>
        <h2>The gaps are part of the story.</h2>
        <p>
          Solid evidence, strong inferences and unresolved questions are deliberately kept distinct. The public journey ends with Lawrence and Kay; their children and all later descendants remain private.
        </p>
        <button type="button" onClick={() => setShowEvidence(true)}>Turn on the evidence layer</button>
      </section>

      <footer>
        <div>
          <strong>The Fox Family Journey</strong>
          <p>A developing, evidence-led family history.</p>
        </div>
        <p>
          Base map derived from <a href="https://commons.wikimedia.org/wiki/File:NED_worldmap_110m.svg">Natural Earth data</a>, public domain.
        </p>
      </footer>
    </main>
  );
}
