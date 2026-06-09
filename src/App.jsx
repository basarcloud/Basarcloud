import { useState, useEffect, useRef, useCallback } from "react";

// ── Load fonts once ───────────────────────────────────────────────
if (typeof document !== "undefined" && !document.getElementById("basar-fonts")) {
  const l = document.createElement("link"); l.id="basar-fonts"; l.rel="stylesheet";
  l.href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,700&family=DM+Sans:wght@400;500;600&family=Noto+Sans+Arabic:wght@400;600;700&display=swap";
  document.head.appendChild(l);
}

const ALL_TOPICS = [
  { id:"religion",   label:"Religion",   labelAr:"دين",     emoji:"☪️" },
  { id:"latmiyah",   label:"Latmiyah",   labelAr:"لطمية",   emoji:"🕯" },
  { id:"poetry",     label:"Poetry",     labelAr:"شعر",     emoji:"📜" },
  { id:"philosophy", label:"Philosophy", labelAr:"فلسفة",   emoji:"💭" },
  { id:"history",    label:"History",    labelAr:"تاريخ",   emoji:"🏛" },
  { id:"science",    label:"Science",    labelAr:"علوم",    emoji:"🔬" },
  { id:"nature",     label:"Nature",     labelAr:"طبيعة",   emoji:"🌿" },
  { id:"space",      label:"Space",      labelAr:"فضاء",    emoji:"🌌" },
  { id:"sports",     label:"Sports",     labelAr:"رياضة",   emoji:"💪" },
  { id:"language",   label:"Language",   labelAr:"لغة",     emoji:"🔤" },
];

const VIDEOS = [
  { id:"r1",  type:"youtube", youtubeId:"DEnc3bladV8", title:"Who Is Imam Ali?",              titleAr:"من هو الإمام علي؟",           creator:"Shia Wisdom",          topic:"religion",   lang:"en", likes:125000, description:"An introduction to the life and significance of Imam Ali ibn Abi Talib (AS).",                                                                                              descriptionAr:"مقدمة عن حياة وأهمية الإمام علي بن أبي طالب عليه السلام." },
  { id:"r2",  type:"youtube", youtubeId:"jFGKJBPFyms", title:"The Event of Ghadeer Khum",     titleAr:"حدث غدير خم",                 creator:"Islamic Pulse",         topic:"religion",   lang:"en", likes:89000,  description:"What happened at Ghadeer Khum and why it matters to this day.",                                                                                                          descriptionAr:"ما الذي جرى في غدير خم ولماذا يهم حتى اليوم." },
  { id:"lt1", type:"youtube", youtubeId:"rPiU3MwWHno", title:"يا حسين",                       titleAr:"لطمية | يا حسين",             creator:"Bassim AlKarbalaei",    topic:"latmiyah",   lang:"ar", likes:540000, description:"A powerful Arabic latmiyah in remembrance of Imam Hussein (AS).",                                                                                                      descriptionAr:"لطمية عربية مؤثرة في ذكرى الإمام الحسين عليه السلام." },
  { id:"lt2", type:"youtube", youtubeId:"N9P2_haN6vA", title:"نوحة فارسية | محرم",            titleAr:"نوحة فارسية | محرم",          creator:"Meysam Motiee",         topic:"latmiyah",   lang:"fa", likes:890000, description:"A deeply moving Persian noha for the month of Muharram.",                                                                                                              descriptionAr:"نوحة فارسية مؤثرة لشهر محرم الحرام." },
  { id:"lt3", type:"youtube", youtubeId:"8g-mMxnhVKw", title:"سيد الشهداء",                   titleAr:"لطمية | سيد الشهداء",        creator:"Abu Dharr Al Halawaji", topic:"latmiyah",   lang:"ar", likes:320000, description:"Arabic latmiyah — Sayyid Al Shuhada.",                                                                                                                                descriptionAr:"لطمية عربية — سيد الشهداء." },
  { id:"po1", type:"youtube", youtubeId:"GtL1huin9EE", title:"What Makes a Poem… a Poem?",    titleAr:"ما الذي يجعل القصيدة قصيدةً؟",creator:"TED-Ed",               topic:"poetry",     lang:"en", likes:265000, description:"How rhythm, sound, and imagery combine to create meaning that prose simply cannot reach. A beautiful exploration of what poetry really is.",                            descriptionAr:"كيف يتحد الإيقاع والصوت والصورة لخلق معنى لا يستطيع النثر إيصاله." },
  { id:"ph1", type:"youtube", youtubeId:"1YgKm3RRPkQ", title:"Stoicism: Marcus Aurelius",     titleAr:"الرواقية: ماركوس أوريليوس",  creator:"Academy of Ideas",      topic:"philosophy", lang:"en", likes:310000, description:"The Roman emperor's private journals became one of history's most enduring guides to living with purpose, calm, and dignity.",                                          descriptionAr:"أصبحت مذكرات الإمبراطور الروماني الخاصة من أكثر الأدلة الفلسفية خلوداً في التاريخ." },
  { id:"h1",  type:"youtube", youtubeId:"NbuUW9i-mHs", title:"The Silk Road",                 titleAr:"طريق الحرير",                 creator:"Toldinstone",           topic:"history",    lang:"en", likes:134000, description:"How a network of trade routes transformed civilizations across Asia, the Middle East, and Europe for over a thousand years.",                                          descriptionAr:"كيف حوّلت شبكة طرق التجارة الحضارات لأكثر من ألف عام." },
  { id:"h2",  type:"youtube", youtubeId:"KJ13BZmFtD0", title:"The Lost Library of Alexandria",titleAr:"مكتبة الإسكندرية المفقودة",  creator:"Toldinstone",           topic:"history",    lang:"en", likes:198000, description:"Was it really burned in a single catastrophic fire? The full truth behind one of history's greatest and most debated mysteries.",                                     descriptionAr:"هل أُحرقت فعلاً في حريق واحد؟ الحقيقة الكاملة وراء أحد أعظم أسرار التاريخ." },
  { id:"s1",  type:"youtube", youtubeId:"xuCn8ux2gbs", title:"The Zipf Mystery",              titleAr:"لغز زيبف",                    creator:"Vsauce",                topic:"science",    lang:"en", likes:482000, description:"Why does the most common word appear twice as often as the second most common? A fascinating dive into one of science's strangest patterns.",                        descriptionAr:"لماذا تظهر الكلمة الأكثر شيوعاً ضعف مرات ظهور الثانية؟" },
  { id:"n1",  type:"youtube", youtubeId:"HluANRwPyNo", title:"How Wolves Change Rivers",      titleAr:"كيف غيّرت الذئاب مجرى الأنهار",creator:"Sustainable Human",    topic:"nature",     lang:"en", likes:2100000,description:"When wolves were reintroduced to Yellowstone, something extraordinary happened — even the rivers changed course.",                                                  descriptionAr:"عندما أُعيد توطين الذئاب في يلوستون، تغيّر حتى مجرى الأنهار." },
  { id:"sp1", type:"youtube", youtubeId:"OFzXaFbxDcM", title:"The Pale Blue Dot",             titleAr:"النقطة الزرقاء الشاحبة",     creator:"Carl Sagan / NASA",     topic:"space",      lang:"en", likes:891000, description:"Carl Sagan's legendary reflection on a photograph of Earth taken from 6 billion kilometers away.",                                                                    descriptionAr:"تأمّل كارل ساغان الأسطوري في صورة الأرض من مسافة 6 مليارات كيلومتر." },
  { id:"st1", type:"youtube", youtubeId:"qX9FSZJu448", title:"The Science of Getting Stronger",titleAr:"علم بناء العضلات",           creator:"Kurzgesagt",            topic:"sports",     lang:"en", likes:3200000,description:"How your muscles actually grow and what science says about the most effective ways to train.",                                                                       descriptionAr:"كيف تنمو عضلاتك فعلاً وما يقوله العلم عن أكثر طرق التدريب فعالية." },
  { id:"l1",  type:"youtube", youtubeId:"GnKPEMFVNJc", title:"Why Arabic Is So Hard",         titleAr:"لماذا العربية صعبة جداً",    creator:"NativLang",             topic:"language",   lang:"en", likes:670000, description:"A deep dive into what makes Arabic uniquely challenging for English speakers — and why its difficulty is also what makes it so beautiful.",                          descriptionAr:"تعمّق في ما يجعل العربية صعبة بشكل فريد." },
  { id:"l2",  type:"youtube", youtubeId:"fG9QMBrp9E4", title:"Learn Persian — Basics",        titleAr:"تعلّم الفارسية — الأساسيات", creator:"Chai and Conversation", topic:"language",   lang:"en", likes:210000, description:"A beginner-friendly introduction to Farsi, one of the world's most poetic and historically rich languages.",                                                         descriptionAr:"مقدمة للمبتدئين في الفارسية، إحدى أكثر لغات العالم شاعرية." },
];

