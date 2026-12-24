const SITE = 'https://charaautomation.com/';
const UP = SITE + 'uploads/';
const EMAIL = 'rajakumar@charaautomation.com';
const $ = id => document.getElementById(id);

const slides = [
  ['5ae8f03d3a2875c358c6627fd962be23.jpg', 'EV high voltage harness testing station', 'cover', 'left'],
  ['0a0936255a2b853107bba8e1cef6bc5e.jpg', 'Terminal insertion station, light guided with continuity check', 'cover', 'right'],
  ['31527473df1ebde94f7c84841582db9d.jpg', 'Wiring harness continuity check station', 'contain', 'center']
];

const products = [
  ['Navigation System', 'Guidance', 'c868854e4ea28c6dca30d766b72f7343.PNG', 'Circuit Insertion Guide (CIG) station that guides the operator while inserting circuits into connectors.', ['Modular sizes', 'Operator guidance', 'Suited to Indian working conditions']],
  ['Digital Wiring Harness Assembly JIG Board', 'Assembly', 'a2b0e3ef866fb5678913ff1eb1f3d9f8.png', 'Digital routing and taping JIG board for low-volume, high-variant, prototype and aftermarket harnesses.', ['1:1 drawing display', '±1 mm accuracy', 'Drawings retrieved in seconds']],
  ['Geometry Check cum Clip Fixing Board', 'Testing', '2dedac19b671c2b5a11b1e350f1ae68c.png', 'Checks branch geometry and clip position, shows faults on a monitor and prints a label after a successful cycle.', ['Missing or excess branch', 'Clip presence and orientation', 'Label printing']],
  ['Vision System', 'Testing', '901646300d86892481cf037b5ba8ab5e.png', 'Camera inspection for fuse and relay colour coding, ratings and markings.', ['Colour check', 'Traceability', 'Barcode in and out']],
  ['Harness Testing Station', 'Testing', 'cace7de5b4251215152078aac563bd97.png', 'PLC, microprocessor or PC based continuity checker configured to customer expectation.', ['Continuity and cross connection', 'Resistance check', 'Seal air leak test', 'Terminal back-out']],
  ['Harness Assembly Board', 'Assembly', '6d66b40ec875df72a735ee89d2635a2b.PNG', 'Assembly JIG boards, connector holders and forks that improve routing and taping efficiency.', ['JIG and fork', 'Connector holders', 'Space-saving layouts']],
  ['Electrical Vehicle Harness Testing', 'EV', 'a9d6b9650652ca0497c10a0dd351dde2.PNG', 'High voltage harness test station with database management and full test records.', ['HV test', 'Open and short', 'Defect history', 'Unique part number print']],
  ['EV Connector Assembly Station', 'EV', 'b96e9388276835cc30e1a58b52c32c3a.PNG', 'Servo and pneumatic assembly of male and female EV connectors with HVIL, with press load and travel interlocked.', ['Servo / pneumatic', 'HVIL feature', 'Load and distance interlock']],
  ['Assembly Line', 'Assembly', '1c0844a7db7dee2bc379bcfa0df30b1b.png', 'Single-piece-flow lines for charging inlets and harnesses with recorded process data.', ['100% traceability', 'ANDON displays', 'Semi-automatic']],
  ['IDC Connector Assembly', 'Assembly', '2f5ed99277c669ba40aaebeec03db226.jpg', 'Checks cable continuity before pressing insulation displacement connectors, reducing rejection.', ['Pre-press check', 'Higher quality']],
  ['Air Bag Squib Connector Assembly', 'Assembly', '7c87f07c79ff213c94f38b76cf675df5.png', 'Semi-automatic assembly that prevents missing ferrites and wrong terminal orientation.', ['Ferrite check', 'Terminal orientation']],
  ['ECU Flashing Station', 'Testing', 'a846c6072c7d188f292d1b2f4613cd69.png', 'PC controlled flashing of ECUs and PCBs, several parts at a time.', ['Multi-part flashing', 'PC controlled']],
  ['Defence Harness Assembly cum Testing Station', 'Defence & Aero', 'df54b50fa774b3d4cb9168e5a084a411.PNG', 'Covers cutting, stripping, crimping, laying and testing. Stations supplied for more than 1000 circuits.', ['1000+ circuits', 'GeM tenders']],
  ['Aerospace Harness Assembly Station', 'Defence & Aero', '7824a3669445c30ad2fbac079da5828a.png', 'Reads wire part numbers, guides insertion into the right cavity and lays the harness on a digital JIG board.', ['Wire identification', 'Cavity navigation', 'Saves space']]
];

