// Shared portfolio content — every design reads from here.
const A = '../d1/assets/';
export const ME = {
  name: 'Shivani Rathore',
  role: 'Social media manager · Video editor · Graphic designer',
  line: 'Your entire content team, in one person.',
  city: 'Agra, India',
  email: 'digitalshivani.r@gmail.com',
  phone: '+91 81920 22286',
  wa: 'https://wa.me/918192022286?text=Hi%20Shivani%2C%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20a%20project.',
  linkedin: 'https://www.linkedin.com/in/shivani-rathore-digital',
  photoFull: A + 'img/denim.webp',
  photoHalf: A + 'img/brown.webp',
  showreel: A + 'v/showreel.mp4',
  showreelPoster: A + 'v/showreel.jpg',
  about: 'I’m a freelance social media manager, video editor and graphic designer based in Agra. For 2+ years I’ve helped coaches, founders and brands show up online — LinkedIn carousels with 177K+ impressions, festive campaigns, e-commerce listing sets and full YouTube episodes.',
};
export const STATS = [['2+', 'years creating content'], ['60+', 'projects delivered'], ['177K+', 'impressions on one carousel'], ['7', 'brands worked with']];
export const SERVICES = [
  ['Video editing', 'Reels, Shorts, YouTube long-form and ads — captions, motion graphics, B-roll, sound.'],
  ['Carousels', 'LinkedIn and Instagram carousels people save and share.'],
  ['Product graphics', 'E-commerce listing sets: hero shots, feature callouts, infographics.'],
  ['Ad creatives', 'Meta and Google ad videos and statics built around one hook.'],
  ['Social media management', 'Calendar, posting, captions and growth.'],
  ['Meme marketing', 'Brand memes that ride the trend without losing the message.'],
];
const v = (id, brand, title, kind, ratio = '9/16') => ({ id, brand, title, kind, ratio, src: A + 'v/' + id + '.mp4', poster: A + 'v/' + id + '.jpg' });
export const REELS = [
  v('hap_diwali', 'Hapsman', 'Diwali gifting campaign', 'reel'), v('po_r1', 'Pro-Orator Academy', 'Talking-head + motion chips', 'reel'),
  v('dm_bath', 'DM Living', '8-pc bath collection', 'reel'), v('po_r2', 'Pro-Orator Academy', 'Kinetic word cards', 'reel'),
  v('wakefit', 'Wakefit (spec)', 'Explainer — company assignment', 'reel'), v('hap_cookies', 'Hapsman', 'Cookies product reel', 'reel'),
  v('po_r3', 'Pro-Orator Academy', 'Before / after story', 'reel'), v('po_r4', 'Pro-Orator Academy', 'Hook-first reel', 'reel'),
  v('po_r5', 'Pro-Orator Academy', 'Infographic reel', 'reel'), v('po_r6', 'Pro-Orator Academy', 'Illustrated explainer', 'reel'),
  v('po_r7', 'Pro-Orator Academy', 'Motion graphics', 'reel'), v('po_r8', 'Pro-Orator Academy', 'Polaroid story', 'reel'),
  v('po_r9', 'Pro-Orator Academy', 'Captioned talking-head', 'reel'),
];
export const YT = [v('yt1', 'Pro-Orator Academy', 'Confidence isn’t communication', 'youtube', '16/9'), v('yt2', 'Pro-Orator Academy', 'How to speak up in meetings', 'youtube', '16/9'), v('yt3', 'Pro-Orator Academy', 'When your mind goes blank', 'youtube', '16/9')];
export const ADS = [v('ad1', 'Pro-Orator Academy', 'Meta ad', 'ad'), v('ad2', 'Pro-Orator Academy', 'Motion-text ad', 'ad'), v('ad3', 'Pro-Orator Academy', 'Google ad', 'ad'), v('ad4', 'Pro-Orator Academy', 'Meta ad', 'ad')];
export const CINE = [v('pb_before', 'Personal brand', 'Before Posting', 'cinematic', '16/9'), v('pb_sheis', 'Personal brand', 'She Is', 'cinematic', '16/9'), v('pb_kabhi', 'Personal brand', 'Kabhi Kabhi', 'cinematic', '16/9')];
const d = (k, title, brand) => ({ k, title, brand, pages: [1, 2, 3, 4].map(n => `${A}car/c_${k}_${n}.webp`) });
export const DECKS = [
  d('dosa', 'Sundar Pichai’s 7 Dosa Rules', 'Pro-Orator Academy'), d('dm', 'Kids comforter carousel', 'DM Living'),
  d('freelance', '5 freelancing habits', 'Personal brand'), d('chai', 'Ratan Tata’s 7 Cutting Chai Rules', 'Pro-Orator Academy'),
  d('creators', 'Why some creators make money', 'Personal brand'), d('samosa', 'Narayana Murthy’s 7 Samosa Rules', 'Pro-Orator Academy'),
  d('coffee', '7 coffee rules of executive presence', 'Pro-Orator Academy'), d('comm', '7 communication rules for leaders', 'Pro-Orator Academy'),
  d('floor', '6 lines to take the floor back', 'Pro-Orator Academy'), d('mic', 'The mic died — 7 lessons', 'Pro-Orator Academy'),
  d('noise', 'Your detail is their noise', 'Pro-Orator Academy'),
];
const BAGN = [['11_skuba_blue', 'Skuba Blue'], ['13_incredible-2-0', 'Incredible 2.0'], ['16_22-yards_black-gold', '22 Yards Black-Gold'], ['15_fusion_blue', 'Fusion Blue'], ['12_skuba_black', 'Skuba Black'], ['17_22-yards_black-teal', '22 Yards Black-Teal'], ['14_fusion_black', 'Fusion Black']];
const FEAT = [['0_main-white', 'Hero shot'], ['1_usb-port', 'USB port'], ['2_wheels', 'Wheels'], ['3_multi-compartments', 'Compartments'], ['4_waterproof', 'Waterproof']];
export const BAGS = BAGN.map(([k, name]) => ({ k, name, cut: `${A}bags/cut_${k}.webp`, shots: FEAT.map(([f, label]) => ({ src: `${A}bags/${k}_${f}.webp`, label })) }));
const g = (k, title, brand) => ({ k, title, brand, src: `${A}gfx/${k}.webp` });
export const GFX = [
  g('velour_hiring', 'Hiring creative', 'Velour'), g('maverick_1', 'Maverick Grey — USB port', 'FS Focus'), g('okay_manage', 'Illustrated post', 'Pro-Orator Academy'),
  g('public_speaking', 'Public speaking poster', 'Pro-Orator Academy'), g('maverick_3', 'Maverick Grey — compartments', 'FS Focus'), g('collab', 'Illustrated quote post', 'Pro-Orator Academy'),
  g('po_leadership', 'Ad creative', 'Pro-Orator Academy'), g('thoughts', 'Illustrated post', 'Pro-Orator Academy'), g('confidence', 'Text card', 'Pro-Orator Academy'),
  g('maverick_2', 'Maverick Grey — wheels', 'FS Focus'), g('mind_reader_photo', 'Photo quote post', 'Pro-Orator Academy'), g('helpful', 'Text card', 'Pro-Orator Academy'),
  g('mind_reader', 'Illustrated post', 'Pro-Orator Academy'), g('maverick_4', 'Maverick Grey — waterproof', 'FS Focus'),
];
export const MEMES = [g('meme_cred', 'Brand meme', 'CRED'), g('meme_goibibo', 'Brand meme', 'Goibibo'), g('meme_fantasy', 'Brand meme', 'Fantasy Akhada')];
export const BRANDS = [['Pro-Orator Academy', 'proorator.png'], ['Kreelab', 'kreelab.png'], ['Hapsman', 'hapsman.png'], ['DM Living', 'dmliving.png'], ['Velour', 'velour.png'], ['FS Focus', 'fsfocus.png']].map(([n, f]) => ({ name: n, logo: A + 'logos/' + f }));
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const COUNT = REELS.length + YT.length + ADS.length + CINE.length + DECKS.length * 4 + BAGS.length * 5 + GFX.length + MEMES.length;