const MOCK_COMMENTS = [
  { id:"c1", user:"Ahmad K.", avatar:"🧑‍💼", text:"This changed how I see the world honestly.", likes:24, time:"2h", replies:[
    { id:"c1r1", user:"Sara M.", avatar:"👩‍🎓", text:"Same, I watched it three times.", likes:8, time:"1h" },
    { id:"c1r2", user:"Yousef A.", avatar:"🧔", text:"The part about rivers is unbelievable.", likes:5, time:"45m" },
  ]},
  { id:"c2", user:"Noor H.", avatar:"👩‍💻", text:"Please add more videos like this to the app!", likes:17, time:"3h", replies:[] },
  { id:"c3", user:"Ali R.", avatar:"🧑‍🏫", text:"SubhanAllah, nature is incredible.", likes:31, time:"5h", replies:[
    { id:"c3r1", user:"Fatima Z.", avatar:"🧕", text:"MashaAllah truly.", likes:12, time:"4h" },
  ]},
  { id:"c4", user:"Layla S.", avatar:"👩‍🎨", text:"The cinematography in this is stunning.", likes:9, time:"6h", replies:[] },
];

function fmt(n) {
  if (n>=1000000) return (n/1000000).toFixed(1)+"M";
  if (n>=1000) return Math.round(n/1000)+"K";
  return n;
}

// ── Splash Screen ─────────────────────────────────────────────────
function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState(0); // 0=fade in, 1=hold, 2=fade out
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 800);
    const t2 = setTimeout(() => setPhase(2), 2000);
    const t3 = setTimeout(onDone, 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);
  return (
    <div style={{ position:"fixed", inset:0, background:"#0D0D0D", display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center", zIndex:100,
      opacity: phase===2 ? 0 : 1, transition: phase===2 ? "opacity 0.6s ease" : "none" }}>
      <div style={{ opacity: phase>=1 ? 1 : 0, transform: phase>=1 ? "translateY(0)" : "translateY(12px)",
        transition:"opacity 0.8s ease, transform 0.8s ease", textAlign:"center" }}>
        <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"52px", fontWeight:"700",
          fontStyle:"italic", color:"#FAFAF7", letterSpacing:"-0.02em", lineHeight:1 }}>Basar</div>
        <div style={{ fontFamily:"'Noto Sans Arabic',sans-serif", fontSize:"26px", color:"#C9A96E",
          marginTop:"4px", letterSpacing:"0.1em" }}>بصر</div>
      </div>
    </div>
  );
}

// ── Auth Modal ────────────────────────────────────────────────────
function AuthModal({ onClose, onSignIn }) {
  const mode = "prompt"; // prompt | signin | signup
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.7)", backdropFilter:"blur(8px)",
      zIndex:80, display:"flex", alignItems:"flex-end", justifyContent:"center" }}
      onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{
        width:"100%", maxWidth:"480px", background:"#161616",
        borderRadius:"24px 24px 0 0", padding:"28px 24px 40px",
        border:"1px solid rgba(255,255,255,0.08)",
      }}>
        <div style={{ width:"36px", height:"4px", background:"rgba(255,255,255,0.2)",
          borderRadius:"999px", margin:"0 auto 24px" }}/>
        {mode === "prompt" && (<>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"26px", fontWeight:"700",
            fontStyle:"italic", color:"#FAFAF7", marginBottom:"8px" }}>Join Basar</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", color:"rgba(255,255,255,0.5)",
            marginBottom:"28px" }}>Sign in to like, save, and comment.</div>
          {[
            { label:"Continue with Apple", icon:"🍎" },
            { label:"Continue with Google", icon:"G" },
            { label:"Continue with Email", icon:"✉️" },
            { label:"Continue with Phone", icon:"📱" },
          ].map(opt => (
            <button key={opt.label} onClick={()=>onSignIn(opt.label)} style={{
              width:"100%", padding:"14px", marginBottom:"10px", borderRadius:"12px",
              background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)",
              color:"#FAFAF7", fontFamily:"'DM Sans',sans-serif", fontSize:"14px", fontWeight:"500",
              cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:"10px",
            }}>
              <span>{opt.icon}</span>{opt.label}
            </button>
          ))}
        </>)}
      </div>
    </div>
  );
}

// ── Heart Burst ───────────────────────────────────────────────────
function HeartBurst({ x, y, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 600); return () => clearTimeout(t); }, [onDone]);
  return (
    <div style={{ position:"absolute", left:x-36, top:y-36, width:72, height:72,
      pointerEvents:"none", zIndex:50, animation:"heartPop 0.6s ease forwards" }}>
      {/* Glow ring */}
      <div style={{ position:"absolute", inset:0, borderRadius:"50%",
        background:"radial-gradient(circle, rgba(212,149,122,0.4) 0%, transparent 70%)",
        animation:"glowRing 0.6s ease forwards" }}/>
      <svg viewBox="0 0 24 24" width="72" height="72" style={{ filter:"drop-shadow(0 0 8px rgba(212,149,122,0.9)) drop-shadow(0 0 16px rgba(212,149,122,0.5))" }}>
        <defs>
          <radialGradient id="hg" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FBBFA8"/>
            <stop offset="60%" stopColor="#D4957A"/>
            <stop offset="100%" stopColor="#B0624A"/>
          </radialGradient>
        </defs>
        <path fill="url(#hg)" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        {/* Shine */}
        <ellipse cx="9" cy="9" rx="2.5" ry="1.5" fill="rgba(255,255,255,0.35)" transform="rotate(-30 9 9)"/>
      </svg>
    </div>
  );
}