const clients = [
  ['APTIV', 'e1d3f0a158ad5550f8fbe4855c2d38c1.png'], ['Amphenol', 'e96f4a43ad1f974ca19d87538a34b47a.jpg'], ['KIML', '095aad596af5f4dc84e30c78ac1fc72b.jpg'],
  ['Yazaki', '1bc2e9d684f7d4e0f9756f1e74afc41f.jpg'], ['ZF', 'baed023bb65ec11953ccc187e36e67fa.jpg'], ['Spark', '3aaf7a65f569853dc816f7810d33be61.jpg'],
  ['Kaynes', 'ccc62beef237c483c1bf2cfb8104d1eb.jpg'], ['Embeded', '5d1d42823c4a57baec39d2056bad5a81.jpg'], ['INFAC', '434a9139b345b794f0e7e2c18f2d1615.jpg'],
  ['Harting', '1f7ee72b5d9483d2ac9357c36f1522b8.jpg'], ['Dhoot', '1fb4fc5fe77486a18f98ad88139c5f2b.jpg'], ['Tata', '3390b623c0fa6dc786315f9f25465cfd.jpg'],
  ['HTL', '94db3fb44f2f812f2c6f244c62d1afbc.jpg'], ['Amphenol FCI', 'e438f6af80524bb25f3bf93c7ace8cae.jpg'], ['Molex', '1cc0d9c00a8bbddfd871c885c2045ccd.jpg'],
  ['Ola', '2824871df6af24aed9692426000d72c5.jpg'], ['Pragathi', '19a6bdf5f67c315a6d189e684bfc94da.jpg'], ['Rane', 'eb0556dcd53d2d010de7675a99a90e7e.jpg'],
  ['Amphenol PCD', 'fa678764147729699d691f7121e0014a.jpg'], ['Amphenol Conec', '6dceabe8ff517fc33c49e8080e2da70f.jpg'], ['TE Connectivity', '9e6e234cf699c3cd4510fa408c682e5b.jpg'],
  ['Seikodenki Million', '1a45529a31497fcf1c16b3610927bd97.jpg'], ['Seikodenki', 'fd2a2d8d4e4d52b42d275928acc15cac.jpg']
];

const jobs = ['VMC Operator cum Setter', 'Service Engineer', 'Mechanical Design', 'SPM Design', 'PLC Panel Wiring'];

const mail = (subject, body = '') => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let current = 0;

function showSlide(i) {
  current = i;
  const img = $('heroImg');
  img.src = SITE + 'assets/webpage/' + slides[i][0];
  img.alt = $('heroCap').textContent = slides[i][1];
  img.style.objectFit = slides[i][2];
  img.style.objectPosition = slides[i][3];
  img.classList.remove('swap');
  void img.offsetWidth;
  img.classList.add('swap');
  [...$('thumbs').children].forEach((b, n) => b.classList.toggle('on', n === i));
}
slides.forEach((s, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Show ' + s[1]);
  b.onclick = () => showSlide(i);
  b.addEventListener('animationend', () => showSlide((current + 1) % slides.length));
  $('thumbs').append(b);
});
showSlide(0);

$('headline').innerHTML = $('headline').textContent.split(' ')
  .map((w, i) => `<span class="word${w === 'Monozukuri' ? ' hl' : ''}" style="--i:${i}"><span>${w}</span></span>`).join(' ');

function tilt(el, deg) {
  if (still || !matchMedia('(hover: hover)').matches) return;
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--x', x * 100 + '%');
    el.style.setProperty('--y', y * 100 + '%');
    el.style.transform = `perspective(900px) rotateX(${(.5 - y) * deg}deg) rotateY(${(x - .5) * deg}deg) translateY(-6px)`;
  });
  el.addEventListener('pointerleave', () => el.style.transform = '');
}
document.querySelectorAll('.tilt').forEach(el => tilt(el, 5));

let filter = 'All';

