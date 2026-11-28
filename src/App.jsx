import { useState } from 'react'
import { Heart, ShieldCheck, Sparkles, MessageCircle, Globe2, ArrowRight, Menu } from 'lucide-react'

const copy = {
  en: {
    nav: ['Discover', 'How it works', 'Safety', 'Sign in'],
    eyebrow: 'A more thoughtful way to meet',
    title: 'Your story starts with',
    accent: 'a connection.',
    desc: 'Meet interesting people, share what makes you you, and build connections that feel meaningful.',
    cta: 'Join NUVIA', secondary: 'Explore how it works',
    note: 'A welcoming space for adults 18+ · Your pace, your choice',
    featuresTitle: 'More than a first impression',
    features: [
      ['Meaningful discovery', 'Find people through shared interests, values and what matters to you.'],
      ['Safety comes first', 'Privacy controls, blocking and reporting are built into the experience.'],
      ['Real conversations', 'Move from a thoughtful match to a conversation at your own pace.']
    ],
    footer: 'Connect & Belong.'
  },
  ar: {
    nav: ['اكتشف', 'كيف يعمل', 'الأمان', 'تسجيل الدخول'],
    eyebrow: 'طريقة أكثر وعيًا للتعارف',
    title: 'كل حكاية تبدأ',
    accent: 'بتواصل حقيقي.',
    desc: 'تعرّف على أشخاص جدد، وشارك ما يميزك، وابنِ علاقات meaningful تبدأ باهتمامات مشتركة.',
    cta: 'انضم إلى NUVIA', secondary: 'اكتشف كيف يعمل',
    note: 'مساحة ترحّب بالبالغين +18 · أنت تحدد وتيرتك واختياراتك',
    featuresTitle: 'أكثر من مجرد انطباع أول',
    features: [
      ['اكتشاف بتوافق', 'تعرّف على أشخاص تجمعك بهم الاهتمامات والقيم المشتركة.'],
      ['الأمان أولًا', 'أدوات الخصوصية والحظر والإبلاغ جزء أساسي من التجربة.'],
      ['محادثات حقيقية', 'ابدأ حوارًا بعد التوافق، وفي الوقت الذي يناسبك.']
    ],
    footer: 'تواصل وانتمِ.'
  }
}

const icons = [Sparkles, ShieldCheck, MessageCircle]
export default function App() {
  const [lang, setLang] = useState('en')
  const [menu, setMenu] = useState(false)
  const t = copy[lang]
  const rtl = lang === 'ar'
  return <main dir={rtl ? 'rtl' : 'ltr'} className={rtl ? 'rtl' : ''}>
    <header className="nav wrap">
      <a className="brand" href="#"><span className="brand-mark">N</span><span>NUVIA<small>CONNECT & BELONG</small></span></a>
      <nav className={menu ? 'links open' : 'links'}>{t.nav.map((item,i)=><a key={item} href={i===3?'#join':i===2?'#safety':'#features'}>{item}</a>)}</nav>
      <div className="nav-actions"><button className="lang" onClick={()=>setLang(rtl?'en':'ar')}><Globe2 size={16}/>{rtl?'EN':'العربية'}</button><a className="signin" href="#join">{t.nav[3]}</a><button className="menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu"><Menu/></button></div>
    </header>
    <section className="hero wrap">
      <div className="hero-copy"><div className="eyebrow"><span></span>{t.eyebrow}</div><h1>{t.title}<em>{t.accent}</em></h1><p>{t.desc}</p><div className="hero-actions"><a className="primary" href="#join">{t.cta}<ArrowRight size={18}/></a><a className="text-link" href="#features">{t.secondary}</a></div><div className="trust"><ShieldCheck size={17}/>{t.note}</div></div>
      <div className="art" aria-label="Abstract NUVIA connection artwork"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="glow"></div><div className="heart"><Heart size={76} strokeWidth={1.15}/></div><div className="bubble b1">✦</div><div className="bubble b2">N</div><div className="bubble b3">♡</div><div className="art-caption">A LITTLE CLOSER<br/><b>TO SOMETHING REAL</b></div></div>
    </section>
    <section id="features" className="features wrap"><div className="section-head"><span className="eyebrow">{t.footer}</span><h2>{t.featuresTitle}</h2></div><div className="feature-grid">{t.features.map(([title,desc],i)=>{const Icon=icons[i];return <article className="feature" key={title}><div className="feature-icon"><Icon size={22}/></div><h3>{title}</h3><p>{desc}</p></article>})}</div></section>
    <section id="join" className="join wrap"><div><span className="eyebrow">NUVIA · 18+</span><h2>{rtl?'مساحتك لبداية جديدة.':'Make room for a new beginning.'}</h2><p>{rtl?'قريبًا ستبدأ رحلتك.':'A thoughtful space to connect, discover and belong.'}</p></div><a className="primary" href="mailto:hello@nuvia.app?subject=NUVIA%20early%20access">{rtl?'اطلب الوصول المبكر':'Request early access'}<ArrowRight size={18}/></a></section>
    <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">N</span><span>NUVIA<small>CONNECT & BELONG</small></span></a><span>© {new Date().getFullYear()} NUVIA. {rtl?'جميع الحقوق محفوظة':'All rights reserved'}.</span></footer>
  </main>
}
