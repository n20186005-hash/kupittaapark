import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { guides } from '@/lib/turku-routes';
import { buildAlternates, localizedUrl } from '@/lib/site';
import { places, nearbyMap, walkingMap } from '@/lib/nearby';
import Footer from '@/components/Footer';
import LanguageToggle from '@/components/LanguageToggle';

type Props = { params: Promise<{ locale: string }> };
const path = '/turku-route-map';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const { title, description } = guides[locale];
  const alternates = buildAlternates(locale, path);
  return { title, description, alternates, openGraph: { title, description, url: alternates.canonical, type: 'article' } };
}

const city = 'https://www.turku.fi/en/';
const garden = 'https://sites.utu.fi/kasvitieteellinen-puutarha/en/';
const planner = 'https://www.foli.fi/en';
const rink = city + 'places/kupittaa-multipurpose-court';
const beach = city + 'places/saaronniemi-beach';
const colours = ['#9d3922','#176039','#165790','#77388b','#885707'];
const stops = [
  ['luostarinmaki','old-great-square','turku-cathedral'],
  ['vartiovuori-park','kupittaa-spring','kupittaa-bird-pond'],
  ['fori-river-ferry','forum-marinum','turku-castle'],
  ['kupittaa-adventure-park','kupittaa-bird-pond','tekojaa'],
  ['turku-market-square','ruissalo-botanic-garden','saaronniemi-beach'],
];
const visit = ['60–90','15–25','10–15','25–35','10–15','15–25','10–20','60–90','20–30','45–60','10–20','30–45','15–25','60–90','40–60'];
const transfer = ['','10–20','5–10','','20–35','5–15','','15–25','10–20','','5–15','5–15','','20–35','15–30'];
const sources = [
  [['Luostarinmäki','https://luostarinmaki.fi/en/home-page/'],['Turun tuomiokirkko','https://turunseurakunnat.fi/en/turun-tuomiokirkko/renovation-of-turku-cathedral/']],
  [['Kupittaanpuisto',city+'outdoor-recreation-and-hiking/parks'],['Turku.fi',city+'bird-pond-kupittaanpuisto-park']],
  [['Föri',city+'node/8476'],['Forum Marinum','https://www.forum-marinum.fi/en/visit/'],['Turku.fi',city+'venture/construction-streets-port-area']],
  [['Färi',city+'childrens-culture-centre-fari/adventure-park'],['Turku.fi',rink]],
  [['Föli 28',planner],['Ruissalo',garden],['Saaronniemi',beach]],
];
const coordinates = [
  [[245,150],[249,101],[289,69]],
  [[284,145],[341,185],[384,172]],
  [[186,197],[126,227],[85,252]],
  [[60,367],[210,367],[357,367]],
  [[179,58],[87,158],[32,211]],
];