function openProduct([name, , img, text, points]) {
  $('mImg').src = UP + img;
  $('mImg').alt = $('mTitle').textContent = name;
  $('mText').textContent = text;
  $('mList').innerHTML = points.map(p => `<li>${p}</li>`).join('');
  $('mAsk').onclick = () => {
    $('productSelect').value = name;
    $('modal').close();
  };
  $('modal').showModal();
}

function renderProducts() {
  const q = $('search').value.trim().toLowerCase();
  const list = products.filter(([name, cat, , text, points]) =>
    (filter === 'All' || cat === filter) && [name, cat, text, ...points].join(' ').toLowerCase().includes(q));
  $('grid').replaceChildren(...list.map((p, i) => {
    const b = document.createElement('button');
    b.className = 'card';
    b.style.setProperty('--i', i);
    b.innerHTML = `<figure><img src="${UP + p[2]}" alt="" loading="lazy"></figure><div><small>${p[1]}</small><h3>${p[0]}</h3><span>View details →</span></div>`;
    b.onclick = () => openProduct(p);
    tilt(b, 8);
    return b;
  }));
  $('empty').hidden = list.length > 0;
}

['All', ...new Set(products.map(p => p[1]))].forEach(cat => {
  const b = document.createElement('button');
  b.textContent = cat;
  b.className = cat === filter ? 'on' : '';
  b.onclick = () => {
    filter = cat;
    [...$('chips').children].forEach(c => c.classList.toggle('on', c === b));
    renderProducts();
  };
  $('chips').append(b);
});
$('search').oninput = renderProducts;
renderProducts();

$('close').onclick = () => $('modal').close();
$('modal').onclick = e => { if (e.target === $('modal')) $('modal').close(); };

const logo = ([n, f]) => `<li><img src="${UP + f}" alt="${n}" title="${n}"></li>`;
const half = Math.ceil(clients.length / 2);
[['logosA', clients.slice(0, half)], ['logosB', clients.slice(half)]].forEach(([id, set]) => {
  $(id).innerHTML = set.map(logo).join('').repeat(2);
});
$('ribbon').innerHTML = ['Assembly JIG Boards', 'Harness Testing', 'Vision Inspection', 'EV High Voltage', 'ECU Flashing', 'Defence & Aerospace']
  .map(t => `<span>${t}</span>`).join('').repeat(4);

$('jobs').innerHTML = jobs.map(j => `<li><div><h3>${j}</h3><p>Full time · Chennai</p></div><a class="btn ghost small" href="${mail('Application: ' + j)}">Apply →</a></li>`).join('');

$('productSelect').innerHTML = ['General enquiry', ...products.map(p => p[0])].map(n => `<option>${n}</option>`).join('');

$('form').onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  location.href = mail('Enquiry: ' + d.product, `Name: ${d.name}\nCompany: ${d.company}\nPhone: ${d.phone}\n\n${d.message}`);
};

const setMenu = open => {
  $('links').classList.toggle('open', open);
  $('burger').setAttribute('aria-expanded', open);
};
$('burger').onclick = () => setMenu(!$('links').classList.contains('open'));
$('links').onclick = () => setMenu(false);

const steps = [...document.querySelectorAll('.steps li')];
function onScroll() {
  $('nav').classList.toggle('scrolled', scrollY > 10);
  const max = document.documentElement.scrollHeight - innerHeight;
  $('progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  const r = $('flow').getBoundingClientRect();
  const k = Math.max(0, Math.min(1, (innerHeight * .85 - r.top) / (innerHeight * .45)));
  $('flow').querySelector('i').style.transform = `scaleX(${k})`;
  steps.forEach((s, i) => s.classList.toggle('lit', k > i / steps.length));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  document.querySelectorAll('.links a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach(s => spy.observe(s));

const reveal = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  reveal.unobserve(e.target);
}), { threshold: .12 });
document.querySelectorAll('.section h2, .tile, .steps li, .jobs li, .band, .contact-list li, .form').forEach(el => {
  el.style.setProperty('--d', [...el.parentElement.children].indexOf(el) % 5 * .1 + 's');
  el.classList.add('reveal');
  reveal.observe(el);
});

if (!still) {
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = +el.dataset.count;
    let start;
    const tick = t => {
      start ??= t;
      const k = Math.min((t - start) / 900, 1);
      el.textContent = Math.round(end * k);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

$('year').textContent = new Date().getFullYear();
