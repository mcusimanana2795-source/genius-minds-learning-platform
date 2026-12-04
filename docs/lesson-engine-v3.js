/* Genius Minds visual lesson engine v3
   Topic-linked teaching visuals, interactive exploration and slide-matched narration. */
(function(){
'use strict';
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let c=null,pack=null,slides=[],ix=0,voice=null,sceneStep=0,choice=null;
const af=()=>c&&c.subject==='Afrikaans FAL';
const living=()=>c&&c.grade===4&&/Natural Sciences/.test(c.subject)&&/living and non-living/i.test(c.concept);
const topic=()=>String(c?.concept||'').toLowerCase();
function scene(){
 const t=topic(),sub=c.subject;
 if(living())return {kind:'living',title:'Investigate the signs of life',desc:'Select each object. Look for life processes, not just movement.',items:[
 {id:'sunflower',emoji:'🌻',name:'Sunflower',living:true,detail:'A sunflower grows, needs water and nutrients, responds to light and can produce seeds.'},
 {id:'dog',emoji:'🐕',name:'Dog',living:true,detail:'A dog breathes, needs food and water, grows, responds to its surroundings and can reproduce.'},
 {id:'rock',emoji:'🪨',name:'Rock',living:false,detail:'A rock does not carry out life processes. It does not grow, breathe or reproduce.'},
 {id:'bicycle',emoji:'🚲',name:'Bicycle',living:false,detail:'A bicycle can move when someone rides it, but it does not carry out life processes.'}
 ]};
 if(/plants|photosynthesis|seed|germinat|growth/i.test(t))return {kind:'plant',title:'Explore how a plant grows',desc:'Move through the stages. Notice how the plant changes as it grows.',steps:[
 ['🌰','Seed','A seed contains a young plant. With suitable water, warmth and air, it can germinate.'],
 ['🌱','Germination','The root grows down into the soil and the shoot grows upwards.'],
 ['🌿','Young plant','Roots absorb water and minerals. Leaves help the plant make food.'],
 ['🌻','Mature plant','The plant develops flowers and can produce seeds for new plants.']]};
 if(/pattern|sequence|number|multipli|addition|subtraction|fraction|division|place value|measure/i.test(t)||sub==='Mathematics')return {kind:'math',title:'Explore the worked example',desc:'Change the step to see how the rule is applied.',steps:[
 ['①','Find what is given','Read the numbers and identify what the question asks you to find.'],
 ['②','Find the rule or operation','Compare the values. Decide which operation or strategy fits.'],
 ['③','Apply the rule','Work carefully, one step at a time. Show your working.'],
 ['④','Check the answer','Use the original question to check whether your answer is reasonable.']]};
 if(/noun|verb|adjective|pronoun|meervoud|ontkenning|teenoorgesteld|woord|sentence|punctuation|tense|reading|comprehension/i.test(t)||/English|Afrikaans FAL/.test(sub))return {kind:'language',title:'Explore the language example',desc:'Select each part to see how it works in the sentence.',steps:[
 ['📖','Read the example','Read the whole sentence first. Think about what it means.'],
 ['🔎','Identify the language feature','Find the word or phrase that demonstrates the concept.'],
 ['✍️','Apply the rule','Use the same language feature correctly in a new sentence.'],
 ['✓','Check your sentence','Check meaning, spelling, word order and punctuation.']]};
 if(/needs|wants|budget|money|business|entrepreneur|resources|goods|services|trade|market/i.test(t)||sub==='EMS')return {kind:'ems',title:'Make a real-life decision',desc:'Explore how this economic idea affects a household or business.',steps:[
 ['🏠','Identify needs','Start with essentials such as food, water and a safe home.'],
 ['🛍️','Identify wants','Wants are things people would like, but can often manage without.'],
 ['⚖️','Make a choice','Resources are limited, so people must make choices and priorities.'],
 ['🧾','Explain the decision','Give a reason and consider the result of the choice.']]};
 if(/design|structure|material|circuit|electric|mechanical|system|technology/i.test(t)||sub==='Technology')return {kind:'design',title:'Explore the design process',desc:'Select each step to see how a solution is developed and improved.',steps:[
 ['🔍','Investigate','Identify the problem, user needs and design requirements.'],
 ['✏️','Design','Plan and sketch a possible solution.'],
 ['🛠️','Make','Choose suitable materials and make the model safely.'],
 ['🧪','Test and improve','Evaluate whether it works and make improvements.']]};
 if(/map|history|source|timeline|weather|climate|landscape|community|geography|past/i.test(t)||sub==='Social Sciences')return {kind:'social',title:'Work with evidence',desc:'See how information is used to build a supported conclusion.',steps:[
 ['🗺️','Observe a source','Study a map, photograph, object, timeline or written account.'],
 ['🔎','Find evidence','Identify details that provide information about the topic.'],
 ['🧠','Interpret','Use the evidence and your subject knowledge to explain what it shows.'],
 ['🗣️','Support a conclusion','Give a clear answer and refer to the evidence.']]};
 if(/emotion|friend|respect|empathy|health|safety|identity|relationship|movement|fitness/i.test(t)||/Life Skills|Life Orientation/.test(sub))return {kind:'life',title:'Apply the idea to everyday life',desc:'Choose a sensible response and think about its effect.',steps:[
 ['👀','Understand the situation','Notice what is happening and who may be affected.'],
 ['💭','Think of choices','Consider safe, respectful and responsible actions.'],
 ['🤝','Choose a response','Select an action that supports wellbeing and respect.'],
 ['🔁','Reflect','Explain why the choice is helpful and what could happen next.']]};
 return {kind:'general',title:'Explore the concept',desc:'Work through the learning process using the example from this topic.',steps:[
 ['👁️','Observe the example','Identify the important details in the example for this topic.'],
 ['🧠','Understand the idea','Connect the example to the meaning of the concept.'],
 ['✍️','Apply what you know','Use the concept to answer a new question or solve a problem.'],
 ['✓','Check your thinking','Give a reason and check that your answer fits the topic.']]};
}
function getPack(){
 const a=af(),s=scene(),ex=c.examples||'Use an example from everyday life.',explain=c.explain||'Understand the main idea and apply it to a new situation.',tip=c.tip||'Explain your answer and give a reason.';
 let intro=a?'Kom ons begin met ’n voorbeeld: '+ex:'Start with this example: '+ex;
 let slides=[
 [a?'Kom ons ontdek':'Let’s investigate',intro,a?'Kyk mooi na die voorbeeld. Wat merk jy op?':'Look carefully at the example. What do you notice?'],
 [a?'Leerdoel':'Learning intention',a?'Aan die einde van die les kan jy '+c.concept.toLowerCase()+' verduidelik en dit in ’n nuwe voorbeeld toepas.':'By the end of this lesson, you will be able to explain '+c.concept.toLowerCase()+' and apply it to a new example.','You will understand the idea, recognise it in an example and use it to answer a classroom question.'],
 [a?'Verstaan die begrip':'Understand the concept',explain,tip],
 [a?'Kom ons pas dit toe':'Teacher demonstration','Example: '+ex, 'First identify the important information. Next, apply the concept or rule. Finally, explain why your answer is correct.'],
 [a?'Interaktiewe ondersoek':'Interactive investigation',s.desc,'Select or change the visual below. Notice what changes and use the explanation to build your understanding.'],
 [a?'Oefen self':'Independent application','Use what you have learned about '+c.concept+'. '+(a?'Skryf jou antwoord en verduidelik jou rede.':'Write an answer and explain your reasoning.'),'Try the task without copying the example. Use subject vocabulary and give evidence or working.'],
 [a?'Onthou':'Lesson recap',tip,a?'Verduidelik nou die begrip in jou eie woorde.':'Explain the concept in your own words. Then complete the linked classroom assessment.']
 ];
 return {slides,scene:s,activity:{q:a?'Watter stelling pas die beste by '+c.concept+'?':'Which statement best demonstrates '+c.concept+'?',opts:[explain,'A statement unrelated to this topic.','A statement that contradicts the example.','An answer without evidence or reasoning.'],answer:0,why:'The first choice matches the lesson explanation. Use the example to explain why.'},apply:{q:a?'Verduidelik '+c.concept+' in jou eie woorde en gee ’n voorbeeld.':'Explain '+c.concept+' in your own words. Give an example and explain why it fits.',model:explain+' Example: '+ex+'. '+tip},assessment:[
 {type:'mcq',section:'A. Knowledge and understanding',marks:1,q:'Which statement best describes '+c.concept+'?',opts:[explain,'A statement unrelated to this topic.','The opposite of the concept.','An answer without relevant information.'],a:0,why:'This answer matches the explanation taught in the lesson.'},
 {type:'tf',section:'A. Knowledge and understanding',marks:1,q:'The example used in the lesson is relevant to '+c.concept+'.',trueA:true,why:'The example was selected to demonstrate this concept.'},
 {type:'fill',section:'B. Apply knowledge',marks:2,q:'Give one accurate example of '+c.concept+'.',a:[ex.toLowerCase()],why:'Accept the lesson example or another accurate example.'},
 {type:'written',section:'C. Explain and apply',marks:4,q:'Explain '+c.concept+' in your own words. Include an example and explain why it fits.',why:'Marking guide: accurate explanation (2); relevant example (1); link between example and concept (1).'},
 {type:'written',section:'D. Classroom application',marks:6,q:'Imagine you are answering an unfamiliar classroom question about '+c.concept+'. Explain how you would approach it, apply what you have learned and check your answer.',why:'Marking guide: interpret the question (1); identify relevant information (1); select suitable method or evidence (1); apply accurately (1); use subject vocabulary (1); check and communicate answer (1).'}
]};
}
function css(){if($('gm-v3-css'))return;let st=document.createElement('style');st.id='gm-v3-css';st.textContent='.gm-v3{position:fixed;inset:0;z-index:10001;overflow:auto;background:#f2f5f9;padding:clamp(12px,3vw,34px);color:#182b40}.gm-v3-in{max-width:1180px;margin:auto}.gm-v3-top,.gm-v3-nav{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.gm-v3-progress{height:8px;background:#dfe6ee;border-radius:30px;overflow:hidden;margin:18px 0}.gm-v3-progress span{display:block;height:100%;background:#d3aa58}.gm-v3-slide{background:white;border:1px solid #dfe6ee;border-radius:20px;padding:clamp(20px,4vw,44px);min-height:430px}.gm-v3-slide h1{font-size:clamp(27px,4vw,42px);color:#142b46}.gm-v3-copy{font-size:clamp(18px,2vw,23px);line-height:1.65;white-space:pre-wrap}.gm-v3-scene{background:#f3f7fb;border:1px solid #dbe5ee;border-radius:16px;padding:18px;margin:20px 0}.gm-v3-objects{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.gm-v3-object,.gm-v3-step{border:2px solid #dce4ec;border-radius:13px;padding:12px;background:#fff;cursor:pointer;text-align:center;color:#182b40}.gm-v3-object[aria-pressed=true],.gm-v3-step[aria-pressed=true]{border-color:#d3aa58;background:#fff8e8}.gm-v3-emoji{font-size:42px;display:block}.gm-v3-detail{padding:14px;border-radius:12px;background:#fff;margin-top:12px;min-height:72px}.gm-v3-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.gm-v3-step{font-weight:700}.gm-v3-activity{background:#fff8e8;border:1px solid #ead8ad;padding:16px;border-radius:14px;margin-top:18px}.gm-v3-activity label{display:flex;gap:9px;align-items:flex-start;margin:10px 0;font-weight:500}.gm-v3-activity textarea{width:100%;margin:8px 0}.gm-v3-feedback{background:#eaf4ef;border-radius:10px;padding:12px;margin-top:10px}.gm-v3-narration{font-size:13px;color:#596b7e;margin-top:12px}.gm-v3-nav{margin:16px 0}@media(max-width:650px){.gm-v3-objects,.gm-v3-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.gm-v3-slide{min-height:0}}';document.head.appendChild(st)}
function sceneHtml(){
 const s=pack.scene;
 if(s.kind==='living')return '<div class="gm-v3-scene"><b>'+esc(s.title)+'</b><p>'+esc(s.desc)+'</p><div class="gm-v3-objects">'+s.items.map(x=>'<button class="gm-v3-object" aria-pressed="'+(choice===x.id)+'" onclick="gmV3Select(\''+x.id+'\')"><span class="gm-v3-emoji">'+x.emoji+'</span><b>'+esc(x.name)+'</b></button>').join('')+'</div><div class="gm-v3-detail" id="gmV3Detail">'+(s.items.find(x=>x.id===choice)?'<b>'+esc(s.items.find(x=>x.id===choice).name)+' — '+(s.items.find(x=>x.id===choice).living?'Living thing':'Non-living thing')+'</b><p>'+esc(s.items.find(x=>x.id===choice).detail)+'</p>':'Select an object to investigate its characteristics.')+'</div></div>';
 return '<div class="gm-v3-scene"><b>'+esc(s.title)+'</b><p>'+esc(s.desc)+'</p><div class="gm-v3-steps">'+s.steps.map((x,i)=>'<button class="gm-v3-step" aria-pressed="'+(sceneStep===i)+'" onclick="gmV3Step('+i+')"><span class="gm-v3-emoji">'+x[0]+'</span>'+esc(x[1])+'</button>').join('')+'</div><div class="gm-v3-detail"><b>'+esc(s.steps[sceneStep][1])+'</b><p>'+esc(s.steps[sceneStep][2])+'</p></div></div>';
}
function spoken(){
 const s=pack.slides[ix],sc=pack.scene;
 let visual='';
 if(ix===4){visual=sc.kind==='living'?'Now explore the sunflower, dog, rock and bicycle. Select each object and decide whether it carries out life processes. Remember, movement alone does not mean that something is alive.':sc.steps[sceneStep][1]+'. '+sc.steps[sceneStep][2]}
 if(ix===3)visual='Watch the example on the slide. '+s[2];
 if(ix===5)visual=pack.apply.q+' Answer in your own words.';
 return [s[0]+'.',s[1],s[2],visual].filter(Boolean).join(' ');
}
function speak(){if(!('speechSynthesis'in window)){alert('Voice narration is not supported in this browser.');return}speechSynthesis.cancel();voice=new SpeechSynthesisUtterance(spoken());voice.lang=af()?'af-ZA':'en-ZA';voice.rate=.88;speechSynthesis.speak(voice)}
function render(){
 css();let s=pack.slides[ix],a=af(),activity=ix===4?'<div class="gm-v3-activity"><b>'+(a?'Kontroleer jou begrip':'Check your understanding')+'</b><p>'+esc(pack.activity.q)+'</p>'+pack.activity.opts.map((o,i)=>'<label><input type="radio" name="gmV3Choice" value="'+i+'"> '+esc(o)+'</label>').join('')+'<button class="btn gold" onclick="gmV3Check()">'+(a?'Kontroleer':'Check answer')+'</button><div id="gmV3Feedback"></div></div>':'',written=ix===5?'<div class="gm-v3-activity"><b>'+(a?'Jou beurt':'Your turn')+'</b><p>'+esc(pack.apply.q)+'</p><textarea id="gmV3Answer" rows="3" placeholder="'+(a?'Skryf jou antwoord hier':'Write your answer here')+'"></textarea><button class="btn gold" onclick="gmV3Model()">'+(a?'Wys antwoordriglyn':'Show answer guidance')+'</button><div id="gmV3Model"></div></div>':'';
 $('app').innerHTML='<div class="gm-v3"><div class="gm-v3-in"><div class="gm-v3-top"><button class="btn light" onclick="gmV3Exit()">← '+(a?'Verlaat les':'Exit lesson')+'</button><div><b>GRADE '+c.grade+' • '+esc(c.subject)+' • TERM '+c.term+'</b><div class="muted small">'+esc(c.concept)+'</div></div><button class="btn gold" onclick="gmV3Speak()">🔊 '+(a?'Luister na hierdie skyfie':'Play slide narration')+'</button></div><div class="gm-v3-progress"><span style="width:'+((ix+1)/pack.slides.length*100)+'%"></span></div><section class="gm-v3-slide"><div class="muted small">SLIDE '+(ix+1)+' OF '+pack.slides.length+' · '+(ix<4?'TEACH':ix===4?'EXPLORE':ix===5?'PRACTISE':'REVIEW')+'</div><h1>'+esc(s[0])+'</h1><div class="gm-v3-copy">'+esc(s[1])+'</div>'+(ix===4?sceneHtml():'<div class="gm-v3-scene"><b>'+(ix===3?'Worked example':'Connect the idea to the topic')+'</b><p>'+esc(s[2])+'</p></div>')+'<div class="gm-v3-narration"><b>Narration:</b> '+esc(spoken())+'</div>'+activity+written+'</section><div class="gm-v3-nav"><button class="btn light" '+(ix===0?'disabled':'')+' onclick="gmV3Move(-1)">← Previous</button>'+(ix===pack.slides.length-1?'<button class="btn gold" onclick="gmV3Assess()">Continue to classroom assessment →</button>':'<button class="btn gold" onclick="gmV3Move(1)">Next slide →</button>')+'</div></div></div>';
}
window.gmV3Move=d=>{if('speechSynthesis'in window)speechSynthesis.cancel();ix=Math.max(0,Math.min(pack.slides.length-1,ix+d));render()};
window.gmV3Speak=speak;
window.gmV3Select=id=>{choice=id;render()};
window.gmV3Step=i=>{sceneStep=i;render()};
window.gmV3Check=()=>{let v=document.querySelector('input[name="gmV3Choice"]:checked'),el=$('gmV3Feedback');el.innerHTML=v?'<div class="gm-v3-feedback"><b>'+(+v.value===0?'Correct!':'Try again.')+'</b> '+esc(pack.activity.why)+'</div>':'Choose an answer first.'};
window.gmV3Model=()=>{$('gmV3Model').innerHTML='<div class="gm-v3-feedback"><b>Answer guidance:</b> '+esc(pack.apply.model)+'</div>'};
window.gmV3Exit=()=>{if('speechSynthesis'in window)speechSynthesis.cancel();view('learn')};
window.gmV3Assess=()=>{if('speechSynthesis'in window)speechSynthesis.cancel();current.assessment=pack.assessment;startTest()};
const prior=window.renderLesson;
window.renderLesson=function(){if(!current){if(prior)prior();return}c=current;pack=getPack();slides=pack.slides;ix=0;sceneStep=0;choice=null;render()};
})();