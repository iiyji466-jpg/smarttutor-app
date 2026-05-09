import { useState, useEffect, useRef, useCallback } from 'react';
import Head from 'next/head';
import { NeuralBg, Orb, Wave, Toggle, Ic } from '../components/UI';

/* ══════ DATA ══════ */
const COURSES = [
  { id: 'c1', title: 'React & TypeScript', cat: 'programming', icon: 'code', color: '#3B82F6', level: 'Intermediate', lessons: 24, dur: '8h', desc: 'Hooks، إدارة الحالة، TypeScript Generics، والأنماط الاحترافية.', tags: ['React', 'TypeScript'], progress: 72 },
  { id: 'c2', title: 'Python للبيانات', cat: 'programming', icon: 'code', color: '#10B981', level: 'Beginner', lessons: 18, dur: '6h', desc: 'NumPy، Pandas، Matplotlib، وتحليل البيانات الحقيقية.', tags: ['Python', 'Data'], progress: 45 },
  { id: 'c3', title: 'الشبكات العصبية', cat: 'ai', icon: 'ai', color: '#8B5CF6', level: 'Advanced', lessons: 30, dur: '12h', desc: 'ابنِ نماذج تعلم عميق من الصفر — من الرياضيات إلى الإنتاج.', tags: ['AI', 'DeepLearning'], progress: 28 },
  { id: 'c4', title: 'حساب التفاضل والتكامل', cat: 'math', icon: 'math', color: '#F59E0B', level: 'Intermediate', lessons: 15, dur: '5h', desc: 'التكامل، المتسلسلات، والمعادلات التفاضلية بأسلوب بصري.', tags: ['Math', 'Calculus'], progress: 88 },
  { id: 'c5', title: 'SQL وقواعد البيانات', cat: 'programming', icon: 'code', color: '#06B6D4', level: 'Beginner', lessons: 12, dur: '4h', desc: 'Joins، Indexes، تطبيع البيانات، وتحسين الاستعلامات.', tags: ['SQL', 'Database'], progress: 91 },
  { id: 'c6', title: 'تصميم UI/UX', cat: 'design', icon: 'design', color: '#EC4899', level: 'Beginner', lessons: 16, dur: '5h', desc: 'أنظمة التصميم، الطباعة، نظرية الألوان، وFigma.', tags: ['Design', 'UI'], progress: 55 },
  { id: 'c7', title: 'قواعد اللغة العربية', cat: 'language', icon: 'language', color: '#F97316', level: 'Advanced', lessons: 20, dur: '7h', desc: 'القواعد المتقدمة، الأدب، وجذور اللغة العربية الكلاسيكية.', tags: ['Arabic', 'Grammar'], progress: 33 },
  { id: 'c8', title: 'الحوسبة الكمية', cat: 'science', icon: 'science', color: '#06B6D4', level: 'Advanced', lessons: 14, dur: '6h', desc: 'Qubits، التراكب، البوابات الكمية، وخوارزمية Shor.', tags: ['Quantum', 'Science'], progress: 12 },
];

const CATS = [
  { id: 'all', label: 'الكل', icon: 'explore', color: '#94A3B8' },
  { id: 'programming', label: 'برمجة', icon: 'code', color: '#3B82F6' },
  { id: 'ai', label: 'ذكاء اصطناعي', icon: 'ai', color: '#8B5CF6' },
  { id: 'math', label: 'رياضيات', icon: 'math', color: '#F59E0B' },
  { id: 'science', label: 'علوم', icon: 'science', color: '#10B981' },
  { id: 'language', label: 'لغات', icon: 'language', color: '#F97316' },
  { id: 'design', label: 'تصميم', icon: 'design', color: '#EC4899' },
];

const FOLDER_DEFS = [
  { id: 'programming', label: 'برمجة', icon: 'code', color: '#3B82F6', bg: '#0a1e3a' },
  { id: 'ai', label: 'ذكاء اصطناعي', icon: 'ai', color: '#8B5CF6', bg: '#150a28' },
  { id: 'math', label: 'رياضيات', icon: 'math', color: '#F59E0B', bg: '#1a1200' },
  { id: 'science', label: 'علوم', icon: 'science', color: '#10B981', bg: '#031a12' },
  { id: 'language', label: 'لغات', icon: 'language', color: '#F97316', bg: '#1a0a00' },
  { id: 'design', label: 'تصميم', icon: 'design', color: '#EC4899', bg: '#1a0614' },
  { id: 'general', label: 'عام', icon: 'brain', color: '#94A3B8', bg: '#0d1520' },
];

const LANGS = {
  ar: { flag: '🇸🇦', name: 'العربية', dir: 'rtl' },
  en: { flag: '🇺🇸', name: 'English', dir: 'ltr' },
  fr: { flag: '🇫🇷', name: 'Français', dir: 'ltr' },
  es: { flag: '🇪🇸', name: 'Español', dir: 'ltr' },
  zh: { flag: '🇨🇳', name: '中文', dir: 'ltr' },
  de: { flag: '🇩🇪', name: 'Deutsch', dir: 'ltr' },
};

const detectFolder = (t) => {
  const tl = t.toLowerCase();
  if (/react|js|python|typescript|code|sql|api|backend|frontend/.test(tl)) return 'programming';
  if (/math|calc|algebra|geometry|stats/.test(tl)) return 'math';
  if (/physics|chem|bio|science|quantum/.test(tl)) return 'science';
  if (/english|arabic|french|spanish|language|grammar/.test(tl)) return 'language';
  if (/design|ui|ux|figma|color/.test(tl)) return 'design';
  if (/ai|machine|neural|deep|llm|gpt/.test(tl)) return 'ai';
  return 'general';
};

const DEMO_LESSONS = [
  { id: 'l1', title: 'React Hooks عميق', folder: 'programming', date: '2025-05-06', duration: 45, mastery: 82, notes: 'useState، useEffect، useCallback شرح مع أمثلة.', tags: ['React', 'Hooks'] },
  { id: 'l2', title: 'إتقان SQL Joins', folder: 'programming', date: '2025-05-05', duration: 30, mastery: 91, notes: 'INNER، LEFT، RIGHT، FULL OUTER joins.', tags: ['SQL', 'Database'] },
  { id: 'l3', title: 'أساسيات الشبكات العصبية', folder: 'ai', date: '2025-05-04', duration: 60, mastery: 55, notes: 'Perceptrons، دوال التفعيل، الانتشار العكسي.', tags: ['AI', 'DeepLearning'] },
];

/* ══════ CHAT HOOK ══════ */
function useChat(systemPrompt) {
  const [messages, setMessages] = useState([]);
  const [streaming, setStreaming] = useState(false);
  const [orbState, setOrbState] = useState('idle');

  const sendMessage = useCallback(async (text, extraMessages) => {
    if (!text?.trim() || streaming) return;
    const userMsg = { role: 'user', content: text };
    const history = extraMessages || messages;
    setMessages(p => [...p, userMsg, { role: 'assistant', content: '' }]);
    setOrbState('thinking');
    setStreaming(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...history.filter(m => m.content), userMsg].map(m => ({ role: m.role, content: m.content })),
          system: systemPrompt,
          max_tokens: 1000,
        }),
      });
      const data = await res.json();
      const reply = data.content || 'حدث خطأ. حاول مرة أخرى.';
      setOrbState('speaking');
      let i = 0;
      const iv = setInterval(() => {
        i += 5;
        setMessages(p => { const c = [...p]; c[c.length - 1] = { role: 'assistant', content: reply.slice(0, i) }; return c; });
        if (i >= reply.length) {
          clearInterval(iv);
          setMessages(p => { const c = [...p]; c[c.length - 1] = { role: 'assistant', content: reply }; return c; });
          setStreaming(false); setOrbState('idle');
        }
      }, 18);
    } catch {
      setMessages(p => { const c = [...p]; c[c.length - 1] = { role: 'assistant', content: 'خطأ في الاتصال.' }; return c; });
      setStreaming(false); setOrbState('idle');
    }
  }, [messages, streaming, systemPrompt]);

  return { messages, setMessages, streaming, orbState, setOrbState, sendMessage };
}

