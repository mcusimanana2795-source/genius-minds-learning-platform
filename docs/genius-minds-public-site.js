/* Genius Minds public landing experience — front door to the existing learning platform. */
(function(){
 'use strict';
 const shell=document.querySelector('.shell');
 if(!shell||document.getElementById('gm-public-home'))return;
 const css=document.createElement('style');
 css.textContent=`
 #gm-public-home{min-height:100vh;background:#f5f7fa;color:#172b40;font-family:'DM Sans',Arial,sans-serif}
 #gm-public-home *{box-sizing:border-box}
 .gm-public-nav{height:76px;padding:0 clamp(18px,5vw,76px);display:flex;align-items:center;justify-content:space-between;background:#fff;border-bottom:1px solid #e5eaf0;position:sticky;top:0;z-index:30}
 .gm-public-brand{display:flex;align-items:center;gap:12px;color:#102844;font-weight:900;letter-spacing:.04em}
 .gm-public-brand img{width:44px;height:44px;object-fit:contain}
 .gm-public-brand small{display:block;font-size:9px;letter-spacing:1.5px;color:#718096;margin-top:2px}
 .gm-public-links{display:flex;align-items:center;gap:24px}.gm-public-links a{color:#40566b;text-decoration:none;font-size:13px;font-weight:700}
 .gm-public-actions{display:flex;gap:9px;align-items:center}
 .gm-public-btn{border:0;border-radius:10px;padding:12px 17px;font:800 13px 'DM Sans',Arial,sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;transition:.18s}
 .gm-public-btn:hover{transform:translateY(-1px)}
 .gm-public-btn.primary{background:#f36d35;color:#fff;box-shadow:0 5px 14px #f36d3530}
 .gm-public-btn.secondary{background:#102844;color:#fff}
 .gm-public-btn.ghost{background:#edf2f6;color:#102844}
 .gm-public-hero{background:linear-gradient(118deg,#102844 0%,#183e60 66%,#245777 100%);color:white;position:relative;overflow:hidden}
 .gm-public-hero:after{content:'GM';position:absolute;right:6%;top:50%;transform:translateY(-50%);font-size:clamp(160px,24vw,340px);font-weight:900;letter-spacing:-.12em;color:#ffffff0b;pointer-events:none}
 .gm-public-hero-inner{max-width:1320px;margin:auto;padding:clamp(60px,9vw,112px) clamp(22px,6vw,80px);position:relative;z-index:1}
 .gm-public-eyebrow{font-size:11px;font-weight:900;letter-spacing:2px;color:#ffab7e;text-transform:uppercase}
 .gm-public-hero h1{max-width:720px;font-size:clamp(38px,6vw,68px);line-height:1.04;letter-spacing:-2.6px;margin:17px 0}
 .gm-public-hero p{max-width:650px;color:#d8e4ed;font-size:17px;line-height:1.75;margin:0 0 28px}
 .gm-public-hero-cta{display:flex;gap:12px;flex-wrap:wrap}
 .gm-public-trust{display:flex;gap:26px;flex-wrap:wrap;margin-top:42px;color:#d6e0e9;font-size:12px;font-weight:700}
 .gm-public-trust span:before{content:'✓';color:#ff9a67;margin-right:8px;font-weight:900}
 .gm-public-section{max-width:1320px;margin:auto;padding:70px clamp(20px,5vw,70px)}
 .gm-public-section-head{text-align:center;max-width:760px;margin:0 auto 34px}
 .gm-public-section-head small{color:#e66b35;font-size:10px;font-weight:900;letter-spacing:1.8px}
 .gm-public-section-head h2{font-size:clamp(27px,3.5vw,39px);letter-spacing:-1.2px;color:#102844;margin:9px 0}
 .gm-public-section-head p{color:#718096;line-height:1.7}
 .gm-public-feature-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px}
 .gm-public-feature{background:white;border:1px solid #e5eaf0;border-radius:17px;padding:24px;box-shadow:0 7px 22px #10284408}
 .gm-public-icon{width:43px;height:43px;border-radius:12px;background:#fff0e9;color:#e66b35;display:grid;place-items:center;font-size:20px;font-weight:900;margin-bottom:15px}
 .gm-public-feature h3{font-size:17px;color:#102844;margin:0 0 8px}
 .gm-public-feature p{font-size:13px;color:#718096;line-height:1.7;margin:0}
 .gm-public-grades{background:#fff;border-top:1px solid #e5eaf0;border-bottom:1px solid #e5eaf0}
 .gm-public-grade-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
 .gm-public-grade{border:1px solid #e5eaf0;border-radius:13px;padding:18px;background:#f9fafb}
 .gm-public-grade b{display:block;color:#102844;font-size:16px}.gm-public-grade span{font-size:11px;color:#718096}
 .gm-public-subjects{display:flex;gap:9px;flex-wrap:wrap;justify-content:center}
 .gm-public-subjects span{background:#fff;border:1px solid #e5eaf0;border-radius:30px;padding:10px 15px;color:#40566b;font-size:12px;font-weight:700}
 .gm-public-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px}
 .gm-public-step{padding:22px;border-left:3px solid #f36d35;background:#fff;border-radius:0 14px 14px 0}
 .gm-public-step b{font-size:12px;color:#e66b35;letter-spacing:1px}.gm-public-step h3{color:#102844;margin:8px 0}.gm-public-step p{font-size:13px;line-height:1.65;color:#718096}
 .gm-public-cta{background:#102844;color:#fff;border-radius:22px;padding:38px;display:flex;align-items:center;justify-content:space-between;gap:25px}
 .gm-public-cta h2{color:#fff;font-size:clamp(25px,3vw,34px);margin:0 0 8px}.gm-public-cta p{color:#d1deea;margin:0;font-size:13px;line-height:1.6}
 .gm-public-footer{background:#0c2135;color:#b8c7d5;padding:30px clamp(20px,5vw,70px);display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;font-size:11px}
 .gm-public-footer b{color:#fff}
 @media(max-width:850px){.gm-public-links{display:none}.gm-public-feature-grid,.gm-public-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.gm-public-grade-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(max-width:560px){.gm-public-nav{height:66px}.gm-public-brand img{width:38px;height:38px}.gm-public-actions .ghost{display:none}.gm-public-actions .gm-public-btn{padding:10px 12px}.gm-public-hero h1{letter-spacing:-1.4px}.gm-public-hero p{font-size:15px}.gm-public-feature-grid,.gm-public-steps,.gm-public-grade-grid{grid-template-columns:1fr 1fr}.gm-public-feature{padding:17px}.gm-public-cta{padding:25px;display:block}.gm-public-cta .gm-public-btn{margin-top:18px}}
 `;
 document.head.appendChild(css);
 const home=document.createElement('div');home.id='gm-public-home';
 home.innerHTML=`
 <header class="gm-public-nav">
  <div class="gm-public-brand"><img src="gm-logo.svg" alt="Genius Minds"><div>GENIUS MINDS<small>LEARN • PRACTISE • MASTER</small></div></div>
  <nav class="gm-public-links"><a href="#gm-features">How it works</a><a href="#gm-grades">Grades</a><a href="#gm-subjects">Subjects</a></nav>
  <div class="gm-public-actions"><button class="gm-public-btn ghost" data-gm-enter="home">Learner portal</button><button class="gm-public-btn primary" data-gm-enter="register">Get started</button></div>
 </header>
 <section class="gm-public-hero"><div class="gm-public-hero-inner">
  <div class="gm-public-eyebrow">A stronger learning journey starts here</div>
  <h1>Build confidence. Improve results. Master every concept.</h1>
  <p>Genius Minds helps learners understand schoolwork step by step through guided lessons, practical examples, interactive practice and concept assessments.</p>
  <div class="gm-public-hero-cta"><button class="gm-public-btn primary" data-gm-enter="register">Register a learner&nbsp; →</button><button class="gm-public-btn ghost" data-gm-enter="home">Explore the learning platform</button></div>
  <div class="gm-public-trust"><span>CAPS-informed learning pathways</span><span>Learn at your own pace</span><span>Progress and results tracking</span></div>
 </div></section>
 <section class="gm-public-section" id="gm-features"><div class="gm-public-section-head"><small>THE GENIUS MINDS APPROACH</small><h2>Learning that moves beyond memorising</h2><p>Every concept is introduced, explained, practised and checked so learners can build understanding and apply what they have learnt.</p></div>
  <div class="gm-public-feature-grid">
   <article class="gm-public-feature"><div class="gm-public-icon">▤</div><h3>Guided concept lessons</h3><p>Clear explanations, worked examples and visual learning support help learners understand each topic step by step.</p></article>
   <article class="gm-public-feature"><div class="gm-public-icon">✎</div><h3>Practise as you learn</h3><p>Short activities and checks for understanding give learners opportunities to apply new knowledge before an assessment.</p></article>
   <article class="gm-public-feature"><div class="gm-public-icon">✓</div><h3>Assessment and feedback</h3><p>Concept-linked assessments record marks, show corrections and help learners identify where more practice is needed.</p></article>
   <article class="gm-public-feature"><div class="gm-public-icon">◷</div><h3>Learn at your own pace</h3><p>Revisit lessons and concepts when needed, and build a consistent learning routine with a study planner.</p></article>
   <article class="gm-public-feature"><div class="gm-public-icon">▥</div><h3>Progress tracking</h3><p>Learners and parents can review recorded assessment results, learning progress and tutoring attendance.</p></article>
   <article class="gm-public-feature"><div class="gm-public-icon">◎</div><h3>Support for families and tutors</h3><p>Parent and tutor views bring learner progress and academic support information together.</p></article>
  </div>
 </section>
 <section class="gm-public-grades" id="gm-grades"><div class="gm-public-section"><div class="gm-public-section-head"><small>LEARNING PATHWAYS</small><h2>Explore the current learning library</h2><p>The current demonstration includes starter topics in selected Grades 3–7. Additional grades, subjects and CAPS/ATP-verified topic content still need to be added before the platform can be described as a complete Grades 1–12 library.</p></div><div class="gm-public-grade-grid">${[3,4,5,6,7].map(n=>'<div class="gm-public-grade"><b>Grade '+n+'</b><span>Starter learning pathway</span></div>').join('')}</div></div></section>
 <section class="gm-public-section" id="gm-subjects"><div class="gm-public-section-head"><small>SUBJECT SUPPORT</small><h2>Build skills across key subjects</h2><p>Explore the subject pathways represented in the current starter library. Actual topic availability varies by grade and subject.</p></div><div class="gm-public-subjects"><span>Mathematics</span><span>English</span><span>Afrikaans</span><span>Natural Sciences</span><span>Social Sciences</span><span>Technology</span><span>EMS</span><span>Life Skills</span></div></section>
 <section class="gm-public-section"><div class="gm-public-section-head"><small>HOW IT WORKS</small><h2>A simple path from learning to mastery</h2></div><div class="gm-public-steps"><article class="gm-public-step"><b>01 / LEARN</b><h3>Understand the concept</h3><p>Follow a guided lesson with explanations, visual examples and classroom-style worked solutions.</p></article><article class="gm-public-step"><b>02 / PRACTISE</b><h3>Apply your knowledge</h3><p>Complete short activities and check your understanding before moving on.</p></article><article class="gm-public-step"><b>03 / SHOW MASTERY</b><h3>Complete an assessment</h3><p>Review your mark, corrections and progress so you know what to revise next.</p></article></div></section>
 <section class="gm-public-section"><div class="gm-public-cta"><div><h2>Start your learning journey with Genius Minds.</h2><p>Create a learner profile and explore the learning platform. This version stores demo records in the current browser only.</p></div><button class="gm-public-btn primary" data-gm-enter="register">Register a learner&nbsp; →</button></div></section>
 <footer class="gm-public-footer"><div><b>GENIUS MINDS</b><br>Learn • Practise • Master</div><div>Genius Minds Tutoring • South Africa<br>© <span id="gm-year"></span> Genius Minds</div></footer>
 `;
 document.body.insertBefore(home,document.body.firstChild);
 document.getElementById('gm-year').textContent=new Date().getFullYear();
 shell.style.display='none';
 home.addEventListener('click',function(e){const b=e.target.closest('[data-gm-enter]');if(!b)return;const target=b.getAttribute('data-gm-enter');home.style.display='none';shell.style.display='grid';if(target==='register'&&typeof window.view==='function')window.view('register');else if(typeof window.view==='function')window.view('home');window.scrollTo({top:0,behavior:'smooth'});});
 window.gmShowPublicHome=function(){shell.style.display='none';home.style.display='block';window.scrollTo({top:0,behavior:'smooth'});};
 const nav=document.querySelector('.nav');if(nav&&!nav.querySelector('[data-view="public-home"]')){const b=document.createElement('button');b.dataset.view='public-home';b.textContent='⌂ Public home';b.onclick=()=>{document.querySelectorAll('.nav button').forEach(x=>x.classList.toggle('active',x===b));window.gmShowPublicHome()};nav.insertBefore(b,nav.firstChild)}
})();
