/* Grade 5 Social Sciences — approved pilot lesson: Understanding maps and globes.
   Loaded after lesson-content-library.js and before lesson-engine-v3.js. */
(function(){
'use strict';
const title='Understanding maps and globes';
if(typeof courses==='undefined'||!Array.isArray(courses)) return;
if(courses.some(c=>c.grade===5&&c.subject==='Social Sciences'&&c.term===1&&(c.concepts||[]).some(x=>x[0]===title))) return;
// Remove generic placeholder Social Sciences units for Grade 5; only publish the approved, fully developed lesson.
for(let i=courses.length-1;i>=0;i--){if(courses[i].grade===5&&courses[i].subject==='Social Sciences')courses.splice(i,1)}
courses.push({
 grade:5, subject:'Social Sciences', term:1,
 concepts:[[title,
  'A map is a flat representation of the whole Earth or part of it. A globe is a round model of the Earth. Both help us locate places and understand the world.',
  'A world map shows continents and oceans on a flat page. A globe shows the Earth as a round model. South Africa is in Africa, south of the equator.',
  'Read the map title first, use the key to understand symbols, check the compass direction and use the scale when a distance is required.']]
});
const base=window.GM_TOPIC_LESSONS;
if(!base||typeof base.resolve!=='function') return;
const oldResolve=base.resolve;
const visualMarkup = `
<div class="gm4-visual-topic"><b>MAP AND GLOBE: TWO WAYS TO REPRESENT EARTH</b><p>A map is flat. A globe is a round model. Both show the same planet, but they represent it in different ways.</p></div>
<svg viewBox="0 0 760 310" role="img" aria-label="Diagram comparing a flat world map and a round globe, with continents, oceans and the equator">
<rect x="8" y="8" width="744" height="294" rx="18" fill="#f8fbfd"/>
<text x="190" y="40" text-anchor="middle" font-size="20" font-weight="bold" fill="#183650">FLAT WORLD MAP</text>
<rect x="28" y="58" width="330" height="190" rx="12" fill="#dceef8" stroke="#8aaec4" stroke-width="2"/>
<path d="M70 105 l22 -20 28 4 14 18 -12 20 -20 5 -8 25 -18 -8 -9 -22z M135 160 l23 7 10 24 -10 33 -16 4 -10 -31z M190 100 l25 -14 33 5 21 18 -13 14 -25 -3 -8 17 -22 -4 -15 -17z M220 157 l24 5 15 26 -12 37 -17 7 -12 -29z M278 90 l37 10 18 24 -22 20 -32 -7 -15 -22z M310 212 l28 0 8 13 -24 10 -18 -8z" fill="#83b58c" stroke="#39734c" stroke-width="2"/>
<path d="M30 151 H356" stroke="#d28c39" stroke-width="2.5" stroke-dasharray="7 5"/>
<text x="190" y="145" text-anchor="middle" font-size="12" fill="#8a541e">Equator</text>
<text x="190" y="270" text-anchor="middle" font-size="12" fill="#42596c">Illustrative map diagram • not to scale</text>
<circle cx="555" cy="153" r="100" fill="#b9dff0" stroke="#547f9c" stroke-width="3"/>
<path d="M505 73 l28 -12 28 8 13 18 -9 17 -24 4 -10 21 -20 -8 -13 -24z M550 156 l26 4 14 27 -13 37 -19 4 -14 -33z M594 91 l26 8 19 22 -16 18 -23 -6 -11 -20z" fill="#83b58c" stroke="#39734c" stroke-width="2"/>
<ellipse cx="555" cy="153" rx="100" ry="27" fill="none" stroke="#d28c39" stroke-width="3" stroke-dasharray="7 5"/>
<path d="M555 53 V253" stroke="#547f9c" stroke-width="1.5" stroke-dasharray="4 5"/>
<text x="555" y="40" text-anchor="middle" font-size="20" font-weight="bold" fill="#183650">ROUND GLOBE</text>
<text x="555" y="286" text-anchor="middle" font-size="12" fill="#42596c">Round model of Earth</text>
<text x="555" y="158" text-anchor="middle" font-size="12" font-weight="bold" fill="#8a541e">Equator</text>
</svg>
<div class="gm4-visual-topic"><b>CONTINENTS AND OCEANS</b><p>Seven continents: Africa, Asia, Europe, North America, South America, Australia and Antarctica. Five oceans: Pacific, Atlantic, Indian, Southern and Arctic.</p><p><b>Locate Africa:</b> the Atlantic Ocean is west of Africa; the Indian Ocean is east of Africa. Europe is north of Africa and Asia is to the north-east.</p></div>`;
const lesson={
 intro:'Imagine you need to travel from Ermelo to another town. You need to know where the town is and which direction to travel. People use maps and globes to locate places and understand the Earth. In this lesson, you will learn to read basic map information and identify major features of our planet.',
 definition:'A map is a flat drawing or representation of the whole Earth or part of it. A globe is a small, round model of the Earth. A map can show a small area in detail or the whole world. A globe shows the Earth in a shape similar to its real shape.',
 teach:'Maps and globes are models: they represent real places but are smaller than the real world. A map is flat, so it is convenient for showing roads, towns, provinces and countries. A globe is round, so it helps us understand the overall shape and position of continents and oceans.\n\nA map has parts that help us read it. The title tells us what area or information the map shows. The key (or legend) explains the meaning of symbols and colours. A compass rose or north arrow shows direction. The scale compares a distance measured on the map with the real distance on the ground. Do not confuse the key with the scale: the key explains symbols; the scale helps measure distance.\n\nThe four main compass directions are north, east, south and west. On most maps north is at the top, east is to the right, south is at the bottom and west is to the left. Always check the north arrow because a map can be turned. The four intermediate directions are north-east, south-east, south-west and north-west.\n\nEarth has seven continents: Africa, Asia, Europe, North America, South America, Australia and Antarctica. A continent is a very large continuous area of land. Earth has five oceans: Pacific, Atlantic, Indian, Southern and Arctic. An ocean is a very large body of salt water. Africa is south of Europe. The Atlantic Ocean lies to the west of Africa and the Indian Ocean lies to its east. South Africa is a country at the southern end of the African continent.\n\nThe equator is an imaginary line around the middle of Earth. It divides Earth into the Northern Hemisphere and the Southern Hemisphere. The North Pole is at the northern end of Earth and the South Pole is at the southern end. The equator is not a real line painted on Earth; it is a line used by geographers to describe location.',
 example:'Worked example 1: A learner looks at a world map and needs to find South Africa. First, read the title to check that it is a world map. Next, find the African continent. Then look towards the southern end of Africa and locate South Africa. The answer is South Africa is in the southern part of the continent of Africa.\n\nWorked example 2: Which ocean is east of Africa? Step 1: Find Africa on the map. Step 2: Check the north arrow so you know which way is east. Step 3: Look to the right-hand side of Africa on a north-up map. The Indian Ocean is east of Africa.\n\nWorked example 3: What separates the Northern and Southern Hemispheres? Find the imaginary line running around the middle of the globe. This is the equator. It separates the two hemispheres.',
 steps:['Read the map title to identify the area or topic shown.','Use the key to understand symbols and colours; use the scale to compare map distance with real distance.','Check the north arrow, then use north, east, south and west to describe where places are.','Locate Africa, then identify the Atlantic Ocean to its west and the Indian Ocean to its east.','Name the seven continents and five oceans accurately.','Find the equator and explain that it divides Earth into the Northern and Southern Hemispheres.'],
 question:'Study the map and globe diagram. A learner says that the Indian Ocean is west of Africa and that the equator is the North Pole. Identify BOTH mistakes and write the correct information.',
 answer:'The Indian Ocean is east of Africa, not west. The equator is an imaginary line around the middle of Earth that separates the Northern and Southern Hemispheres. The North Pole is at the northern end of Earth.',
 check:'The map key explains the meaning of symbols, while the map scale helps compare map distance with real distance.',
 correct:true,
 reason:'This statement is true. A key or legend explains symbols and colours. A scale is used to compare a measured map distance with the actual distance on the ground.',
 visualMarkup,
 assessment:[
  {type:'mcq',section:'SECTION A: Knowledge and understanding',marks:2,q:'Which statement correctly describes a globe?',opts:['A flat drawing of one town','A round model of the Earth','A list of countries and capitals','A picture showing only the oceans'],a:1,why:'A globe is a round model of the Earth. A flat representation is a map.'},
  {type:'mcq',section:'SECTION A: Knowledge and understanding',marks:2,q:'What does the key (legend) on a map explain?',opts:['The meaning of symbols and colours','The real distance between two towns','The direction in which the wind blows','The date when the map was printed'],a:0,why:'The key explains symbols and colours. The scale is used to compare map distance with real distance.'},
  {type:'mcq',section:'SECTION A: Knowledge and understanding',marks:2,q:'Which direction is normally at the top of a map when no other orientation is shown?',opts:['South','East','North','West'],a:2,why:'Most maps are drawn with north at the top. Always check the north arrow or compass rose.'},
  {type:'mcq',section:'SECTION A: Knowledge and understanding',marks:2,q:'Which ocean is east of the African continent?',opts:['Atlantic Ocean','Indian Ocean','Arctic Ocean','Southern Ocean'],a:1,why:'The Indian Ocean is east of Africa. The Atlantic Ocean is west of Africa.'},
  {type:'mcq',section:'SECTION A: Knowledge and understanding',marks:2,q:'How many continents are there on Earth?',opts:['Five','Six','Seven','Eight'],a:2,why:'The seven continents are Africa, Asia, Europe, North America, South America, Australia and Antarctica.'},
  {type:'mcq',section:'SECTION A: Knowledge and understanding',marks:2,q:'What does the equator divide Earth into?',opts:['The eastern and western oceans','The Northern and Southern Hemispheres','The continents and the oceans','The North Pole and the South Pole'],a:1,why:'The equator is an imaginary line around the middle of Earth. It separates the Northern and Southern Hemispheres.'},
  {type:'written',section:'SECTION B: Explain and apply',marks:4,q:'Explain TWO differences between a map and a globe.',why:'Marking guide (4): map is flat (1); globe is a round model of Earth (1); one valid difference in use or detail (1); clear explanation (1). Accept equivalent correct wording.'},
  {type:'written',section:'SECTION C: Geographical reasoning',marks:4,q:'South Africa is in Africa. Name the ocean to the west of Africa and the ocean to the east of Africa. Explain how you used direction to identify them.',why:'Marking guide (4): Atlantic Ocean west (1); Indian Ocean east (1); identifies west as left and east as right on a north-up map or correctly refers to compass directions (1); explanation is clear (1). Accept equivalent correct wording.'}
 ]
};
window.GM_TOPIC_LESSONS.resolve=function(c){
 if(+c.grade===5&&c.subject==='Social Sciences'&&c.term===1&&c.concept===title)return lesson;
 return oldResolve(c);
};
})();