
// ---- Config ----
const PLAYLIST = 'https://iptv-org.github.io/iptv/index.m3u';
const CATEGORY_PLAYLIST = 'https://iptv-org.github.io/iptv/index.category.m3u';
const AREA_PLAYLIST = 'https://iptv-org.github.io/iptv/index.country.m3u';
const FREE_TV_PLAYLIST = 'https://raw.githubusercontent.com/freecasthub/public-iptv/main/playlist.m3u';
// Official JMB MEDIA Cloudflare Worker. Direct streams are always tried first.
const PROXY = 'https://jmb-media-proxy.jobinmathewbiju.workers.dev/?url=';
const LANG_PLAYLIST = 'https://iptv-org.github.io/iptv/index.language.m3u';
const PAGE = 72;
const BASE_TITLE = document.title;
const SKEL = '<div><div class="aspect-video rounded-xl shimmer"></div><div class="h-3 w-4/5 mt-3 rounded shimmer"></div><div class="h-3 w-2/5 mt-2 rounded shimmer"></div></div>';
const $ = id => document.getElementById(id);
const url = x => location.protocol === 'https:' ? x.replace(/^http:/, 'https:') : x; // try https on secure pages
const viaProxy = x => { const p = proxyList()[0]; return p ? p.wrap(x) : url(x); };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const P = {
  play:'<polygon points="6 3 20 12 6 21" fill="currentColor"/>',
  pause:'<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>',
  volume:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  mute:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19"/><path d="M22 9l-6 6M16 9l6 6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  pip:'<rect x="2" y="4" width="20" height="16" rx="2"/><rect x="12" y="11" width="8" height="6" rx="1" fill="currentColor"/>',
  mini:'<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>',
  fs:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
  fsExit:'<path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"/>',
  expand:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  close:'<path d="M18 6 6 18M6 6l12 12"/>',
  back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',
  audio:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>',
  download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  back10:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',
  fwd10:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/><text x="12" y="15.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">10</text>',
  external:'<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  radio:'<circle cx="12" cy="12" r="2"/><path d="M4.9 19.1a10 10 0 0 1 0-14.2M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M19.1 4.9a10 10 0 0 1 0 14.2"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  shuffle:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  up:'<path d="m18 15-6-6-6 6"/>',
  aspect:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h3M7 9v3M17 15h-3M17 15v-3"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  check:'<path d="M20 6 9 17l-5-5"/>'
};
document.addEventListener('load', event => {
  const image = event.target;
  if (image instanceof HTMLImageElement && image.hasAttribute('data-img-fade')) image.classList.add('ld');
}, true);
document.addEventListener('error', event => {
  const image = event.target;
  if (image instanceof HTMLImageElement && image.hasAttribute('data-img-remove')) image.remove();
}, true);
const ic = (n, s = 18) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const setIcon = (el, n, s) => el.innerHTML = ic(n, s);
function re(el, c) { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); } // restart CSS animation
const spin = on => $('spin').classList.toggle('hidden', !on);

let channels = [], filtered = [], shown = 0, cur = null, hls = null, mode = 'none';
let directorySources = 'IPTV-org';
const v = $('v'), stage = $('stage');
let hlsLoaderPromise = null;
function ensureHls() {
  if (window.Hls) return Promise.resolve(window.Hls);
  if (hlsLoaderPromise) return hlsLoaderPromise;
  hlsLoaderPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.13/hls.min.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.onload = () => window.Hls ? resolve(window.Hls) : reject(new Error('HLS library did not initialize'));
    script.onerror = () => reject(new Error('HLS library could not be downloaded'));
    document.head.appendChild(script);
  }).catch(error => { hlsLoaderPromise = null; throw error; });
  return hlsLoaderPromise;
}

