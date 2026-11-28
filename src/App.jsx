import { useEffect, useState } from 'react'
import { Heart, ShieldCheck, Sparkles, MessageCircle, Globe2, ArrowRight, Menu, X, LogOut, UserRound, LoaderCircle } from 'lucide-react'
import { supabase } from './lib/supabase'

const copy = {
  en: {
    nav: ['Discover', 'How it works', 'Safety', 'Sign in'], eyebrow: 'A more thoughtful way to meet',
    title: 'Your story starts with', accent: 'a connection.',
    desc: 'Meet interesting people, share what makes you you, and build connections that feel meaningful.',
    cta: 'Join NUVIA', secondary: 'Explore how it works', note: 'A welcoming space for adults 18+ · Your pace, your choice',
    featuresTitle: 'More than a first impression',
    features: [['Meaningful discovery', 'Find people through shared interests, values and what matters to you.'], ['Safety comes first', 'Privacy controls, blocking and reporting are built into the experience.'], ['Real conversations', 'Move from a thoughtful match to a conversation at your own pace.']],
    footer: 'Connect & Belong.', name: 'Full name', email: 'Email address', password: 'Password', birth: 'Date of birth',
    signup: 'Create account', signin: 'Sign in', have: 'Already have an account?', noAccount: "Don't have an account?", switchSignup: 'Create one', switchSignin: 'Sign in',
    age: 'I confirm that I am 18 or older.', terms: 'I agree to the Terms and Privacy Policy.', authTitle: 'Welcome to NUVIA',
    authHint: 'Create your account or sign in to continue.', close: 'Close', loading: 'Please wait…', signout: 'Sign out',
    signed: 'You are signed in', profile: 'Your profile', missing: 'Add your name and date of birth to complete your profile.',
    authError: 'Something went wrong. Please try again.', checkEmail: 'Account created. Check your email to confirm your address before signing in.',
    joinTitle: 'Make room for a new beginning.', joinDesc: 'A thoughtful space to connect, discover and belong.',
    request: 'Create your account', footerRights: 'All rights reserved.', passwordHint: 'At least 8 characters'
  },
  ar: {
    nav: ['اكتشف', 'كيف يعمل', 'الأمان', 'تسجيل الدخول'], eyebrow: 'طريقة أكثر وعيًا للتعارف',
    title: 'كل حكاية تبدأ', accent: 'بتواصل حقيقي.',
    desc: 'تعرّف على أشخاص جدد، وشارك ما يميزك، وابنِ علاقات ذات معنى تبدأ باهتمامات مشتركة.',
    cta: 'انضم إلى NUVIA', secondary: 'اكتشف كيف يعمل', note: 'مساحة ترحّب بالبالغين +18 · أنت تحدد وتيرتك واختياراتك',
    featuresTitle: 'أكثر من مجرد انطباع أول',
    features: [['اكتشاف بتوافق', 'تعرّف على أشخاص تجمعك بهم الاهتمامات والقيم المشتركة.'], ['الأمان أولًا', 'أدوات الخصوصية والحظر والإبلاغ جزء أساسي من التجربة.'], ['محادثات حقيقية', 'ابدأ حوارًا بعد التوافق، وفي الوقت الذي يناسبك.']],
    footer: 'تواصل وانتمِ.', name: 'الاسم بالكامل', email: 'البريد الإلكتروني', password: 'كلمة المرور', birth: 'تاريخ الميلاد',
    signup: 'إنشاء حساب', signin: 'تسجيل الدخول', have: 'لديك حساب بالفعل؟', noAccount: 'ليس لديك حساب؟', switchSignup: 'أنشئ حسابًا', switchSignin: 'سجّل الدخول',
    age: 'أؤكد أن عمري 18 عامًا أو أكثر.', terms: 'أوافق على شروط الاستخدام وسياسة الخصوصية.', authTitle: 'مرحبًا بك في NUVIA',
    authHint: 'أنشئ حسابك أو سجّل الدخول للمتابعة.', close: 'إغلاق', loading: 'جارٍ التنفيذ…', signout: 'تسجيل الخروج',
    signed: 'تم تسجيل الدخول', profile: 'ملفك الشخصي', missing: 'أضف اسمك وتاريخ ميلادك لاستكمال ملفك الشخصي.',
    authError: 'حدث خطأ. حاول مرة أخرى.', checkEmail: 'تم إنشاء الحساب. تحقق من بريدك الإلكتروني لتأكيد العنوان قبل تسجيل الدخول.',
    joinTitle: 'مساحتك لبداية جديدة.', joinDesc: 'مساحة هادئة للتواصل والاكتشاف والانتماء.',
    request: 'إنشاء حسابك', footerRights: 'جميع الحقوق محفوظة.', passwordHint: '8 أحرف على الأقل'
  }
}
const icons = [Sparkles, ShieldCheck, MessageCircle]

