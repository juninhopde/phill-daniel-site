import { content } from './content.js';
import './styles/main.css';
import './styles/promo.css';

const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, '');
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const wa = `https://wa.me/${content.whatsapp}?text=${encodeURIComponent(content.whatsappMessage)}`;
const event = (name, data = {}) => { if (window.analyticsAllowed && typeof window.gtag === 'function') window.gtag('event', name, data); if (window.analyticsAllowed && typeof window.fbq === 'function') window.fbq('track', name, data); };

$('[data-hero-title]').innerHTML = content.hero.title.replace(/\[(.*?)\]/g, '<span class="placeholder">[$1]</span>').replace(/, <span/, ', <span');
$('[data-hero-subtitle]').textContent = content.hero.subtitle;
$('[data-hero-image]').src = asset(content.hero.image);
$('[data-hero-image]').alt = content.hero.imageAlt;
$('[data-proof-students]').textContent = content.proof.students;
$('[data-app-title]').textContent = content.app.title;
$('[data-app-description]').textContent = content.app.description;
$('[data-app-link]').href = content.app.href;
$('[data-app-label]').textContent = content.app.linkLabel;
$('[data-method]').innerHTML = content.method.map((step, i) => `<article class="method-step"><span class="step-index">0${i + 1}</span><div><h3>${step.title}</h3><p>${step.text}</p></div><span class="step-arrow">↗</span></article>`).join('');
$('[data-results]').innerHTML = content.results.map((item, i) => `<article class="result-slide"><button class="result-photo" data-image="${item.src}" data-alt="${item.alt}" data-caption="${item.caption}" aria-label="Ampliar imagem ${i + 1}"><img src="${asset(item.src)}" alt="${item.alt}" width="420" height="560" loading="lazy"/><span class="photo-index">0${i + 1}</span><span class="photo-expand">＋</span></button><p>${item.caption}</p></article>`).join('');
$('[data-videos]').innerHTML = content.videos.map((src, i) => `<figure class="video-card"><video controls playsinline preload="metadata" poster="${asset(`/img/resultado-${String.fromCharCode(97 + i)}.webp`)}"><source src="${asset(src)}" type="video/mp4" />Seu navegador não reproduz este vídeo.</video><figcaption>Relato em vídeo <span>0${i + 1}</span></figcaption></figure>`).join('');
$('[data-includes]').innerHTML = `<h3>O que conversaremos:</h3><ul>${content.offer.inclusions.map(x => `<li><span>✳</span>${x}</li>`).join('')}</ul>`;
$('[data-price]').textContent = content.offer.price;
$('[data-guarantee]').textContent = content.guarantee;
$('[data-faq]').innerHTML = content.faqs.map((item, i) => `<details class="faq-item"><summary><span>${item.q}</span><b>+</b></summary><p>${item.a}</p></details>`).join('');
$$('.cta-link').forEach(el => { if (el.tagName === 'A') el.href = wa; else el.addEventListener('click', () => location.href = wa); el.addEventListener('click', () => event('Lead', { method: 'whatsapp' })); });
$('[data-instagram]').href = content.social.instagram;
$('[data-year]').textContent = new Date().getFullYear();
$('[data-registration]').textContent = content.legal.professionalRegistration;
$('[data-privacy-email]').textContent = content.legal.privacyEmail;

const gallery = $('[data-results]');
const updateGallery = () => { const n = Math.round(gallery.scrollLeft / gallery.querySelector('.result-slide').getBoundingClientRect().width) + 1; $('.gallery-count').innerHTML = `${String(n).padStart(2, '0')} <i>/ ${String(content.results.length).padStart(2, '0')}</i>`; };
$('.gallery-next').addEventListener('click', () => gallery.scrollBy({ left: gallery.clientWidth * .82, behavior: 'smooth' }));
$('.gallery-prev').addEventListener('click', () => gallery.scrollBy({ left: -gallery.clientWidth * .82, behavior: 'smooth' }));
gallery.addEventListener('scroll', updateGallery, { passive: true });
gallery.addEventListener('keydown', e => { if (e.key === 'ArrowRight') $('.gallery-next').click(); if (e.key === 'ArrowLeft') $('.gallery-prev').click(); });
const lightbox = $('[data-lightbox]');
gallery.addEventListener('click', e => { const btn = e.target.closest('[data-image]'); if (!btn) return; const img = $('img', lightbox); img.src = asset(btn.dataset.image); img.alt = btn.dataset.alt; $('p', lightbox).textContent = btn.dataset.caption; lightbox.showModal(); });
$('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });

const sticky = $('[data-sticky]');
new IntersectionObserver(([entry]) => sticky.classList.toggle('is-visible', !entry.isIntersecting), { threshold: .1 }).observe($('#hero'));
let lastY = 0;
window.addEventListener('scroll', () => { const y = window.scrollY; document.body.classList.toggle('header-hidden', y > lastY && y > 160); lastY = y; }, { passive: true });
const menu = $('.menu-toggle');
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); $('nav').classList.toggle('nav-open', open); });
$$('nav a').forEach(a => a.addEventListener('click', () => { menu.setAttribute('aria-expanded', 'false'); $('nav').classList.remove('nav-open'); }));

const consent = $('[data-consent]');
if (!localStorage.getItem('pd-consent')) consent.hidden = false;
const accept = allowed => { localStorage.setItem('pd-consent', allowed ? 'accepted' : 'rejected'); consent.hidden = true; if (allowed) { window.analyticsAllowed = true; loadTracking(); } };
$('.consent-accept').addEventListener('click', () => accept(true));
$('.consent-reject').addEventListener('click', () => accept(false));
function loadTracking() { const { ga4Id, metaPixelId } = content.tracking; if (ga4Id) { const s = document.createElement('script'); s.src = `https://www.googletagmanager.com/gtag/js?id=${ga4Id}`; s.async = true; document.head.append(s); window.dataLayer = window.dataLayer || []; window.gtag = function(){dataLayer.push(arguments)}; gtag('js', new Date()); gtag('config', ga4Id); } if (metaPixelId) { const s = document.createElement('script'); s.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`; document.head.append(s); } }
if (localStorage.getItem('pd-consent') === 'accepted') { window.analyticsAllowed = true; loadTracking(); }
event('ViewContent');

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  import('gsap').then(async ({ gsap }) => {
    const { ScrollTrigger } = await import('gsap/ScrollTrigger'); gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-copy .eyebrow', { opacity: 0, y: 12, duration: .5 }).from('.hero-copy h1', { clipPath: 'inset(0 0 100% 0)', y: 22, duration: .8 }, '-=.2').from('.hero-subtitle', { opacity: 0, y: 12, duration: .5 }, '-=.35').from('.hero-actions', { opacity: 0, y: 15, duration: .55 }, '-=.2').from('.hero-proof', { opacity: 0, y: 12, duration: .45 }, '-=.2').from('.hero-image-frame img', { scale: 1.08, duration: 1.3 }, 0);
    gsap.from('.method-visual', { rotate: -8, opacity: 0, duration: .8, scrollTrigger: { trigger: '.method', start: 'top 70%' } });
  }).catch(() => {});
}