// ---- Playlist ----
function attr(s, k) { const m = s.match(new RegExp(k + '="([^"]*)"')); return m ? m[1].trim() : ''; }
const REGION_NAMES = (() => { try { return new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) { return null; } })();
function regionLabel(code) {
  const value = String(code || '').trim().toUpperCase();
  if (!value) return '';
  try { return REGION_NAMES ? REGION_NAMES.of(value) : value; } catch (e) { return value; }
}
function parseM3U(text) {
  const out = []; let info = null;
  for (const raw of text.split(/\r?\n/)) {
    const l = raw.trim();
    if (l.startsWith('#EXTINF')) {
      const comma = l.lastIndexOf(',');
      const title = comma >= 0 ? l.slice(comma + 1).trim() : '';
      const countryCodes = attr(l, 'tvg-country').split(/[;,]/).map(s => s.trim()).filter(Boolean);
      const areas = countryCodes.map(regionLabel).filter(Boolean);
      const rawCats = attr(l, 'group-title').split(';').map(s => s.trim()).filter(Boolean);
      const cats = rawCats.filter(cat => !areas.some(area => area.toLowerCase() === cat.toLowerCase()));
      const langs = attr(l, 'tvg-language').split(/[;,]/).map(s => s.trim()).filter(Boolean);
      info = {
        name: title || attr(l, 'tvg-name') || 'Unknown',
        logo: attr(l, 'tvg-logo'), tvg: attr(l, 'tvg-id'), langs, areas,
        cats: cats.length ? cats : ['General'],
        sourceFlags: { sd: /Ⓢ/u.test(title), geo: /Ⓖ/u.test(title), youtube: /Ⓨ/u.test(title) }
      };
    } else if (info && l && !l.startsWith('#')) {
      if (/^https?:\/\//i.test(l)) {
        info.url = l;
        if (/youtube\.com|youtu\.be/i.test(l)) info.sourceFlags.youtube = true;
        out.push(info);
      }
      info = null;
    }
  }
  return out;
}
function cleanChannelName(name) {
  return String(name || '').replace(/\s*[ⓈⒼⓎ]+\s*$/u, '').replace(/^\s*[|:;!]+\s*/, '').replace(/\s+/g, ' ').trim();
}
// Kerala broadcasters share the same directory grid as every other channel.
const LOCAL_BROADCASTS = [
 {id:"asianet",name:"Asianet",mark:"A",kind:"ENTERTAINMENT",desc:"Malayalam serials, reality shows and entertainment.",aliases:["asianet","asianet tv"],url:"https://www.jiohotstar.com/",color:"#75ddd0"},
 {id:"kairali",name:"Kairali TV",mark:"K",kind:"ENTERTAINMENT",desc:"Malayalam entertainment from Kairali.",aliases:["kairali tv","kairali"],url:"https://kairalitv.in/",color:"#ed8ca8"},
 {id:"24news",name:"24 News Kerala",mark:"24",kind:"NEWS · LIVE",desc:"Twenty Four, the Malayalam news channel from Kerala.",aliases:["24 news","24 onlive","twenty four","twentyfour"],url:"https://www.youtube.com/@24onlive/live",color:"#ff8b72"},
 {id:"surya",name:"Surya TV",mark:"S",kind:"ENTERTAINMENT",desc:"Malayalam entertainment from the Sun Network.",aliases:["surya tv","surya"],url:"https://www.sunnxt.com/",color:"#f0b25e"},
 {id:"asianet-news",name:"Asianet News",mark:"AN",kind:"NEWS · LIVE",desc:"Malayalam news and breaking coverage.",aliases:["asianet news"],url:"https://www.youtube.com/@asianetnews/live",color:"#62bde8"},
 {id:"kairali-news",name:"Kairali News",mark:"KN",kind:"NEWS",desc:"News and current affairs from Kairali.",aliases:["kairali news"],url:"https://www.youtube.com/@kairalinews/live",color:"#d18bf0"},
 {id:"manorama-news",name:"Manorama News",mark:"MN",kind:"NEWS · LIVE",desc:"Kerala, India and world news coverage.",aliases:["manorama news"],url:"https://www.youtube.com/@manoramanews/live",color:"#f3a46f"},
 {id:"mathrubhumi-news",name:"Mathrubhumi News",mark:"M",kind:"NEWS · LIVE",desc:"Malayalam news and Kerala updates.",aliases:["mathrubhumi news"],url:"https://www.youtube.com/@TVMathrubhumi/live",color:"#77cba5"},
 {id:"news18-kerala",name:"News18 Kerala",mark:"18",kind:"NEWS",desc:"Malayalam news from News18 Kerala.",aliases:["news18 kerala","news 18 kerala"],url:"https://www.youtube.com/@News18Kerala/live",color:"#f07883"},
 {id:"reporter",name:"Reporter TV",mark:"R",kind:"NEWS",desc:"REPORTER LIVE Malayalam news.",aliases:["reporter tv","reporter live"],url:"https://www.youtube.com/@reporterlive/live",color:"#82a6f5"},
 {id:"mediaone",name:"MediaOne",mark:"M1",kind:"NEWS",desc:"MediaOne Malayalam news and analysis.",aliases:["media one","mediaone"],url:"https://www.youtube.com/@MediaoneTVLive/live",color:"#71c9d0"},
 {id:"janam",name:"Janam TV",mark:"J",kind:"NEWS",desc:"Janam TV live news and current affairs.",aliases:["janam tv","janam"],url:"https://janamtv.com/live/",color:"#df9b67"},
 {id:"jaihind",name:"Jaihind News",mark:"JH",kind:"NEWS · LIVE",desc:"Jaihind's Malayalam news stream.",aliases:["jaihind tv","jaihind news","jai hind"],url:"https://jaihindtv.in/live-tv",color:"#7cb6e8"},
 {id:"kaumudy",name:"Kaumudy TV",mark:"K",kind:"NEWS · LIVE",desc:"Kaumudy Malayalam news and current affairs.",aliases:["kaumudy tv","kaumudy"],url:"https://kaumudy.com/",color:"#7dc5b2"},
 {id:"dd-malayalam",name:"DD Malayalam",mark:"DD",kind:"PUBLIC SERVICE",desc:"Doordarshan's Malayalam regional channel.",aliases:["dd malayalam","doordarshan malayalam"],url:"https://prasarbharati.gov.in/en/live-tv/",color:"#82a5f1"},
 {id:"amrita",name:"Amrita TV",mark:"A",kind:"ENTERTAINMENT",desc:"Malayalam entertainment, news and culture.",aliases:["amrita tv","amrita television"],url:"https://www.youtube.com/@AmritaTelevision/live",color:"#c49bf2"},
 {id:"flowers",name:"Flowers TV",mark:"F",kind:"ENTERTAINMENT",desc:"Malayalam shows, serials and reality programmes.",aliases:["flowers tv","flowers"],url:"https://www.flowerstv.in/",color:"#ef8bb2"},
 {id:"mazhavil",name:"Mazhavil Manorama",mark:"MM",kind:"ENTERTAINMENT",desc:"Malayalam fiction, reality shows and entertainment.",aliases:["mazhavil manorama","mazhavil"],url:"https://www.mazhavilmanorama.com/",color:"#80b6f1"},
 {id:"zee-keralam",name:"Zee Keralam",mark:"Z",kind:"ENTERTAINMENT",desc:"Malayalam entertainment on Zee's live-TV service.",aliases:["zee keralam"],url:"https://www.zee5.com/live-tv/lang/malayalam-channels",color:"#e4a1ef"},
 {id:"victers",name:"KITE VICTERS",mark:"V",kind:"EDUCATION",desc:"Kerala's educational TV and learning resources.",aliases:["victers","kite victers","victors"],url:"https://victers.kite.kerala.gov.in/",color:"#79c6a5"},
 {id:"jeevan",name:"Jeevan TV",mark:"J",kind:"ENTERTAINMENT",desc:"Malayalam family television, news and programmes.",aliases:["jeevan tv","jeevan"],url:"https://jeevan.tv/",category:"Entertainment",language:"Malayalam",color:"#8ab7f7"},
 {id:"shekinah",name:"Shekinah TV",mark:"S",kind:"NEWS · LIVE",desc:"Malayalam news and faith-focused programmes.",aliases:["shekinah","shekinah tv","shekinah news"],url:"https://www.shekinahnews.tv/",category:"News",language:"Malayalam",color:"#e7a0b2"},
 {id:"news-malayalam",name:"News Malayalam 24x7",mark:"NM",kind:"NEWS",desc:"Malayalam news coverage and current affairs.",aliases:["news malayalam 24x7","news malayalam"],url:"https://www.newsmalayalam.com/",category:"News",language:"Malayalam",color:"#f18b79"},
 {id:"goodness",name:"Goodness TV",mark:"G",kind:"SPIRITUAL",desc:"Malayalam devotional and inspirational television.",aliases:["goodness","goodness tv"],url:"https://www.goodnesstv.in/",category:"Entertainment",language:"Malayalam",color:"#83d3b5"},
 {id:"harvest",name:"Harvest TV 24x7",mark:"H",kind:"NEWS · LIVE",desc:"Malayalam news and programmes from Harvest TV.",aliases:["harvest tv","harvest tv 24x7","harvest"],url:"https://harvesttv.in/live-tv/",category:"News",language:"Malayalam",color:"#d3a66f"},
 {id:"powervision",name:"PowerVision TV",mark:"PV",kind:"SPIRITUAL · LIVE",desc:"Malayalam television and live programmes.",aliases:["powervision","powervision tv"],url:"https://www.powervisiontv.com/tvlive",category:"Entertainment",language:"Malayalam",color:"#9c9df0"},
 {id:"shalom",name:"Shalom TV",mark:"SH",kind:"SPIRITUAL · LIVE",desc:"Official Shalom TV live-streaming channel.",aliases:["shalom tv","shalom television","shalom"],url:"https://www.youtube.com/@shalomtelevisionlivestream",category:"Entertainment",language:"Malayalam",color:"#e6a4c5"},
 {id:"dd-national",name:"DD National",mark:"DD",kind:"PUBLIC SERVICE",desc:"Doordarshan's national television service.",aliases:["dd national","doordarshan national"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Hindi",color:"#8ea9ef"},
 {id:"dd-news",name:"DD News",mark:"DN",kind:"NEWS · LIVE",desc:"India's public-service television news channel.",aliases:["dd news","doordarshan news"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"News",languages:["Hindi","English"],color:"#7cb8e8"},
 {id:"dd-sports",name:"DD Sports",mark:"DS",kind:"SPORTS",desc:"Doordarshan's public sports channel.",aliases:["dd sports","doordarshan sports"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Sports",languages:["Hindi","English"],color:"#8bca9f"},
 {id:"dd-bharati",name:"DD Bharati",mark:"DB",kind:"PUBLIC SERVICE",desc:"Culture, arts and educational programming.",aliases:["dd bharati"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Hindi",color:"#d2a5ed"},
 {id:"dd-kisan",name:"DD Kisan",mark:"DK",kind:"EDUCATION",desc:"Agriculture and rural-development programming.",aliases:["dd kisan"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Education",language:"Hindi",color:"#91ce9d"},
 {id:"dd-urdu",name:"DD Urdu",mark:"DU",kind:"PUBLIC SERVICE",desc:"Doordarshan's Urdu-language service.",aliases:["dd urdu"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Urdu",color:"#9bc5dc"},
 {id:"dd-india",name:"DD India",mark:"DI",kind:"INTERNATIONAL",desc:"Doordarshan's international television service.",aliases:["dd india"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"News",language:"English",color:"#88b8ef"},
 {id:"dd-tamil",name:"DD Tamil",mark:"DT",kind:"REGIONAL",desc:"Doordarshan's Tamil regional channel.",aliases:["dd tamil","dd podhigai"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Tamil",color:"#e1a06e"},
 {id:"dd-bangla",name:"DD Bangla",mark:"DB",kind:"REGIONAL",desc:"Doordarshan's Bengali regional channel.",aliases:["dd bangla"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Bengali",color:"#d68fb4"},
 {id:"dd-arunprabha",name:"DD Arunprabha",mark:"DA",kind:"REGIONAL",desc:"Doordarshan's North-East regional service.",aliases:["dd arunprabha"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"English",color:"#83c5c2"},
 {id:"dd-tripura",name:"DD Tripura",mark:"DTr",kind:"REGIONAL",desc:"Doordarshan's Tripura regional service.",aliases:["dd tripura"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Bengali",color:"#d4a079"},
 {id:"dd-saptagiri",name:"DD Saptagiri",mark:"D7",kind:"REGIONAL",desc:"Doordarshan's Telugu regional service.",aliases:["dd saptagiri"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Telugu",color:"#8eaff1"},
 {id:"dd-chandana",name:"DD Chandana",mark:"DC",kind:"REGIONAL",desc:"Doordarshan's Kannada regional service.",aliases:["dd chandana"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Kannada",color:"#d2a0ec"},
 {id:"dd-sahyadri",name:"DD Sahyadri",mark:"DS",kind:"REGIONAL",desc:"Doordarshan's Marathi regional service.",aliases:["dd sahyadri"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Marathi",color:"#8dbf9e"},
 {id:"dd-girnar",name:"DD Girnar",mark:"DG",kind:"REGIONAL",desc:"Doordarshan's Gujarati regional service.",aliases:["dd girnar"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Gujarati",color:"#e1ad78"},
 {id:"dd-uttarakhand",name:"DD Uttarakhand",mark:"DU",kind:"REGIONAL",desc:"Doordarshan's Uttarakhand regional service.",aliases:["dd uttarakhand"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Hindi",color:"#9ac4ae"},
 {id:"dd-himachal",name:"DD Himachal Pradesh",mark:"DH",kind:"REGIONAL",desc:"Doordarshan's Himachal Pradesh regional service.",aliases:["dd himachal pradesh","dd himachal"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Hindi",color:"#8aa9e4"},
 {id:"dd-kashir",name:"DD Kashir",mark:"DK",kind:"REGIONAL",desc:"Doordarshan's Jammu and Kashmir regional service.",aliases:["dd kashir","dd kashmir"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Urdu",color:"#c19de7"},
 {id:"dd-assam",name:"DD Assam",mark:"DA",kind:"REGIONAL",desc:"Doordarshan's Assamese regional service.",aliases:["dd assam"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Assamese",color:"#90c6c1"},
 {id:"dd-punjabi",name:"DD Punjabi",mark:"DP",kind:"REGIONAL",desc:"Doordarshan's Punjabi regional service.",aliases:["dd punjabi"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Punjabi",color:"#e0a276"},
 {id:"dd-rajasthan",name:"DD Rajasthan",mark:"DR",kind:"REGIONAL",desc:"Doordarshan's Rajasthan regional service.",aliases:["dd rajasthan"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Hindi",color:"#88addf"},
 {id:"dd-jharkhand",name:"DD Jharkhand",mark:"DJ",kind:"REGIONAL",desc:"Doordarshan's Jharkhand regional service.",aliases:["dd jharkhand"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Hindi",color:"#b2a0e2"},
 {id:"dd-madhya-pradesh",name:"DD Madhya Pradesh",mark:"DM",kind:"REGIONAL",desc:"Doordarshan's Madhya Pradesh regional service.",aliases:["dd madhya pradesh"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Hindi",color:"#8fc3ad"},
 {id:"dd-uttar-pradesh",name:"DD Uttar Pradesh",mark:"DU",kind:"REGIONAL",desc:"Doordarshan's Uttar Pradesh regional service.",aliases:["dd uttar pradesh"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Hindi",color:"#d39b82"},
 {id:"dd-bihar",name:"DD Bihar",mark:"DB",kind:"REGIONAL",desc:"Doordarshan's Bihar regional service.",aliases:["dd bihar"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Hindi",color:"#8faee8"},
 {id:"dd-yadagiri",name:"DD Yadagiri",mark:"DY",kind:"REGIONAL",desc:"Doordarshan's Telugu regional service for Telangana.",aliases:["dd yadagiri"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Telugu",color:"#d7a1b9"},
 {id:"dd-chhattisgarh",name:"DD Chhattisgarh",mark:"DC",kind:"REGIONAL",desc:"Doordarshan's Chhattisgarh regional service.",aliases:["dd chhattisgarh"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Hindi",color:"#9bb9d9"},
 {id:"dd-odisha",name:"DD Odisha",mark:"DO",kind:"REGIONAL",desc:"Doordarshan's Odia regional service.",aliases:["dd odisha","dd oriya"],url:"https://prasarbharati.gov.in/en/live-tv/",category:"Entertainment",language:"Odia",color:"#d9a173"}
];
const localName = value => normaliseSearch(value);
function localHasListing(item) {
 const aliases=item.aliases.map(localName);
 return channels.some(ch=>{
  const name=localName([ch.name,ch.tvg].join(" "));
  const country=(ch.areas||[]).map(localName);
  const language=(ch.langs||[]).map(localName);
  const matchesName=aliases.some(alias=>name===alias||name.startsWith(alias+" hd")||name.startsWith(alias+" sd")||name.startsWith(alias+" live")||name.startsWith(alias+" kerala"));
  if(!matchesName||!country.includes("india"))return false;
  // "24 News" is a shared name worldwide. Only treat an India/Malayalam
  // listing as the Kerala channel; never promote Pakistan's unrelated listing.
  if(item.id==="24news" && !language.some(x=>x.includes("malayalam")))return false;
  return true;
 });
}
function localCardItem(item) {
 const group=item.category || (item.kind.includes("NEWS")?"News":item.kind==="EDUCATION"?"Education":"Entertainment");
 const languages=Array.isArray(item.languages)?item.languages:[item.language || "Malayalam"];
 return {
  id:"local-"+item.id, url:item.url, name:item.name, tvg:item.aliases[0], logo:"",
  cats:[group], langs:languages, areas:[item.area || "India"],
  officialOnly:true, officialUrl:item.url, officialKind:item.kind,
  officialMark:item.mark, officialColor:item.color, officialDescription:item.desc
 };
}
function validSupplementalStream(channel) {
  if (channel.sourceFlags?.geo || channel.sourceFlags?.youtube) return false;
  if ((channel.cats || []).some(category => /^vod\b/i.test(category))) return false;
  try {
    const stream = new URL(channel.url);
    return stream.protocol === 'https:' && /\.m3u8$/i.test(stream.pathname);
  } catch (e) { return false; }
}
function validDirectoryChannel(c) {
  const name = cleanChannelName(c.name);
  if (name.length < 2 || /^(unknown|undefined|null|insert|n\/a|none)$/i.test(name)) return false;
  if (!/[\p{L}\p{N}]/u.test(name)) return false;
  const labels = name + ' ' + (c.cats || []).join(' ');
  if (/(^|[\s_-])(adult|xxx|porn|pornographic|erotic|18\+)([\s_-]|$)/i.test(labels)) return false;
  return true;
}
function combinePlaylists(mainText, categoryText, areaText, supplementalText) {
  const map = new Map(), names = new Map();
  const nameKey = item => normaliseSearch(cleanChannelName(item.name));
  const rememberName = item => {
    const key = nameKey(item); if (!key) return;
    const list = names.get(key) || []; list.push(item); names.set(key, list);
  };
  const addBase = (item, dedupeName = false) => {
    const key = item.url;
    if (map.has(key)) {
      const current = map.get(key);
      if (!current.logo && item.logo) current.logo = item.logo;
      if (!current.tvg && item.tvg) current.tvg = item.tvg;
      (item.cats || []).forEach(cat => { if (cat && !current.cats.includes(cat)) current.cats.push(cat); });
      (item.areas || []).forEach(area => { if (area && !current.areas.includes(area)) current.areas.push(area); });
      (item.langs || []).forEach(lang => { if (lang && !current.langs.includes(lang)) current.langs.push(lang); });
      return;
    }
    if (dedupeName) {
      const prior = names.get(nameKey(item)) || [];
      const sameChannel = prior.some(existing => !existing.areas.length || !item.areas.length || existing.areas.some(area => item.areas.includes(area)));
      if (sameChannel) return;
    }
    const value = { ...item, cats: [...(item.cats || [])], areas: [...(item.areas || [])], langs: [...(item.langs || [])] };
    map.set(key, value); rememberName(value);
  };
  parseM3U(mainText).forEach(addBase);
  if (categoryText) parseM3U(categoryText).forEach(item => {
    const current = map.get(item.url);
    if (!current) addBase(item);
    else (item.cats || []).forEach(cat => { if (cat && cat !== 'Uncategorized' && !current.cats.includes(cat)) current.cats.push(cat); });
  });
  if (areaText) parseM3U(areaText).forEach(item => {
    const current = map.get(item.url);
    if (!current) map.set(item.url, { ...item, cats: ['Uncategorized'], areas: [...(item.cats || [])] });
    else (item.cats || []).forEach(area => { if (area && area !== 'Uncategorized' && !current.areas.includes(area)) current.areas.push(area); });
  });
  if (supplementalText) parseM3U(supplementalText).filter(validSupplementalStream).forEach(item => addBase(item, true));
  return [...map.values()].filter(validDirectoryChannel).map((c, id) => ({
    ...c, name: cleanChannelName(c.name), id,
    cats: c.cats.filter(x => x !== 'Uncategorized').length ? c.cats.filter(x => x !== 'Uncategorized') : ['Uncategorized'],
    areas: c.areas || [], langs: c.langs || []
  }));
}
function mergeExtraPlaylists(baseChannels, categoryText, areaText, supplementalText) {
  const map = new Map(baseChannels.map(c => [c.url, { ...c, cats: [...(c.cats || [])], areas: [...(c.areas || [])], langs: [...(c.langs || [])] }]));
  const names = new Map();
  const nameKey = item => normaliseSearch(cleanChannelName(item.name));
  const rememberName = item => {
    const key = nameKey(item); if (!key) return;
    const list = names.get(key) || []; list.push(item); names.set(key, list);
  };
  map.forEach(rememberName);
  const addBase = (item, dedupeName = false) => {
    const key = item.url;
    if (map.has(key)) {
      const current = map.get(key);
      if (!current.logo && item.logo) current.logo = item.logo;
      if (!current.tvg && item.tvg) current.tvg = item.tvg;
      (item.cats || []).forEach(cat => { if (cat && !current.cats.includes(cat)) current.cats.push(cat); });
      (item.areas || []).forEach(area => { if (area && !current.areas.includes(area)) current.areas.push(area); });
      (item.langs || []).forEach(lang => { if (lang && !current.langs.includes(lang)) current.langs.push(lang); });
      return;
    }
    if (dedupeName) {
      const prior = names.get(nameKey(item)) || [];
      if (prior.some(existing => !existing.areas.length || !item.areas.length || existing.areas.some(area => item.areas.includes(area)))) return;
    }
    const value = { ...item, cats: [...(item.cats || [])], areas: [...(item.areas || [])], langs: [...(item.langs || [])] };
    map.set(key, value); rememberName(value);
  };
  if (categoryText) parseM3U(categoryText).forEach(item => {
    const current = map.get(item.url);
    if (!current) addBase(item);
    else (item.cats || []).forEach(cat => { if (cat && cat !== 'Uncategorized' && !current.cats.includes(cat)) current.cats.push(cat); });
  });
  if (areaText) parseM3U(areaText).forEach(item => {
    const current = map.get(item.url);
    if (!current) map.set(item.url, { ...item, cats: ['Uncategorized'], areas: [...(item.cats || [])] });
    else (item.cats || []).forEach(area => { if (area && area !== 'Uncategorized' && !current.areas.includes(area)) current.areas.push(area); });
  });
  if (supplementalText) parseM3U(supplementalText).filter(validSupplementalStream).forEach(item => addBase(item, true));
  return [...map.values()].filter(validDirectoryChannel).map((c, id) => ({
    ...c, name: cleanChannelName(c.name), id,
    cats: c.cats.filter(x => x !== 'Uncategorized').length ? c.cats.filter(x => x !== 'Uncategorized') : ['Uncategorized'],
    areas: c.areas || [], langs: c.langs || []
  }));
}
async function fetchPlaylistText(source, required = false, allowProxy = true) {
  const direct = async () => {
    const response = await fetch(url(source), { cache: 'force-cache' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response.text();
  };
  try { return await direct(); } catch (error) {
    if (allowProxy) {
      for (const worker of proxyList()) {
        try {
          const response = await fetch(worker.wrap(source), { cache: 'force-cache' });
          if (response.ok) return await response.text();
        } catch (e) {}
      }
    }
    if (required) throw error;
    return '';
  }
}
async function load() {
  try {
    $('grid').innerHTML = SKEL.repeat(12);
    const langReq = fetchLangText();
    const mainText = await fetchPlaylistText(PLAYLIST, true);
    const baseChannels = combinePlaylists(mainText, '', '', '');
    channels = baseChannels;
    directorySources = 'IPTV-org';
    if (!channels.length) throw new Error('The public channel list returned no usable entries. Please retry when the playlist provider is online.');

    const syncFilters = () => {
      const cats = [...new Set(channels.flatMap(c => c.cats || []))].sort();
      const areas = [...new Set(channels.flatMap(c => c.areas || []))].sort();
      const catValue = $('cat').value, areaValue = $('area').value;
      $('cat').innerHTML = '<option value="">All categories</option>' + cats.map(c => '<option>' + esc(c) + '</option>').join('');
      $('area').innerHTML = '<option value="">All regions</option>' + areas.map(a => '<option>' + esc(a) + '</option>').join('');
      if (cats.includes(catValue)) $('cat').value = catValue;
      if (areas.includes(areaValue)) $('area').value = areaValue;
      buildChips();
    };

    syncFilters();
    const P = new URLSearchParams(location.search), deep = P.get('c');
    if (P.get('q')) $('q').value = P.get('q');
    $('status').classList.add('hidden');
    applyFilter();
    setTimeout(buildHome, 0);
    if (deep) { const ch = channels.find(c => chId(c) === deep); if (ch) openWatch(ch); }

    // Secondary catalogues load after the first channel cards are already visible.
    const [categoryText, areaText, supplementalText] = await Promise.all([
      fetchPlaylistText(CATEGORY_PLAYLIST, false),
      fetchPlaylistText(AREA_PLAYLIST, false),
      fetchPlaylistText(FREE_TV_PLAYLIST, false, false)
    ]);
    channels = mergeExtraPlaylists(baseChannels, categoryText, areaText, supplementalText);
    directorySources = supplementalText ? 'IPTV-org + public broadcast feed' : 'IPTV-org';
    syncFilters();
    const selectedCat = P.get('cat') || '', selectedArea = P.get('area') || '';
    if ([...$('cat').options].some(o => o.value === selectedCat)) $('cat').value = selectedCat;
    if ([...$('area').options].some(o => o.value === selectedArea)) $('area').value = selectedArea;
    wantLang = P.get('lang') || '';
    applyFilter();
    setTimeout(buildHome, 0);
    await loadLangs(langReq);
    applyFilter();
  } catch (e) {
    $('grid').innerHTML = '';
    $('status').innerHTML = 'Could not load public playlists (' + esc(e.message) + ').<br>Check your connection and reload JMB TV.';
  }
}
async function fetchLangText() { // direct first, then proxy (if configured)
  const tries = [url(LANG_PLAYLIST), ...proxyList().map(worker => worker.wrap(LANG_PLAYLIST))];
  for (const t of tries) { try { const x = await fetch(t); if (x.ok) return await x.text(); } catch (e) {} }
  return null;
}
let langState = 'loading', langRetried = false, wantLang = '';
async function loadLangs(req) {
  const sel = $('lang'); langState = 'loading'; sel.options[0].textContent = 'Loading languages…';
  const txt = await req;
  const byUrl = new Map(), byId = new Map();
  const add = (m, k, n) => { if (!k) return; if (!m.has(k)) m.set(k, new Set()); m.get(k).add(n); };
  if (txt) parseM3U(txt).forEach(l => l.cats.forEach(g => { const n = g === 'Undefined' ? 'Other' : g; add(byUrl, l.url, n); add(byId, l.tvg, n); }));
  let hit = 0; // match by stream URL, or by channel id as a fallback
  channels.forEach(c => { const set = byUrl.get(c.url) || byId.get(c.tvg); c.langs = set ? [...set] : []; if (set) hit++; });
  const langs = [...new Set(channels.flatMap(c => c.langs))].sort();
  sel.length = 1;
  if (!hit || !langs.length) {
    langState = 'failed'; sel.options[0].textContent = 'Languages unavailable – tap to retry';
    if (!langRetried) { langRetried = true; setTimeout(() => loadLangs(fetchLangText()), 4000); }
    return;
  }
  langState = 'ready'; sel.options[0].textContent = 'All languages'; countUp($('stLang'), langs.length);
  sel.insertAdjacentHTML('beforeend', langs.map(l => `<option>${esc(l)}</option>`).join(''));
  re(sel, 'pop');
  if (wantLang && langs.includes(wantLang)) { sel.value = wantLang; wantLang = ''; applyFilter(); }
}
$('lang').onclick = () => { if (langState === 'failed') loadLangs(fetchLangText()); };

// ---- Hide channels that don't work on this site ----
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const bad = new Set(store.get('jbBad')), good = new Set(store.get('jbGood'));
let hideBad = false, scan = null;
try { localStorage.setItem('jbHide', '0'); } catch (e) {}
const saveSets = () => { store.set('jbBad', [...bad]); store.set('jbGood', [...good]); };
function refreshBar() {
  syncChips(); syncProxyUi();
  const fOn = !!($('q').value.trim() || $('cat').value || $('lang').value || $('area').value || favOnly);
  $('clearBtn').classList.toggle('hidden', !fOn);
  $('hero').classList.toggle('hidden', fOn); $('picksWrap').classList.toggle('hidden', fOn || !$('picks').children.length);
  $('bar').classList.remove('hidden');
  const n = channels.reduce((a, c) => a + (bad.has(c.url) ? 1 : 0), 0);
  const officialCount = filtered.filter(c => c.officialOnly).length;
  const listedCount = filtered.length - officialCount;
  $('count').textContent = officialCount
    ? `${listedCount.toLocaleString()} stream listings + ${officialCount.toLocaleString()} official channel pages · ${channels.length.toLocaleString()} public listings`
    : `${filtered.length.toLocaleString()} shown · ${channels.length.toLocaleString()} total · ${directorySources}`;
  if (hideBad && n) $('count').textContent += ` · ${n.toLocaleString()} scan-hidden`;
  $('hideBtn').textContent = `Hide broken: ${hideBad ? 'On' : 'Off'}`;
  $('hideBtn').classList.toggle('!bg-red-600', hideBad); $('hideBtn').classList.toggle('!text-white', hideBad);
  $('resetBtn').classList.toggle('hidden', !bad.size && !good.size);
}
// A channel "works here" if its playlist loads from this page (same check the player needs)
async function probe(u) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
  try {
    const x = await fetch(u, { signal: ctl.signal, cache: 'no-store' });
    if (!x.ok) return false;
    const rd = x.body.getReader(), { value } = await rd.read(); rd.cancel();
    return new TextDecoder().decode(value || new Uint8Array()).trimStart().startsWith('#EXTM3U');
  } catch (e) { return false; } finally { clearTimeout(t); }
}
const checkChannel = async c => {
  if (await probe(url(c.url))) return true;
  for (const worker of proxyList()) if (await probe(worker.wrap(c.url))) return true;
  return false;
};
async function scanList() {
  if (scan) return;
  const todo = filtered.filter(c => !c.officialOnly && !good.has(c.url));
  if (!todo.length) return alert('Nothing new to check in this list.');
  if (todo.length > 300 && !confirm(`Check ${todo.length.toLocaleString()} channels? This can take a few minutes.\nTip: pick a country, category or language first for a faster scan.`)) return;
  scan = { stop: false, done: 0, bad: 0, total: todo.length };
  $('scanProg').classList.remove('hidden'); $('scanBtn').disabled = true;
  let i = 0;
  const run = async () => {
    while (!scan.stop && i < todo.length) {
      const c = todo[i++], ok = await checkChannel(c);
      if (ok) { good.add(c.url); bad.delete(c.url); } else { bad.add(c.url); scan.bad++; }
      scan.done++;
      $('scanTxt').textContent = `Checking ${scan.done.toLocaleString()} / ${scan.total.toLocaleString()} · ${scan.bad.toLocaleString()} broken`;
      $('scanBar').style.width = (scan.done / scan.total * 100) + '%';
      if (scan.done % 40 === 0) saveSets();
    }
  };
  await Promise.all(Array.from({ length: 8 }, run));
  saveSets();
  $('scanTxt').textContent = `${scan.stop ? 'Stopped' : 'Done'}: ${scan.bad.toLocaleString()} channel${scan.bad === 1 ? '' : 's'} could not be checked successfully`;
  scan = null; $('scanBtn').disabled = false;
  setTimeout(() => { if (!scan) $('scanProg').classList.add('hidden'); }, 3000);
  applyFilter();
}
$('scanBtn').onclick = scanList; $('clearBtn').onclick = resetFilters;
$('scanStop').onclick = () => { if (scan) scan.stop = true; };
$('hideBtn').onclick = () => { hideBad = !hideBad; try { localStorage.setItem('jbHide', hideBad ? '1' : '0'); } catch (e) {} applyFilter(); };
$('resetBtn').onclick = () => { if (confirm('Show all hidden channels and forget scan results?')) { bad.clear(); good.clear(); saveSets(); applyFilter(); } };

// ---- JMB MEDIA managed Cloudflare Worker proxy (direct playback first) ----
const PLABEL = { off: 'Off', auto: 'JMB proxy' };
let proxyMode = 'auto';
try {
  const savedMode = localStorage.getItem('jbProxy');
  const savedVersion = localStorage.getItem('jbProxyPrefVersion');
  // First visit after this repair: re-enable the built-in JMB proxy.
  // A user's direct-only choice is preserved only after the repaired preference version.
  proxyMode = savedVersion === '6' && savedMode === 'off' ? 'off' : 'auto';
  localStorage.removeItem('jbProxyBackup');
  localStorage.removeItem('jbProxyOrder');
  localStorage.setItem('jbProxy', proxyMode);
  localStorage.setItem('jbProxyPrefVersion', '6');
} catch (e) {}

function makeProxy(name, value) {
  try {
    const u = new URL(String(value || '').trim());
    if (u.protocol !== 'https:' || u.username || u.password || u.hash || (u.pathname && u.pathname !== '/')) return null;
    u.search = '';
    const base = u.origin + '/';
    const prefix = base + '?url=';
    return {
      name, base, prefix, ping: base + '?ping=1',
      wrap(target) {
        const raw = String(target || '');
        return raw.startsWith(prefix) ? raw : prefix + encodeURIComponent(raw);
      },
      isWrapped(target) { return String(target || '').startsWith(prefix); }
    };
  } catch (e) { return null; }
}
function jmbProxy() { return makeProxy('JMB proxy', PROXY); }
function proxyCandidates(mode = proxyMode) {
  if (mode === 'off') return [];
  const worker = jmbProxy();
  return worker ? [worker] : [];
}
const proxyList = () => proxyCandidates();

function syncProxyUi() {
  const b = $('proxyBtn');
  if (!b) return;
  b.textContent = 'Proxy: ' + PLABEL[proxyMode];
  b.title = 'JMB MEDIA managed Cloudflare Worker proxy settings';
  b.setAttribute('aria-label', 'Playback proxy: ' + PLABEL[proxyMode] + '. Open proxy settings.');
  b.classList.toggle('!bg-red-600', proxyMode !== 'off');
  b.classList.toggle('!text-white', proxyMode !== 'off');
}
function setProxy(mode) {
  proxyMode = mode === 'off' ? 'off' : 'auto';
  try { localStorage.setItem('jbProxy', proxyMode); } catch (e) {}
  syncProxyUi();
}

let proxyHealthCache = null;
async function inspectProxyWorker(worker, force = false) {
  if (!worker) return { ok: false, status: 0, message: 'The JMB proxy URL is not configured.' };
  const now = Date.now();
  if (!force && proxyHealthCache && proxyHealthCache.base === worker.base && now - proxyHealthCache.checked < (proxyHealthCache.result.ok ? 20000 : 5000)) {
    return proxyHealthCache.result;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  let result;
  try {
    const response = await fetch(worker.ping, { cache: 'no-store', signal: controller.signal });
    const body = (await response.text()).trim();
    const ok = response.ok && body === 'JMB-PROXY-OK';
    result = ok
      ? { ok: true, status: response.status, message: '' }
      : {
          ok: false,
          status: response.status,
          message: response.status === 403
            ? 'The JMB proxy rejected this website (HTTP 403). Deploy the current cors-proxy-worker.js from JMB MEDIA and make sure https://media.jmbhost.qzz.io is included in its ALLOWED origins.'
            : 'The JMB proxy health check failed (HTTP ' + response.status + '). Check the Cloudflare Worker deployment and try again.'
        };
  } catch (e) {
    result = {
      ok: false,
      status: 0,
      message: 'Your browser could not read a response from the JMB Worker. This is commonly caused by an older Worker version that does not allow https://media.jmbhost.qzz.io, or by a Worker/network outage. Deploy the current Worker code, then run Test JMB proxy again.'
    };
  } finally {
    clearTimeout(timer);
  }
  proxyHealthCache = { base: worker.base, checked: Date.now(), result };
  return result;
}
async function proxyHealthy(worker) {
  const result = await inspectProxyWorker(worker);
  return result.ok;
}

let proxyDialog;
function buildProxyDialog() {
  if (proxyDialog) return proxyDialog;
  proxyDialog = document.createElement('dialog');
  proxyDialog.className = 'jmb-proxy-dialog';
  proxyDialog.setAttribute('aria-labelledby', 'jmbProxyTitle');
  proxyDialog.innerHTML = `
    <div class="jmb-proxy-sheet">
      <div class="jmb-proxy-heading">
        <div><span class="jmb-proxy-kicker">JMB MEDIA · PLAYBACK</span><h2 id="jmbProxyTitle">JMB proxy</h2></div>
        <button type="button" class="jmb-proxy-close" aria-label="Close proxy settings">×</button>
      </div>
      <div class="jmb-proxy-built-in">
        <span class="jmb-proxy-built-icon">✦</span>
        <span><b>JMB Cloudflare proxy</b><small>Managed by JMB MEDIA · automatic fallback</small></span>
        <span class="jmb-proxy-built-state">JMB</span>
      </div>
      <p class="jmb-proxy-description">JMB TV tries a channel directly first, then retries compatible public HLS streams through the JMB Cloudflare Worker when browser CORS blocks direct playback. The Worker must be deployed once in Cloudflare before this feature can work. <a href="https://github.com/JMBYTGAMER/JMB-MEDIA/blob/main/docs/jmb-proxy-worker.md" target="_blank" rel="noopener noreferrer">Open the deployment guide ↗</a></p>
      <div class="jmb-proxy-note">
        <b>What this proxy does</b>
        <span>Helps compatible public HLS streams load when browser CORS rules prevent direct playback. It cannot unlock paid channels, DRM, logins or regional restrictions.</span>
      </div>
      <div id="jmbProxyStatus" class="jmb-proxy-status" role="status" aria-live="polite">JMB proxy is selected. Test the connection to check Worker availability.</div>
      <div class="jmb-proxy-actions">
        <button type="button" id="jmbProxyTest" class="jmb-proxy-secondary">Test JMB proxy</button>
        <button type="button" id="jmbProxySave" class="jmb-proxy-primary">Use JMB proxy</button>
      </div>
      <button type="button" id="jmbProxyOff" class="jmb-proxy-secondary">Use direct playback only</button>
    </div>`;
  document.body.appendChild(proxyDialog);

  const status = proxyDialog.querySelector('#jmbProxyStatus');
  const testButton = proxyDialog.querySelector('#jmbProxyTest');
  const saveButton = proxyDialog.querySelector('#jmbProxySave');
  const close = () => proxyDialog.close();
  proxyDialog.querySelector('.jmb-proxy-close').addEventListener('click', close);
  proxyDialog.addEventListener('click', e => { if (e.target === proxyDialog) close(); });
  testButton.addEventListener('click', async () => {
    testButton.disabled = true;
    status.textContent = 'Step 1/2: checking the JMB Worker. Step 2/2: checking a public HLS playlist…';
    const result = await testProxyWorker(jmbProxy());
    status.textContent = result.message;
    testButton.disabled = false;
  });
  saveButton.addEventListener('click', () => {
    setProxy('auto');
    status.textContent = 'JMB proxy enabled. It will be used automatically when direct playback fails.';
    if (cur && !cur.isMovie) startStream(cur);
    window.setTimeout(close, 650);
  });
  proxyDialog.querySelector('#jmbProxyOff').addEventListener('click', () => {
    setProxy('off');
    if (cur && !cur.isMovie) startStream(cur);
    close();
  });
  proxyDialog._sync = () => {
    status.textContent = proxyMode === 'off'
      ? 'Direct playback only. The JMB proxy is currently disabled.'
      : 'JMB proxy is enabled and ready for automatic fallback. Test its connection if a channel fails.';
  };
  return proxyDialog;
}
function openProxySettings() {
  const d = buildProxyDialog();
  d._sync();
  if (!d.open) d.showModal();
}

async function testProxyWorker(worker) {
  if (!worker) return { ok: false, message: 'The JMB Worker URL is not configured in this build.' };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    const ping = await fetch(worker.ping, { cache: 'no-store', signal: controller.signal });
    const body = (await ping.text()).trim();
    if (!ping.ok || body !== 'JMB-PROXY-OK') {
      return { ok: false, message: 'JMB PROXY health check failed (' + ping.status + '). The Worker may be offline or its allowed origin may need updating.' };
    }
    const sample = await fetch(worker.wrap('https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'), { cache: 'no-store', signal: controller.signal });
    const playlist = await sample.text();
    if (!sample.ok || !playlist.trimStart().startsWith('#EXTM3U')) {
      return { ok: false, message: 'JMB Worker is online, but the public HLS test playlist failed (' + sample.status + ').' };
    }
    if (!playlist.includes(worker.prefix)) {
      return { ok: false, message: 'JMB Worker is online, but playlist rewriting is missing. Update it with cors-proxy-worker.js.' };
    }
    return { ok: true, message: 'JMB PROXY READY — Worker health and HLS playlist tests passed.' };
  } catch (e) {
    return { ok: false, message: 'Your browser could not read a response from the JMB Worker. This is commonly caused by an older Worker version missing https://media.jmbhost.qzz.io in ALLOWED, or by a Worker/network outage. Deploy the current cors-proxy-worker.js, then test again.' };
  } finally {
    clearTimeout(timer);
  }
}

async function testProxy() {
  const d = buildProxyDialog();
  if (!d.open) d.showModal();
  const status = d.querySelector('#jmbProxyStatus');
  const button = d.querySelector('#jmbProxyTest');
  button.disabled = true;
  status.textContent = 'Testing the JMB Worker and a public HLS playlist…';
  const result = await testProxyWorker(jmbProxy());
  status.textContent = result.message;
  button.disabled = false;
  return result.ok;
}

$('proxyBtn').onclick = openProxySettings;
$('proxyTest').textContent = 'Test JMB proxy';
$('proxyTest').onclick = () => { openProxySettings(); testProxy(); };
syncProxyUi();

// ---- Movies (Internet Archive: public-domain and openly licensed films) ----
const IA = 'https://archive.org';
const GENRES = [['Comedy', 'comedy'], ['Drama', 'drama'], ['Horror', 'horror'], ['Sci-Fi', 'sci-fi'], ['Western', 'western'], ['Film Noir', 'film noir'], ['Animation', 'animation'], ['Documentary', 'documentary'], ['Romance', 'romance'], ['Mystery', 'mystery'], ['Silent', 'silent film'], ['Musical', 'musical'], ['Adventure', 'adventure'], ['Crime', 'crime'], ['War', 'war'], ['Thriller', 'thriller'], ['Fantasy', 'fantasy'], ['Educational', 'educational'], ['Short films', 'short film']];
const MOVCH = [['discover', '', 'Popular'], ['latest', '', 'Latest added'], ['newest', '', 'Newest films'], ['series', '', 'TV Series'], ['saved', '', 'Saved'], ['recent', '', 'Continue watching'], ['cartoons', '', 'Cartoons'], ['vintage', '', 'Vintage cartoons'], ['ephemeral', '', 'Ephemeral films'], ...GENRES.map(([l, g]) => ['discover', g, l])];
const getObj = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const setObj = (k, x) => { try { localStorage.setItem(k, JSON.stringify(x)); } catch (e) {} };
let movSaved = getObj('jbMovSaved', []), movPos = getObj('jbMovPos', {});
let tab = 'tv', movKind = 'discover', movSubject = '', movPage = 1, movTotal = 0, movToken = 0, lastSave = 0;
const LN = { eng: 'English', en: 'English', hin: 'Hindi', hi: 'Hindi', spa: 'Spanish', es: 'Spanish', fre: 'French', fra: 'French', fr: 'French', ger: 'German', deu: 'German', de: 'German', ita: 'Italian', it: 'Italian', rus: 'Russian', ru: 'Russian', jpn: 'Japanese', ja: 'Japanese', chi: 'Chinese', zho: 'Chinese', zh: 'Chinese', kor: 'Korean', ko: 'Korean', ara: 'Arabic', ar: 'Arabic', tur: 'Turkish', tr: 'Turkish', por: 'Portuguese', pt: 'Portuguese', tam: 'Tamil', tel: 'Telugu', mal: 'Malayalam', ben: 'Bengali', dut: 'Dutch', nld: 'Dutch', swe: 'Swedish', pol: 'Polish' };
const langName = x => { x = String(x || '').trim(); return !x ? '' : LN[x.toLowerCase()] || (x.length <= 3 ? x.toUpperCase() : x[0].toUpperCase() + x.slice(1).toLowerCase()); };
const langLabel = x => [...new Set([].concat(x || []).map(langName).filter(Boolean))].slice(0, 3).join(', ');
const LANG_LIST = ['English', 'Hindi', 'Tamil', 'Telugu', 'Malayalam', 'Bengali', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian', 'Chinese', 'Japanese', 'Korean', 'Arabic', 'Turkish', 'Dutch', 'Swedish', 'Polish'];
const langQuery = n => [n.toLowerCase(), ...Object.keys(LN).filter(k => LN[k] === n)].join(' OR ');
let movLang = ''; try { movLang = localStorage.getItem('jbMovLang') || ''; } catch (e) {}
$('movLang').innerHTML = '<option value="">All languages</option>' + LANG_LIST.map(n => `<option value="${langQuery(n)}">${n}</option>`).join('');
$('movLang').value = movLang;
$('movLang').onchange = e => {
  movLang = e.target.value; try { localStorage.setItem('jbMovLang', movLang); } catch (x) {}
  if (tab === 'mov' && movKind !== 'saved' && movKind !== 'recent') renderMovies();
};
const qStore = { tv: '', mov: '', radio: '' };
let movMat = 'safe'; try { movMat = localStorage.getItem('jbMat') || 'safe'; } catch (e) {}
function syncMat() { document.querySelectorAll('#matChips .chip').forEach(b => b.classList.toggle('on', b.dataset.mat === movMat)); }
$('matChips').onclick = e => {
  const b = e.target.closest('[data-mat]'); if (!b) return;
  movMat = b.dataset.mat; try { localStorage.setItem('jbMat', movMat); } catch (e) {}
  syncMat(); if (tab === 'mov' && movKind === 'discover') renderMovies();
};
const isSaved = id => movSaved.some(x => x.id === id);
const one = x => Array.isArray(x) ? x[0] : x;

const MATURE = 'horror OR erotic OR erotica OR nudity OR sexploitation OR exploitation OR gore OR grindhouse OR "x-rated" OR pornography';
const MATURE_TITLE = 'nude OR nudist OR erotic OR sex OR sexy OR porn';
const MAIN = 'feature_films OR film_noir OR silent_films OR scifi_horror OR comedy_films';
const KIND_COLL = { series: 'classic_tv', cartoons: 'animationandcartoons', vintage: 'vintage_cartoons', ephemeral: 'prelinger' }, KIND_SORT = { latest: 'addeddate desc', newest: 'year desc' };
async function iaSearch(q, subject, page, mat = 'all', coll = MAIN, sort = 'downloads desc', lang = '') {
  const parts = [`collection:(${coll})`, 'mediatype:(movies)'];
  const clean = q.replace(/[^\p{L}\p{N} ]/gu, ' ').trim();
  if (clean) parts.push(`title:(${clean})`);
  if (subject) parts.push(`subject:("${subject}")`);
  if (lang) parts.push(`language:(${lang})`);
  if (sort.startsWith('year')) parts.push('year:[1900 TO 2026]');
  if (mat !== 'all') parts.push(`NOT subject:(${MATURE})`, `NOT title:(${MATURE_TITLE})`);
  if (mat === 'family') parts.push('subject:(family OR children OR kids OR animation OR cartoon OR "fairy tale")');
  const p = new URLSearchParams({ q: parts.join(' AND '), rows: '48', page: String(page), output: 'json' });
  ['identifier', 'title', 'year', 'subject', 'language'].forEach(f => p.append('fl[]', f));
  p.append('sort[]', sort);
  const r = await fetch(`${IA}/advancedsearch.php?${p}`);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return (await r.json()).response;
}
const movCard = (m, i, pct) => `<article data-mid="${esc(m.id)}" data-title="${esc(m.title)}" data-file="${esc(m.file || '')}" data-m="${m.mature ? 1 : 0}" class="mv group cursor-pointer" style="animation-delay:${Math.min(i, 24) * 30}ms">
  <div class="thumb relative aspect-video rounded-xl t-card overflow-hidden flex items-center justify-center"><span class="text-2xl font-bold text-gray-600">${esc((m.title || '').slice(0, 2).toUpperCase())}</span><img src="${IA}/services/img/${encodeURIComponent(m.id)}" alt="${esc(m.title || "Movie poster")}" width="320" height="180" loading="lazy" decoding="async" data-img-fade data-img-remove class="absolute inset-0 w-full h-full object-cover ${m.mature ? 'blur-md scale-110' : ''}">
    ${m.mature ? '<span class="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">18+</span>' : ''}
    <button data-save="${esc(m.id)}" class="heart absolute top-1.5 right-1.5 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-red-600 ${isSaved(m.id) ? 'saved' : ''}" title="Save">${ic('heart', 16)}</button>
    ${pct ? `<div class="absolute bottom-0 left-0 h-1 bg-red-600" style="width:${pct}%"></div>` : ''}</div>
  <h3 class="mt-2 text-sm font-medium line2">${esc(m.title)}</h3><p class="text-xs t-muted">${esc([m.year, m.lang].filter(Boolean).join(' · '))}</p></article>`;
function syncMovChips() { document.querySelectorAll('#movChips .chip').forEach(b => { const [k, g] = MOVCH[+b.dataset.i]; b.classList.toggle('on', k === movKind && g === movSubject); }); }
async function renderMovies(append = false) {
  const tok = ++movToken, g = $('movGrid'), st = $('movStatus'), more = $('movMore');
  syncMovChips();
  if (movKind === 'saved' || movKind === 'recent') {
    const list = movKind === 'saved' ? movSaved : Object.entries(movPos).sort((a, b) => b[1].ts - a[1].ts).map(([k, x]) => ({ id: x.id || k, file: x.file || '', title: x.title, pct: Math.round(x.t / x.d * 100) }));
    g.innerHTML = list.map((m, i) => movCard(m, i, m.pct)).join(''); more.classList.add('hidden');
    st.textContent = list.length ? '' : movKind === 'saved' ? 'Nothing saved yet. Tap the heart on any movie.' : 'Movies you start watching show up here so you can continue.';
    return;
  }
  if (!append) { g.innerHTML = SKEL.repeat(12); movPage = 1; }
  st.textContent = '';
  try {
    const res = await iaSearch($('q').value.trim(), movSubject, movPage, movMat, KIND_COLL[movKind] || MAIN, KIND_SORT[movKind] || 'downloads desc', movLang);
    if (tok !== movToken) return;
    movTotal = res.numFound;
    const html = res.docs.map((d, i) => movCard({ id: d.identifier, title: one(d.title) || d.identifier, year: one(d.year), lang: langLabel(d.language), mature: isHigh(d.subject, one(d.title)) }, i)).join('');
    if (append) g.insertAdjacentHTML('beforeend', html); else g.innerHTML = html;
    st.textContent = movTotal || append ? `${movTotal.toLocaleString()} movies` : 'No movies found.' + (movMat !== 'all' ? ' The maturity filter is on – try "All".' : ' Try another title.');
    more.classList.toggle('hidden', g.querySelectorAll('article').length >= movTotal);
  } catch (e) {
    if (tok === movToken) { g.innerHTML = ''; more.classList.add('hidden'); st.innerHTML = 'Could not load movies from the Internet Archive. <button id="movRetry" class="underline">Retry</button>'; }
  }
}
function searchMovies() { if (movKind === 'saved' || movKind === 'recent') { movKind = 'discover'; movSubject = ''; } renderMovies(); }
function buildMovChips() { $('movChips').innerHTML = MOVCH.map(([k, g, l], i) => `<button class="chip" data-i="${i}">${l}</button>`).join(''); }
function setTab(t) {
  stopQueued(); qStore[tab] = $('q').value; tab = t;
  const tv = t === 'tv';
  $('liveView').classList.toggle('hidden', !tv); $('movies').classList.toggle('hidden', t !== 'mov'); $('radio').classList.toggle('hidden', t !== 'radio');
  $('cat').classList.toggle('hidden', !tv); $('lang').classList.toggle('hidden', !tv); $('area').classList.toggle('hidden', !tv);
  document.querySelectorAll('#tabs .chip').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  $('q').placeholder = { tv: 'Search channels…', mov: 'Search movies & TV…', radio: 'Search radio stations…' }[t]; $('q').value = qStore[t] || '';
  try { history.replaceState(history.state, '', t === 'mov' ? '?tab=movies' : t === 'radio' ? '?tab=radio' : location.pathname + filterQuery()); } catch (e) {}
  if (t === 'mov') renderMovies(); else if (t === 'radio') renderRadio(); else if (channels.length) applyFilter();
}
$('tabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b && b.dataset.tab !== tab) setTab(b.dataset.tab); };
$('movChips').onclick = e => { const b = e.target.closest('.chip'); if (b) { [movKind, movSubject] = MOVCH[+b.dataset.i]; renderMovies(); } };
$('movMore').onclick = () => { movPage++; renderMovies(true); };
let lastMore = 0;
new IntersectionObserver(es => { if (es[0].isIntersecting && tab === 'mov' && Date.now() - lastMore > 1500) { lastMore = Date.now(); $('movMore').click(); } }, { rootMargin: '600px' }).observe($('movMore'));
$('movStatus').onclick = e => { if (e.target.id === 'movRetry') renderMovies(); };
function toggleSave(id, title) {
  if (isSaved(id)) { movSaved = movSaved.filter(x => x.id !== id); toast('Removed from Saved'); }
  else { movSaved.unshift({ id, title }); toast('Saved'); }
  setObj('jbMovSaved', movSaved);
  document.querySelectorAll(`[data-save="${CSS.escape(id)}"]`).forEach(b => b.classList.toggle('saved', isSaved(id)));
  if (tab === 'mov' && movKind === 'saved') renderMovies();
}
$('movGrid').onclick = async e => {
  const h = e.target.closest('[data-save]');
  if (h) { const a = h.closest('article'); toggleSave(h.dataset.save, a.dataset.title); return; }
  const a = e.target.closest('article'); if (!a) return;
  if (a.dataset.m === '1' && !(await ageGate(a.dataset.title))) return;
  openMovie(a.dataset.mid, a.dataset.title, a.dataset.file || '');
};
function updateSaveBtn() {
  const sv = !!cur && isSaved(cur.mid), b = $('saveBtn');
  b.innerHTML = ic('heart') + (sv ? 'Saved' : 'Save');
  b.classList.toggle('!bg-red-600', sv); b.classList.toggle('!text-white', sv);
  b.querySelector('svg').style.fill = sv ? 'currentColor' : 'none';
}
$('saveBtn').onclick = () => { if (cur && cur.isMovie) { toggleSave(cur.mid, cur.name); updateSaveBtn(); } };
function savePos() { // remember where you stopped, so "Continue watching" can resume
  if (!cur || !cur.isMovie || !v.duration || !isFinite(v.duration) || v.currentTime < 5) return;
  if (v.currentTime / v.duration > .95) delete movPos[posKey()];
  else movPos[posKey()] = { id: cur.mid, file: cur.file || '', t: Math.floor(v.currentTime), d: Math.floor(v.duration), ts: Date.now(), title: cur.label || cur.name };
  const keep = Object.entries(movPos).sort((a, b) => b[1].ts - a[1].ts).slice(0, 40);
  movPos = Object.fromEntries(keep); setObj('jbMovPos', movPos);
}
v.addEventListener('timeupdate', () => { if (Date.now() - lastSave > 5000) { lastSave = Date.now(); savePos(); } });
v.addEventListener('pause', savePos);
function pickFile(files) {
  const mp4 = files.filter(f => /\.(mp4|m4v)$/i.test(f.name));
  for (const fmt of ['h.264', 'h.264 ia', 'mpeg4', '512kb mpeg4']) { const f = mp4.find(x => (x.format || '').toLowerCase() === fmt); if (f) return f; }
  return mp4[0] || files.find(f => /\.ogv$/i.test(f.name)) || null;
}
const stripHtml = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };
const HIGH = /\b(erotic|erotica|nudity|nudist|nude|sexploitation|exploitation|gore|grindhouse|x-rated|pornography|porn|sex|sexy|adult)\b/i;
const isHigh = (subj, title) => HIGH.test([].concat(subj || []).join(' ') + ' ' + (title || ''));
function ageGate(title) { // self-declared 18+ question, asked once per browser session
  try { if (sessionStorage.getItem('jbAge18') === '1') return Promise.resolve(true); } catch (e) {}
  return new Promise(res => {
    $('ageTxt').textContent = `“${title || 'This title'}” is tagged as mature content and may not be suitable for anyone under 18.`;
    $('age').classList.remove('hidden'); re($('ageCard'), 'pop');
    const done = ok => { $('age').classList.add('hidden'); if (ok) { try { sessionStorage.setItem('jbAge18', '1'); } catch (e) {} } res(ok); };
    $('ageYes').onclick = () => done(true);
    $('ageNo').onclick = () => { done(false); toast('Okay, going back'); };
    $('age').onclick = e => { if (e.target.id === 'age') $('ageNo').click(); };
  });
}
// ---- seasons & episodes (items with several video files) ----
const posKey = () => cur.mid + '#' + (cur.file || '');
let epSeason = 0;
function epInfo(f) {
  const t = (f.title || f.name).replace(/[_.]+/g, ' ');
  let m = t.match(/s(?:eason)?\s*0*(\d{1,2})\s*[-x ]?\s*e(?:p(?:isode)?)?\s*0*(\d{1,3})/i) || t.match(/\b0*(\d{1,2})x0*(\d{1,3})\b/i);
  if (m) return { season: +m[1], ep: +m[2] };
  m = t.match(/(?:^|\s)e(?:p(?:isode)?)?\s*0*(\d{1,3})\b/i) || t.match(/\bepisode\s*0*(\d{1,3})\b/i);
  return { season: null, ep: m ? +m[1] : null };
}
const epTitle = f => (f.title || f.name.replace(/\.[^.]+$/, '')).replace(/_+/g, ' ').trim();
function epLabel(f, i) { const { season, ep } = epInfo(f); return season != null && ep != null ? `S${season} E${ep}` : ep != null ? `E${ep}` : `Part ${i + 1}`; }
const dur = l => { if (!l) return ''; const n = String(l).includes(':') ? String(l).split(':').reduce((a, x) => a * 60 + +x, 0) : parseFloat(l); return n ? fmt(n) : ''; };
function episodesOf(files) {
  const groups = new Map();
  files.filter(f => /\.(mp4|m4v|ogv)$/i.test(f.name) && !/trailer|sample|preview|promo/i.test(f.name)).forEach(f => {
    const k = (f.original || f.name).replace(/\.[^.]+$/, ''); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(f);
  });
  const eps = []; groups.forEach(list => { const f = pickFile(list); if (f) eps.push(f); });
  return eps.sort((a, b) => { const x = epInfo(a), y = epInfo(b); return ((x.season ?? 0) - (y.season ?? 0)) || ((x.ep ?? 1e9) - (y.ep ?? 1e9)) || a.name.localeCompare(b.name, undefined, { numeric: true }); });
}
function renderEpisodes() {
  const eps = cur.eps, box = $('eps');
  if (eps.length < 2) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  const seasons = [...new Set(eps.map(f => epInfo(f).season).filter(x => x != null))].sort((a, b) => a - b);
  if (epSeason && !seasons.includes(epSeason)) epSeason = 0;
  $('epCount').textContent = `${eps.length} ${seasons.length || eps.some(f => epInfo(f).ep != null) ? 'episodes' : 'parts'}`;
  $('seasonChips').innerHTML = seasons.length > 1 ? [0, ...seasons].map(n => `<button class="chip ${n === epSeason ? 'on' : ''}" data-season="${n}">${n ? 'Season ' + n : 'All'}</button>`).join('') : '';
  $('epList').innerHTML = eps.map((f, i) => [f, i]).filter(([f]) => !epSeason || epInfo(f).season === epSeason).map(([f, i]) =>
    `<button data-ep="${i}" class="text-left rounded-xl t-card px-3 py-2 flex items-center justify-between gap-3 transition-colors hover:bg-[var(--chiph)] ${i === cur.epI ? '!bg-red-600 !text-white' : ''}"><span class="truncate text-sm"><b class="mr-2">${esc(epLabel(f, i))}</b>${esc(epTitle(f))}</span><span class="text-xs opacity-70 shrink-0">${dur(f.length)}</span></button>`).join('');
}
$('seasonChips').onclick = e => { const b = e.target.closest('[data-season]'); if (b && cur && cur.isMovie) { epSeason = +b.dataset.season; renderEpisodes(); } };
$('epList').onclick = e => { const b = e.target.closest('[data-ep]'); if (b && cur && cur.isMovie) playEpisode(+b.dataset.ep); };
function playEpisode(i) {
  const f = cur.eps[i]; if (!f) return;
  savePos();
  cur.epI = i; cur.file = f.name;
  const multi = cur.eps.length > 1, tag = multi ? epLabel(f, i) : '';
  cur.label = multi ? `${cur.name} · ${tag}` : cur.name;
  $('wMeta').textContent = [tag && `${tag} · ${epTitle(f)}`, cur.year, cur.lang, cur.creator, 'Internet Archive'].filter(Boolean).join(' • ');
  const pos = movPos[posKey()] || (multi ? null : movPos[cur.mid]);
  v.onloadedmetadata = () => { if (pos && pos.t > 10 && v.duration > pos.t + 10) { v.currentTime = pos.t; toast(`Resumed at ${Math.floor(pos.t / 60)}:${String(pos.t % 60).padStart(2, '0')}`); } };
  v.onerror = () => { if (cur && cur.isMovie) fail('This video could not be played. Try another one.'); };
  spin(true); $('err').classList.add('hidden');
  v.src = `${IA}/download/${encodeURIComponent(cur.mid)}/${f.name.split('/').map(encodeURIComponent).join('/')}`;
  v.play().catch(() => {});
  const s = epInfo(f).season; if (s != null && epSeason && epSeason !== s) epSeason = s;
  renderEpisodes();
}
v.addEventListener('ended', () => { if (cur && cur.isMovie && cur.eps && cur.epI < cur.eps.length - 1) { toast('Up next: ' + epLabel(cur.eps[cur.epI + 1], cur.epI + 1)); playEpisode(cur.epI + 1); } });
async function openMovie(id, title = '', file = '') {
  savePos(); v.pause(); v.removeAttribute('src'); v.load(); // so the old video's time is never saved under the new title
  if (hls) { hls.destroy(); hls = null; } renderAudio(); clearTimeout(startT); v.onloadedmetadata = null;
  cur = { name: title || 'Loading…', url: 'ia:' + id, cats: [], langs: [], isMovie: true, mid: id, id: -1, file: '', eps: [], epI: 0 };
  curVia = 0; $('err').classList.add('hidden'); spin(true);
  const link = '?m=' + encodeURIComponent(id);
  try { if (mode !== 'watch') history.pushState({ w: 1 }, '', link); else history.replaceState(history.state, '', link); } catch (e) {}
  $('wTitle').textContent = title; $('wMeta').textContent = ''; $('wDesc').textContent = ''; $('related').innerHTML = ''; $('eps').classList.add('hidden');
  $('relH').classList.add('hidden'); $('saveBtn').classList.remove('hidden'); updateSaveBtn();
  setMode('watch'); $('watch').scrollTop = 0; v.playbackRate = 1; syncMovieUi();
  try {
    const r = await fetch(`${IA}/metadata/${encodeURIComponent(id)}`);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    if (!cur || cur.mid !== id) return; // you moved on
    const md = j.metadata || {};
    cur.name = one(md.title) || title || id; cur.year = one(md.year); cur.creator = one(md.creator); cur.lang = langLabel(md.language);
    document.title = `${cur.name} – Watch Free | JMB TV`; $('wTitle').textContent = cur.name;
    if (isHigh(md.subject, cur.name) && !(await ageGate(cur.name))) { // mature: ask before anything plays
      if (cur && cur.mid === id) { closePlayer(); if (history.state && history.state.w) history.back(); }
      return;
    }
    if (!cur || cur.mid !== id) return;
    $('wDesc').textContent = stripHtml([].concat(md.description || '').join(' ')).slice(0, 900);
    const eps = episodesOf(j.files || []);
    if (!eps.length) throw new Error('no playable video file');
    cur.eps = eps;
    const last = Object.values(movPos).filter(x => x.id === id).sort((a, b) => b.ts - a.ts)[0];
    const want = file || (last && last.file) || '';
    const i = Math.max(0, eps.findIndex(f => f.name === want));
    epSeason = epInfo(eps[i]).season || 0;
    playEpisode(i);
  } catch (e) { if (cur && cur.mid === id) fail(`This title could not be loaded (${e.message}). Try another one.`); }
}
function reopen() { // expand the mini-player back to the watch page
  if (!cur) return;
  if (!cur.isMovie) return openWatch(cur);
  try { history.pushState({ w: 1 }, '', '?m=' + encodeURIComponent(cur.mid)); } catch (e) {}
  setMode('watch');
}

// ---- Player extras for movies: seek bar, skip 10s, speed, hold for 2x ----
const SPEEDS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const fmt = t => { t = Math.max(0, Math.floor(t || 0)); const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), sc = t % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(sc).padStart(2, '0'); };
let seeking = false, dragRatio = 0, lastTap = 0, tapT = 0, hold2 = false, holdT2 = 0, prevRate = 1;
function syncMovieUi() { // movie-only controls are hidden for live channels
  const m = !!(cur && cur.isMovie);
  stage.classList.toggle('movie', m);
  ['seek', 'skipB', 'skipF', 'timeTxt', 'speedWrap'].forEach(id => $(id).classList.toggle('hidden', !m));
  if (!m) { v.playbackRate = 1; $('spdMenu').classList.add('hidden'); }
  updateSeek();
}
function updateSeek() {
  if (!cur || !cur.isMovie) return;
  const d = v.duration, t = seeking ? dragRatio * (d || 0) : v.currentTime;
  if (!isFinite(d) || !d) { $('timeTxt').textContent = fmt(t); return; }
  let b = 0; for (let i = 0; i < v.buffered.length; i++) if (v.buffered.start(i) <= v.currentTime + .5 && v.buffered.end(i) >= v.currentTime) b = v.buffered.end(i);
  const pc = t / d * 100;
  $('seekFill').style.width = pc + '%'; $('seekKnob').style.left = pc + '%'; $('seekBuf').style.width = Math.max(b, t) / d * 100 + '%';
  $('timeTxt').innerHTML = `${fmt(t)} / ${fmt(d)}<span class="hidden sm:inline"> · ${fmt(d - t)} left</span>`;
}
['timeupdate', 'progress', 'durationchange', 'loadedmetadata', 'seeked'].forEach(ev => v.addEventListener(ev, updateSeek));
const seekEl = $('seek');
const ratioAt = e => { const rc = seekEl.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - rc.left) / rc.width)); };
seekEl.addEventListener('pointerdown', e => { if (!isFinite(v.duration)) return; seeking = true; dragRatio = ratioAt(e); seekEl.classList.add('drag'); seekEl.setPointerCapture(e.pointerId); updateSeek(); });
seekEl.addEventListener('pointermove', e => {
  if (!isFinite(v.duration)) return;
  const q = ratioAt(e), tip = $('seekTip'); tip.textContent = fmt(q * v.duration); tip.style.left = q * 100 + '%'; tip.classList.remove('hidden');
  if (seeking) { dragRatio = q; updateSeek(); }
});
seekEl.addEventListener('pointerup', e => { if (!seeking) return; seeking = false; seekEl.classList.remove('drag'); v.currentTime = ratioAt(e) * v.duration; wake(); updateSeek(); });
seekEl.addEventListener('pointercancel', () => { seeking = false; seekEl.classList.remove('drag'); });
seekEl.addEventListener('pointerleave', () => $('seekTip').classList.add('hidden'));
function seekBy(sec, side) {
  const d = v.duration; if (!isFinite(d)) return;
  v.currentTime = Math.min(d, Math.max(0, v.currentTime + sec)); wake();
  const h = $(side === 'l' ? 'hintL' : 'hintR'); h.textContent = (sec > 0 ? '+' : '−') + Math.abs(sec) + 's'; re(h, 'show');
}
$('skipB').onclick = () => seekBy(-10, 'l'); $('skipF').onclick = () => seekBy(10, 'r');
function renderSpeed() {
  $('spd').textContent = v.playbackRate + '×';
  $('spdMenu').innerHTML = SPEEDS.map(x => `<button data-s="${x}" class="w-full flex items-center justify-between gap-4 px-3 py-1.5 rounded-lg text-left hover:bg-white/15 ${x === v.playbackRate ? 'text-red-400 font-semibold' : 'text-white'}"><span>${x === 1 ? 'Normal' : x + '×'}</span>${x === v.playbackRate ? ic('check', 16) : ''}</button>`).join('');
}
v.addEventListener('ratechange', renderSpeed);
$('spd').onclick = () => { const m = $('spdMenu'); m.classList.toggle('hidden'); if (!m.classList.contains('hidden')) re(m, 'menu-in'); };
$('spdMenu').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { v.playbackRate = +b.dataset.s; $('spdMenu').classList.add('hidden'); } };
document.addEventListener('click', e => { if (!e.target.closest('#speedWrap')) $('spdMenu').classList.add('hidden'); });
function stepSpeed(d) { const i = SPEEDS.indexOf(v.playbackRate); v.playbackRate = SPEEDS[Math.min(SPEEDS.length - 1, Math.max(0, (i < 0 ? 3 : i) + d))]; }
renderSpeed();
// press and hold the picture = 2x speed until you let go
v.addEventListener('pointerdown', e => {
  if (mode !== 'watch' || !cur || !cur.isMovie || e.button > 0) return;
  clearTimeout(holdT2);
  holdT2 = setTimeout(() => { if (v.paused) return; hold2 = true; prevRate = v.playbackRate; v.playbackRate = 2; $('boost').classList.remove('hidden'); }, 450);
});
const endHold2 = () => { clearTimeout(holdT2); if (hold2) { v.playbackRate = prevRate; $('boost').classList.add('hidden'); setTimeout(() => hold2 = false, 150); } };
['pointerup', 'pointercancel', 'pointerleave'].forEach(t => v.addEventListener(t, endHold2));
v.addEventListener('contextmenu', e => { if (mode === 'watch') e.preventDefault(); });

// ---- Home extras: favorites, hero, picks, radio, accent colors, shortcuts ----
let fav = new Set(getObj('jbFav', [])), favOnly = false;
function toggleFav(c, btn) {
  if (!c || !c.url) return;
  if (fav.has(c.url)) { fav.delete(c.url); toast('Removed from Favorites'); } else { fav.add(c.url); toast('Added to Favorites'); }
  setObj('jbFav', [...fav]);
  const saved = fav.has(c.url);
  document.querySelectorAll(`[data-fav="${c.id}"]`).forEach(b => b.classList.toggle('saved', saved));
  if (btn) {
    btn.classList.toggle('saved', saved);
    btn.setAttribute('aria-pressed', String(saved));
    btn.setAttribute('aria-label', (saved ? 'Remove ' : 'Add ') + c.name + (saved ? ' from' : ' to') + ' favourites');
  }
  if (favOnly) applyFilter();
}
function countUp(el, n) {
  const t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / 900); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))).toLocaleString(); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function buildHome() {
  countUp($('stCh'), channels.length); countUp($('stCat'), new Set(channels.flatMap(c => c.cats)).size);
  let seed = Math.floor(Date.now() / 864e5) || 1; // same picks all day
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const pool = channels.filter(c => c.logo && !bad.has(c.url));
  for (let i = pool.length - 1; i > 0 && i > pool.length - 40; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const picks = pool.slice(-14);
  $('picks').innerHTML = picks.map((c, i) => `<div class="shrink-0 w-44 sm:w-56">${card(c, i)}</div>`).join('');
  $('picksWrap').classList.toggle('hidden', !picks.length || !$('hero').offsetParent);
}
$('heroRnd').onclick = () => { const pool = channels.filter(c => !bad.has(c.url)); if (pool.length) openWatch(pool[Math.floor(Math.random() * pool.length)]); };
$('heroMov').onclick = () => setTab('mov'); $('heroRadio').onclick = () => setTab('radio');
$('picks').onclick = e => clickCard(e);
$('movRnd').onclick = async () => {
  try {
    const kind = movKind === 'saved' || movKind === 'recent' ? 'discover' : movKind;
    const res = await iaSearch('', movSubject, 1 + Math.floor(Math.random() * 20), movMat, KIND_COLL[kind] || MAIN, 'downloads desc', movLang);
    const d = res.docs[Math.floor(Math.random() * res.docs.length)];
    if (!d) return toast('Nothing found, try again');
    if (isHigh(d.subject, one(d.title)) && !(await ageGate(one(d.title)))) return;
    openMovie(d.identifier, one(d.title));
  } catch (e) { toast('Could not pick a movie right now'); }
};

// ---- Radio (community Radio Browser directory) ----
const RB = ['https://de1.api.radio-browser.info', 'https://nl1.api.radio-browser.info', 'https://at1.api.radio-browser.info'];
const RADIO_TAGS = ['Top', 'Pop', 'Rock', 'News', 'Talk', 'Jazz', 'Classical', 'Hip hop', 'Electronic', 'Country', 'Bollywood', 'Reggae', 'Lounge', 'Kids'];
let radioTag = '', radioList = [], radioTok = 0, radioNow = -1;
const ra = new Audio(); ra.preload = 'none';
async function rbFetch(path) { for (const b of RB) { try { const x = await fetch(b + path); if (x.ok) return await x.json(); } catch (e) {} } throw new Error('directory unreachable'); }
const radioCard = (x, i) => `<button data-r="${i}" class="mv text-left flex items-center gap-3 rounded-xl t-card p-3 hover:-translate-y-0.5 hover:shadow-lg transition ${radioNow === i ? 'ring-2' : ''}" style="animation-delay:${Math.min(i, 20) * 25}ms">
  <span class="w-12 h-12 shrink-0 rounded-lg bg-red-600 text-white flex items-center justify-center font-bold overflow-hidden relative">${esc(((x.name || '?').trim()[0] || '?').toUpperCase())}${x.favicon && /^https:/i.test(x.favicon) ? `<img src="${esc(x.favicon)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-img-remove class="absolute inset-0 w-full h-full object-cover bg-white">` : ''}</span>
  <span class="min-w-0"><span class="block font-medium truncate">${esc((x.name || 'Station').trim())}</span><span class="block text-xs t-muted truncate">${esc([x.countrycode, (x.tags || '').split(',').slice(0, 2).filter(Boolean).join(', '), x.bitrate ? x.bitrate + ' kbps' : ''].filter(Boolean).join(' · '))}</span></span></button>`;
async function renderRadio() {
  const tok = ++radioTok, g = $('radioGrid'), st = $('radioStatus');
  $('radioChips').innerHTML = RADIO_TAGS.map(n => { const tg = n === 'Top' ? '' : n.toLowerCase(); return `<button class="chip ${tg === radioTag ? 'on' : ''}" data-t="${tg}">${n}</button>`; }).join('');
  g.innerHTML = SKEL.repeat(8); st.textContent = '';
  const p = new URLSearchParams({ limit: '80', hidebroken: 'true', order: 'clickcount', reverse: 'true' });
  const q = $('q').value.trim(); if (q) p.set('name', q); if (radioTag) p.set('tag', radioTag);
  try {
    let list = await rbFetch('/json/stations/search?' + p);
    if (tok !== radioTok) return;
    if (location.protocol === 'https:') list = list.filter(x => /^https:/i.test(x.url_resolved || x.url || ''));
    radioList = list; g.innerHTML = list.map(radioCard).join('');
    st.textContent = list.length ? `${list.length} stations` : 'No stations found. Try another search.';
  } catch (e) { if (tok === radioTok) { g.innerHTML = ''; st.innerHTML = 'Could not reach the radio directory. <button id="radioRetry" class="underline">Retry</button>'; } }
}
function playRadio(i) {
  const x = radioList[i]; if (!x) return;
  radioNow = i; v.pause();
  ra.src = x.url_resolved || x.url; ra.play().catch(() => toast('This station could not be played'));
  $('rbName').textContent = (x.name || 'Station').trim();
  $('rbMeta').textContent = [x.countrycode, (x.tags || '').split(',').slice(0, 2).filter(Boolean).join(', ')].filter(Boolean).join(' · ');
  $('radioBar').classList.remove('hidden'); re($('radioBar'), 'enter'); document.body.style.paddingBottom = '4.5rem';
  document.querySelectorAll('#radioGrid [data-r]').forEach(b => b.classList.toggle('ring-2', +b.dataset.r === i));
  if (x.stationuuid) rbFetch('/json/url/' + x.stationuuid).catch(() => {}); // counts a listen for the directory
  if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: x.name || 'Station', artist: 'JMB TV Radio' });
}
ra.onplay = ra.onpause = () => setIcon($('rbPlay'), ra.paused ? 'play' : 'pause');
ra.onerror = () => { if (ra.getAttribute('src')) toast('This station is unavailable right now'); };
$('rbPlay').onclick = () => ra.paused ? ra.play().catch(() => {}) : ra.pause();
$('rbClose').onclick = () => { ra.pause(); ra.removeAttribute('src'); ra.load(); $('radioBar').classList.add('hidden'); document.body.style.paddingBottom = ''; radioNow = -1; document.querySelectorAll('#radioGrid .ring-2').forEach(b => b.classList.remove('ring-2')); };
$('rbVol').oninput = e => { ra.volume = +e.target.value; };
$('radioGrid').onclick = e => { const b = e.target.closest('[data-r]'); if (b) playRadio(+b.dataset.r); };
$('radioChips').onclick = e => { const b = e.target.closest('.chip'); if (b) { radioTag = b.dataset.t; renderRadio(); } };
$('radioStatus').onclick = e => { if (e.target.id === 'radioRetry') renderRadio(); };
v.addEventListener('playing', () => { if (!ra.paused) ra.pause(); }); // video and radio never overlap
setIcon($('rbPlay'), 'play');

// ---- Accent color, shortcuts help, scroll progress, tab hidden ----
function setAccent(c) {
  document.documentElement.style.setProperty('--accent', c); setObj('jbAccent', c);
  document.querySelectorAll('#accents [data-a]').forEach(b => b.classList.toggle('on', b.dataset.a === c));
}
$('accents').onclick = e => { const b = e.target.closest('[data-a]'); if (b) setAccent(b.dataset.a); };
setAccent(getObj('jbAccent', '#dc2626'));
const keysOpen = () => !$('keys').classList.contains('hidden');
function toggleKeys(on) { $('keys').classList.toggle('hidden', !on); if (on) re($('keysCard'), 'pop'); }
$('keysLink').onclick = () => toggleKeys(true); $('keysClose').onclick = () => toggleKeys(false);
$('keys').onclick = e => { if (e.target.id === 'keys') toggleKeys(false); };
document.addEventListener('keydown', e => {
  if (e.key === '?' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); toggleKeys(!keysOpen()); }
  else if (e.key === 'Escape' && keysOpen()) { toggleKeys(false); e.stopImmediatePropagation(); }
});
addEventListener('scroll', () => { const h = document.documentElement; $('progress').style.width = scrollY / Math.max(1, h.scrollHeight - innerHeight) * 100 + '%'; }, { passive: true });
document.addEventListener('visibilitychange', () => { if (document.hidden) stopPreview(); });

// ---- Toast ----
let toastT;
function toast(msg, undo) {
  const t = $('toast'); $('toastTxt').textContent = msg;
  $('toastAct').classList.toggle('hidden', !undo);
  $('toastAct').onclick = () => { if (undo) undo(); t.classList.add('hidden'); };
  t.classList.remove('hidden'); re(t, 'toast-in');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hidden'), 5000);
}

// ---- Recently watched (saved in this browser only) ----
let recent = store.get('jbRecent');
const saveRecent = () => store.set('jbRecent', recent);
function addRecent(c) {
  recent = [{ name: c.name, logo: c.logo, url: c.url, cats: c.cats, langs: c.langs || [], tvg: c.tvg || '' }, ...recent.filter(x => x.url !== c.url)].slice(0, 24);
  saveRecent(); renderRecent();
}
const rcard = (x, i) => `<article data-r="${i}" class="rc group relative shrink-0 w-40 sm:w-52 cursor-pointer" style="animation-delay:${Math.min(i, 8) * 40}ms">
  <div class="thumb relative aspect-video rounded-xl t-card flex items-center justify-center overflow-hidden"><span class="text-2xl font-bold text-gray-600">${esc(x.name.trim().slice(0, 2).toUpperCase())}</span>${x.logo ? `<img src="${esc(x.logo)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.classList.add('ld')" onerror="this.remove()" class="absolute inset-0 w-full h-full object-contain p-3">` : ''}</div>
  <button data-del="${i}" class="del absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-red-600" title="Remove from recent">${ic('close', 14)}</button>
  <h3 class="mt-2 text-sm font-medium line2">${esc(x.name)}</h3></article>`;
function renderRecent() {
  $('recentWrap').classList.toggle('hidden', !recent.length);
  $('recent').innerHTML = recent.map(rcard).join('');
}
$('recent').onclick = e => {
  const d = e.target.closest('[data-del]');
  if (d) {
    const i = +d.dataset.del, gone = recent[i]; recent.splice(i, 1); saveRecent(); renderRecent();
    return toast('Removed from recent', () => { recent.splice(i, 0, gone); saveRecent(); renderRecent(); });
  }
  const a = e.target.closest('article'), x = a && recent[+a.dataset.r];
  if (x) openWatch(channels.find(c => c.url === x.url) || { ...x, id: -1 });
};
$('recentClear').onclick = () => {
  const old = recent; recent = []; saveRecent(); renderRecent();
  toast('Recent history cleared', () => { recent = old; saveRecent(); renderRecent(); });
};

// ---- Category chips, surprise, back-to-top, shortcuts ----
function buildChips() {
  const n = {}; channels.forEach(c => c.cats.forEach(k => n[k] = (n[k] || 0) + 1));
  const top = Object.keys(n).filter(k => k !== 'Undefined' && k !== 'Uncategorized').sort((a, b) => n[b] - n[a]).slice(0, 16);
  $('chips').innerHTML = '<button class="chip" data-fav="1">★ Favorites</button>' + ['', ...top].map(k => `<button class="chip" data-c="${esc(k)}">${k ? esc(k) : 'All'}</button>`).join('');
}
function syncChips() { document.querySelectorAll('#chips .chip').forEach(b => b.classList.toggle('on', b.dataset.fav ? favOnly : !favOnly && b.dataset.c === $('cat').value)); }
$('chips').onclick = e => {
  const b = e.target.closest('.chip'); if (!b) return;
  if (b.dataset.fav) favOnly = !favOnly; else { favOnly = false; $('cat').value = b.dataset.c; }
  applyFilter();
};
$('rndBtn').onclick = () => { const playable = filtered.filter(c => !c.officialOnly); if (!playable.length) return toast('No public stream listings in this list'); openWatch(playable[Math.floor(Math.random() * playable.length)]); };
$('toTop').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
addEventListener('scroll', () => {
  const show = scrollY > 700 && mode !== 'watch', el = $('toTop');
  if (show === !el.classList.contains('hidden')) return;
  el.classList.toggle('hidden', !show); if (show) re(el, 'pop');
}, { passive: true });
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) && mode !== 'watch') { e.preventDefault(); $('q').focus(); }
});

// ---- Grid ----
function card(c, i = 0) {
  if (c.officialOnly) {
    const mark=esc(c.officialMark||c.name.slice(0,2).toUpperCase());
    return `<article class="tv-channel-card tv-official-directory-card group" aria-label="${esc(c.name)} official broadcaster page" style="animation-delay:${Math.min(i,24)*30}ms">
      <div class="relative aspect-video rounded-xl t-card flex items-center justify-center overflow-hidden thumb">
        <span class="tv-official-mark" style="--official-accent:${esc(c.officialColor)}">${mark}</span>
        <button type="button" data-local-fav="${esc(c.id)}" class="heart fv tv-official-favorite absolute top-1.5 right-1.5 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-red-600 ${fav.has(c.officialUrl) ? 'saved' : ''}" aria-label="${fav.has(c.officialUrl) ? 'Remove ' : 'Add '}${esc(c.name)} ${fav.has(c.officialUrl) ? 'from' : 'to'} favourites" aria-pressed="${fav.has(c.officialUrl)}" title="Favourite">${ic('heart',16)}</button>
        <span class="tv-official-badge">OFFICIAL SOURCE</span>
      </div>
      <h3 class="mt-2 text-sm font-medium line2">${esc(c.name)}</h3>
      <p class="text-xs t-muted truncate">India · Malayalam · ${esc(c.cats[0])}</p>
      <a class="tv-official-link" data-official-link href="${esc(c.officialUrl)}" target="_blank" rel="noopener noreferrer">Open official source <span>↗</span></a>
    </article>`;
  }
  const ini = esc(c.name.trim().slice(0, 2).toUpperCase());
  return `<article data-id="${c.id}" tabindex="0" role="group" aria-label="Channel: ${esc(c.name)}. Press Enter to watch." class="tv-channel-card cursor-pointer group" style="animation-delay:${Math.min(i, 24) * 30}ms">
    <div class="relative aspect-video rounded-xl t-card flex items-center justify-center overflow-hidden thumb">
      <span class="text-3xl font-bold text-gray-600">${ini}</span>
      ${c.logo ? `<img src="${esc(c.logo)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.classList.add('ld')" onerror="this.remove()" class="absolute inset-0 w-full h-full object-contain p-4 t-card transition-transform duration-300 group-hover:scale-110">` : ''}
      <button data-fav="${c.id}" class="heart fv absolute top-1.5 right-1.5 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-red-600 ${fav.has(c.url) ? 'saved' : ''}" title="Favorite">${ic('heart', 16)}</button>
      <span class="absolute bottom-1 right-1 z-10 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1"><i class="dot"></i>LISTED</span>
    </div>
    <h3 class="mt-2 text-sm font-medium line2">${esc(c.name)}</h3>
    <p class="text-xs t-muted truncate">${esc([...(c.areas || []).slice(0, 1), ...(c.langs || []).slice(0, 1), ...(c.cats || []).slice(0, 1)].join(' · '))}</p></article>`;
}
function normaliseSearch(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}
function filterQuery() { // keep the current channel filters shareable
  const p = new URLSearchParams(), q = $('q').value.trim(), cat = $('cat').value, lang = $('lang').value, area = $('area').value;
  if (q) p.set('q', q); if (cat) p.set('cat', cat); if (lang) p.set('lang', lang); if (area) p.set('area', area);
  const qs = p.toString(); return qs ? '?' + qs : '';
}
function syncUrl() { // keep the address bar in step with the controls so a filtered view can be shared
  if (mode === 'watch' || tab !== 'tv') return;
  try { history.replaceState(history.state, '', location.pathname + filterQuery()); } catch (e) {}
}
function resetFilters() { // clear search, categories, languages and regions
  $('q').value = ''; $('cat').value = ''; $('lang').value = ''; $('area').value = ''; qStore.tv = ''; favOnly = false;
  clearTimeout(t); applyFilter(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function applyUrlState() { // make the controls (and the grid) follow the address bar after Back / Forward
  const P = new URLSearchParams(location.search);
  if (P.get('c') || P.get('m') || P.get('tab')) return;
  const has = (sel, v) => [...sel.options].some(o => o.value === v) ? v : '';
  const q = P.get('q') || '', cat = has($('cat'), P.get('cat') || ''), lang = has($('lang'), P.get('lang') || ''), area = has($('area'), P.get('area') || '');
  if (q === $('q').value.trim() && cat === $('cat').value && lang === $('lang').value && area === $('area').value) return;
  $('q').value = q; $('cat').value = cat; $('lang').value = lang; $('area').value = area;
  if (channels.length) applyFilter();
}
function applyFilter() {
  const q = normaliseSearch($('q').value), cat = $('cat').value, lang = $('lang').value, area = $('area').value;
  // Bigg Boss is a programme, not a channel name. Map this search to its broadcaster's channel listings.
  const isBiggBossSearch = /\bbigg?\s*boss\b/.test(q);
  const channelSearch = isBiggBossSearch ? 'asianet' : q;
  const showHint = $('showSearchHint');
  if (showHint) showHint.classList.toggle('hidden', !isBiggBossSearch);
  const directoryMatches = channels.filter(c => {
    const haystack = normaliseSearch([c.name, c.tvg, ...(c.cats || []), ...(c.langs || []), ...(c.areas || [])].join(' '));
    const isTwentyFour = /^(24 news|twenty four)(?:\\s|$)/.test(normaliseSearch([c.name,c.tvg].join(' ')));
    const isKeralaTwentyFour = (c.areas||[]).some(x=>normaliseSearch(x)==="india") &&
      (c.langs||[]).some(x=>normaliseSearch(x).includes("malayalam"));
    // Do not let an unrelated 24 News listing (for example, from Pakistan)
    // occupy the Kerala 24 News slot.
    if(isTwentyFour&&!isKeralaTwentyFour)return false;
    return (!hideBad || !bad.has(c.url)) && (!favOnly || fav.has(c.url)) && (!cat || c.cats.includes(cat)) && (!lang || c.langs.includes(lang)) && (!area || (c.areas || []).includes(area)) && (!channelSearch || haystack.includes(channelSearch));
  });
  // If a broadcaster has no matching public stream listing, keep it discoverable
  // in the same grid with a clearly labelled official-source link, never a fake Play action.
  const officialMatches = LOCAL_BROADCASTS.filter(item => {
    if (localHasListing(item)) return false;
    if (favOnly && !fav.has(item.url)) return false;
    const haystack = normaliseSearch([item.name,item.kind,item.desc,...item.aliases].join(" "));
    const group = item.category || (item.kind.includes("NEWS") ? "News" : item.kind === "EDUCATION" ? "Education" : "Entertainment");
    const itemLanguages = Array.isArray(item.languages) ? item.languages : [item.language || "Malayalam"];
    return (!channelSearch || haystack.includes(channelSearch)) &&
      (!cat || normaliseSearch(group) === normaliseSearch(cat)) &&
      (!lang || itemLanguages.some(value => normaliseSearch(value) === normaliseSearch(lang))) &&
      (!area || normaliseSearch(area) === normaliseSearch(item.area || "India"));
  }).map(localCardItem);
  filtered = directoryMatches.concat(officialMatches);
  // Keep the Kerala favourites near the top of the general directory too.
  const preferredNames = [
    ["asianet","asianet tv"],
    ["24 news kerala","24 news","twenty four","twentyfour"],
    ["mazhavil manorama","mazhavil"],
    ["kairali tv","kairali"],
    ["flowers tv","flowers"],
    ["surya tv","surya"],
    ["asianet news"],
    ["manorama news"],
    ["mathrubhumi news"],
    ["news18 kerala","news 18 kerala"],
    ["reporter tv","reporter live"],
    ["mediaone","media one"],
    ["kairali news"],
    ["amrita tv"],
    ["janam tv"],
    ["jaihind tv","jaihind news"],
    ["kaumudy tv"],
    ["dd malayalam"],
    ["zee keralam"],
    ["victers","kite victers"],
    ["jeevan tv","jeevan"],
    ["shekinah tv","shekinah"],
    ["news malayalam 24x7","news malayalam"],
    ["goodness tv","goodness"],
    ["harvest tv 24x7","harvest tv","harvest"],
    ["powervision tv","powervision"],
    ["shalom tv","shalom"],
    ["dd national"],
    ["dd news","doordarshan news"],
    ["dd sports"],
    ["dd bharati"],
    ["dd kisan"],
    ["dd urdu"],
    ["dd india"],
    ["dd tamil","dd podhigai"],
    ["dd bangla"],
    ["dd arunprabha"],
    ["dd tripura"],
    ["dd saptagiri"],
    ["dd chandana"],
    ["dd sahyadri"],
    ["dd girnar"],
    ["dd uttarakhand"],
    ["dd himachal pradesh","dd himachal"],
    ["dd kashir","dd kashmir"],
    ["dd assam"],
    ["dd punjabi"],
    ["dd rajasthan"],
    ["dd jharkhand"],
    ["dd madhya pradesh"],
    ["dd uttar pradesh"],
    ["dd bihar"],
    ["dd yadagiri"],
    ["dd chhattisgarh"],
    ["dd odisha","dd oriya"]
  ];
  const priority = channel => {
    const name = normaliseSearch([channel.name, channel.tvg].join(" "));
    const index = preferredNames.findIndex(group => group.some(alias =>
      name === alias || name.startsWith(alias + " hd") || name.startsWith(alias + " sd") || name.startsWith(alias + " live")
    ));
    return index < 0 ? 999 : index;
  };
  filtered.sort((a, b) => priority(a) - priority(b));
  stopPreview(); $('grid').innerHTML = ''; shown = 0;
  syncUrl(); refreshBar();
  if (!filtered.length) $('grid').innerHTML = '<div class="col-span-full text-center t-muted py-16">' + (favOnly && !fav.size ? 'No favorites yet. Tap the heart on any channel.' : isBiggBossSearch ? 'No Asianet channel entries match the current filters. Clear the filters or try searching Asianet.' : 'No channels match.') + ' <button id="noRes" class="underline hover:text-red-500">Clear filters</button></div>';
  more();
}
function more() {
  $('grid').insertAdjacentHTML('beforeend', filtered.slice(shown, shown + PAGE).map(card).join(''));
  shown = Math.min(shown + PAGE, filtered.length);
  $('more').classList.toggle('hidden', shown >= filtered.length);
}
let t;
const stopQueued = () => clearTimeout(t);
const runSearch = () => { clearTimeout(t); tab === 'mov' ? searchMovies() : tab === 'radio' ? renderRadio() : applyFilter(); };
const queueFilter = () => { clearTimeout(t); t = setTimeout(runSearch, 250); };
$('q').oninput = queueFilter;
$('showSearchClear').onclick = () => { $('q').value = ''; applyFilter(); $('q').focus(); };
$('q').addEventListener('search', queueFilter); // the clear (x) button in Safari / iOS fires "search"
$('q').addEventListener('change', runSearch);
$('q').addEventListener('keydown', e => {
  if (e.key === 'Enter') runSearch();
  else if (e.key === 'Escape' && $('q').value) { e.stopPropagation(); $('q').value = ''; runSearch(); }
});
$('cat').onchange = $('lang').onchange = $('area').onchange = applyFilter;
$('more').onclick = more;
const clickCard = e => {
  if (e.target.closest('#noRes')) return resetFilters();
  if (e.target.closest('[data-official-link]')) return;
  const localButton = e.target.closest('[data-local-fav]');
  if (localButton) {
    const item = LOCAL_BROADCASTS.find(x => x.id === localButton.dataset.localFav);
    if (item) return toggleFav({ id:"local-"+item.id, name:item.name, url:item.url }, localButton);
    return;
  }
  const fb = e.target.closest('[data-fav]');
  if (fb) return toggleFav(channels[+fb.dataset.fav], fb);
  if (held) return;
  const a = e.target.closest('article[data-id]');
  if (a) openWatch(channels[+a.dataset.id]);
};
$('grid').oncontextmenu = e => { if (matchMedia('(pointer: coarse)').matches && e.target.closest('article')) e.preventDefault(); };
$('grid').onclick = clickCard; $('related').onclick = clickCard;
const activateChannelCard = e => {
  if ((e.key !== 'Enter' && e.key !== ' ') || e.target.closest('button,a,input')) return;
  const cardEl = e.target.closest('article[data-id]');
  if (!cardEl) return;
  e.preventDefault();
  const channel = channels.find(c => c.id === Number(cardEl.dataset.id));
  if (channel) openWatch(channel);
};
$('grid').addEventListener('keydown', activateChannelCard);
$('related').addEventListener('keydown', activateChannelCard);

// ---- Live preview on cards: hover (mouse) or press-and-hold (touch) ----
let pv = null, hoverArt = null, hoverT = 0, holdT = 0, held = false;
function stopPreview() { if (!pv) return; if (pv.hls) pv.hls.destroy(); pv.box.remove(); pv = null; }
function startPreview(art) {
  stopPreview();
  const nc = navigator.connection; if (nc && (nc.saveData || /2g/.test(nc.effectiveType))) return; // save data
  const c = channels[+art.dataset.id]; if (!c || !art.isConnected) return;
  const box = document.createElement('div');
  box.className = 'pv absolute inset-0 z-[5] bg-black flex items-center justify-center';
  box.innerHTML = '<video muted playsinline autoplay class="absolute inset-0 w-full h-full object-contain"></video><div class="w-7 h-7 rounded-full border-4 border-white/25 border-t-red-500 animate-spin"></div>';
  art.querySelector('.thumb').appendChild(box);
  const el = box.querySelector('video'), src = url(c.url);
  el.addEventListener('playing', () => { const sp = box.querySelector('.animate-spin'); if (sp) sp.remove(); });
  pv = { box, hls: null };
  if (el.canPlayType('application/vnd.apple.mpegurl')) {
    el.src = src; el.play().catch(() => {});
  } else {
    ensureHls().then(HlsLib => {
      if (!pv || pv.box !== box || !art.isConnected || !HlsLib.isSupported()) return;
      const h = pv.hls = new HlsLib({ startLevel: 0, capLevelToPlayerSize: true, maxBufferLength: 8 });
      h.loadSource(src); h.attachMedia(el);
      h.on(HlsLib.Events.MANIFEST_PARSED, () => el.play().catch(() => {}));
      h.on(HlsLib.Events.ERROR, (_, d) => { if (d.fatal) stopPreview(); });
    }).catch(() => { if (pv && pv.box === box) stopPreview(); });
  }
}
const CARD = '#grid article, #related article, #picks article';
document.addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse') return;
  const a = e.target.closest(CARD);
  if (a === hoverArt) return;
  hoverArt = a; clearTimeout(hoverT); stopPreview();
  if (a) hoverT = setTimeout(() => startPreview(a), 500);
});
document.documentElement.addEventListener('mouseleave', () => { hoverArt = null; clearTimeout(hoverT); stopPreview(); });
document.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse') return;
  const a = e.target.closest(CARD); if (!a) return;
  clearTimeout(holdT); holdT = setTimeout(() => { held = true; startPreview(a); }, 450);
});
const endHold = () => { clearTimeout(holdT); if (held) { stopPreview(); setTimeout(() => held = false, 350); } };
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, endHold));

// ---- Playback ----
function netMsg(c, d, viaProx) {
  const code = d.response && d.response.code;
  if (viaProx && code >= 400) return `The JMB proxy reached this stream, but the broadcaster answered ${code}. The stream may be offline or may not permit this type of playback.`;
  if (code === 404 || code === 410) return 'This channel is offline (stream not found).';
  if (code === 401 || code === 403) return `The broadcaster refused access (${code}). JMB MEDIA cannot override provider permissions or regional restrictions.`;
  if (code >= 500) return `The broadcaster has a server problem (${code}). Try again later.`;
  if (viaProx) return 'The JMB proxy was attempted, but the browser could not complete this stream request. Test the JMB proxy connection; the broadcaster may also block third-party playback.';
  if (!proxyList().length) return 'Direct-only playback is selected. Turn on the JMB proxy in Playback options to try compatible public streams through the JMB Worker.';
  if (/^http:/.test(c.url) && location.protocol === 'https:') return 'This stream is HTTP-only or offline. JMB TV will try the configured JMB proxy next.';
  return 'The direct stream could not be reached. JMB TV will now retry through the configured JMB proxy. If that attempt also fails, the broadcaster may be offline or may not permit browser playback.';
}
// Tries the direct stream first, then each enabled proxy. With a proxy, the ORIGINAL playlist URL is
// loaded and every request (playlist + video pieces) is routed through the proxy, so HTTP-only
// and relative links work too.
let curVia = 0, proxyFails = 0, startT = 0, vidT = 0;
let streamAttempt = 0;
async function startStream(c, n = 0) {
  const attempt = ++streamAttempt;
  if (n === 0) savePos();
  v.onloadedmetadata = null;
  clearTimeout(startT);
  cur = c; curVia = n;
  $('err').classList.add('hidden');
  $('bigPlay').classList.remove('hidden');
  spin(true); syncMovieUi();

  if (hls) { hls.destroy(); hls = null; }
  v.pause();
  v.removeAttribute('src');
  v.load();
  renderAudio();

  const px = proxyList(), via = n > 0 ? px[n - 1] : null, total = px.length + 1;
  const src = via ? c.url : url(c.url);
  const isCurrent = () => attempt === streamAttempt && cur === c && curVia === n;
  const next = () => {
    if (!isCurrent() || n + 1 >= total) return false;
    startStream(c, n + 1);
    return true;
  };
  const markReady = () => {
    if (!isCurrent()) return;
    clearTimeout(startT);
    proxyFails = 0;
    spin(false);
  };
  let recoveries = 0;
  startT = setTimeout(() => {
    if (!isCurrent()) return;
    if (v.currentTime > 0) { markReady(); return; }
    if (!next()) giveUp(c, {}, n, 'This channel did not send a playable stream in time. It may be offline or unavailable to this browser. Try its official source or another channel.');
  }, 18000);

  // Verify the JMB Worker origin before sending a playlist through it.
  // This catches an outdated Cloudflare ALLOWED list with a clear message.
  if (via) {
    const health = await inspectProxyWorker(via);
    if (!isCurrent()) return;
    if (!health.ok) {
      clearTimeout(startT);
      await giveUp(c, { response: { code: health.status || 0 } }, n, health.message);
      return;
    }
  }

  const HlsLib = await ensureHls().catch(() => null);
  if (!isCurrent()) return;
  if (HlsLib && HlsLib.isSupported()) {
    const cfg = {
      enableWorker: true,
      lowLatencyMode: false,
      maxBufferLength: 30,
      manifestLoadingTimeOut: 14000,
      manifestLoadingMaxRetry: 2,
      levelLoadingMaxRetry: 2,
      fragLoadingMaxRetry: 3
    };
    if (via) cfg.xhrSetup = (xhr, requestUrl) => xhr.open('GET', via.isWrapped(requestUrl) ? requestUrl : via.wrap(requestUrl), true);
    const player = new HlsLib(cfg);
    hls = player;
    player.on(HlsLib.Events.MEDIA_ATTACHED, () => {
      if (isCurrent()) player.loadSource(src);
    });
    player.on(HlsLib.Events.AUDIO_TRACKS_UPDATED, renderAudio);
    player.on(HlsLib.Events.AUDIO_TRACK_SWITCHED, renderAudio);
    player.on(HlsLib.Events.MANIFEST_PARSED, () => {
      if (!isCurrent()) return;
      markReady();
      v.play().catch(() => {});
    });
    player.on(HlsLib.Events.ERROR, (_, data) => {
      if (!isCurrent() || !data.fatal) return;
      if (data.type === HlsLib.ErrorTypes.NETWORK_ERROR) {
        if (!next()) giveUp(c, data, n);
      } else if (data.type === HlsLib.ErrorTypes.MEDIA_ERROR) {
        if (++recoveries <= 2) player.recoverMediaError();
        else if (!next()) giveUp(c, data, n, "This channel's video format is not supported by this browser. Try the official source or another channel.");
      } else if (!next()) {
        giveUp(c, data, n, 'Playback could not be started by the browser. Try the official source or another channel.');
      }
    });
    player.attachMedia(v);
  } else if (v.canPlayType('application/vnd.apple.mpegurl')) {
    v.onerror = () => { if (isCurrent() && !next()) giveUp(c, {}, n); };
    v.onloadedmetadata = markReady;
    v.src = via ? via.wrap(c.url) : src;
    v.play().catch(() => {});
  } else {
    clearTimeout(startT);
    fail('HLS playback is not supported by this browser. The player library could not be loaded.');
  }
}
async function giveUp(c, d, n, msg) {
  fail(msg || netMsg(c, d, n > 0));
  if (n > 0 && ++proxyFails >= 3) {
    proxyFails = 0;
    const worker = proxyList()[0];
    if (worker && !(await proxyHealthy(worker))) {
      // Never silently disable the built-in proxy after failed channels.
      toast('JMB proxy is unavailable. It remains enabled; check Playback options for the Worker status.');
    }
  }
}
function fail(m) {
  spin(false);
  v.pause();
  $('bigPlay').classList.add('hidden');
  const live = !(cur && cur.isMovie);
  const safe = String(m || 'Playback is unavailable.').replace(/[<>]/g, '');
  const isAsianet = cur && normaliseSearch([cur.name, cur.tvg].join(' ')).includes('asianet');
  const alternatives = live && cur ? channels.filter(x => x.url !== cur.url && (isAsianet
    ? normaliseSearch([x.name, x.tvg].join(' ')).includes('asianet')
    : (x.cats || []).some(k => (cur.cats || []).includes(k)))).slice(0, 3) : [];
  const altMarkup = alternatives.length ? `<div class="tv-alt-wrap"><span class="tv-alt-label">${isAsianet ? 'OTHER ASIANET LISTINGS' : 'TRY ANOTHER CHANNEL'}</span><div class="tv-alt-list">${alternatives.map(x => `<button type="button" class="tv-alt-channel" data-alt-channel="${x.id}"><span>${esc(x.name)}</span><b>PLAY ↗</b></button>`).join('')}</div></div>` : '';
  const proxyHelp = curVia > 0
    ? 'The JMB proxy was tried for this channel. You can test the Worker or choose another public listing.'
    : proxyList().length
      ? 'Direct playback failed. Automatic JMB proxy fallback is enabled for compatible public streams.'
      : 'Direct-only playback is selected. Enable the JMB proxy in Playback options to try the automatic fallback.';
  $('err').innerHTML = `<div class="tv-playback-error"><span class="tv-error-mark">!</span><div class="tv-error-copy"><strong>We couldn't start this channel</strong><p>${safe}</p><small>This channel stays in your directory. ${proxyHelp}</small></div><div class="tv-error-actions"><button id="retry" class="btn !text-white">Try again</button>${live ? `<button id="proxyTestErr" class="btn !text-white">Test JMB proxy</button><button id="proxyErr" class="btn !text-white">JMB proxy settings</button>` : ''}</div>${altMarkup}</div>`;
  $('err').classList.remove('hidden');
}
$('err').onclick = e => {
  const alternateButton = e.target.closest('[data-alt-channel]');
  if (alternateButton) {
    const alternative = channels.find(c => c.id === Number(alternateButton.dataset.altChannel));
    if (alternative) openWatch(alternative);
  }
  if (e.target.closest('#retry') && cur) { if (cur.isMovie) openMovie(cur.mid, cur.name); else startStream(cur); }
  if (e.target.closest('#proxyTestErr')) { openProxySettings(); testProxy(); }
  if (e.target.closest('#proxyErr')) openProxySettings();
  if (e.target.closest('#hideCh') && cur) { bad.add(cur.url); saveSets(); closePlayer(); if (history.state && history.state.w) history.back(); applyFilter(); }
};

function setMode(m) {
  mode = m;
  const watch = m === 'watch', mini = m === 'mini';
  $('watch').classList.toggle('hidden', !watch);
  $('miniSlot').classList.toggle('hidden', !mini);
  stage.classList.toggle('mini', mini);
  document.body.style.overflow = watch ? 'hidden' : '';
  document.title = watch && cur ? `${cur.name} – Watch Live | JMB TV` : BASE_TITLE;
  if (watch) re($('watch'), 'enter'); if (mini) re($('miniSlot'), 'pop'); stage.classList.remove('idle');
  (watch ? $('watchSlot') : $('miniSlot')).appendChild(stage);
  v.play().catch(() => {}); // moving the element can pause it
}
const chId = c => c.tvg || 'h' + [...c.url].reduce((h, ch) => (h * 33 + ch.charCodeAt(0)) >>> 0, 5381).toString(36);
function openWatch(c) {
  stopPreview(); $('eps').classList.add('hidden'); $('saveBtn').classList.add('hidden'); $('relH').classList.remove('hidden'); $('wDesc').textContent = '';
  if (mode === 'none' || cur !== c) startStream(c);
  const link = '?c=' + encodeURIComponent(chId(c));
  try { if (mode !== 'watch') history.pushState({ w: 1 }, '', link); else history.replaceState(history.state, '', link); } catch (e) {}
  setMode('watch');
  $('wTitle').textContent = $('mTitle').textContent = c.name;
  $('wMeta').textContent = [(c.cats || []).join(' · '), (c.langs || []).join(', ')].filter(Boolean).join(' • ');
  const rel = channels.filter(x => x !== c && !(hideBad && bad.has(x.url)) && x.cats.some(k => (c.cats || []).includes(k))).slice(0, 12);
  $('related').innerHTML = rel.map(card).join('');
  $('watch').scrollTop = 0;
}
function minimize() { if (mode === 'watch') setMode('mini'); }
function closePlayer() {
  savePos(); v.pause(); if (hls) { hls.destroy(); hls = null; }
  v.removeAttribute('src'); v.load();
  $('parking').appendChild(stage); stage.classList.remove('mini');
  $('watch').classList.add('hidden'); $('miniSlot').classList.add('hidden');
  document.body.style.overflow = ''; mode = 'none'; cur = null; document.title = BASE_TITLE; syncMovieUi();
  try { history.replaceState(history.state, '', location.pathname + filterQuery()); } catch (e) {}
}
$('back').onclick = () => history.state && history.state.w ? history.back() : minimize();
window.addEventListener('popstate', minimize);
window.addEventListener('popstate', () => { if (mode !== 'watch' && tab === 'tv') applyUrlState(); });
window.addEventListener('pageshow', e => { if (e.persisted && tab === 'tv') applyUrlState(); });
$('minib').onclick = $('back').onclick;
$('mOpen').onclick = () => reopen();
$('mClose').onclick = closePlayer;
const aboutOpen = () => !$('about').classList.contains('hidden');
function openAbout() { $('about').classList.remove('hidden'); re($('about'), 'fade'); re($('aboutCard'), 'pop'); document.body.style.overflow = 'hidden'; }
function closeAbout() { $('about').classList.add('hidden'); document.body.style.overflow = mode === 'watch' ? 'hidden' : ''; }
$('aboutBtn').onclick = $('aboutLink').onclick = openAbout;
$('aboutClose').onclick = closeAbout;
$('about').onclick = e => { if (e.target === $('about')) closeAbout(); };
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!$('age').classList.contains('hidden')) $('ageNo').click();
  else if (aboutOpen()) closeAbout();
  else if (mode === 'watch' && !document.fullscreenElement) $('back').onclick();
});

// ---- Controls ----
const toggle = () => v.paused ? v.play() : v.pause();
$('play').onclick = $('mPlay').onclick = $('bigPlay').onclick = toggle;
// YouTube-style overlay: click/tap only reveals controls (no pause); double-click = fullscreen
let idleT;
function hide() { if (!v.paused && mode === 'watch' && !seeking && $('audMenu').classList.contains('hidden') && $('spdMenu').classList.contains('hidden')) stage.classList.add('idle'); }
function wake() {
  stage.classList.remove('idle'); clearTimeout(idleT);
  idleT = setTimeout(hide, 2000);
}
stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') wake(); });
stage.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
$('ctl').addEventListener('input', wake); $('ctl').addEventListener('click', wake);
v.onclick = e => { // tap shows/hides controls; double-tap sides = skip 10s (movies), middle = fullscreen
  if (moved || hold2) return;
  if (mode === 'mini') return reopen();
  const now = Date.now(), rc = v.getBoundingClientRect(), x = (e.clientX - rc.left) / rc.width;
  if (now - lastTap < 320) {
    lastTap = 0; clearTimeout(tapT);
    if (cur && cur.isMovie && x < .35) seekBy(-10, 'l'); else if (cur && cur.isMovie && x > .65) seekBy(10, 'r'); else $('fs').click();
    return;
  }
  lastTap = now;
  tapT = setTimeout(() => { stage.classList.contains('idle') || v.paused ? wake() : (clearTimeout(idleT), hide()); }, 260);
};
document.addEventListener('keydown', e => {
  if (mode !== 'watch' || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) && document.activeElement.type !== 'range') return;
  const k = e.key.toLowerCase();
  if (k === ' ' || k === 'k') { e.preventDefault(); toggle(); }
  else if (k === 'f') $('fs').click(); else if (k === 'm') $('mute').click(); else if (k === 'a') $('ratio').click();
  else if (cur && cur.isMovie) {
    const onRange = document.activeElement.type === 'range';
    if (k === 'j') seekBy(-10, 'l'); else if (k === 'l') seekBy(10, 'r');
    else if (e.key === 'ArrowLeft' && !onRange) seekBy(-5, 'l'); else if (e.key === 'ArrowRight' && !onRange) seekBy(5, 'r');
    else if (/^[0-9]$/.test(k) && isFinite(v.duration)) v.currentTime = v.duration * (+k / 10);
    else if (e.key === '>') stepSpeed(1); else if (e.key === '<') stepSpeed(-1);
  }
});
function setPlayIcons() { const n = v.paused ? 'play' : 'pause'; setIcon($('play'), n); setIcon($('mPlay'), n); setIcon($('bigPlay'), n, 30); }
v.onplay = v.onpause = () => { setPlayIcons(); re($('bigPlay'), 'bump'); wake(); };
v.onwaiting = v.onloadstart = () => spin(true);
v.addEventListener('playing', () => { // sound but no picture? tell the user why
  clearTimeout(startT); clearTimeout(vidT);
  vidT = setTimeout(() => {
    if (cur && !v.paused && v.currentTime > 0 && v.readyState >= 2 && v.videoWidth === 0)
      fail("Audio is playing but this channel's video can't be shown. Its video format (often HEVC/H.265) may not be supported by this browser.");
  }, 4000);
});
v.onplaying = v.oncanplay = () => { spin(false); if (curVia > 0) proxyFails = 0; if (cur && !cur.isMovie && bad.delete(cur.url)) saveSets(); if (cur && !cur.isMovie && (!recent[0] || recent[0].url !== cur.url)) addRecent(cur); };
$('vol').oninput = e => { v.volume = +e.target.value; v.muted = v.volume === 0; };
$('mute').onclick = () => v.muted = !v.muted;
v.onvolumechange = () => { setIcon($('mute'), v.muted || v.volume === 0 ? 'mute' : 'volume'); $('vol').value = v.muted ? 0 : v.volume; };
$('bri').oninput = e => v.style.filter = `brightness(${e.target.value})`;
const FITS = [['contain', 'Fit'], ['fill', 'Stretch'], ['cover', 'Crop']];
let fitI = 0; try { fitI = (+localStorage.getItem('jbFit') || 0) % 3; } catch (e) {}
function applyFit() { v.style.objectFit = FITS[fitI][0]; $('ratio').innerHTML = ic('aspect') + `<span>${FITS[fitI][1]}</span>`; }
$('ratio').onclick = () => { fitI = (fitI + 1) % 3; try { localStorage.setItem('jbFit', fitI); } catch (e) {} applyFit(); };
applyFit();
$('fs').onclick = async () => {
  if (document.fullscreenElement) return document.exitFullscreen();
  try {
    const f = stage.requestFullscreen || stage.webkitRequestFullscreen;
    if (!f) throw 0; await f.call(stage);
  } catch (e) { v.webkitEnterFullscreen?.(); } // iPhone Safari: native player, rotates with the device
};
if (!document.pictureInPictureEnabled) $('pip').style.display = 'none';
$('pip').onclick = async () => {
  try { document.pictureInPictureElement ? await document.exitPictureInPicture() : await v.requestPictureInPicture(); }
  catch (e) { fail('Picture-in-Picture is unavailable for this stream.'); }
};

// ---- Audio tracks (HLS.js, or native tracks on Safari) ----
function trackLabel(t, i) {
  const lang = (t.lang || t.language || '').toUpperCase(), name = t.name || t.label || '';
  if (name && lang && !name.toUpperCase().includes(lang)) return `${name} (${lang})`;
  return name || lang || `Track ${i + 1}`;
}
function getTracks() {
  if (hls) return hls.audioTracks.map((t, i) => ({ label: trackLabel(t, i), active: i === hls.audioTrack }));
  const at = v.audioTracks;
  return at && at.length ? [...at].map((t, i) => ({ label: trackLabel(t, i), active: t.enabled })) : [];
}
function setTrack(i) {
  if (hls) hls.audioTrack = i;
  else for (let k = 0; k < v.audioTracks.length; k++) v.audioTracks[k].enabled = k === i;
  renderAudio();
}
function renderAudio() {
  const tr = getTracks(), menu = $('audMenu');
  $('audWrap').classList.toggle('hidden', tr.length < 2);
  if (tr.length < 2) menu.classList.add('hidden');
  menu.innerHTML = tr.map((t, i) => `<button data-i="${i}" class="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left hover:bg-white/15 ${t.active ? 'text-red-400 font-semibold' : 'text-white'}"><span>${esc(t.label)}</span>${t.active ? ic('check', 16) : ''}</button>`).join('');
}
$('aud').onclick = () => { const m = $('audMenu'); m.classList.toggle('hidden'); if (!m.classList.contains('hidden')) re(m, 'menu-in'); };
$('audMenu').onclick = e => { const b = e.target.closest('button'); if (b) { setTrack(+b.dataset.i); $('audMenu').classList.add('hidden'); } };
document.addEventListener('click', e => { if (!e.target.closest('#audWrap')) $('audMenu').classList.add('hidden'); });
if (v.audioTracks && v.audioTracks.addEventListener) ['addtrack', 'removetrack', 'change'].forEach(ev => v.audioTracks.addEventListener(ev, renderAudio));

// ---- Draggable mini-player (snaps to nearest corner) ----
const ms = $('miniSlot'); let drag = null, moved = false;
function snapMini() {
  if (!ms.style.left) return;
  const r = ms.getBoundingClientRect(), m = 12;
  ms.style.left = (r.left + r.width / 2 < innerWidth / 2 ? m : innerWidth - r.width - m) + 'px';
  ms.style.top = (r.top + r.height / 2 < innerHeight / 2 ? m : innerHeight - r.height - m) + 'px';
}
ms.addEventListener('pointerdown', e => {
  if (e.target.closest('button')) return;
  const r = ms.getBoundingClientRect(); drag = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, id: e.pointerId };
});
window.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!moved && Math.hypot(dx, dy) < 6) return;
  if (!moved) { moved = true; ms.classList.add('dragging'); try { ms.setPointerCapture(drag.id); } catch (_) {} }
  ms.style.right = ms.style.bottom = 'auto';
  ms.style.left = Math.min(Math.max(0, drag.l + dx), innerWidth - ms.offsetWidth) + 'px';
  ms.style.top = Math.min(Math.max(0, drag.t + dy), innerHeight - ms.offsetHeight) + 'px';
});
window.addEventListener('pointerup', () => {
  if (!drag) return; drag = null;
  if (moved) { ms.classList.remove('dragging'); snapMini(); setTimeout(() => moved = false, 60); }
});
window.addEventListener('resize', snapMini);

// ---- Infinite scroll ----
const io = new IntersectionObserver(es => {
  if (es[0].isIntersecting && shown < filtered.length) { more(); io.unobserve($('sentinel')); io.observe($('sentinel')); }
}, { rootMargin: '600px' });
io.observe($('sentinel'));

// ---- Button ripple ----
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.btn'); if (!b) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), sp = document.createElement('span');
  sp.className = 'ripple';
  sp.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  b.appendChild(sp); setTimeout(() => sp.remove(), 600);
});

// ---- Logo ----
const LOGO = '/favicon/jmb-logo.svg?v=10';
document.querySelectorAll('[data-logo]').forEach(i => i.src = LOGO);

// ---- Icons init ----
document.querySelectorAll('[data-ic]').forEach(el => el.insertAdjacentHTML('afterbegin', ic(el.dataset.ic)));
setIcon($('mute'), 'volume'); setIcon($('fs'), 'fs'); setPlayIcons();
document.addEventListener('fullscreenchange', () => {
  const on = !!document.fullscreenElement;
  setIcon($('fs'), on ? 'fsExit' : 'fs');
  // On phones/tablets, rotate to landscape in fullscreen and release on exit
  if (matchMedia('(pointer: coarse)').matches && screen.orientation) {
    if (on) screen.orientation.lock?.('landscape').catch(() => {});
    else screen.orientation.unlock?.();
  }
});

// ---- Theme ----
function applyTheme(t) {
  document.documentElement.classList.toggle('light', t === 'light');
  setIcon($('theme'), t === 'light' ? 'moon' : 'sun');
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
applyTheme(saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
$('theme').onclick = () => { re($('theme'), 'spin-once'); applyTheme(document.documentElement.classList.contains('light') ? 'dark' : 'light'); };

// ---- Share ----
$('shareBtn').onclick = async () => {
  if (!cur) return;
  const u = location.origin + location.pathname + (cur.isMovie ? '?m=' + encodeURIComponent(cur.mid) : '?c=' + encodeURIComponent(chId(cur)));
  try { if (navigator.share) { await navigator.share({ title: cur.name + ' – JMB TV', text: 'Watch ' + cur.name + ' live on JMB TV', url: u }); return; } }
  catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(u); toast('Link copied'); } catch (e) { prompt('Copy this link', u); }
};

// ---- Install as an app (PWA) ----
let installEv = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEv = e; $('installBtn').classList.remove('hidden'); re($('installBtn'), 'pop'); });
$('installBtn').onclick = async () => { if (!installEv) return; installEv.prompt(); await installEv.userChoice; installEv = null; $('installBtn').classList.add('hidden'); };
addEventListener('appinstalled', () => { $('installBtn').classList.add('hidden'); toast('JMB TV installed'); });
addEventListener('offline', () => toast("You're offline – channels need internet"));
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

buildMovChips(); syncMat();
const P0 = new URLSearchParams(location.search);
if (P0.has('tab') || P0.has('m')) {
  P0.delete('tab'); P0.delete('m');
  const cleaned = P0.toString();
  history.replaceState(history.state, '', location.pathname + (cleaned ? '?' + cleaned : ''));
}
renderRecent();
load();

// JMB TV quality-of-life controls: connection status, safe directory refresh and back-to-top.
(function(){
  const network = document.getElementById('tvNetworkState');
  const networkLabel = document.getElementById('tvNetworkLabel');
  const topButton = document.getElementById('tvTopBtn');
  const refreshButton = document.getElementById('refreshChannelsBtn');

  function updateNetwork(){
    if(!network || !networkLabel) return;
    const online = navigator.onLine;
    network.classList.toggle('is-offline', !online);
    networkLabel.textContent = online ? 'YOU ARE ONLINE' : 'OFFLINE — CHECK CONNECTION';
    network.setAttribute('aria-label', online ? 'Internet connection available' : 'No internet connection');
  }
  updateNetwork();
  window.addEventListener('online', updateNetwork);
  window.addEventListener('offline', updateNetwork);

  let scrollQueued = false;
  function updateTopButton(){
    if(!topButton) return;
    topButton.classList.toggle('is-visible', window.scrollY > 420);
    scrollQueued = false;
  }
  window.addEventListener('scroll', function(){
    if(!scrollQueued){scrollQueued = true; requestAnimationFrame(updateTopButton);}
  }, {passive:true});
  updateTopButton();
  if(topButton) topButton.addEventListener('click', function(){
    window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  });

  if(refreshButton) refreshButton.addEventListener('click', async function(){
    if(refreshButton.disabled || !navigator.onLine) {
      if(typeof toast === 'function' && !navigator.onLine) toast('You are offline. Reconnect to refresh channels.');
      return;
    }
    const original = refreshButton.textContent;
    refreshButton.disabled = true;
    refreshButton.textContent = 'Refreshing…';
    refreshButton.setAttribute('aria-busy','true');
    try {
      await load();
      if(typeof toast === 'function') toast('Channel directory refreshed');
    } catch(error) {
      if(typeof toast === 'function') toast('Could not refresh channels. Please try again.');
    } finally {
      refreshButton.disabled = false;
      refreshButton.textContent = original;
      refreshButton.removeAttribute('aria-busy');
    }
  });
})();