export default function App() {
  const [lang, setLang] = useState('en')
  const [menu, setMenu] = useState(false)
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [authOpen, setAuthOpen] = useState(false)
  const [mode, setMode] = useState('signup')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({ name: '', email: '', password: '', birth: '', age: false, terms: false })
  const t = copy[lang]
  const rtl = lang === 'ar'

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session?.user || !supabase) { setProfile(null); return }
    let active = true
    supabase.from('profiles').select('id, display_name, birth_date, bio, city, created_at').eq('id', session.user.id).maybeSingle()
      .then(({ data }) => { if (active) setProfile(data) })
    return () => { active = false }
  }, [session])

  const openAuth = (nextMode) => { setMode(nextMode); setMessage(''); setAuthOpen(true) }
  const update = (key, value) => setForm(old => ({ ...old, [key]: value }))
  const submitAuth = async (event) => {
    event.preventDefault()
    setMessage('')
    if (!supabase) { setMessage('Supabase is not configured. In Vercel Production, set VITE_SUPABASE_URL and either VITE_SUPABASE_ANON_KEY or VITE_SUPABASE_PUBLISHABLE_KEY, then redeploy.'); return }
    if (mode === 'signup') {
      if (!form.age || !form.terms) { setMessage(t.authError + ' ' + t.age); return }
      const ageDate = new Date(form.birth)
      const cutoff = new Date()
      cutoff.setFullYear(cutoff.getFullYear() - 18)
      if (!form.birth || Number.isNaN(ageDate.getTime()) || ageDate > cutoff) { setMessage(lang === 'ar' ? 'يجب أن يكون عمرك 18 عامًا أو أكثر.' : 'You must be at least 18 years old.'); return }
    }
    if (form.password.length < 8) { setMessage(t.passwordHint); return }
    setBusy(true)
    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: form.email.trim(), password: form.password,
          options: { data: { display_name: form.name.trim(), birth_date: form.birth } }
        })
        if (error) throw error
        if (data.session) {
          const { error: profileError } = await supabase.from('profiles').upsert({ id: data.user.id, display_name: form.name.trim(), birth_date: form.birth })
          if (profileError) throw profileError
        }
        setMessage(t.checkEmail)
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: form.email.trim(), password: form.password })
        if (error) throw error
        setAuthOpen(false)
      }
    } catch (error) { setMessage(error.message || t.authError) }
    finally { setBusy(false) }
  }
  const signOut = async () => { if (supabase) await supabase.auth.signOut() }

  return <main dir={rtl ? 'rtl' : 'ltr'} className={rtl ? 'rtl' : ''}>
    <header className="nav wrap">
      <a className="brand" href="#"><span className="brand-mark">N</span><span>NUVIA<small>CONNECT & BELONG</small></span></a>
      <nav className={menu ? 'links open' : 'links'}>{t.nav.map((item,i)=><a key={item} href={i===3?'#join':i===2?'#safety':'#features'} onClick={i===3 ? (e)=>{e.preventDefault();openAuth('signin')} : undefined}>{item}</a>)}</nav>
      <div className="nav-actions"><button className="lang" onClick={()=>setLang(rtl?'en':'ar')}><Globe2 size={16}/>{rtl?'EN':'العربية'}</button>
        {session ? <button className="signin" onClick={signOut}><LogOut size={14}/>{t.signout}</button> : <button className="signin" onClick={()=>openAuth('signin')}>{t.nav[3]}</button>}
        <button className="menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu"><Menu/></button></div>
    </header>
    <section className="hero wrap">
      <div className="hero-copy"><div className="eyebrow"><span></span>{t.eyebrow}</div><h1>{t.title}<em>{t.accent}</em></h1><p>{t.desc}</p>
        <div className="hero-actions"><button className="primary" onClick={()=>openAuth('signup')}>{t.cta}<ArrowRight size={18}/></button><a className="text-link" href="#features">{t.secondary}</a></div>
        <div className="trust"><ShieldCheck size={17}/>{t.note}</div>
      </div>
      <div className="art" aria-label="Abstract NUVIA connection artwork"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="glow"></div><div className="heart"><Heart size={76} strokeWidth={1.15}/></div><div className="bubble b1">✦</div><div className="bubble b2">N</div><div className="bubble b3">♡</div><div className="art-caption">A LITTLE CLOSER<br/><b>TO SOMETHING REAL</b></div></div>
    </section>
    {session && <section className="account wrap"><div className="feature-icon"><UserRound/></div><div><h3>{t.signed} · {profile?.display_name || session.user.email}</h3><p>{profile ? t.profile : t.missing}</p></div><button className="text-link" onClick={signOut}>{t.signout}</button></section>}
    <section id="features" className="features wrap"><div className="section-head"><span className="eyebrow">{t.footer}</span><h2>{t.featuresTitle}</h2></div><div className="feature-grid">{t.features.map(([title,desc],i)=>{const Icon=icons[i];return <article className="feature" key={title}><div className="feature-icon"><Icon size={22}/></div><h3>{title}</h3><p>{desc}</p></article>})}</div></section>
    <section id="join" className="join wrap"><div><span className="eyebrow">NUVIA · 18+</span><h2>{t.joinTitle}</h2><p>{t.joinDesc}</p></div><button className="primary" onClick={()=>openAuth('signup')}>{t.request}<ArrowRight size={18}/></button></section>
    <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">N</span><span>NUVIA<small>CONNECT & BELONG</small></span></a><span>© {new Date().getFullYear()} NUVIA. {t.footerRights}.</span></footer>

    {authOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(e)=>{if(e.target===e.currentTarget)setAuthOpen(false)}}>
      <section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="modal-close" onClick={()=>setAuthOpen(false)} aria-label={t.close}><X/></button>
        <div className="eyebrow"><span></span>NUVIA · 18+</div><h2 id="auth-title">{t.authTitle}</h2><p className="auth-hint">{t.authHint}</p>
        <form onSubmit={submitAuth}>
          {mode==='signup' && <label>{t.name}<input required autoComplete="name" value={form.name} onChange={e=>update('name',e.target.value)} /></label>}
          <label>{t.email}<input required type="email" autoComplete="email" value={form.email} onChange={e=>update('email',e.target.value)} /></label>
          <label>{t.password}<input required minLength={8} type="password" autoComplete={mode==='signup'?'new-password':'current-password'} value={form.password} onChange={e=>update('password',e.target.value)} /></label>
          {mode==='signup' && <><label>{t.birth}<input required type="date" max={new Date(new Date().setFullYear(new Date().getFullYear()-18)).toISOString().slice(0,10)} value={form.birth} onChange={e=>update('birth',e.target.value)} /></label>
            <label className="check-label"><input type="checkbox" checked={form.age} onChange={e=>update('age',e.target.checked)}/>{t.age}</label>
            <label className="check-label"><input type="checkbox" checked={form.terms} onChange={e=>update('terms',e.target.checked)}/>{t.terms}</label></>}
          {message && <p className="form-message" role="alert">{message}</p>}
          <button className="primary auth-submit" disabled={busy}>{busy && <LoaderCircle className="spin" size={17}/>}{busy?t.loading:(mode==='signup'?t.signup:t.signin)}</button>
        </form>
        <p className="auth-switch">{mode==='signup'?t.have:t.noAccount} <button onClick={()=>{setMode(mode==='signup'?'signin':'signup');setMessage('')}}>{mode==='signup'?t.switchSignin:t.switchSignup}</button></p>
      </section>
    </div>}
  </main>
}