/* ══════════════════════════════════════
   SCREEN: DASHBOARD
══════════════════════════════════════ */
function Dashboard({ setScreen, setCourse, aiState }) {
  const h = new Date().getHours();
  const greet = h < 12 ? 'صباح الخير' : h < 17 ? 'مساء الخير' : 'مساء النور';
  const [recs, setRecs] = useState(null);

  useEffect(() => {
    setTimeout(() => setRecs([
      { text: 'راجع React Hooks — انخفض استيعابك 12% هذا الأسبوع', color: '#3B82F6', icon: 'refresh' },
      { text: 'أنت في 73% من حساب التفاضل — أكمل اليوم', color: '#F59E0B', icon: 'target' },
      { text: 'جلسة الشبكات العصبية — 45 دقيقة مثالية الآن', color: '#8B5CF6', icon: 'brain' },
    ]), 1200);
  }, []);

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#0a1e3a,#100822)', border: '1px solid #1a2640', borderRadius: 22, padding: '24px', marginBottom: 16, animation: 'fadeUp .4s ease' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Orb state={aiState} size={52} />
          <div>
            <div style={{ fontSize: 11, color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 3 }}>
              {aiState === 'idle' ? 'المعلم الذكي جاهز' : 'يحلل ملفك المعرفي...'}
            </div>
            <div style={{ fontSize: 22, fontWeight: 900, color: '#F1F5F9', letterSpacing: -.5, marginBottom: 4 }}>{greet}، أليكس 👋</div>
            <div style={{ fontSize: 13, color: '#475569' }}>نظامك المعرفي نشط — سلسلة 12 يوم متتالية.</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
          <button onClick={() => setScreen('learn')} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 11, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', border: 'none', color: '#fff', fontSize: 12, fontWeight: 800, cursor: 'pointer' }}>
            <Orb state="idle" size={16} /> متابعة التعلم
          </button>
          <button onClick={() => setScreen('explore')} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 11, background: '#0d1c2e', border: '1px solid #1a2640', color: '#94A3B8', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
            <Ic n="explore" s={14} c="#94A3B8" /> استكشف
          </button>
          <button onClick={() => setScreen('progress')} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 11, background: '#0d1c2e', border: '1px solid #1a2640', color: '#94A3B8', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
            <Ic n="progress" s={14} c="#94A3B8" /> تحليلاتي
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
        {[{ l: 'التركيز', v: 87, u: '%', c: '#3B82F6', i: 'target', d: '+4%' }, { l: 'الذاكرة', v: 94, u: '%', c: '#8B5CF6', i: 'brain', d: '+2%' }, { l: 'الاستيعاب', v: 78, u: '%', c: '#06B6D4', i: 'chart', d: '+14%' }, { l: 'السلسلة', v: 12, u: 'يوم', c: '#F59E0B', i: 'flame', d: '🔥' }].map((m, i) => (
          <div key={i} style={{ flex: '1 1 130px', background: 'linear-gradient(145deg,#0a1428,#08101e)', border: `1px solid ${m.c}22`, borderRadius: 18, padding: '16px 18px', animation: `fadeUp .4s ease ${i * 60}ms both`, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -15, right: -15, width: 60, height: 60, borderRadius: '50%', background: `${m.c}0a` }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: `${m.c}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic n={m.i} s={16} c={m.c} /></div>
              <span style={{ fontSize: 10, color: m.c, fontWeight: 700, background: `${m.c}15`, padding: '2px 6px', borderRadius: 5 }}>{m.d}</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: m.c, lineHeight: 1 }}>{m.v}<span style={{ fontSize: 12, opacity: .7, marginRight: 2 }}>{m.u}</span></div>
            <div style={{ fontSize: 10, color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: .8, marginTop: 4 }}>{m.l}</div>
          </div>
        ))}
      </div>

      {/* AI Insights */}
      <div style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 18, padding: '16px', marginBottom: 16, animation: 'fadeUp .5s ease 200ms both' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Ic n="brain" s={15} c="#8B5CF6" />
          <div style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: .8 }}>رؤى AI المعرفية</div>
          {!recs && <div style={{ width: 12, height: 12, borderRadius: '50%', border: '2px solid #8B5CF6', borderTopColor: 'transparent', animation: 'orbSpin 1s linear infinite', marginRight: 'auto' }} />}
        </div>
        {!recs ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[1, 2, 3].map(i => <div key={i} style={{ height: 32, borderRadius: 9, background: '#0d1c2e', animation: 'pulse 1.5s infinite' }} />)}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {recs.map((r, i) => (
              <div key={i} onClick={() => setScreen('learn')} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 11, background: `${r.color}08`, border: `1px solid ${r.color}18`, cursor: 'pointer', animation: `fadeUp .3s ease ${i * 80}ms both` }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: `${r.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ic n={r.icon} s={13} c={r.color} /></div>
                <span style={{ fontSize: 12, color: '#94A3B8', flex: 1 }}>{r.text}</span>
                <Ic n="chevR" s={13} c={r.color} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Continue Courses */}
      <div style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 10 }}>متابعة التعلم</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {COURSES.filter(c => c.progress > 0).slice(0, 3).map((course, i) => (
          <div key={course.id} onClick={() => { setCourse(course); setScreen('session'); }}
            style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', animation: `fadeUp .4s ease ${i * 60}ms both', transition: 'all .2s` }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#3B82F633'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#0d1c2e'; e.currentTarget.style.transform = ''; }}>
            <div style={{ width: 38, height: 38, borderRadius: 11, background: `${course.color}18`, border: `1px solid ${course.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Ic n={course.icon} s={19} c={course.color} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#DDE4F0', marginBottom: 5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{course.title}</div>
              <div style={{ height: 4, background: '#0d1c2e', borderRadius: 99 }}>
                <div style={{ height: '100%', width: `${course.progress}%`, background: `linear-gradient(90deg,${course.color},${course.color}88)`, borderRadius: 99 }} />
              </div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, color: course.color, flexShrink: 0 }}>{course.progress}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   SCREEN: LEARN
══════════════════════════════════════ */
function LearnScreen({ setCourse, setScreen }) {
  const [cat, setCat] = useState('all');
  const [search, setSearch] = useState('');
  const filtered = COURSES.filter(c => cat === 'all' || c.cat === cat).filter(c => !search || c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
      <div style={{ animation: 'fadeUp .3s ease', marginBottom: 16 }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: '#F1F5F9', letterSpacing: -.5, marginBottom: 4 }}>مركز التعلم</div>
        <div style={{ fontSize: 13, color: '#475569' }}>اختر دورة — معلمك الذكي يدرّسك مباشرة.</div>
      </div>
      <div style={{ position: 'relative', marginBottom: 14 }}>
        <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}><Ic n="search" s={14} c="#334155" /></span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="ابحث عن دورات..."
          style={{ width: '100%', padding: '10px 14px 10px 14px', paddingRight: 36, borderRadius: 12, background: '#080f1c', border: '1px solid #0d1c2e', color: '#94A3B8', fontSize: 13, outline: 'none', direction: 'rtl' }} />
      </div>
      <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 16 }}>
        {CATS.map(c => (
          <button key={c.id} onClick={() => setCat(c.id)}
            style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 13px', borderRadius: 10, background: cat === c.id ? '#0d2040' : '#080f1c', border: `1px solid ${cat === c.id ? c.color + '55' : '#0d1c2e'}`, color: cat === c.id ? c.color : '#475569', fontSize: 12, fontWeight: cat === c.id ? 700 : 500, cursor: 'pointer', transition: 'all .18s' }}>
            <Ic n={c.icon} s={13} c={cat === c.id ? c.color : '#475569'} />{c.label}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 12 }}>
        {filtered.map((course, i) => (
          <div key={course.id} onClick={() => { setCourse(course); setScreen('session'); }}
            style={{ background: '#080f1c', border: `1px solid #0d1c2e`, borderRadius: 18, padding: '20px', cursor: 'pointer', animation: `fadeUp .4s ease ${i * 50}ms both`, position: 'relative', overflow: 'hidden', transition: 'all .2s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = course.color + '44'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#0d1c2e'; e.currentTarget.style.transform = ''; }}>
            <div style={{ position: 'absolute', top: -20, left: -20, width: 80, height: 80, borderRadius: '50%', background: `${course.color}08` }} />
            <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: `${course.color}18`, border: `1px solid ${course.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Ic n={course.icon} s={21} c={course.color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#DDE4F0', lineHeight: 1.3, marginBottom: 4 }}>{course.title}</div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 5, background: `${course.color}18`, color: course.color, fontWeight: 700 }}>{course.level}</span>
                  <span style={{ fontSize: 10, color: '#334155' }}>{course.lessons} درس · {course.dur}</span>
                </div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: '#64748B', lineHeight: 1.65, marginBottom: 10 }}>{course.desc}</div>
            {course.progress > 0 && (
              <div style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span style={{ fontSize: 10, color: '#334155' }}>التقدم</span><span style={{ fontSize: 10, color: course.color, fontWeight: 700 }}>{course.progress}%</span></div>
                <div style={{ height: 3, background: '#0d1c2e', borderRadius: 99 }}><div style={{ height: '100%', width: `${course.progress}%`, background: course.color, borderRadius: 99 }} /></div>
              </div>
            )}
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 12 }}>
              {course.tags.map(t => <span key={t} style={{ fontSize: 9, padding: '2px 7px', borderRadius: 5, background: `${course.color}15`, color: course.color, fontWeight: 600 }}>{t}</span>)}
            </div>
            <button style={{ width: '100%', padding: '10px', borderRadius: 11, background: `linear-gradient(135deg,${course.color}cc,${course.color}88)`, border: 'none', color: '#fff', fontSize: 12, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
              <Orb state="idle" size={14} />ابدأ جلسة AI
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   SCREEN: SESSION
══════════════════════════════════════ */
function SessionScreen({ course, setScreen, addLesson, setAiStateGlobal }) {
  const SYSTEM = `أنت SmartTutor X — معلم AI خبير لـ "${course.title}" (مستوى ${course.level}).
قواعد:
- علّم خطوة بخطوة، مفهوم واحد في كل مرة
- استخدم الطريقة السقراطية: اسأل بعد كل مفهوم
- أعطِ أمثلة حقيقية وأكواداً عند الحاجة
- ابدأ بـ **نص غامق** للمفاهيم المهمة
- ردود مختصرة وواضحة
- أجب بنفس لغة الطالب`;

  const { messages, setMessages, streaming, orbState, sendMessage } = useChat(SYSTEM);
  const [input, setInput] = useState('');
  const [mic, setMic] = useState(false);
  const [time, setTime] = useState(0);
  const [mastery, setMastery] = useState(0);
  const [concepts, setConcepts] = useState(0);
  const [saved, setSaved] = useState(false);
  const [saveModal, setSaveModal] = useState(false);
  const [roadmap, setRoadmap] = useState(null);
  const [roadmapModal, setRoadmapModal] = useState(false);
  const [roadmapLoading, setRoadmapLoading] = useState(false);
  const chatEnd = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    setAiStateGlobal('thinking');
    const welcome = `مرحباً! 👋 أنا معلمك الذكي لـ **${course.title}**.\n\nسأعلمك خطوة بخطوة وأتحقق من فهمك.\n\n**لنبدأ:** ما هو مستواك الحالي مع هذا الموضوع؟`;
    let i = 0;
    setMessages([{ role: 'assistant', content: '' }]);
    setTimeout(() => {
      const iv = setInterval(() => {
        i += 4;
        setMessages([{ role: 'assistant', content: welcome.slice(0, i) }]);
        if (i >= welcome.length) { clearInterval(iv); setMessages([{ role: 'assistant', content: welcome }]); setAiStateGlobal('idle'); }
      }, 18);
    }, 600);
    timer.current = setInterval(() => setTime(t => t + 1), 1000);
    return () => clearInterval(timer.current);
  }, []);

  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const handleSend = async (txt) => {
    const msg = (txt || input).trim();
    if (!msg || streaming) return;
    setInput('');
    setMastery(m => Math.min(100, m + Math.floor(Math.random() * 6) + 2));
    setConcepts(c => c + 1);
    setAiStateGlobal('thinking');
    await sendMessage(msg);
    setAiStateGlobal('idle');
  };

  const genRoadmap = async () => {
    setRoadmapModal(true); setRoadmapLoading(true); setRoadmap(null);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [{ role: 'user', content: `خارطة طريق تعلم "${course.title}" مستوى ${course.level}. JSON فقط بدون markdown: {"steps":[{"week":1,"title":"...","topics":["..."],"goal":"..."}],"totalWeeks":N}. 4 خطوات فقط.` }], system: 'أرجع JSON صالح فقط، بدون markdown.', max_tokens: 600 }),
      });
      const data = await res.json();
      setRoadmap(JSON.parse(data.content.replace(/```json|```/g, '').trim()));
    } catch {
      setRoadmap({ steps: [{ week: 1, title: 'الأساسيات', topics: ['المفاهيم الأساسية'], goal: 'فهم الأساسيات' }], totalWeeks: 1 });
    }
    setRoadmapLoading(false);
  };

  const ACTIONS = [
    { l: 'اختبرني', i: 'quiz', p: `أعطني سؤال اختبار عن ${course.title}`, c: '#3B82F6' },
    { l: 'لخّص الجلسة', i: 'book', p: 'لخص أهم ما تعلمناه اليوم', c: '#8B5CF6' },
    { l: 'مثال حقيقي', i: 'bolt', p: `أعطني مشروعاً حقيقياً يستخدم ${course.title}`, c: '#F59E0B' },
    { l: 'أخطاء شائعة', i: 'idea', p: `ما هي أكثر الأخطاء شيوعاً مع ${course.title}؟`, c: '#EC4899' },
    { l: 'ماذا بعد؟', i: 'road', p: 'ماذا يجب أن أتعلم بعد إتقان هذا الموضوع؟', c: '#10B981' },
    { l: 'شرح مختلف', i: 'refresh', p: 'اشرح آخر مفهوم بطريقة مختلفة تماماً', c: '#06B6D4' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Session Bar */}
      <div style={{ height: 48, borderBottom: '1px solid #0d1825', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 8, flexShrink: 0, background: 'rgba(5,8,16,.97)' }}>
        <button onClick={() => setScreen('learn')} style={{ width: 30, height: 30, borderRadius: 8, background: '#080f1c', border: '1px solid #0d1c2e', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Ic n="chevR" s={14} c="#475569" />
        </button>
        <div style={{ width: 26, height: 26, borderRadius: 7, background: `${course.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Ic n={course.icon} s={13} c={course.color} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: '#DDE4F0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{course.title}</div>
        </div>
        {[{ i: 'clock', v: fmt(time), c: '#3B82F6' }, { i: 'target', v: `${mastery}%`, c: '#8B5CF6' }, { i: 'bolt', v: `${concepts}`, c: '#10B981' }].map(({ i, v, c }) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 8px', borderRadius: 7, background: '#080f1c', border: '1px solid #0d1c2e' }}>
            <Ic n={i} s={11} c={c} /><span style={{ fontSize: 11, color: c, fontWeight: 700 }}>{v}</span>
          </div>
        ))}
        <button onClick={genRoadmap} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '5px 10px', borderRadius: 8, background: '#080f1c', border: '1px solid #0d1c2e', color: '#64748B', fontSize: 11, cursor: 'pointer' }}>
          <Ic n="map" s={12} c="#64748B" />خارطة
        </button>
        <button onClick={() => setSaveModal(true)} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '5px 10px', borderRadius: 8, background: saved ? '#031a12' : '#080f1c', border: `1px solid ${saved ? '#10B98133' : '#0d1c2e'}`, color: saved ? '#10B981' : '#64748B', fontSize: 11, cursor: 'pointer' }}>
          <Ic n="save" s={12} c={saved ? '#10B981' : '#64748B'} />{saved ? 'محفوظ!' : 'حفظ'}
        </button>
      </div>
      <div style={{ height: 3, background: '#0d1c2e', flexShrink: 0 }}>
        <div style={{ height: '100%', width: `${mastery}%`, background: 'linear-gradient(90deg,#3B82F6,#8B5CF6)', transition: 'width 1.2s ease' }} />
      </div>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>
        {/* Chat */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {messages.map((m, i) => {
              const isU = m.role === 'user';
              return (
                <div key={i} style={{ display: 'flex', gap: 8, flexDirection: isU ? 'row-reverse' : 'row', animation: 'fadeUp .3s ease' }}>
                  {!isU && <Orb state={streaming && i === messages.length - 1 ? 'speaking' : 'idle'} size={30} />}
                  <div style={{ maxWidth: '78%', padding: '11px 15px', borderRadius: isU ? '15px 15px 4px 15px' : '15px 15px 15px 4px', background: isU ? 'linear-gradient(135deg,#1D4ED8,#7C3AED)' : '#0b1828', border: isU ? 'none' : '1px solid #0d1c2e', fontSize: 13, lineHeight: 1.75, color: '#DDE4F0', wordBreak: 'break-word' }}>
                    {m.content.split(/(\*\*[^*]+\*\*)/).map((pt, pi) =>
                      pt.startsWith('**') && pt.endsWith('**')
                        ? <strong key={pi} style={{ color: isU ? '#fff' : '#93C5FD' }}>{pt.slice(2, -2)}</strong>
                        : pt
                    )}
                    {streaming && i === messages.length - 1 && m.role === 'assistant' && (
                      <span style={{ display: 'inline-block', width: 5, height: 13, background: '#3B82F6', marginRight: 3, borderRadius: 2, animation: 'blink .75s infinite', verticalAlign: 'middle' }} />
                    )}
                  </div>
                  {isU && <div style={{ width: 30, height: 30, borderRadius: 9, background: 'linear-gradient(135deg,#1D4ED8,#7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: '#fff', flexShrink: 0 }}>أ</div>}
                </div>
              );
            })}
            <div ref={chatEnd} />
          </div>
          {/* Quick prompts */}
          <div style={{ padding: '6px 16px 0', display: 'flex', gap: 6, flexWrap: 'wrap', flexShrink: 0 }}>
            {[`اشرح مفهوماً أساسياً في ${course.title}`, 'اختبرني', 'أعطني مثالاً'].map((qp, i) => (
              <button key={i} onClick={() => handleSend(qp)} disabled={streaming}
                style={{ padding: '5px 11px', borderRadius: 8, background: '#070d1a', border: '1px solid #0d1c2e', color: '#475569', fontSize: 11, cursor: 'pointer', transition: 'all .15s' }}
                onMouseEnter={e => { e.target.style.background = '#0d1c2e'; e.target.style.color = '#93C5FD'; }}
                onMouseLeave={e => { e.target.style.background = '#070d1a'; e.target.style.color = '#475569'; }}>
                {qp}
              </button>
            ))}
          </div>
          {/* Input */}
          <div style={{ padding: '8px 16px 12px', display: 'flex', gap: 8, alignItems: 'flex-end', flexShrink: 0 }}>
            <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder={`اسأل عن ${course.title}...`} rows={2}
              style={{ flex: 1, padding: '10px 13px', borderRadius: 13, resize: 'none', background: '#0b1828', border: '1px solid #0d1c2e', color: '#E2E8F0', fontSize: 13, outline: 'none', lineHeight: 1.6, direction: 'rtl' }}
              onFocus={e => e.target.style.borderColor = '#3B82F633'} onBlur={e => e.target.style.borderColor = '#0d1c2e'} />
            <button onClick={() => setMic(m => !m)} style={{ width: 40, height: 40, borderRadius: 11, background: mic ? '#031a12' : '#080f1c', border: `1px solid ${mic ? '#10B98133' : '#0d1c2e'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
              {mic ? <Wave active color="#10B981" /> : <Ic n="mic" s={16} c="#475569" />}
            </button>
            <button onClick={() => handleSend()} disabled={!input.trim() || streaming}
              style={{ width: 40, height: 40, borderRadius: 11, background: input.trim() && !streaming ? 'linear-gradient(135deg,#3B82F6,#8B5CF6)' : '#0d1c2e', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: input.trim() && !streaming ? 'pointer' : 'default', transition: 'all .2s', flexShrink: 0 }}>
              {streaming ? <Orb state="thinking" size={18} /> : <Ic n="send" s={15} c={input.trim() ? '#fff' : '#334155'} w={2} />}
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div style={{ width: 230, flexShrink: 0, borderRight: '1px solid #0d1825', display: 'flex', flexDirection: 'column', background: 'rgba(5,8,16,.9)', overflow: 'hidden' }}>
          <div style={{ padding: '14px 14px 10px', borderBottom: '1px solid #0d1825', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <Orb state={orbState} size={34} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#F1F5F9' }}>معلم AI</div>
                <div style={{ fontSize: 10, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 3, color: orbState === 'idle' ? '#10B981' : orbState === 'thinking' ? '#8B5CF6' : '#06B6D4' }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
                  {orbState === 'idle' ? 'جاهز' : orbState === 'thinking' ? 'يفكر...' : 'يشرح...'}
                </div>
              </div>
            </div>
            {[{ l: 'الإتقان', v: mastery, c: '#3B82F6' }, { l: 'العمق', v: Math.min(100, Math.floor(time / 3)), c: '#8B5CF6' }, { l: 'التفاعل', v: Math.min(100, messages.length * 8), c: '#06B6D4' }].map(({ l, v, c }) => (
              <div key={l} style={{ marginBottom: 7 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontSize: 10, color: '#334155' }}>{l}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: c }}>{v}%</span>
                </div>
                <div style={{ height: 3, background: '#0d1c2e', borderRadius: 99 }}>
                  <div style={{ height: '100%', width: `${v}%`, background: c, borderRadius: 99, transition: 'width 1s ease' }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding: '12px', flex: 1, overflowY: 'auto' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 8 }}>إجراءات سريعة</div>
            {ACTIONS.map(({ l, i, p, c }) => (
              <button key={l} onClick={() => handleSend(p)} disabled={streaming}
                style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '8px 10px', borderRadius: 9, background: '#070d1a', border: '1px solid #0d1c2e', color: '#64748B', fontSize: 11, cursor: 'pointer', marginBottom: 5, width: '100%', textAlign: 'right', transition: 'all .2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#0d2040'; e.currentTarget.style.borderColor = '#3B82F655'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#070d1a'; e.currentTarget.style.borderColor = '#0d1c2e'; }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, background: `${c}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ic n={i} s={11} c={c} /></div>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Save Modal */}
      {saveModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.8)', backdropFilter: 'blur(10px)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'fadeIn .2s' }} onClick={() => setSaveModal(false)}>
          <div style={{ background: '#070d1a', border: '1px solid #0d1c2e', borderRadius: 22, padding: '26px', width: '90%', maxWidth: 420, animation: 'scaleIn .22s ease' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic n="save" s={18} c="#fff" /></div>
              <div><div style={{ fontSize: 15, fontWeight: 800, color: '#F1F5F9' }}>حفظ في مكتبتي</div><div style={{ fontSize: 11, color: '#475569' }}>محفوظ بشكل دائم في حسابك</div></div>
            </div>
            <div style={{ background: '#050810', borderRadius: 12, padding: '12px 14px', marginBottom: 14, border: '1px solid #0d1c2e' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#DDE4F0', marginBottom: 5 }}>{course.title}</div>
              <div style={{ display: 'flex', gap: 10 }}><span style={{ fontSize: 11, color: '#475569' }}>⏱ {fmt(time)}</span><span style={{ fontSize: 11, color: '#3B82F6' }}>🎯 {mastery}%</span><span style={{ fontSize: 11, color: '#10B981' }}>💡 {concepts} مفاهيم</span></div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setSaveModal(false)} style={{ flex: 1, padding: '11px', borderRadius: 11, background: '#0d1c2e', border: '1px solid #1a2640', color: '#64748B', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>إلغاء</button>
              <button onClick={() => {
                addLesson({ id: `l${Date.now()}`, title: course.title, folder: course.cat, date: new Date().toISOString().slice(0, 10), duration: Math.round(time / 60) || 1, mastery, notes: `تعلمت عبر جلسة AI. مفاهيم: ${concepts}.`, tags: course.tags });
                setSaved(true); setSaveModal(false);
              }} style={{ flex: 2, padding: '11px', borderRadius: 11, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', border: 'none', color: '#fff', fontSize: 13, fontWeight: 800, cursor: 'pointer' }}>
                حفظ الدرس ✓
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Roadmap Modal */}
      {roadmapModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.8)', backdropFilter: 'blur(10px)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'fadeIn .2s' }} onClick={() => setRoadmapModal(false)}>
          <div style={{ background: '#070d1a', border: '1px solid #0d1c2e', borderRadius: 22, padding: '24px', width: '90%', maxWidth: 460, animation: 'scaleIn .22s ease', maxHeight: '80vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg,#8B5CF6,#06B6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic n="map" s={18} c="#fff" /></div>
              <div><div style={{ fontSize: 15, fontWeight: 800, color: '#F1F5F9' }}>خارطة طريق التعلم</div><div style={{ fontSize: 11, color: '#475569' }}>{course.title}</div></div>
              <button onClick={() => setRoadmapModal(false)} style={{ marginRight: 'auto', background: 'transparent', border: 'none', cursor: 'pointer' }}><Ic n="x" s={17} c="#475569" /></button>
            </div>
            {roadmapLoading ? (
              <div style={{ textAlign: 'center', padding: '36px 0' }}><Orb state="thinking" size={44} /><div style={{ fontSize: 12, color: '#475569', marginTop: 12 }}>يبني خارطة طريقك...</div></div>
            ) : roadmap ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {roadmap.steps?.map((step, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, animation: `fadeUp .35s ease ${i * 80}ms both` }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ width: 30, height: 30, borderRadius: 9, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: '#fff', flexShrink: 0 }}>W{step.week}</div>
                      {i < roadmap.steps.length - 1 && <div style={{ width: 1, flex: 1, background: '#0d1c2e', margin: '4px 0' }} />}
                    </div>
                    <div style={{ flex: 1, paddingBottom: 8 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#DDE4F0', marginBottom: 4 }}>{step.title}</div>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 4 }}>{step.topics?.map(tp => <span key={tp} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 5, background: '#0d1c2e', color: '#64748B' }}>{tp}</span>)}</div>
                      <div style={{ fontSize: 11, color: '#10B981' }}>🎯 {step.goal}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════
   SCREEN: EXPLORE
══════════════════════════════════════ */
function ExploreScreen({ setCourse, setScreen }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const trending = [
    { title: 'نماذج اللغة الكبيرة LLMs', color: '#8B5CF6', icon: 'ai', desc: 'كيف تعمل GPT وClaude وGemini' },
    { title: 'برمجة Rust', color: '#F97316', icon: 'code', desc: 'البرمجة النظامية للعصر الحديث' },
    { title: 'الحوسبة الكمية', color: '#06B6D4', icon: 'science', desc: 'Qubits ومستقبل الحوسبة' },
    { title: 'SQL المتقدم', color: '#3B82F6', icon: 'code', desc: 'Window functions وتحسين الأداء' },
    { title: 'أنظمة التصميم', color: '#EC4899', icon: 'design', desc: 'بناء مكتبات مكونات قابلة للتوسع' },
    { title: 'معالجة اللغة العربية NLP', color: '#F59E0B', icon: 'language', desc: 'تحليل النصوص العربية بالذكاء الاصطناعي' },
  ];

  const buildCourse = async () => {
    if (!query.trim()) return;
    setLoading(true); setResults(null);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: `بناء دورة لـ: "${query}". JSON فقط: {"courses":[{"title":"...","description":"...","level":"Beginner|Intermediate|Advanced","duration":"...","why":"سبب التوصية","tags":["..."],"category":"programming|ai|math|science|language|design"}],"insight":"..."}. 3-4 دورات.` }],
          system: 'أرجع JSON صالح فقط، بدون markdown.', max_tokens: 800
        }),
      });
      const data = await res.json();
      setResults(JSON.parse(data.content.replace(/```json|```/g, '').trim()));
    } catch { setResults({ courses: [], insight: 'حدث خطأ. حاول مرة أخرى.' }); }
    setLoading(false);
  };

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
      <div style={{ animation: 'fadeUp .3s ease', marginBottom: 16 }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: '#F1F5F9', letterSpacing: -.5, marginBottom: 4 }}>محرك الاكتشاف AI</div>
        <div style={{ fontSize: 13, color: '#475569' }}>اكتب أي موضوع — AI يبني دورة مخصصة لك فوراً.</div>
      </div>
      <div style={{ background: 'linear-gradient(135deg,#0a1e3a,#100822)', border: '1px solid #1a2640', borderRadius: 20, padding: '20px', marginBottom: 20, animation: 'fadeUp .4s ease' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#3B82F6', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Orb state={loading ? 'thinking' : 'idle'} size={18} />بناء دورة بالذكاء الاصطناعي
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && buildCourse()}
            placeholder="أريد تعلم الأمن السيبراني... أو بناء تطبيق AI... أو إتقان الرياضيات..."
            style={{ flex: 1, padding: '12px 14px', borderRadius: 12, background: '#050810', border: '1px solid #1a2640', color: '#E2E8F0', fontSize: 13, outline: 'none', direction: 'rtl' }} />
          <button onClick={buildCourse} disabled={!query.trim() || loading}
            style={{ padding: '12px 20px', borderRadius: 12, background: query.trim() && !loading ? 'linear-gradient(135deg,#3B82F6,#8B5CF6)' : '#0d1c2e', border: 'none', color: '#fff', fontSize: 13, fontWeight: 800, cursor: query.trim() && !loading ? 'pointer' : 'default', flexShrink: 0 }}>
            {loading ? <Orb state="thinking" size={18} /> : 'ابحث'}
          </button>
        </div>
        {results?.insight && <div style={{ marginTop: 12, fontSize: 12, color: '#64748B', padding: '10px 12px', borderRadius: 10, background: '#050810', border: '1px solid #0d1c2e' }}>💡 {results.insight}</div>}
      </div>

      {results?.courses?.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 10 }}>دورات AI مُولَّدة</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', gap: 10 }}>
            {results.courses.map((c, i) => {
              const CAT_COLORS = { programming: '#3B82F6', ai: '#8B5CF6', math: '#F59E0B', science: '#10B981', language: '#F97316', design: '#EC4899' };
              const CAT_ICONS = { programming: 'code', ai: 'ai', math: 'math', science: 'science', language: 'language', design: 'design' };
              const color = CAT_COLORS[c.category] || '#3B82F6';
              const icon = CAT_ICONS[c.category] || 'book';
              return (
                <div key={i} style={{ background: '#080f1c', border: `1px solid ${color}22`, borderRadius: 16, padding: '16px', cursor: 'pointer', animation: `fadeUp .4s ease ${i * 60}ms both`, transition: 'all .2s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
                  onClick={() => { setCourse({ id: `ai_${i}`, title: c.title, cat: c.category || 'general', icon, color, level: c.level, lessons: 12, dur: c.duration, desc: c.description, tags: c.tags || [], progress: 0 }); setScreen('session'); }}>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ic n={icon} s={18} c={color} /></div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: '#DDE4F0', lineHeight: 1.3, marginBottom: 3 }}>{c.title}</div>
                      <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 5, background: `${color}18`, color, fontWeight: 700 }}>{c.level}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: '#64748B', lineHeight: 1.6, marginBottom: 8 }}>{c.description}</div>
                  <div style={{ fontSize: 11, color: '#10B981', marginBottom: 10 }}>✦ {c.why}</div>
                  <button style={{ width: '100%', padding: '8px', borderRadius: 9, background: `${color}22`, border: `1px solid ${color}33`, color, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>ابدأ جلسة AI →</button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 10 }}>الأكثر رواجاً الآن</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 8 }}>
        {trending.map((t, i) => (
          <div key={i} style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 14, padding: '14px', cursor: 'pointer', animation: `fadeUp .4s ease ${i * 50}ms both`, display: 'flex', gap: 10, alignItems: 'center', transition: 'all .2s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = t.color + '33'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#0d1c2e'; e.currentTarget.style.transform = ''; }}
            onClick={() => setQuery(t.title)}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `${t.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ic n={t.icon} s={18} c={t.color} /></div>
            <div><div style={{ fontSize: 12, fontWeight: 700, color: '#DDE4F0', marginBottom: 2 }}>{t.title}</div><div style={{ fontSize: 11, color: '#475569' }}>{t.desc}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   SCREEN: PROGRESS
══════════════════════════════════════ */
function ProgressScreen() {
  const [insight, setInsight] = useState('');
  const [insightLoading, setInsightLoading] = useState(true);
  const days = ['إث', 'ثل', 'أرب', 'خم', 'جم', 'سب', 'أح'];
  const weekData = [42, 68, 55, 91, 73, 38, 80];
  const maxW = Math.max(...weekData);

  useEffect(() => {
    fetch('/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [{ role: 'user', content: 'طالب درس 340 دقيقة هذا الأسبوع، تركيز 87%، استيعاب 78%، سلسلة 12 يوم، أقوى في SQL (91%) وأضعف في الشبكات العصبية (28%). اكتب جملتين تحليليتين مشجعتين وعمليتين.' }], max_tokens: 200 }),
    }).then(r => r.json()).then(d => { setInsight(d.content || ''); setInsightLoading(false); }).catch(() => { setInsight('أداؤك هذا الأسبوع ممتاز! تركيزك استثنائي. ننصح بجلسة الشبكات العصبية غداً — صحة ذاكرتك تشير لجاهزيتك للتحدي.'); setInsightLoading(false); });
  }, []);

  const skills = [{ l: 'React & TypeScript', p: 72, c: '#3B82F6' }, { l: 'SQL', p: 91, c: '#06B6D4' }, { l: 'تصميم UI', p: 55, c: '#EC4899' }, { l: 'حساب التفاضل', p: 88, c: '#F59E0B' }, { l: 'Python', p: 45, c: '#10B981' }, { l: 'الشبكات العصبية', p: 28, c: '#8B5CF6' }];

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
      <div style={{ animation: 'fadeUp .3s ease', marginBottom: 16 }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: '#F1F5F9', letterSpacing: -.5, marginBottom: 4 }}>التحليلات المعرفية</div>
        <div style={{ fontSize: 13, color: '#475569' }}>ذكاء حقيقي في الوقت الفعلي — خريطة عقلك التعليمي.</div>
      </div>

      {/* AI Insight */}
      <div style={{ background: 'linear-gradient(135deg,#0a1428,#100822)', border: '1px solid #8B5CF622', borderRadius: 18, padding: '18px', marginBottom: 14, display: 'flex', gap: 12, animation: 'fadeUp .4s ease' }}>
        <Orb state={insightLoading ? 'thinking' : 'idle'} size={38} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#8B5CF6', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 6 }}>رؤية AI الشخصية</div>
          {insightLoading ? <div style={{ height: 36, borderRadius: 8, background: '#0d1c2e', animation: 'pulse 1.5s infinite' }} /> :
            <div style={{ fontSize: 13, color: '#94A3B8', lineHeight: 1.65 }}>{insight}</div>}
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
        {[{ l: 'الجلسات', v: '8', c: '#3B82F6', i: 'book' }, { l: 'وقت الدراسة', v: '340د', c: '#8B5CF6', i: 'clock' }, { l: 'المفاهيم', v: '47', c: '#06B6D4', i: 'bolt' }, { l: 'السلسلة', v: '12يوم', c: '#F59E0B', i: 'flame' }].map(({ l, v, c, i }) => (
          <div key={l} style={{ flex: '1 1 100px', background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 14, padding: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}><Ic n={i} s={13} c={c} /><span style={{ fontSize: 10, color: '#334155', fontWeight: 600, textTransform: 'uppercase', letterSpacing: .6 }}>{l}</span></div>
            <div style={{ fontSize: 22, fontWeight: 900, color: c }}>{v}</div>
          </div>
        ))}
      </div>

      {/* Weekly Chart */}
      <div style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 18, padding: '18px', marginBottom: 14, animation: 'fadeUp .5s ease 200ms both' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 14 }}>نمط الدراسة الأسبوعي</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 7, height: 80 }}>
          {weekData.map((v, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{ width: '100%', borderRadius: '4px 4px 0 0', height: `${(v / maxW) * 68}px`, background: i === 3 ? 'linear-gradient(180deg,#3B82F6,#8B5CF6)' : '#1a2640', boxShadow: i === 3 ? '0 0 12px #3B82F644' : undefined, minHeight: 4 }} />
              <div style={{ fontSize: 9, color: i === 3 ? '#3B82F6' : '#334155', fontWeight: i === 3 ? 700 : 400 }}>{days[i]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 18, padding: '18px', marginBottom: 14, animation: 'fadeUp .5s ease 300ms both' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 14 }}>خريطة الإتقان</div>
        {skills.map(({ l, p, c }, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ fontSize: 12, color: '#94A3B8' }}>{l}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: c }}>{p}%</span>
            </div>
            <div style={{ height: 5, background: '#0d1c2e', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${p}%`, background: `linear-gradient(90deg,${c},${c}77)`, borderRadius: 99, transition: 'width 1.2s ease' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Heatmap */}
      <div style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 18, padding: '18px', animation: 'fadeUp .5s ease 400ms both' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 14 }}>خريطة التركيز — آخر 28 يوم</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 5 }}>
          {Array.from({ length: 28 }, (_, i) => Math.random()).map((v, i) => (
            <div key={i} style={{ height: 26, borderRadius: 6, background: v > 0.7 ? '#3B82F6' : v > 0.4 ? '#3B82F655' : '#0d1c2e', cursor: 'pointer', transition: 'opacity .2s' }}
              onMouseEnter={e => e.target.style.opacity = '.6'} onMouseLeave={e => e.target.style.opacity = '1'} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   SCREEN: PROFILE
══════════════════════════════════════ */
function ProfileScreen({ lessons, setLessons, settings, setSettings }) {
  const [tab, setTab] = useState('library');
  const [showAdd, setShowAdd] = useState(false);
  const [newL, setNewL] = useState({ title: '', notes: '', duration: 30, mastery: 70 });
  const [selFolder, setSelFolder] = useState('all');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({ name: 'أليكس جونسون', email: 'alex@smarttutor.ai', bio: 'متعلم مدى الحياة. محب للبرمجة والذكاء الاصطناعي.', plan: 'Pro', avatar: 'أج' });

  const filtered = lessons.filter(l => selFolder === 'all' || l.folder === selFolder);

  const addLesson = () => {
    if (!newL.title.trim()) return;
    setLessons(p => [{ id: `l${Date.now()}`, title: newL.title, folder: detectFolder(newL.title), date: new Date().toISOString().slice(0, 10), duration: parseInt(newL.duration) || 30, mastery: parseInt(newL.mastery) || 70, notes: newL.notes, tags: newL.title.split(' ').filter(w => w.length > 3).slice(0, 3) }, ...p]);
    setNewL({ title: '', notes: '', duration: 30, mastery: 70 });
    setShowAdd(false);
  };

  const TABS = [{ k: 'library', i: 'book', l: 'دروسي' }, { k: 'folders', i: 'folder', l: 'الملفات' }, { k: 'profile', i: 'profile', l: 'الملف' }, { k: 'settings', i: 'settings', l: 'الإعدادات' }];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ borderBottom: '1px solid #0d1825', padding: '0 18px', display: 'flex', gap: 0, flexShrink: 0, background: 'rgba(5,8,16,.8)' }}>
        {TABS.map(({ k, i, l }) => (
          <button key={k} onClick={() => setTab(k)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '13px 14px', borderBottom: tab === k ? '2px solid #3B82F6' : '2px solid transparent', color: tab === k ? '#3B82F6' : '#334155', fontWeight: tab === k ? 700 : 500, fontSize: 12, marginBottom: -1, background: 'transparent', border: 'none', cursor: 'pointer', borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
            <Ic n={i} s={13} c={tab === k ? '#3B82F6' : '#334155'} />{l}
          </button>
        ))}
      </div>

      {tab === 'library' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '10px 16px', borderBottom: '1px solid #0a1422', display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: 5, flex: 1, flexWrap: 'wrap' }}>
              <button onClick={() => setSelFolder('all')} style={{ padding: '5px 10px', borderRadius: 8, background: selFolder === 'all' ? '#0d2040' : '#070d1a', border: `1px solid ${selFolder === 'all' ? '#3B82F655' : '#0d1c2e'}`, color: selFolder === 'all' ? '#3B82F6' : '#475569', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>الكل ({lessons.length})</button>
              {FOLDER_DEFS.filter(f => lessons.some(l => l.folder === f.id)).map(f => (
                <button key={f.id} onClick={() => setSelFolder(selFolder === f.id ? 'all' : f.id)} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '5px 10px', borderRadius: 8, background: selFolder === f.id ? '#0d2040' : '#070d1a', border: `1px solid ${selFolder === f.id ? f.color + '55' : '#0d1c2e'}`, color: selFolder === f.id ? f.color : '#475569', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                  <Ic n={f.icon} s={11} c={selFolder === f.id ? f.color : '#475569'} />{f.label} ({lessons.filter(l => l.folder === f.id).length})
                </button>
              ))}
            </div>
            <button onClick={() => setShowAdd(true)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '8px 13px', borderRadius: 10, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', border: 'none', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer', flexShrink: 0 }}>
              <Ic n="plus" s={13} c="#fff" w={2.2} />تسجيل درس
            </button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px' }}>
            {filtered.length === 0 && <div style={{ textAlign: 'center', marginTop: 50, color: '#334155', fontSize: 13 }}>لا توجد دروس بعد. ابدأ التعلم!</div>}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: 10 }}>
              {filtered.map((lesson, i) => {
                const fd = FOLDER_DEFS.find(f => f.id === lesson.folder) || FOLDER_DEFS[6];
                return (
                  <div key={lesson.id} style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 14, padding: '13px 14px', position: 'relative', animation: `fadeUp .35s ease ${i * 40}ms both` }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 9, marginBottom: 9 }}>
                      <div style={{ width: 32, height: 32, borderRadius: 9, background: fd.bg, border: `1px solid ${fd.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ic n={fd.icon} s={15} c={fd.color} /></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: '#DDE4F0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginBottom: 2 }}>{lesson.title}</div>
                        <div style={{ fontSize: 10, color: '#334155', display: 'flex', gap: 5 }}>
                          <span style={{ color: fd.color, fontWeight: 600 }}>{fd.label}</span>·<span>{lesson.date}</span>·<span>{lesson.duration}د</span>
                        </div>
                      </div>
                      <button onClick={() => setDeleteTarget(lesson)} style={{ width: 24, height: 24, borderRadius: 6, background: '#120608', border: '1px solid #2d1218', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                        <Ic n="trash" s={11} c="#EF4444" w={1.8} />
                      </button>
                    </div>
                    <div style={{ height: 3, background: '#0d1c2e', borderRadius: 99, marginBottom: 5 }}>
                      <div style={{ height: '100%', width: `${lesson.mastery}%`, background: `linear-gradient(90deg,${fd.color},${fd.color}88)`, borderRadius: 99 }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10 }}>
                      <div style={{ display: 'flex', gap: 4 }}>{lesson.tags?.map(t => <span key={t} style={{ padding: '1px 6px', borderRadius: 4, background: `${fd.color}15`, color: fd.color, fontWeight: 600 }}>{t}</span>)}</div>
                      <span style={{ color: fd.color, fontWeight: 700 }}>{lesson.mastery}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'folders' && (
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px' }}>
          <div style={{ fontSize: 11, color: '#334155', marginBottom: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: .8 }}>{lessons.length} درس · {FOLDER_DEFS.filter(f => lessons.some(l => l.folder === f.id)).length} ملفات نشطة</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: 10 }}>
            {FOLDER_DEFS.map((fd, i) => {
              const cnt = lessons.filter(l => l.folder === fd.id).length;
              const avg = cnt ? Math.round(lessons.filter(l => l.folder === fd.id).reduce((s, l) => s + l.mastery, 0) / cnt) : 0;
              return (
                <div key={fd.id} style={{ background: fd.bg, border: `1px solid ${fd.color}22`, borderRadius: 16, padding: '16px', cursor: 'pointer', animation: `fadeUp .4s ease ${i * 60}ms both`, opacity: cnt === 0 ? .4 : 1, transition: 'all .2s' }}
                  onMouseEnter={e => { if (cnt > 0) { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = fd.color + '55'; } }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = fd.color + '22'; }}
                  onClick={() => { if (cnt > 0) { setSelFolder(fd.id); setTab('library'); } }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: `${fd.color}22`, border: `1px solid ${fd.color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}><Ic n={fd.icon} s={19} c={fd.color} /></div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#DDE4F0', marginBottom: 3 }}>{fd.label}</div>
                  <div style={{ fontSize: 11, color: '#475569', marginBottom: cnt > 0 ? 8 : 0 }}>{cnt} درس{cnt > 0 ? ` · ${avg}% إتقان` : ''}</div>
                  {cnt > 0 && <div style={{ height: 3, background: '#0a1428', borderRadius: 99 }}><div style={{ height: '100%', width: `${avg}%`, background: fd.color, borderRadius: 99 }} /></div>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'profile' && (
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={{ gridColumn: '1/-1', background: 'linear-gradient(135deg,#0a1428,#0d0a20)', border: '1px solid #1a2640', borderRadius: 20, padding: '22px', display: 'flex', gap: 16, animation: 'fadeUp .4s ease' }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{ width: 64, height: 64, borderRadius: 18, background: 'linear-gradient(135deg,#1D4ED8,#7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 900, color: '#fff', animation: 'avatarPulse 3s ease infinite' }}>{profile.avatar}</div>
                <div style={{ position: 'absolute', bottom: -2, left: -2, width: 18, height: 18, borderRadius: '50%', background: '#10B981', border: '2px solid #050810', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic n="check" s={9} c="#fff" w={2.5} /></div>
              </div>
              <div style={{ flex: 1 }}>
                {editMode ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    <input value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} style={{ background: '#080f1c', border: '1px solid #1a2640', borderRadius: 8, padding: '7px 11px', color: '#E2E8F0', fontSize: 14, fontWeight: 700, outline: 'none', direction: 'rtl' }} />
                    <input value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} style={{ background: '#080f1c', border: '1px solid #1a2640', borderRadius: 8, padding: '7px 11px', color: '#94A3B8', fontSize: 12, outline: 'none', direction: 'rtl' }} />
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => setEditMode(false)} style={{ padding: '7px 13px', borderRadius: 8, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', border: 'none', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>حفظ</button>
                      <button onClick={() => setEditMode(false)} style={{ padding: '7px 13px', borderRadius: 8, background: '#0d1c2e', border: '1px solid #1a2640', color: '#64748B', fontSize: 12, cursor: 'pointer' }}>إلغاء</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                      <div style={{ fontSize: 17, fontWeight: 900, color: '#F1F5F9' }}>{profile.name}</div>
                      <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 5, background: '#3B82F622', color: '#8B5CF6', fontWeight: 700, border: '1px solid #8B5CF622' }}>{profile.plan}</span>
                    </div>
                    <div style={{ fontSize: 11, color: '#475569', marginBottom: 5 }}>{profile.email}</div>
                    <div style={{ fontSize: 12, color: '#64748B', marginBottom: 8 }}>{profile.bio}</div>
                    <button onClick={() => setEditMode(true)} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 8, background: '#0d1c2e', border: '1px solid #1a2640', color: '#64748B', fontSize: 11, cursor: 'pointer' }}>
                      <Ic n="edit" s={11} c="#64748B" />تعديل الملف
                    </button>
                  </>
                )}
              </div>
            </div>
            {[{ l: 'إجمالي الدروس', v: lessons.length, i: 'book', c: '#3B82F6' }, { l: 'ساعات الدراسة', v: `${(lessons.reduce((s, l) => s + l.duration, 0) / 60).toFixed(1)}ساعة`, i: 'clock', c: '#8B5CF6' }, { l: 'متوسط الإتقان', v: `${lessons.length ? Math.round(lessons.reduce((s, l) => s + l.mastery, 0) / lessons.length) : 0}%`, i: 'target', c: '#06B6D4' }, { l: 'السلسلة', v: '12يوم', i: 'flame', c: '#F59E0B' }, { l: 'نقاط XP', v: '4,820', i: 'bolt', c: '#10B981' }, { l: 'المستوى', v: 'المستوى 7', i: 'star', c: '#EC4899' }].map(({ l, v, i, c }, idx) => (
              <div key={l} style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 14, padding: '14px', animation: `fadeUp .4s ease ${idx * 50}ms both` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 9, background: `${c}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic n={i} s={16} c={c} /></div>
                  <div><div style={{ fontSize: 18, fontWeight: 900, color: c, lineHeight: 1 }}>{v}</div><div style={{ fontSize: 10, color: '#334155', fontWeight: 600, textTransform: 'uppercase', letterSpacing: .5, marginTop: 2 }}>{l}</div></div>
                </div>
              </div>
            ))}
            <div style={{ gridColumn: '1/-1', background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 16, padding: '16px', animation: 'fadeUp .5s ease 300ms both' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}><Ic n="trophy" s={14} c="#F59E0B" /><div style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: .8 }}>الإنجازات</div></div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {[{ l: 'أول درس', i: 'star', c: '#F59E0B', e: true }, { l: 'سلسلة 7 أيام', i: 'flame', c: '#F97316', e: true }, { l: 'خبير كود', i: 'code', c: '#3B82F6', e: true }, { l: 'مستكشف AI', i: 'ai', c: '#06B6D4', e: true }, { l: '100 مفهوم', i: 'brain', c: '#8B5CF6', e: false }, { l: 'سلسلة 30 يوم', i: 'flame', c: '#EF4444', e: false }].map(({ l, i, c, e }) => (
                  <div key={l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, opacity: e ? 1 : .3 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: `${c}${e ? '22' : '10'}`, border: `1px solid ${c}${e ? '44' : '11'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic n={i} s={19} c={e ? c : '#334155'} /></div>
                    <span style={{ fontSize: 9, color: e ? c : '#334155', fontWeight: 600, textAlign: 'center' }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div style={{ flex: 1, overflowY: 'auto', padding: '18px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 560 }}>
            {[
              { s: 'الحساب', i: 'profile', rows: [{ l: 'الاسم', sub: profile.name, i: 'edit' }, { l: 'البريد', sub: profile.email, i: 'mail' }, { l: 'كلمة المرور', sub: 'تغيير كلمة المرور', i: 'lock' }], toggles: [] },
              { s: 'الإشعارات', i: 'bell', rows: [], toggles: [{ l: 'إشعارات Push', k: 'notifications' }, { l: 'تقرير أسبوعي', k: 'weeklyReport' }, { l: 'صوت AI', k: 'aiVoice' }, { l: 'مؤثرات صوتية', k: 'soundFX' }] },
              { s: 'الأمان', i: 'shield', rows: [{ l: 'المصادقة الثنائية', sub: 'غير مفعّلة', i: 'shield' }, { l: 'الجلسات النشطة', sub: '2 أجهزة', i: 'eye' }, { l: 'تصدير بياناتي', sub: 'تنزيل جميع الدروس', i: 'save' }], toggles: [] },
              { s: 'الاشتراك', i: 'credit', rows: [{ l: 'الخطة الحالية', sub: 'Pro — $9.99/شهر', i: 'bolt' }, { l: 'سجل الفواتير', sub: 'عرض الفواتير', i: 'chart' }], toggles: [] },
            ].map(({ s, i, rows, toggles }) => (
              <div key={s} style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 16, overflow: 'hidden', animation: 'fadeUp .4s ease' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '12px 15px', borderBottom: '1px solid #0a1626' }}>
                  <Ic n={i} s={13} c="#475569" /><div style={{ fontSize: 10, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: .8 }}>{s}</div>
                </div>
                {rows?.map(({ l, sub, i: ic }) => (
                  <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 15px', borderBottom: '1px solid #0a1626', cursor: 'pointer', transition: 'background .15s' }} onMouseEnter={e => e.currentTarget.style.background = '#080f1c'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: '#0d1c2e', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ic n={ic} s={12} c="#475569" /></div>
                    <div style={{ flex: 1 }}><div style={{ fontSize: 12, color: '#CBD5E1', fontWeight: 500 }}>{l}</div>{sub && <div style={{ fontSize: 10, color: '#334155' }}>{sub}</div>}</div>
                    <Ic n="chevR" s={12} c="#334155" />
                  </div>
                ))}
                {toggles?.map(({ l, k }) => (
                  <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 15px', borderBottom: '1px solid #0a1626' }}>
                    <div style={{ flex: 1, fontSize: 12, color: '#CBD5E1', fontWeight: 500 }}>{l}</div>
                    <Toggle on={settings[k] || false} onChange={v => setSettings(s => ({ ...s, [k]: v }))} />
                  </div>
                ))}
              </div>
            ))}
            <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, padding: '12px', borderRadius: 13, background: '#0d0810', border: '1px solid #2d1218', color: '#EF4444', fontSize: 13, fontWeight: 700, cursor: 'pointer', width: '100%' }}>
              <Ic n="logout" s={15} c="#EF4444" />تسجيل الخروج
            </button>
          </div>
        </div>
      )}

      {/* Add Lesson Modal */}
      {showAdd && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.8)', backdropFilter: 'blur(10px)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'fadeIn .2s' }} onClick={() => setShowAdd(false)}>
          <div style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 22, padding: '26px', width: '90%', maxWidth: 420, animation: 'scaleIn .22s ease' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic n="save" s={17} c="#fff" /></div>
              <div><div style={{ fontSize: 15, fontWeight: 800, color: '#F1F5F9' }}>تسجيل درس جديد</div><div style={{ fontSize: 11, color: '#475569' }}>محفوظ بشكل دائم في حسابك</div></div>
              <button onClick={() => setShowAdd(false)} style={{ marginRight: 'auto', background: 'transparent', border: 'none', cursor: 'pointer' }}><Ic n="x" s={17} c="#475569" /></button>
            </div>
            {[{ k: 'title', l: 'عنوان الدرس', ph: 'مثال: React Hooks، Python...', multi: false }, { k: 'notes', l: 'ملاحظات', ph: 'ماذا تعلمت اليوم؟', multi: true }].map(({ k, l, ph, multi }) => (
              <div key={k} style={{ marginBottom: 11 }}>
                <div style={{ fontSize: 11, color: '#475569', marginBottom: 4, fontWeight: 600 }}>{l}</div>
                {multi ? <textarea value={newL[k]} onChange={e => setNewL(p => ({ ...p, [k]: e.target.value }))} placeholder={ph} rows={3} style={{ width: '100%', padding: '9px 11px', borderRadius: 10, background: '#060912', border: '1px solid #0d1c2e', color: '#E2E8F0', fontSize: 12, outline: 'none', resize: 'none', direction: 'rtl' }} />
                  : <input value={newL[k]} onChange={e => setNewL(p => ({ ...p, [k]: e.target.value }))} placeholder={ph} style={{ width: '100%', padding: '9px 11px', borderRadius: 10, background: '#060912', border: '1px solid #0d1c2e', color: '#E2E8F0', fontSize: 12, outline: 'none', direction: 'rtl' }} />}
              </div>
            ))}
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <div style={{ flex: 1 }}><div style={{ fontSize: 11, color: '#475569', marginBottom: 4, fontWeight: 600 }}>المدة (دقيقة)</div><input type="number" value={newL.duration} onChange={e => setNewL(p => ({ ...p, duration: e.target.value }))} style={{ width: '100%', padding: '9px 11px', borderRadius: 10, background: '#060912', border: '1px solid #0d1c2e', color: '#E2E8F0', fontSize: 12, outline: 'none' }} /></div>
              <div style={{ flex: 1 }}><div style={{ fontSize: 11, color: '#475569', marginBottom: 4, fontWeight: 600 }}>الإتقان %</div><input type="number" value={newL.mastery} onChange={e => setNewL(p => ({ ...p, mastery: e.target.value }))} min="0" max="100" style={{ width: '100%', padding: '9px 11px', borderRadius: 10, background: '#060912', border: '1px solid #0d1c2e', color: '#E2E8F0', fontSize: 12, outline: 'none' }} /></div>
            </div>
            {newL.title && (() => { const f = FOLDER_DEFS.find(fd => fd.id === detectFolder(newL.title)) || FOLDER_DEFS[6]; return (<div style={{ padding: '7px 11px', borderRadius: 9, background: f.bg, border: `1px solid ${f.color}22`, marginBottom: 11, display: 'flex', alignItems: 'center', gap: 7, fontSize: 11 }}><Ic n={f.icon} s={12} c={f.color} /><span style={{ color: '#475569' }}>تصنيف تلقائي ←</span><span style={{ color: f.color, fontWeight: 700 }}>{f.label}</span></div>); })()}
            <button onClick={addLesson} disabled={!newL.title.trim()} style={{ width: '100%', padding: '12px', borderRadius: 12, background: newL.title.trim() ? 'linear-gradient(135deg,#3B82F6,#8B5CF6)' : '#0d1c2e', border: 'none', color: newL.title.trim() ? '#fff' : '#334155', fontSize: 14, fontWeight: 800, cursor: newL.title.trim() ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
              <Ic n="save" s={15} c={newL.title.trim() ? '#fff' : '#334155'} />حفظ في المكتبة
            </button>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.8)', backdropFilter: 'blur(10px)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'fadeIn .2s' }} onClick={() => setDeleteTarget(null)}>
          <div style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 22, padding: '26px', width: '90%', maxWidth: 340, animation: 'scaleIn .22s ease', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: '#180608', border: '1px solid #2d1218', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}><Ic n="trash" s={22} c="#EF4444" /></div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#F1F5F9', marginBottom: 5 }}>حذف الدرس؟</div>
            <div style={{ fontSize: 12, color: '#64748B', marginBottom: 5 }}>"{deleteTarget.title}"</div>
            <div style={{ fontSize: 11, color: '#334155', marginBottom: 18 }}>لا يمكن التراجع عن هذا الإجراء.</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => setDeleteTarget(null)} style={{ flex: 1, padding: '10px', borderRadius: 11, background: '#0d1c2e', border: '1px solid #1a2640', color: '#94A3B8', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>احتفظ به</button>
              <button onClick={() => { setLessons(p => p.filter(l => l.id !== deleteTarget.id)); setDeleteTarget(null); }} style={{ flex: 1, padding: '10px', borderRadius: 11, background: 'linear-gradient(135deg,#7f1d1d,#991b1b)', border: '1px solid #2d1218', color: '#FCA5A5', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>احذفه</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════
   ROOT PAGE
══════════════════════════════════════ */
export default function Home() {
  const [screen, setScreen] = useState('home');
  const [course, setCourse] = useState(null);
  const [aiState, setAiState] = useState('idle');
  const [showSearch, setShowSearch] = useState(false);
  const [showBuilder, setShowBuilder] = useState(false);
  const [showLang, setShowLang] = useState(false);
  const [lang, setLang] = useState('ar');
  const [lessons, setLessons] = useState(DEMO_LESSONS);
  const [settings, setSettings] = useState({ notifications: true, weeklyReport: true, aiVoice: true, soundFX: false });

  const addLesson = useCallback((lesson) => setLessons(p => [lesson, ...p]), []);

  const NAV = [
    { k: 'home', i: 'home', l: 'الرئيسية' },
    { k: 'learn', i: 'book', l: 'تعلم' },
    { k: 'explore', i: 'explore', l: 'استكشف' },
    { k: 'progress', i: 'progress', l: 'تقدمي' },
    { k: 'profile', i: 'profile', l: 'حسابي' },
  ];

  useEffect(() => {
    const handleKey = (e) => { if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setShowSearch(s => !s); } };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <>
      <Head>
        <title>SmartTutor X — التعلم بالذكاء الاصطناعي</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div style={{ height: '100vh', background: '#060912', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative', direction: LANGS[lang].dir }}>
        <NeuralBg />

        {/* TOP NAV */}
        <div style={{ height: 56, borderBottom: '1px solid #0d1825', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 10, flexShrink: 0, background: 'rgba(6,9,18,.95)', backdropFilter: 'blur(18px)', position: 'relative', zIndex: 60 }}>
          <button onClick={() => { setScreen('home'); setAiState('speaking'); setTimeout(() => setAiState('idle'), 2000); }} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 14px #3B82F633', fontSize: 15, color: '#fff', fontWeight: 900 }}>✦</div>
            <span style={{ fontWeight: 900, fontSize: 14, letterSpacing: -.4, color: '#F1F5F9' }}>SmartTutor X</span>
          </button>

          <button onClick={() => setShowSearch(true)} style={{ flex: 1, maxWidth: 300, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 11, background: '#080f1c', border: '1px solid #0d1c2e', color: '#475569', fontSize: 12, cursor: 'pointer', transition: 'all .2s' }} onMouseEnter={e => e.currentTarget.style.borderColor = '#3B82F633'} onMouseLeave={e => e.currentTarget.style.borderColor = '#0d1c2e'}>
            <Ic n="search" s={13} c="#334155" /><span>ابحث أو اسأل AI...</span>
            <span style={{ marginRight: 'auto', fontSize: 10, padding: '2px 6px', borderRadius: 5, background: '#0d1c2e', color: '#334155' }}>⌘K</span>
          </button>
          <div style={{ flex: 1 }} />

          <button onClick={() => setShowBuilder(true)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 13px', borderRadius: 10, background: 'linear-gradient(135deg,#3B82F622,#8B5CF622)', border: '1px solid #3B82F633', color: '#93C5FD', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
            <Ic n="idea" s={14} c="#93C5FD" />منشئ الدورات
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderRadius: 9, background: '#080f1c', border: '1px solid #0d1c2e' }}>
            <Orb state={aiState} size={20} />
            <span style={{ fontSize: 10, fontWeight: 600, color: aiState === 'idle' ? '#10B981' : aiState === 'thinking' ? '#8B5CF6' : '#06B6D4', whiteSpace: 'nowrap' }}>
              {aiState === 'idle' ? 'AI جاهز' : aiState === 'thinking' ? 'يفكر...' : 'يجيب...'}
            </span>
          </div>

          <div style={{ position: 'relative' }}>
            <button onClick={() => setShowLang(!showLang)} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 10px', borderRadius: 9, background: '#080f1c', border: '1px solid #0d1c2e', color: '#64748B', fontSize: 12, cursor: 'pointer' }}>
              <Ic n="globe" s={13} c="#64748B" />{LANGS[lang].flag}<Ic n="chevD" s={10} c="#475569" />
            </button>
            {showLang && (
              <div style={{ position: 'absolute', top: 36, left: 0, background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 13, overflow: 'hidden', minWidth: 140, zIndex: 999, animation: 'scaleIn .15s ease', boxShadow: '0 16px 40px #00000099' }}>
                {Object.entries(LANGS).map(([k, v]) => (
                  <button key={k} onClick={() => { setLang(k); setShowLang(false); document.documentElement.dir = v.dir; }} style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '9px 13px', background: lang === k ? '#0d1c2e' : 'transparent', color: lang === k ? '#3B82F6' : '#64748B', border: 'none', cursor: 'pointer', fontSize: 12 }}>
                    <span>{v.flag}</span><span>{v.name}</span>{lang === k && <Ic n="check" s={11} c="#3B82F6" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button style={{ width: 32, height: 32, borderRadius: 9, background: '#080f1c', border: '1px solid #0d1c2e', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Ic n="bell" s={15} c="#475569" />
          </button>
          <div onClick={() => setScreen('profile')} style={{ width: 32, height: 32, borderRadius: 9, background: 'linear-gradient(135deg,#1D4ED8,#7C3AED)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: '#fff', cursor: 'pointer', animation: 'avatarPulse 3s ease infinite', flexShrink: 0 }}>أج</div>
        </div>

        {/* BODY */}
        <div style={{ flex: 1, overflow: 'hidden', display: 'flex', minHeight: 0, position: 'relative', zIndex: 1 }}>
          {/* Sidebar */}
          <div style={{ width: 54, flexShrink: 0, borderLeft: '1px solid #0d1825', padding: '12px 7px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, background: 'rgba(6,9,18,.85)' }}>
            {NAV.map(({ k, i, l }) => (
              <button key={k} onClick={() => setScreen(k)} title={l} style={{ width: 40, height: 40, borderRadius: 12, border: `1px solid ${screen === k ? '#3B82F622' : 'transparent'}`, background: screen === k ? '#0d2040' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all .18s', padding: 0 }}>
                <Ic n={i} s={18} c={screen === k ? '#3B82F6' : '#334155'} />
              </button>
            ))}
            <div style={{ flex: 1 }} />
            <button onClick={() => setScreen('profile')} title="الإعدادات" style={{ width: 40, height: 40, borderRadius: 12, border: '1px solid transparent', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
              <Ic n="settings" s={17} c="#334155" />
            </button>
          </div>

          {/* Main */}
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {screen === 'home' && <Dashboard setScreen={setScreen} setCourse={setCourse} aiState={aiState} />}
            {screen === 'learn' && <LearnScreen setCourse={setCourse} setScreen={setScreen} />}
            {screen === 'session' && course && <SessionScreen course={course} setScreen={setScreen} addLesson={addLesson} setAiStateGlobal={setAiState} />}
            {screen === 'explore' && <ExploreScreen setCourse={setCourse} setScreen={setScreen} />}
            {screen === 'progress' && <ProgressScreen />}
            {screen === 'profile' && <ProfileScreen lessons={lessons} setLessons={setLessons} settings={settings} setSettings={setSettings} />}
          </div>
        </div>

        {/* BOTTOM NAV */}
        <div style={{ height: 54, borderTop: '1px solid #0d1825', display: 'flex', alignItems: 'center', justifyContent: 'space-around', background: 'rgba(6,9,18,.98)', flexShrink: 0, position: 'relative', zIndex: 50 }}>
          {NAV.map(({ k, i, l }) => (
            <button key={k} onClick={() => setScreen(k)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, background: 'transparent', border: 'none', cursor: 'pointer', color: screen === k ? '#3B82F6' : '#334155', padding: '4px 10px', transition: 'color .2s', position: 'relative' }}>
              <Ic n={i} s={19} c={screen === k ? '#3B82F6' : '#334155'} />
              <span style={{ fontSize: 9, fontWeight: screen === k ? 700 : 500, letterSpacing: .3 }}>{l}</span>
              {screen === k && <div style={{ position: 'absolute', bottom: -2, width: 18, height: 2, borderRadius: 99, background: '#3B82F6' }} />}
            </button>
          ))}
        </div>

        {/* SEARCH MODAL */}
        {showSearch && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.8)', backdropFilter: 'blur(10px)', zIndex: 999, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 80, animation: 'fadeIn .2s' }} onClick={() => setShowSearch(false)}>
            <div style={{ width: '90%', maxWidth: 560, animation: 'scaleIn .2s ease' }} onClick={e => e.stopPropagation()}>
              <SearchModal onClose={() => setShowSearch(false)} setCourse={setCourse} setScreen={setScreen} />
            </div>
          </div>
        )}

        {/* COURSE BUILDER MODAL */}
        {showBuilder && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.8)', backdropFilter: 'blur(10px)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'fadeIn .2s' }} onClick={() => setShowBuilder(false)}>
            <div style={{ width: '90%', maxWidth: 520, animation: 'scaleIn .22s ease' }} onClick={e => e.stopPropagation()}>
              <CourseBuilderModal onClose={() => setShowBuilder(false)} setCourse={setCourse} setScreen={setScreen} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/* ══════════════════════════════════════
   SEARCH MODAL
══════════════════════════════════════ */
function SearchModal({ onClose, setCourse, setScreen }) {
  const [q, setQ] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  useEffect(() => inputRef.current?.focus(), []);

  const localResults = COURSES.filter(c => q && (c.title.toLowerCase().includes(q.toLowerCase()) || c.tags.some(t => t.toLowerCase().includes(q.toLowerCase()))));

  const askAI = async (query) => {
    if (!query.trim()) return;
    setLoading(true); setAiAnswer('');
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'user', content: query }], system: 'أنت مساعد بحث تعليمي. أجب باختصار وبشكل مفيد في جملتين أو ثلاثة. أجب بنفس لغة السؤال.', max_tokens: 200 }) });
      const data = await res.json();
      setAiAnswer(data.content || '');
    } catch { setAiAnswer(''); }
    setLoading(false);
  };

  return (
    <div style={{ background: '#080f1c', border: '1px solid #1a2640', borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 80px #000000bb' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderBottom: '1px solid #0d1c2e' }}>
        <Ic n="search" s={16} c="#475569" />
        <input ref={inputRef} value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') askAI(q); if (e.key === 'Escape') onClose(); }}
          placeholder="ابحث عن دورات أو اسأل AI..." style={{ flex: 1, background: 'transparent', border: 'none', color: '#E2E8F0', fontSize: 14, outline: 'none', direction: 'rtl' }} />
        {q && <button onClick={() => setQ('')} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}><Ic n="x" s={15} c="#475569" /></button>}
        <button onClick={onClose} style={{ padding: '5px 10px', borderRadius: 8, background: '#0d1c2e', border: '1px solid #1a2640', color: '#64748B', fontSize: 11, cursor: 'pointer' }}>ESC</button>
      </div>
      <div style={{ maxHeight: '60vh', overflowY: 'auto', padding: '12px' }}>
        {!q && (
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 8, padding: '0 4px' }}>بحث سريع</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['اشرح useState', 'React Hooks', 'أساسيات ML', 'SQL Joins', 'قواعد التصميم'].map(s => (
                <button key={s} onClick={() => { setQ(s); askAI(s); }} style={{ padding: '6px 12px', borderRadius: 8, background: '#0d1c2e', border: '1px solid #1a2640', color: '#64748B', fontSize: 12, cursor: 'pointer' }}>{s}</button>
              ))}
            </div>
          </div>
        )}
        {loading && <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px', borderRadius: 12, background: '#0a1428', border: '1px solid #3B82F622', marginBottom: 10 }}><Orb state="thinking" size={22} /><span style={{ fontSize: 11, color: '#3B82F6' }}>يبحث AI...</span></div>}
        {aiAnswer && (
          <div style={{ padding: '12px', borderRadius: 12, background: '#0a1428', border: '1px solid #3B82F622', marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}><Orb state="idle" size={22} /><span style={{ fontSize: 11, fontWeight: 700, color: '#3B82F6' }}>إجابة AI</span></div>
            <div style={{ fontSize: 13, color: '#94A3B8', lineHeight: 1.65, animation: 'fadeIn .4s ease' }}>{aiAnswer}</div>
          </div>
        )}
        {localResults.length > 0 && (
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#334155', textTransform: 'uppercase', letterSpacing: .8, marginBottom: 8, padding: '0 4px' }}>دورات ({localResults.length})</div>
            {localResults.map(course => (
              <div key={course.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px', borderRadius: 11, marginBottom: 4, cursor: 'pointer', transition: 'background .15s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#080f1c'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                onClick={() => { setCourse(course); setScreen('session'); onClose(); }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: `${course.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Ic n={course.icon} s={16} c={course.color} /></div>
                <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 700, color: '#DDE4F0' }}>{course.title}</div><div style={{ fontSize: 11, color: '#475569' }}>{course.level} · {course.lessons} درس</div></div>
                <Ic n="chevR" s={13} c="#334155" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   COURSE BUILDER MODAL
══════════════════════════════════════ */
function CourseBuilderModal({ onClose, setCourse, setScreen }) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const build = async () => {
    if (!input.trim()) return;
    setLoading(true); setResult(null);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [{ role: 'user', content: `بناء دورة لـ: "${input}". JSON فقط: {"title":"...","description":"...","level":"Beginner|Intermediate|Advanced","category":"programming|ai|math|science|language|design","duration":"...","lessons":N,"roadmap":[{"week":1,"title":"...","topics":["..."],"deliverable":"..."}],"tags":["..."],"whyLearnThis":"..."}. 4 خطوات فقط في الـ roadmap.` }], system: 'أرجع JSON صالح فقط.', max_tokens: 800 }),
      });
      const data = await res.json();
      setResult(JSON.parse(data.content.replace(/```json|```/g, '').trim()));
    } catch { setResult(null); }
    setLoading(false);
  };

  const CAT_COLORS = { programming: '#3B82F6', ai: '#8B5CF6', math: '#F59E0B', science: '#10B981', language: '#F97316', design: '#EC4899' };
  const CAT_ICONS = { programming: 'code', ai: 'ai', math: 'math', science: 'science', language: 'language', design: 'design' };

  return (
    <div style={{ background: '#080f1c', border: '1px solid #0d1c2e', borderRadius: 22, padding: '26px', maxHeight: '85vh', overflowY: 'auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <div style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ic n="idea" s={18} c="#fff" /></div>
        <div><div style={{ fontSize: 15, fontWeight: 800, color: '#F1F5F9' }}>منشئ الدورات بالذكاء الاصطناعي</div><div style={{ fontSize: 11, color: '#475569' }}>اكتب أي موضوع — AI يبني دورة كاملة</div></div>
        <button onClick={onClose} style={{ marginRight: 'auto', background: 'transparent', border: 'none', cursor: 'pointer' }}><Ic n="x" s={17} c="#475569" /></button>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && build()}
          placeholder="أريد تعلم الأمن السيبراني، بلوكتشين، React..." style={{ flex: 1, padding: '11px 13px', borderRadius: 11, background: '#060912', border: '1px solid #1a2640', color: '#E2E8F0', fontSize: 13, outline: 'none', direction: 'rtl' }} />
        <button onClick={build} disabled={!input.trim() || loading} style={{ padding: '11px 18px', borderRadius: 11, background: input.trim() && !loading ? 'linear-gradient(135deg,#3B82F6,#8B5CF6)' : '#0d1c2e', border: 'none', color: '#fff', fontSize: 13, fontWeight: 800, cursor: input.trim() && !loading ? 'pointer' : 'default', flexShrink: 0 }}>
          {loading ? <Orb state="thinking" size={18} /> : 'ابنِ →'}
        </button>
      </div>
      {loading && <div style={{ textAlign: 'center', padding: '30px 0' }}><Orb state="thinking" size={44} /><div style={{ fontSize: 12, color: '#475569', marginTop: 12 }}>يبني دورتك المخصصة...</div></div>}
      {result && (
        <div style={{ animation: 'fadeUp .4s ease' }}>
          <div style={{ background: '#060912', border: '1px solid #0d1c2e', borderRadius: 14, padding: '14px', marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 8 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `${CAT_COLORS[result.category] || '#3B82F6'}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Ic n={CAT_ICONS[result.category] || 'book'} s={19} c={CAT_COLORS[result.category] || '#3B82F6'} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#F1F5F9', marginBottom: 2 }}>{result.title}</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 5, background: `${CAT_COLORS[result.category] || '#3B82F6'}18`, color: CAT_COLORS[result.category] || '#3B82F6', fontWeight: 700 }}>{result.level}</span>
                  <span style={{ fontSize: 10, color: '#334155' }}>{result.lessons} درس · {result.duration}</span>
                </div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: '#64748B', marginBottom: 8, lineHeight: 1.6 }}>{result.description}</div>
            <div style={{ fontSize: 11, color: '#10B981', marginBottom: 10 }}>✦ {result.whyLearnThis}</div>
            {result.roadmap?.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 9, marginBottom: 7, animation: `fadeUp .3s ease ${i * 60}ms both` }}>
                <div style={{ width: 22, height: 22, borderRadius: 6, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#fff', flexShrink: 0 }}>W{step.week}</div>
                <div><div style={{ fontSize: 11, fontWeight: 700, color: '#DDE4F0' }}>{step.title}</div><div style={{ fontSize: 10, color: '#475569' }}>{step.topics?.join(' · ')}</div></div>
              </div>
            ))}
          </div>
          <button onClick={() => { setCourse({ id: `ai_${Date.now()}`, title: result.title, cat: result.category || 'general', icon: CAT_ICONS[result.category] || 'book', color: CAT_COLORS[result.category] || '#3B82F6', level: result.level, lessons: result.lessons, dur: result.duration, desc: result.description, tags: result.tags || [], progress: 0 }); setScreen('session'); onClose(); }}
            style={{ width: '100%', padding: '12px', borderRadius: 12, background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', border: 'none', color: '#fff', fontSize: 14, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <Orb state="idle" size={18} />ابدأ جلسة AI الآن
          </button>
        </div>
      )}
    </div>
  );
}