// ── Comments Sheet ────────────────────────────────────────────────
function CommentsSheet({ onClose, onAuthNeeded, user }) {
  const [comments, setComments] = useState(MOCK_COMMENTS);
  const [expanded, setExpanded] = useState({});
  const [replyTo, setReplyTo] = useState(null);
  const [text, setText] = useState("");
  const [likedC, setLikedC] = useState({});
  const inputRef = useRef(null);

  const handleReply = (c) => { setReplyTo(c); setTimeout(()=>inputRef.current?.focus(),100); };
  const handleSubmit = () => {
    if (!user) { onAuthNeeded(); return; }
    if (!text.trim()) return;
    const newC = { id:"c"+Date.now(), user:user, avatar:"🧑", text:text.trim(), likes:0, time:"now", replies:[] };
    setComments(p=>[newC,...p]);
    setText(""); setReplyTo(null);
  };

  return (
    <div style={{ position:"fixed", inset:0, zIndex:60 }} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{
        position:"absolute", bottom:0, left:0, right:0, height:"52%",
        background:"#111", borderRadius:"20px 20px 0 0",
        border:"1px solid rgba(255,255,255,0.08)",
        display:"flex", flexDirection:"column", overflow:"hidden",
      }}>
        {/* Handle */}
        <div style={{ padding:"12px 0 8px", display:"flex", justifyContent:"center", flexShrink:0 }}>
          <div style={{ width:"36px", height:"4px", background:"rgba(255,255,255,0.2)", borderRadius:"999px" }}/>
        </div>
        {/* Header */}
        <div style={{ padding:"0 16px 12px", borderBottom:"0.5px solid rgba(255,255,255,0.07)", flexShrink:0,
          display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px", fontWeight:"600", color:"#FAFAF7" }}>
            Comments
          </span>
          <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer",
            color:"rgba(255,255,255,0.4)", fontSize:"20px", lineHeight:1 }}>×</button>
        </div>
        {/* List */}
        <div style={{ flex:1, overflowY:"auto", padding:"12px 16px", scrollbarWidth:"none" }}>
          {comments.map(c => (
            <div key={c.id} style={{ marginBottom:"20px" }}>
              <div style={{ display:"flex", gap:"10px", alignItems:"flex-start" }}>
                <div style={{ width:"34px", height:"34px", borderRadius:"50%",
                  background:"rgba(255,255,255,0.08)", display:"flex", alignItems:"center",
                  justifyContent:"center", fontSize:"18px", flexShrink:0 }}>{c.avatar}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"baseline", gap:"6px", marginBottom:"3px" }}>
                    <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px",
                      fontWeight:"600", color:"#C9A96E" }}>{c.user}</span>
                    <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"11px",
                      color:"rgba(255,255,255,0.3)" }}>{c.time}</span>
                  </div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px",
                    color:"rgba(255,255,255,0.85)", lineHeight:"1.5", marginBottom:"6px" }}>{c.text}</div>
                  <div style={{ display:"flex", gap:"14px", alignItems:"center" }}>
                    {/* Like comment */}
                    <button onClick={()=>{ if(!user){onAuthNeeded();return;} setLikedC(p=>({...p,[c.id]:!p[c.id]})); }}
                      style={{ background:"none", border:"none", cursor:"pointer", display:"flex",
                        alignItems:"center", gap:"4px", padding:0 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24"
                        fill={likedC[c.id]?"#D4957A":"none"} stroke={likedC[c.id]?"#D4957A":"rgba(255,255,255,0.4)"} strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"11px",
                        color: likedC[c.id]?"#D4957A":"rgba(255,255,255,0.35)" }}>
                        {c.likes+(likedC[c.id]?1:0)}
                      </span>
                    </button>
                    {/* Reply + Show replies */}
                    <button onClick={()=>handleReply(c)} style={{ background:"none", border:"none",
                      cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontSize:"11px",
                      color:"rgba(255,255,255,0.4)", padding:0 }}>Reply</button>
                    {c.replies.length > 0 && (
                      <button onClick={()=>setExpanded(p=>({...p,[c.id]:!p[c.id]}))}
                        style={{ background:"none", border:"none", cursor:"pointer",
                          fontFamily:"'DM Sans',sans-serif", fontSize:"11px",
                          color:"rgba(201,169,110,0.7)", padding:0 }}>
                        {expanded[c.id] ? "Hide replies" : `${c.replies.length} ${c.replies.length===1?"reply":"replies"}`}
                      </button>
                    )}
                  </div>
                </div>
              </div>
              {/* Nested replies */}
              {expanded[c.id] && c.replies.map(r => (
                <div key={r.id} style={{ marginLeft:"44px", marginTop:"12px",
                  borderLeft:"2px solid rgba(212,149,122,0.25)", paddingLeft:"12px" }}>
                  <div style={{ display:"flex", gap:"8px", alignItems:"flex-start" }}>
                    <div style={{ width:"26px", height:"26px", borderRadius:"50%",
                      background:"rgba(255,255,255,0.08)", display:"flex", alignItems:"center",
                      justifyContent:"center", fontSize:"14px", flexShrink:0 }}>{r.avatar}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", alignItems:"baseline", gap:"6px", marginBottom:"2px" }}>
                        <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"12px",
                          fontWeight:"600", color:"#C9A96E" }}>{r.user}</span>
                        <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"10px",
                          color:"rgba(255,255,255,0.3)" }}>{r.time}</span>
                      </div>
                      <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"12px",
                        color:"rgba(255,255,255,0.8)", lineHeight:"1.5" }}>{r.text}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        {/* Input */}
        <div style={{ padding:"10px 16px 16px", borderTop:"0.5px solid rgba(255,255,255,0.07)",
          flexShrink:0, background:"#111" }}>
          {replyTo && (
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
              marginBottom:"8px", padding:"6px 10px", background:"rgba(201,169,110,0.08)",
              borderRadius:"8px", border:"1px solid rgba(201,169,110,0.15)" }}>
              <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"12px",
                color:"rgba(255,255,255,0.5)" }}>Replying to <span style={{color:"#C9A96E"}}>{replyTo.user}</span></span>
              <button onClick={()=>setReplyTo(null)} style={{ background:"none", border:"none",
                cursor:"pointer", color:"rgba(255,255,255,0.35)", fontSize:"16px" }}>×</button>
            </div>
          )}
          <div style={{ display:"flex", gap:"10px", alignItems:"center" }}>
            <input ref={inputRef} value={text} onChange={e=>setText(e.target.value)}
              onKeyDown={e=>{ if(e.key==="Enter") handleSubmit(); }}
              placeholder={user ? "Add a comment…" : "Sign in to comment…"}
              onClick={()=>{ if(!user) onAuthNeeded(); }}
              style={{
                flex:1, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.1)",
                borderRadius:"999px", padding:"10px 16px", color:"#FAFAF7",
                fontFamily:"'DM Sans',sans-serif", fontSize:"13px", outline:"none",
              }}/>
            <button onClick={handleSubmit} style={{
              width:"36px", height:"36px", borderRadius:"50%", flexShrink:0,
              background: text.trim() ? "#C9A96E" : "rgba(255,255,255,0.08)",
              border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
              transition:"background 0.2s",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke={text.trim()?"#0D0D0D":"rgba(255,255,255,0.3)"} strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Search Screen ─────────────────────────────────────────────────
function SearchScreen() {
  const [query, setQuery] = useState("");
  const [topicF, setTopicF] = useState("all");
  const [langF, setLangF] = useState("both");
  const results = VIDEOS.filter(v => {
    const q = query.toLowerCase();
    const textMatch = !q || v.title.toLowerCase().includes(q) || v.titleAr.includes(q) ||
      v.description.toLowerCase().includes(q) || v.creator.toLowerCase().includes(q);
    const topicMatch = topicF==="all" || v.topic===topicF;
    const langMatch = langF==="both" || v.lang===langF;
    return textMatch && topicMatch && langMatch;
  });
  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", padding:"16px", overflowY:"auto" }}>
      <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"28px", fontWeight:"700",
        fontStyle:"italic", color:"#FAFAF7", marginBottom:"16px" }}>Search</div>
      <div style={{ position:"relative", marginBottom:"14px" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2"
          style={{ position:"absolute", left:"14px", top:"50%", transform:"translateY(-50%)" }}>
          <circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input value={query} onChange={e=>setQuery(e.target.value)}
          placeholder="Search videos, creators…"
          style={{ width:"100%", padding:"12px 16px 12px 40px", background:"rgba(255,255,255,0.07)",
            border:"1px solid rgba(255,255,255,0.1)", borderRadius:"12px", color:"#FAFAF7",
            fontFamily:"'DM Sans',sans-serif", fontSize:"14px", outline:"none", boxSizing:"border-box" }}/>
      </div>
      {/* Filters */}
      <div style={{ display:"flex", gap:"8px", marginBottom:"16px", overflowX:"auto", scrollbarWidth:"none" }}>
        {[{id:"both",label:"All langs"},{id:"en",label:"English"},{id:"ar",label:"Arabic"},{id:"fa",label:"Farsi"}].map(o=>(
          <button key={o.id} onClick={()=>setLangF(o.id)} style={{
            padding:"5px 12px", borderRadius:"999px", flexShrink:0,
            border: langF===o.id?"none":"1px solid rgba(255,255,255,0.12)",
            background: langF===o.id?"rgba(201,169,110,0.2)":"transparent",
            color: langF===o.id?"#C9A96E":"rgba(255,255,255,0.5)",
            fontFamily:"'DM Sans',sans-serif", fontSize:"12px", cursor:"pointer",
          }}>{o.label}</button>
        ))}
        <div style={{ width:"1px", background:"rgba(255,255,255,0.1)", flexShrink:0 }}/>
        {[{id:"all",label:"All topics"},...ALL_TOPICS.slice(0,5)].map(t=>(
          <button key={t.id} onClick={()=>setTopicF(t.id)} style={{
            padding:"5px 12px", borderRadius:"999px", flexShrink:0,
            border: topicF===t.id?"none":"1px solid rgba(255,255,255,0.12)",
            background: topicF===t.id?"rgba(201,169,110,0.2)":"transparent",
            color: topicF===t.id?"#C9A96E":"rgba(255,255,255,0.5)",
            fontFamily:"'DM Sans',sans-serif", fontSize:"12px", cursor:"pointer",
          }}>{t.emoji} {t.label}</button>
        ))}
      </div>
      {/* Results */}
      {results.length === 0 ? (
        <div style={{ textAlign:"center", padding:"40px 0", color:"rgba(255,255,255,0.3)",
          fontFamily:"'DM Sans',sans-serif", fontSize:"14px" }}>No results found</div>
      ) : results.map(v => {
        const isRTL = v.lang==="ar"||v.lang==="fa";
        const t = ALL_TOPICS.find(t=>t.id===v.topic);
        return (
          <div key={v.id} style={{ display:"flex", gap:"12px", marginBottom:"16px",
            padding:"12px", background:"rgba(255,255,255,0.04)", borderRadius:"12px",
            border:"1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ width:"72px", height:"56px", borderRadius:"8px", flexShrink:0,
              background:"linear-gradient(135deg,#1a1a2e,#0f3460)", overflow:"hidden" }}>
              <img src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`} alt=""
                style={{ width:"100%", height:"100%", objectFit:"cover" }}
                onError={e=>e.target.style.display="none"}/>
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"15px",
                fontWeight:"700", fontStyle:"italic", color:"#FAFAF7", lineHeight:1.3,
                marginBottom:"3px", direction:isRTL?"rtl":"ltr",
                overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                {isRTL ? v.titleAr : v.title}
              </div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"11px",
                color:"rgba(255,255,255,0.4)", marginBottom:"4px" }}>{v.creator}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"11px",
                color:"#C9A96E" }}>{t?.emoji} {t?.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── Saved Screen ──────────────────────────────────────────────────
function SavedScreen({ saved }) {
  const savedVideos = VIDEOS.filter(v=>saved[v.id]);
  const byTopic = ALL_TOPICS.map(t=>({
    ...t, videos: savedVideos.filter(v=>v.topic===t.id)
  })).filter(t=>t.videos.length>0);

  if (savedVideos.length===0) return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center",
      justifyContent:"center", gap:"12px", color:"rgba(255,255,255,0.3)" }}>
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
      </svg>
      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"14px" }}>Nothing saved yet</span>
      <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"12px", color:"rgba(255,255,255,0.18)" }}>
        Tap the bookmark icon on any video
      </span>
    </div>
  );

  return (
    <div style={{ flex:1, overflowY:"auto", padding:"16px", scrollbarWidth:"none" }}>
      <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"28px", fontWeight:"700",
        fontStyle:"italic", color:"#FAFAF7", marginBottom:"20px" }}>Saved</div>
      {byTopic.map(topic => (
        <div key={topic.id} style={{ marginBottom:"28px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"6px", marginBottom:"12px" }}>
            <span style={{ fontSize:"16px" }}>{topic.emoji}</span>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:"600",
              color:"#C9A96E", textTransform:"uppercase", letterSpacing:"0.06em" }}>{topic.label}</span>
            <span style={{ fontFamily:"'Noto Sans Arabic',sans-serif", fontSize:"12px",
              color:"rgba(255,255,255,0.3)" }}>{topic.labelAr}</span>
          </div>
          <div style={{ display:"flex", gap:"10px", overflowX:"auto", scrollbarWidth:"none", paddingBottom:"4px" }}>
            {topic.videos.map(v => {
              const isRTL = v.lang==="ar"||v.lang==="fa";
              return (
                <div key={v.id} style={{ flexShrink:0, width:"140px" }}>
                  <div style={{ width:"140px", height:"100px", borderRadius:"10px",
                    background:"linear-gradient(135deg,#1a1a2e,#0f3460)", overflow:"hidden", marginBottom:"6px" }}>
                    <img src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`} alt=""
                      style={{ width:"100%", height:"100%", objectFit:"cover" }}
                      onError={e=>e.target.style.display="none"}/>
                  </div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"12px", color:"#FAFAF7",
                    lineHeight:1.3, direction:isRTL?"rtl":"ltr",
                    overflow:"hidden", display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical" }}>
                    {isRTL ? v.titleAr : v.title}
                  </div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"11px",
                    color:"rgba(255,255,255,0.35)", marginTop:"2px" }}>{v.creator}</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Profile Screen ────────────────────────────────────────────────
function ProfileScreen({ user, onSignIn }) {
  const [tab, setTab] = useState("topics");
  const userTopics = ["religion","philosophy","history","space"];

  if (!user) return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center",
      justifyContent:"center", gap:"16px", padding:"24px" }}>
      <div style={{ width:"70px", height:"70px", borderRadius:"50%",
        background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)",
        display:"flex", alignItems:"center", justifyContent:"center", fontSize:"30px" }}>👤</div>
      <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"15px", color:"rgba(255,255,255,0.5)",
        textAlign:"center" }}>Sign in to see your profile,<br/>liked videos, and followed topics</div>
      <button onClick={onSignIn} style={{
        padding:"12px 32px", borderRadius:"999px",
        background:"linear-gradient(135deg,#C9A96E,#E8C98A)",
        border:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif",
        fontSize:"14px", fontWeight:"600", color:"#0D0D0D",
      }}>Sign In</button>
    </div>
  );

  return (
    <div style={{ flex:1, overflowY:"auto", scrollbarWidth:"none" }}>
      {/* Header */}
      <div style={{ padding:"24px 20px 16px", textAlign:"center" }}>
        <div style={{ width:"72px", height:"72px", borderRadius:"50%", background:"rgba(201,169,110,0.15)",
          border:"2px solid rgba(201,169,110,0.3)", display:"flex", alignItems:"center",
          justifyContent:"center", fontSize:"32px", margin:"0 auto 12px" }}>🧑</div>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"18px", fontWeight:"600",
          color:"#FAFAF7", marginBottom:"4px" }}>{user}</div>
        <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px",
          color:"rgba(255,255,255,0.4)", marginBottom:"12px" }}>Curious mind. Always learning.</div>
        <div style={{ display:"flex", justifyContent:"center", gap:"24px" }}>
          {[["Liked","12"],["Saved","8"],["Topics","4"]].map(([l,n])=>(
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"18px", fontWeight:"600", color:"#C9A96E" }}>{n}</div>
              <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"11px", color:"rgba(255,255,255,0.4)" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Tabs */}
      <div style={{ display:"flex", borderBottom:"0.5px solid rgba(255,255,255,0.07)", marginBottom:"16px" }}>
        {["topics","liked"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{
            flex:1, padding:"10px", background:"none", border:"none", cursor:"pointer",
            fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight: tab===t?"600":"400",
            color: tab===t?"#C9A96E":"rgba(255,255,255,0.35)",
            borderBottom: tab===t?"2px solid #C9A96E":"2px solid transparent",
            transition:"all 0.2s", textTransform:"capitalize",
          }}>{t}</button>
        ))}
      </div>
      {tab==="topics" && (
        <div style={{ padding:"0 16px 16px", display:"flex", flexWrap:"wrap", gap:"8px" }}>
          {userTopics.map(id=>{
            const t = ALL_TOPICS.find(x=>x.id===id);
            return t ? (
              <div key={id} style={{ padding:"8px 14px", borderRadius:"999px",
                background:"rgba(201,169,110,0.12)", border:"1px solid rgba(201,169,110,0.25)",
                display:"flex", alignItems:"center", gap:"6px" }}>
                <span>{t.emoji}</span>
                <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"13px", color:"#C9A96E" }}>{t.label}</span>
              </div>
            ) : null;
          })}
        </div>
      )}
      {tab==="liked" && (
        <div style={{ padding:"0 16px 16px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px" }}>
          {VIDEOS.slice(0,4).map(v=>(
            <div key={v.id} style={{ borderRadius:"10px", overflow:"hidden",
              background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ height:"72px", background:"linear-gradient(135deg,#1a1a2e,#0f3460)" }}>
                <img src={`https://img.youtube.com/vi/${v.youtubeId}/mqdefault.jpg`} alt=""
                  style={{ width:"100%", height:"100%", objectFit:"cover" }}
                  onError={e=>e.target.style.display="none"}/>
              </div>
              <div style={{ padding:"8px" }}>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"11px", color:"#FAFAF7",
                  overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{v.title}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"10px",
                  color:"rgba(255,255,255,0.35)" }}>{v.creator}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Category Menu ─────────────────────────────────────────────────
function CategoryMenu({ activeTopic, setActiveTopic, userTopics, setUserTopics }) {
  const [open, setOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const ref = useRef(null);
  const current = activeTopic==="all"
    ? {emoji:"✦", label:"All"}
    : ALL_TOPICS.find(t=>t.id===activeTopic);

  useEffect(()=>{
    if(!open){setAdding(false);return;}
    const h=e=>{if(ref.current&&!ref.current.contains(e.target))setOpen(false);};
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[open]);

  const visibleTopics = [{id:"all",emoji:"✦",label:"All",labelAr:"الكل"},
    ...ALL_TOPICS.filter(t=>userTopics.includes(t.id))];
  const addableTopics = ALL_TOPICS.filter(t=>!userTopics.includes(t.id));

  return (
    <div ref={ref} style={{position:"relative",zIndex:30}}>
      <button onClick={()=>setOpen(p=>!p)} style={{
        display:"flex", alignItems:"center", gap:"6px",
        background: activeTopic==="all"?"rgba(255,255,255,0.08)":"rgba(201,169,110,0.15)",
        border: activeTopic==="all"?"1px solid rgba(255,255,255,0.15)":"1px solid rgba(201,169,110,0.35)",
        borderRadius:"999px", padding:"7px 14px", cursor:"pointer",
        fontFamily:"'DM Sans',sans-serif", fontSize:"13px", fontWeight:"600",
        color: activeTopic==="all"?"rgba(255,255,255,0.8)":"#C9A96E",
      }}>
        <span>{current?.emoji}</span><span>{current?.label}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"
          style={{transform:open?"rotate(180deg)":"none",transition:"transform 0.2s"}}>
          <path d="M7 10l5 5 5-5z"/>
        </svg>
      </button>
      {open && (
        <div style={{
          position:"absolute", top:"calc(100% + 8px)", left:0, width:"210px",
          maxHeight:"232px", overflowY:"auto", background:"rgba(18,18,18,0.97)",
          backdropFilter:"blur(20px)", border:"1px solid rgba(255,255,255,0.1)",
          borderRadius:"16px", boxShadow:"0 8px 40px rgba(0,0,0,0.7)",
          scrollbarWidth:"none", paddingTop:"6px", paddingBottom:"6px",
        }}>
          {!adding ? (<>
            {visibleTopics.map((t,i)=>(
              <button key={t.id} onClick={()=>{setActiveTopic(t.id);setOpen(false);}} style={{
                width:"100%", padding:"11px 16px", background:"transparent", border:"none",
                cursor:"pointer", textAlign:"left", display:"flex", alignItems:"center",
                justifyContent:"space-between",
                borderBottom:i<visibleTopics.length-1?"0.5px solid rgba(255,255,255,0.05)":"none",
              }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.05)"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                  <span style={{fontSize:"15px"}}>{t.emoji}</span>
                  <div>
                    <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"13px",
                      fontWeight:activeTopic===t.id?"600":"400",
                      color:activeTopic===t.id?"#C9A96E":"#FAFAF7"}}>{t.label}</div>
                    <div style={{fontFamily:"'Noto Sans Arabic',sans-serif",fontSize:"10px",
                      color:"rgba(255,255,255,0.3)",direction:"rtl"}}>{t.labelAr}</div>
                  </div>
                </div>
                {activeTopic===t.id&&<svg width="12" height="12" viewBox="0 0 24 24" fill="#C9A96E"><path d="M20 6L9 17l-5-5" stroke="#C9A96E" strokeWidth="2.5" fill="none" strokeLinecap="round"/></svg>}
              </button>
            ))}
            {/* + Add */}
            <button onClick={()=>setAdding(true)} style={{
              width:"100%", padding:"11px 16px", background:"transparent", border:"none",
              borderTop:"0.5px solid rgba(255,255,255,0.07)", cursor:"pointer",
              display:"flex", alignItems:"center", gap:"8px",
            }}
            onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.05)"}
            onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <span style={{fontSize:"16px",color:"#C9A96E"}}>+</span>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"13px",color:"rgba(255,255,255,0.5)"}}>Add topic</span>
            </button>
          </>) : (<>
            <div style={{padding:"10px 16px 6px",display:"flex",alignItems:"center",gap:"8px"}}>
              <button onClick={()=>setAdding(false)} style={{background:"none",border:"none",cursor:"pointer",
                color:"rgba(255,255,255,0.4)",fontSize:"16px",padding:0}}>←</button>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"13px",fontWeight:"600",color:"#FAFAF7"}}>Add topics</span>
            </div>
            {addableTopics.map((t,i)=>(
              <button key={t.id} onClick={()=>{setUserTopics(p=>[...p,t.id]);}} style={{
                width:"100%", padding:"10px 16px", background:"transparent", border:"none",
                cursor:"pointer", textAlign:"left", display:"flex", alignItems:"center",
                justifyContent:"space-between",
                borderTop:"0.5px solid rgba(255,255,255,0.05)",
              }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.05)"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                  <span>{t.emoji}</span>
                  <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"13px",color:"#FAFAF7"}}>{t.label}</span>
                </div>
                {userTopics.includes(t.id)
                  ? <span style={{color:"#C9A96E",fontSize:"16px"}}>✓</span>
                  : <span style={{color:"rgba(255,255,255,0.3)",fontSize:"18px"}}>+</span>}
              </button>
            ))}
          </>)}
          <div style={{position:"sticky",bottom:0,height:"24px",
            background:"linear-gradient(to top,rgba(18,18,18,0.97),transparent)",
            pointerEvents:"none",borderRadius:"0 0 16px 16px"}}/>
        </div>
      )}
    </div>
  );
}