export default async function RouteMap({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const g = guides[locale];
  const [map,stay,walk,start,tips,faq,home,plan,pay,botanic,shore,field] = g.labels;
  const extra: Record<string,string[]> = {
    tekojaa: [field,'Kupittaan monitoimikenttä, Turku',localizedUrl(locale,'/topics/tekojaa')],
    'ruissalo-botanic-garden': [botanic,'Turun yliopiston kasvitieteellinen puutarha, Ruissalo, Turku',garden],
    'saaronniemi-beach': [shore,'Saaronniemen uimaranta, Turku',beach],
  };
  const rows = stops.map(row => row.map(slug => {
    const p = places.find(item => item.slug === slug);
    return p ? [p.text[locale][0],p.mapName,localizedUrl(locale,'/nearby/'+slug)] : extra[slug];
  }));
  const schema = {'@context':'https://schema.org','@type':'FAQPage', mainEntity:g.faq.map(([name,text]) =>
    ({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))};
  return <>
    <main className="mx-auto max-w-3xl px-4 sm:px-8 pb-16 leading-relaxed [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_a:focus-visible]:outline-2">
      <nav className="flex items-center justify-between gap-3 py-8">
        <a href={localizedUrl(locale,'/')}>← {home}</a><LanguageToggle />
      </nav>
      <h1 className="font-display text-4xl font-semibold mb-4">{g.heading}</h1>
      <p>{g.intro}</p>
      <figure className="my-6">
        <svg role="img" aria-labelledby="atlas-title atlas-desc" width="420" height="404" viewBox="0 0 420 404" className="w-full h-auto rounded-2xl">
          <title id="atlas-title">{g.heading}</title>
          <desc id="atlas-desc">{rows.map((r,i)=>g.routes[i].title+' · '+r.map(p=>p[0]).join(' → ')).join('. ')}</desc>
          <rect width="420" height="404" fill="#fff8e7"/>
          <path d="M0 130Q65 90 132 223T220 307H0Z" fill="#abd7df"/>
          <path d="M330 0Q255 45 217 109T178 191Q150 251 87 285" stroke="#abd7df" strokeWidth="14" fill="none"/>
          <path d="M6 234Q4 175 104 133L114 168Q78 211 6 234M260 147Q300 98 415 160L401 225Q292 230 260 147" fill="#cde2b7"/>
          <rect x="12" y="309" width="396" height="84" rx="15" fill="#e4edcf"/>
          <g fill="#35483f" fontSize="15" fontWeight="600">
            <text x="20" y="30">Turku · Åbo</text><text x="21" y="128">Ruissalo</text>
            <text x="136" y="158" transform="rotate(-50 136 158)">Aurajoki</text>
            <text x="296" y="224">Kupittaa</text><text x="25" y="333">4 · Kupittaa</text>
            <text x="377" y="33">↑ N</text><text x="120" y="83">28</text>
          </g>
          <g stroke="#605b44" strokeWidth="2" fill="#edcb8d" strokeLinejoin="round">
            <path d="M309 86V52L316 27L323 52V65H344L354 76V86ZM39 268V240H47V248H56V240H64V268Z"/>
            <path d="M210 241H261L251 252H219ZM232 235V210L252 235Z" fill="#fff"/>
          </g>
          {coordinates.map((line,i)=><g key={i} fill={colours[i]}>
            <polyline points={line.map(p=>p.join(',')).join(' ')} fill="none" stroke={colours[i]} strokeWidth="4" strokeDasharray="6 5"/>
            {line.map(([x,y],j)=><g key={j} transform={`translate(${x} ${y})`}>
              <circle r="15" stroke="white" strokeWidth="2"/>
              <text textAnchor="middle" y="4" fontSize="12" fontWeight="700" fill="white">{i+1}.{j+1}</text>
            </g>)}
          </g>)}
        </svg>
        <figcaption className="text-sm mt-2">{g.caption}</figcaption>
      </figure>
      <nav className="grid gap-2">
        {g.routes.map((r,i)=><a className="py-2" key={i} href={'#route-'+i}>
          <span className="inline-block rounded-full text-white text-center w-7 mr-2" style={{background:colours[i]}}>{i+1}</span>
          {r.title} · {r.time}
        </a>)}
      </nav>
      {g.routes.map((r,i)=><section key={i} id={'route-'+i} className="mt-10 pt-5 border-t-4" style={{borderColor:colours[i]}}>
        <h2 className="font-display text-2xl font-semibold mb-3">{i+1}. {r.title} · {r.time}</h2>
        <p>{r.note}</p>
        <ol>{rows[i].map(([name,location,url],j)=>{
          const k=i*3+j;
          return <li key={j} className="my-4 p-4 rounded-xl" style={{background:'var(--bg-secondary)'}}>
            <h3 className="font-semibold">{i+1}.{j+1} <a href={url}>{name}</a></h3>
            <p className="text-sm my-2">{j ? (i===4?'Föli 28':walk)+' '+transfer[k]+' min' : start} · {stay} {visit[k]} min · <a href={j && i!==4 ? walkingMap(i===2 && j===1 ? "Wechterinkuja, Turku" : rows[i][j-1][1],location) : nearbyMap(i===2 && j===0 ? 'Föri, Tervahovinkatu, Turku' : location)}>{map}</a></p>
            <p>{r.stops[j]}</p>
          </li>;
        })}</ol>
        <div className="flex flex-wrap gap-4">{sources[i].map(([label,url])=><a key={url} href={url}>{label}</a>)}</div>
        {i===0 && <aside className="mt-6 p-4 rounded-xl" style={{background:'var(--bg-secondary)'}}>
          <p>{g.tour[0]}</p>
          <a href={'https://www.viator.com/en-GB/tours/Turku/Experience-Turku-with-a-local-guide/d50907-132193P1?pid=P00339361&mcid=42383&medium=link&campaign=kupittaapark-com'}
            rel="sponsored noopener" className="my-3 flex w-full min-h-[64px] px-3 py-3 items-center justify-center text-center rounded-xl font-bold focus-visible:outline-offset-4"
            style={{backgroundColor:'#074537',color:'#fff',minHeight:64}}>
            {g.tour[1]}
          </a>
          <p className="text-sm">{g.tour[2]} <a href="https://www.viator.com/support/privacyPolicy">{g.tour[3]}</a></p>
        </aside>}
      </section>)}
      <h2 className="mt-10 mb-3 text-2xl font-semibold">{tips}</h2>
      <p>{g.tips}</p>
      <p className="mt-3"><a href={planner}>{plan}</a> · <a href="https://www.foli.fi/en/tickets/contactless-payment">{pay}</a></p>
      <h2 className="mt-10 text-2xl font-semibold">{faq}</h2>
      {g.faq.map(([q,a],i)=><div className="mt-5" key={q}>
        <h3 className="font-semibold">{q}</h3><p>{a}</p>
        {i===1 && <p><a href="https://www.turku.fi/ajankohtaista/kupittaan-luistelumadon-korjauksen-valmistuminen-siirtyy">Luistelumato</a> · <a href={rink}>{field}</a></p>}
      </div>)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
    </main>
    <Footer />
  </>;
}