// ── Lang Dropdown (multi-select) ──────────────────────────────────
function LangDropdown({ activeLangs, setActiveLangs }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(()=>{
    if(!open)return;
    const h=e=>{if(ref.current&&!ref.current.contains(e.target))setOpen(false);};
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[open]);

  const LANGS = [{id:"en",en:"English",ar:"إنجليزي",sym:"EN"},{id:"ar",en:"Arabic",ar:"عربي",sym:"ع"},{id:"fa",en:"Farsi",ar:"فارسي",sym:"ف"}];
  const isAll = activeLangs.length===0||activeLangs.length===3;
  const sym = isAll?"🌐":activeLangs.length===1?LANGS.find(l=>l.id===activeLangs[0])?.sym:`${activeLangs.length}`;

  const toggle = (id) => {
    setActiveLangs(prev => {
      if(prev.includes(id)) {
        const next = prev.filter(l=>l!==id);
        return next.length===0?[]:next;
      }
      return [...prev,id];
    });
  };

  return (
    <div ref={ref} style={{position:"relative",zIndex:30}}>
      <button onClick={()=>setOpen(p=>!p)} style={{
        width:"38px",height:"38px",borderRadius:"50%",
        border:"1px solid rgba(201,169,110,0.35)",
        background:!isAll?"rgba(201,169,110,0.15)":"rgba(255,255,255,0.06)",
        color:"#C9A96E",fontFamily:"'DM Sans',sans-serif",fontSize:"13px",fontWeight:"600",
        cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
      }}>{sym}</button>
      {open&&(
        <div style={{position:"absolute",top:"calc(100% + 8px)",right:0,
          background:"rgba(18,18,18,0.97)",backdropFilter:"blur(20px)",
          border:"1px solid rgba(255,255,255,0.1)",borderRadius:"14px",
          overflow:"hidden",boxShadow:"0 8px 32px rgba(0,0,0,0.7)",minWidth:"160px",
          padding:"8px"}}>
          <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"11px",color:"rgba(255,255,255,0.35)",
            padding:"4px 8px 8px",letterSpacing:"0.06em",textTransform:"uppercase"}}>Languages</div>
          {/* All toggle */}
          <button onClick={()=>setActiveLangs([])} style={{
            width:"100%",padding:"9px 12px",marginBottom:"4px",borderRadius:"8px",
            background:isAll?"rgba(201,169,110,0.15)":"transparent",
            border:isAll?"1px solid rgba(201,169,110,0.3)":"1px solid transparent",
            cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",
          }}>
            <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"13px",color:isAll?"#C9A96E":"#FAFAF7",fontWeight:isAll?"600":"400"}}>All languages</span>
            {isAll&&<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="2.5"><path d="M20 6L9 17l-5-5"/></svg>}
          </button>
          <div style={{height:"0.5px",background:"rgba(255,255,255,0.07)",margin:"4px 0"}}/>
          {LANGS.map(l=>{
            const active=activeLangs.includes(l.id);
            return(
              <button key={l.id} onClick={()=>toggle(l.id)} style={{
                width:"100%",padding:"9px 12px",borderRadius:"8px",marginBottom:"2px",
                background:active?"rgba(201,169,110,0.12)":"transparent",
                border:active?"1px solid rgba(201,169,110,0.25)":"1px solid transparent",
                cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",
              }}>
                <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                  <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"13px",fontWeight:"600",
                    color:"#C9A96E",width:"22px",textAlign:"center"}}>{l.sym}</span>
                  <div>
                    <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"13px",
                      color:active?"#C9A96E":"#FAFAF7",fontWeight:active?"600":"400"}}>{l.en}</div>
                    <div style={{fontFamily:"'Noto Sans Arabic',sans-serif",fontSize:"10px",
                      color:"rgba(255,255,255,0.3)"}}>{l.ar}</div>
                  </div>
                </div>
                <div style={{width:"18px",height:"18px",borderRadius:"4px",flexShrink:0,
                  border:`1.5px solid ${active?"#C9A96E":"rgba(255,255,255,0.2)"}`,
                  background:active?"rgba(201,169,110,0.2)":"transparent",
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {active&&<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>}
                </div>
              </button>
            );
          })}
          <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"11px",color:"rgba(255,255,255,0.25)",
            padding:"8px 8px 2px",textAlign:"center"}}>
            {isAll?"Showing all languages":`Showing: ${activeLangs.map(id=>LANGS.find(l=>l.id===id)?.en).join(" + ")}`}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Video Card ────────────────────────────────────────────────────
function VideoCard({ video, liked, saved, onLike, onSave, activeTopic, onDoubleTap, onCommentOpen, onAuthNeeded, user }) {
  const [playing, setPlaying]           = useState(false);
  const [paused, setPaused]             = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [showInfo, setShowInfo]         = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);
  const [showBar, setShowBar]           = useState(false);
  const [progress, setProgress]         = useState(0);
  const infoTimer    = useRef(null);
  const controlTimer = useRef(null);
  const barTimer     = useRef(null);

  const isRTL = video.lang==="ar"||video.lang==="fa";
  const isSpecial = video.topic==="latmiyah"||video.topic==="religion";
  const title = isRTL?(video.titleAr||video.title):video.title;
  const desc  = isRTL?(video.descriptionAr||video.description):video.description;
  const topicObj = ALL_TOPICS.find(t=>t.id===video.topic);
  const showTag  = activeTopic==="all";
  const accent   = isSpecial?"#D4957A":"#C9A96E";
  const noComments = isSpecial;

  useEffect(()=>{
    setPlaying(false); setPaused(false); setShowInfo(false); setShowControls(false);
    setDescExpanded(false); setShowBar(false); setProgress(0);
    clearTimeout(infoTimer.current); clearTimeout(controlTimer.current); clearTimeout(barTimer.current);
    infoTimer.current = setTimeout(()=>setShowInfo(true), 1000);
    return()=>{ clearTimeout(infoTimer.current); clearTimeout(controlTimer.current); clearTimeout(barTimer.current); setPlaying(false); };
  },[video.id]);

  useEffect(()=>{
    if(playing&&!paused&&!descExpanded){ clearTimeout(infoTimer.current); setShowInfo(false); }
    if(!playing||paused){ clearTimeout(infoTimer.current); infoTimer.current=setTimeout(()=>setShowInfo(true),800); }
    return()=>clearTimeout(infoTimer.current);
  },[playing,paused,descExpanded]);

  const handleVideoTap = () => {
    if (!playing) return;
    // Toggle pause
    setPaused(p=>!p);
    setShowControls(true);
    clearTimeout(controlTimer.current);
    controlTimer.current = setTimeout(()=>setShowControls(false), 2000);
    // Also show progress bar
    setShowBar(true);
    clearTimeout(barTimer.current);
    barTimer.current = setTimeout(()=>setShowBar(false), 3000);
  };

  const thumbSrc = video.type==="youtube"
    ? `https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg` : video.thumbnail||null;
  const embedSrc = playing
    ? (video.type==="youtube"
        ? `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`
        : video.embedUrl)
    : null;

  return (
    <div style={{width:"100%",height:"100%",position:"relative",background:"#0D0D0D",overflow:"hidden"}}
      onClick={handleVideoTap} onDoubleClick={onDoubleTap}>

      {/* Media */}
      {playing && embedSrc && !paused
        ? <iframe src={embedSrc} title={video.title} style={{width:"100%",height:"100%",border:"none",position:"absolute",top:0,left:0}}
            allow="autoplay; fullscreen" allowFullScreen/>
        : (
          <div style={{width:"100%",height:"100%",position:"relative"}}>
            {thumbSrc
              ? <img src={thumbSrc} alt={title}
                  style={{width:"100%",height:"100%",objectFit:"cover",filter:`brightness(${playing&&paused?0.35:0.48})`}}
                  onError={e=>{ if(video.type==="youtube") e.target.src=`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`; }}/>
              : <div style={{width:"100%",height:"100%",background:"linear-gradient(135deg,#1a1a2e,#0f3460)"}}/>
            }
            {/* Initial play button — only when not yet started */}
            {!playing && (
              <button onClick={e=>{e.stopPropagation();setPlaying(true);setPaused(false);}} style={{
                position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",
                width:"64px",height:"64px",borderRadius:"50%",
                background:`rgba(${isSpecial?"212,149,122":"201,169,110"},0.92)`,
                border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
                boxShadow:`0 4px 28px rgba(${isSpecial?"212,149,122":"201,169,110"},0.45)`,
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#0D0D0D"><path d="M8 5v14l11-7z"/></svg>
              </button>
            )}
          </div>
        )
      }

      {/* Center pause/play overlay — shows on tap while playing */}
      {playing && showControls && (
        <div style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",
          width:"60px",height:"60px",borderRadius:"50%",
          background:"rgba(0,0,0,0.55)",backdropFilter:"blur(4px)",
          display:"flex",alignItems:"center",justifyContent:"center",
          animation:"fadeInOut 2s ease forwards", pointerEvents:"none", zIndex:15 }}>
          {paused
            ? <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
            : <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
          }
        </div>
      )}

      {/* Gradient */}
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:"65%",
        background:"linear-gradient(to top,rgba(13,13,13,0.97) 0%,rgba(13,13,13,0.6) 55%,transparent 100%)",
        pointerEvents:"none"}}/>

      {/* Right actions */}
      <div style={{position:"absolute",right:"16px",bottom:"110px",
        display:"flex",flexDirection:"column",alignItems:"center",gap:"26px",zIndex:10}}>
        {/* Like */}
        <button onClick={e=>{e.stopPropagation(); if(!user){onAuthNeeded();return;} onLike(video.id);}}
          style={{background:"none",border:"none",cursor:"pointer",
            display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",padding:0}}>
          <svg width="26" height="26" viewBox="0 0 24 24"
            fill={liked?"#D4957A":"none"} stroke={liked?"#D4957A":"rgba(255,255,255,0.85)"} strokeWidth="1.8">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"11px",
            color:liked?"#D4957A":"rgba(255,255,255,0.6)",fontWeight:"500"}}>
            {fmt(video.likes+(liked?1:0))}
          </span>
        </button>
        {/* Save */}
        <button onClick={e=>{e.stopPropagation(); if(!user){onAuthNeeded();return;} onSave(video.id);}}
          style={{background:"none",border:"none",cursor:"pointer",
            display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",padding:0}}>
          <svg width="24" height="24" viewBox="0 0 24 24"
            fill={saved?accent:"none"} stroke={saved?accent:"rgba(255,255,255,0.85)"} strokeWidth="1.8">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"11px",
            color:saved?accent:"rgba(255,255,255,0.6)",fontWeight:"500"}}>Save</span>
        </button>
        {/* Comment — disabled for religion/latmiyah */}
        {!noComments && (
          <button onClick={e=>{e.stopPropagation();onCommentOpen();}}
            style={{background:"none",border:"none",cursor:"pointer",
              display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",padding:0}}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
              stroke="rgba(255,255,255,0.85)" strokeWidth="1.8">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"11px",
              color:"rgba(255,255,255,0.6)",fontWeight:"500"}}>Chat</span>
          </button>
        )}
        {/* Share */}
        <button onClick={e=>e.stopPropagation()}
          style={{background:"none",border:"none",cursor:"pointer",
            display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",padding:0}}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="rgba(255,255,255,0.85)" strokeWidth="1.8">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
          <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"11px",
            color:"rgba(255,255,255,0.6)",fontWeight:"500"}}>Share</span>
        </button>
      </div>

      {/* Bottom info */}
      <div style={{position:"absolute",bottom:"76px",left:"16px",right:"72px",zIndex:10,
        opacity:showInfo?1:0, transform:showInfo?"translateY(0)":"translateY(10px)",
        transition:"opacity 0.5s ease,transform 0.5s ease",
        pointerEvents:showInfo?"auto":"none"}}>
        {showTag&&(
          <div style={{display:"inline-flex",alignItems:"center",gap:"5px",
            background:`rgba(${isSpecial?"212,149,122":"201,169,110"},0.12)`,
            border:`1px solid rgba(${isSpecial?"212,149,122":"201,169,110"},0.25)`,
            borderRadius:"999px",padding:"3px 10px",marginBottom:"8px"}}>
            <span style={{fontSize:"11px"}}>{topicObj?.emoji}</span>
            <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"11px",color:accent,
              fontWeight:"500",letterSpacing:"0.05em",textTransform:"uppercase"}}>{topicObj?.label}</span>
          </div>
        )}
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"22px",fontWeight:"700",
          fontStyle:"italic",color:"#FAFAF7",lineHeight:"1.25",marginBottom:"5px",direction:isRTL?"rtl":"ltr"}}>
          {title}
        </div>
        <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:"12px",
          color:"rgba(255,255,255,0.42)",marginBottom:"7px"}}>{video.creator}</div>
        <div onClick={e=>{e.stopPropagation();setDescExpanded(p=>!p);if(!descExpanded)setShowInfo(true);}}
          style={{fontFamily:isRTL?"'Noto Sans Arabic',sans-serif":"'DM Sans',sans-serif",
            fontSize:"13px",color:"rgba(255,255,255,0.7)",lineHeight:"1.55",direction:isRTL?"rtl":"ltr",
            display:descExpanded?"block":"-webkit-box",
            WebkitLineClamp:descExpanded?"unset":2,WebkitBoxOrient:"vertical",
            overflow:descExpanded?"visible":"hidden",cursor:"pointer"}}>
          {desc}
          {!descExpanded&&<span style={{color:"rgba(255,255,255,0.35)",fontSize:"12px"}}> more</span>}
        </div>
      </div>

      {/* Progress bar */}
      {playing && (
        <div style={{position:"absolute",bottom:"68px",left:"16px",right:"16px",zIndex:20,
          opacity:showBar?1:0,transition:"opacity 0.3s ease"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:"4px"}}>
            <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"10px",color:"rgba(255,255,255,0.45)"}}>
              {Math.floor(progress/60)}:{String(Math.floor(progress%60)).padStart(2,"0")}
            </span>
            <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"10px",color:"rgba(255,255,255,0.3)"}}>
              {paused?"Paused":""}
            </span>
          </div>
          <div onClick={e=>{e.stopPropagation();const r=e.currentTarget.getBoundingClientRect();
            setProgress(Math.round(((e.clientX-r.left)/r.width)*300));}}
            style={{position:"relative",height:"3px",background:"rgba(255,255,255,0.2)",
              borderRadius:"999px",cursor:"pointer"}}>
            <div style={{height:"100%",width:`${(progress/300)*100}%`,
              background:accent,borderRadius:"999px",transition:"width 0.1s"}}/>
            <div style={{position:"absolute",top:"50%",left:`${(progress/300)*100}%`,
              transform:"translate(-50%,-50%)",width:"12px",height:"12px",borderRadius:"50%",
              background:accent,boxShadow:`0 0 6px ${accent}`}}/>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────
export default function Basar() {
  const [splash, setSplash]             = useState(true);
  const [activeNav, setActiveNav]       = useState("feed");
  const [activeTopic, setActiveTopic]   = useState("all");
  const [activeLangs, setActiveLangs]   = useState([]); // empty = all
  const [userTopics, setUserTopics]     = useState(["religion","latmiyah","poetry","philosophy","history","science","nature","space","sports","language"]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const [liked, setLiked]               = useState({});
  const [saved, setSaved]               = useState({});
  const [hearts, setHearts]             = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [showAuth, setShowAuth]         = useState(false);
  const [user, setUser]                 = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [slideDir, setSlideDir]         = useState(0);
  const touchStart = useRef(null);
  const lastWheel  = useRef(0);
  const animating  = useRef(false);

  const filtered = VIDEOS.filter(v=>{
    const topicMatch = activeTopic==="all"
      ? (userTopics.length===ALL_TOPICS.length || userTopics.includes(v.topic))
      : v.topic===activeTopic;
    const langMatch = activeLangs.length===0 || activeLangs.includes(v.lang);
    return topicMatch && langMatch;
  });

  useEffect(()=>{setCurrentIndex(0);setDisplayIndex(0);},[activeTopic,activeLangs]);

  const navigate = useCallback((dir)=>{
    if(animating.current)return;
    const next=currentIndex+dir;
    if(next<0||next>=filtered.length)return;
    animating.current=true;
    setSlideDir(dir); setIsTransitioning(true);
    setTimeout(()=>{
      setCurrentIndex(next); setDisplayIndex(next);
      setIsTransitioning(false); setSlideDir(0);
      setTimeout(()=>{animating.current=false;},50);
    },300);
  },[currentIndex,filtered.length]);

  const handleWheel = useCallback((e)=>{
    const now=Date.now();
    if(now-lastWheel.current<650)return;
    lastWheel.current=now;
    if(e.deltaY>20)navigate(1); else if(e.deltaY<-20)navigate(-1);
  },[navigate]);

  const handleTouchStart=e=>{touchStart.current=e.touches[0].clientY;};
  const handleTouchEnd=e=>{
    if(!touchStart.current)return;
    const diff=touchStart.current-e.changedTouches[0].clientY;
    if(Math.abs(diff)>45)navigate(diff>0?1:-1);
    touchStart.current=null;
  };

  useEffect(()=>{
    const h=e=>{if(e.key==="ArrowDown")navigate(1);if(e.key==="ArrowUp")navigate(-1);};
    window.addEventListener("keydown",h);
    return()=>window.removeEventListener("keydown",h);
  },[navigate]);

  const handleDoubleTap = useCallback((e)=>{
    const rect=e.currentTarget.getBoundingClientRect();
    const x=e.clientX-rect.left, y=e.clientY-rect.top;
    const id=Date.now();
    setHearts(p=>[...p,{id,x,y}]);
    const v=filtered[displayIndex];
    if(v){ if(!user){setShowAuth(true);return;} setLiked(p=>({...p,[v.id]:true})); }
  },[filtered,displayIndex,user]);

  const slideStyle = isTransitioning
    ? {transform:`translateY(${slideDir>0?"-100%":"100%"})`,opacity:0,transition:"transform 0.3s cubic-bezier(0.4,0,0.2,1),opacity 0.3s ease"}
    : {transform:"translateY(0)",opacity:1,transition:"none"};

  const video = filtered[displayIndex];

  if(splash) return <SplashScreen onDone={()=>setSplash(false)}/>;

  return (
    <div style={{width:"100%",height:"100vh",background:"#0D0D0D",display:"flex",
      flexDirection:"column",overflow:"hidden",userSelect:"none"}}>

      {/* Top bar — only on feed */}
      {activeNav==="feed" && (
        <div style={{position:"absolute",top:0,left:0,right:0,zIndex:20,padding:"14px 16px 0",
          background:"linear-gradient(to bottom,rgba(13,13,13,0.88) 0%,transparent 100%)"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingBottom:"10px"}}>
            <CategoryMenu activeTopic={activeTopic} setActiveTopic={setActiveTopic}
              userTopics={userTopics} setUserTopics={setUserTopics}/>
            <LangDropdown activeLangs={activeLangs} setActiveLangs={setActiveLangs}/>
          </div>
        </div>
      )}

      {/* Screens */}
      {activeNav==="feed" && (
        <div onWheel={handleWheel} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}
          style={{flex:1,position:"relative",overflow:"hidden"}}>
          {video ? (
            <div key={video.id} style={{width:"100%",height:"100%",...slideStyle}} onDoubleClick={handleDoubleTap}>
              <VideoCard video={video}
                liked={!!liked[video.id]} saved={!!saved[video.id]}
                onLike={id=>setLiked(p=>({...p,[id]:!p[id]}))}
                onSave={id=>setSaved(p=>({...p,[id]:!p[id]}))}
                activeTopic={activeTopic}
                onDoubleTap={handleDoubleTap}
                onCommentOpen={()=>setShowComments(true)}
                onAuthNeeded={()=>setShowAuth(true)}
                user={user}
              />
            </div>
          ) : (
            <div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",
              justifyContent:"center",color:"rgba(255,255,255,0.3)",gap:"12px"}}>
              <span style={{fontSize:"32px"}}>✦</span>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"14px"}}>Nothing here yet</span>
              <span style={{fontFamily:"'DM Sans',sans-serif",fontSize:"12px",color:"rgba(255,255,255,0.18)"}}>Try a different filter</span>
            </div>
          )}

          {/* Hearts */}
          {hearts.map(h=>(
            <HeartBurst key={h.id} x={h.x} y={h.y} onDone={()=>setHearts(p=>p.filter(x=>x.id!==h.id))}/>
          ))}
          {currentIndex===0&&filtered.length>1&&(
            <div style={{position:"absolute",bottom:"78px",left:"50%",transform:"translateX(-50%)",
              display:"flex",flexDirection:"column",alignItems:"center",gap:"4px",
              opacity:0.3,pointerEvents:"none",animation:"bounce 2s infinite"}}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M7 10l5 5 5-5z"/></svg>
              <span style={{fontSize:"10px",color:"white",fontFamily:"'DM Sans',sans-serif"}}>Scroll down</span>
            </div>
          )}
        </div>
      )}

      {activeNav==="search" && <div style={{flex:1,display:"flex",flexDirection:"column",overflowY:"auto",scrollbarWidth:"none"}}><SearchScreen/></div>}
      {activeNav==="saved"  && <div style={{flex:1,display:"flex",flexDirection:"column",overflowY:"auto",scrollbarWidth:"none"}}><SavedScreen saved={saved}/></div>}
      {activeNav==="profile"&& <div style={{flex:1,display:"flex",flexDirection:"column",overflowY:"auto",scrollbarWidth:"none"}}><ProfileScreen user={user} onSignIn={()=>setShowAuth(true)}/></div>}

      <div style={{position:"absolute",bottom:0,left:0,right:0,height:"62px",
        background:"rgba(13,13,13,0.96)",backdropFilter:"blur(16px)",
        borderTop:"1px solid rgba(255,255,255,0.05)",
        display:"flex",alignItems:"center",justifyContent:"space-around",zIndex:20}}>
        {[
          {id:"feed",   label:"Feed",    icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>},
          {id:"search", label:"Search",  icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>},
          {id:"saved",  label:"Saved",   icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>},
          {id:"profile",label:"Profile", icon:<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>},
        ].map(item=>(
          <button key={item.id} onClick={()=>setActiveNav(item.id)} style={{
            background:"none",border:"none",cursor:"pointer",
            display:"flex",flexDirection:"column",alignItems:"center",gap:"3px",
            color:activeNav===item.id?"#C9A96E":"rgba(255,255,255,0.28)",padding:"8px 16px",transition:"color 0.2s",
          }}>
            {item.icon}
            <span style={{fontSize:"10px",fontFamily:"'DM Sans',sans-serif",fontWeight:"500"}}>{item.label}</span>
          </button>
        ))}
      </div>

      {showComments&&<CommentsSheet onClose={()=>setShowComments(false)} onAuthNeeded={()=>{setShowComments(false);setShowAuth(true);}} user={user}/>}
      {showAuth&&<AuthModal onClose={()=>setShowAuth(false)} onSignIn={()=>{setUser("You");setShowAuth(false);}}/>}

      <style>{`
        @keyframes bounce{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(7px)}}
        @keyframes heartPop{0%{transform:scale(0.2);opacity:0}40%{transform:scale(1.4);opacity:1}70%{transform:scale(0.95) translateY(-10px);opacity:0.9}100%{transform:scale(1.1) translateY(-24px);opacity:0}}
        @keyframes glowRing{0%{transform:scale(0.5);opacity:0}50%{transform:scale(1.8);opacity:0.6}100%{transform:scale(2.5);opacity:0}}
        @keyframes fadeInOut{0%{opacity:0;transform:translate(-50%,-50%) scale(0.8)}20%{opacity:1;transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0}}
        *{-webkit-tap-highlight-color:transparent}
        ::-webkit-scrollbar{display:none}
        input::placeholder{color:rgba(255,255,255,0.3)}
      `}</style>
    </div>
  );
}
