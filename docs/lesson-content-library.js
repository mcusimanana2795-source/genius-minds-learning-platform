/* Genius Minds: topic-specific lesson content for every mapped Grades 3–7 subject topic.
   Each matched topic receives a first-teaching explanation, worked application, visual model,
   formative check, guided task and independent question. */
(function(){
'use strict';
const packs = [
{subject:/Mathematics/,match:/numbers, place value|place value|number relationships/i,key:'place',d:{
intro:'Imagine a shopkeeper counting money and stock. The position of each digit changes the amount it represents.',
definition:'Place value is the value of a digit because of its position in a number. In base ten, each place is ten times the place immediately to its right.',
teach:'Read 4 582 from left to right. The 4 is in the thousands place, so it represents 4 000. The 5 is in the hundreds place, so it represents 500. The 8 represents 80 and the 2 represents 2. Expanded notation separates these values: 4 000 + 500 + 80 + 2. A zero holds a place when a position has no value, as in 4 052.',
example:'For 6 307: 6 thousands = 6 000; 3 hundreds = 300; 0 tens = 0; 7 units = 7. Therefore 6 307 = 6 000 + 300 + 7.',
steps:['Write the number in the correct place-value columns.','Name the position of the digit asked about.','Multiply the digit by the value of its position.','Check by adding the expanded values back together.'],
question:'What is the value of the digit 8 in 5 842? Explain how you know.',
answer:'800. The digit 8 is in the hundreds place, so its value is 8 × 100 = 800.',
check:'In 3 406, the digit 4 has a value of 40.',
correct:false,reason:'The 4 is in the hundreds place, so its value is 400, not 40.',
visual:'place'
}},
{subject:/Mathematics/,match:/mental mathematics|operations|addition|subtraction|multiplication|division|word problems/i,key:'operations',d:{
intro:'You have 4 packets with 6 pencils in each packet. You need to find the total without counting every pencil one by one.',
definition:'An operation is a mathematical action. Addition combines amounts, subtraction finds a difference or amount left, multiplication finds equal groups, and division shares or groups equally.',
teach:'Read the situation and identify the relationship. Words such as altogether may suggest addition, but always think about what is happening. For 4 equal groups of 6, use multiplication: 4 × 6 = 24. You can check by adding 6 + 6 + 6 + 6. For 24 pencils shared equally among 4 learners, use division: 24 ÷ 4 = 6.',
example:'A class has 5 tables with 4 learners at each table. There are 5 equal groups of 4, so 5 × 4 = 20 learners. The answer is reasonable because 4 + 4 + 4 + 4 + 4 = 20.',
steps:['Read the whole problem and identify what is known.','Decide whether amounts are combined, compared, grouped or shared.','Choose the operation and show each calculation step.','Write the answer with its unit and check that it answers the question.'],
question:'There are 6 trays with 8 oranges on each tray. How many oranges are there altogether? Show the operation.',
answer:'6 × 8 = 48 oranges. There are 6 equal groups of 8.',
check:'If 20 sweets are shared equally among 5 children, multiply 20 by 5.',
correct:false,reason:'Equal sharing means division: 20 ÷ 5 = 4 sweets per child.',
visual:'operations'
}},
{subject:/Mathematics/,match:/patterns|sequences/i,key:'pattern',d:{
intro:'Look at 5, 8, 11, 14. The numbers change in a regular way. Your task is to discover and test the rule.',
definition:'A number pattern is an ordered sequence that follows a rule. The rule tells you how one term changes to make the next term.',
teach:'Compare neighbouring terms. Calculate 8 − 5 = 3, 11 − 8 = 3 and 14 − 11 = 3. The difference is always 3, so the rule is add 3. Continue by adding 3: 14 + 3 = 17, then 17 + 3 = 20. Test the rule on more than one pair before deciding.',
example:'Pattern: 2, 6, 10, 14, __, __. Each term increases by 4. The next terms are 18 and 22.',
steps:['Write the terms in order.','Compare two neighbouring terms.','Find the operation or change between them.','Test the rule again, then use it to find missing terms.'],
question:'Find the next two terms in 7, 12, 17, 22. State the rule.',
answer:'27 and 32. Add 5 each time: 22 + 5 = 27 and 27 + 5 = 32.',
check:'The rule for 3, 6, 9, 12 is add 2.',
correct:false,reason:'Each term increases by 3, so the rule is add 3.',
visual:'pattern'
}},
{subject:/Mathematics/,match:/^(?!.*decimals).*fractions?|fraction/i,key:'fraction',d:{
intro:'A sandwich is cut into four equal pieces. If you eat one piece, you have eaten one part out of four equal parts.',
definition:'A fraction represents equal parts of one whole or a group. The denominator is the bottom number and tells how many equal parts make the whole. The numerator is the top number and tells how many parts are selected.',
teach:'In 3/4, the denominator 4 means the whole is divided into four equal parts. The numerator 3 means three of those parts are selected. The parts must be equal. To compare fractions, use the same-sized whole. For example, 1/2 is larger than 1/4 because one half is more of the same whole than one quarter.',
example:'A pizza has 8 equal slices. A learner eats 3 slices. The fraction eaten is 3/8: 3 selected slices out of 8 equal slices in total.',
steps:['Identify the whole or complete group.','Count the equal parts in the whole: denominator.','Count the selected parts: numerator.','Check that the parts are equal and write numerator over denominator.'],
question:'A chocolate slab is divided into 10 equal pieces. Thabo eats 4. What fraction does he eat? Explain both numbers.',
answer:'4/10. The numerator 4 counts the pieces eaten; the denominator 10 counts all equal pieces.',
check:'In 2/5, the 2 tells how many equal parts make the whole.',
correct:false,reason:'The denominator 5 tells how many equal parts make the whole. The numerator 2 tells how many parts are selected.',
visual:'fraction'
}},
{subject:/Mathematics/,match:/measurement|length|mass|capacity|time|perimeter|area/i,key:'measurement',d:{
intro:'We measure when we need an accurate answer, such as checking whether a desk will fit or how much water a bottle holds.',
definition:'Measurement describes the size or amount of something using a number and a unit. Length, mass, capacity and time each use suitable units and tools.',
teach:'Choose a unit that matches what is measured: millimetres, centimetres, metres or kilometres for length; grams or kilograms for mass; millilitres or litres for capacity; seconds, minutes or hours for time. Start a ruler at zero, not at its edge. Read the scale at the end of the object and include the unit. Perimeter is the distance around a shape; area is the surface covered inside it.',
example:'A pencil starts at 0 cm and ends at 14 cm on a ruler. Its length is 14 cm. A rectangle 5 cm long and 3 cm wide has perimeter 5 + 3 + 5 + 3 = 16 cm.',
steps:['Identify what must be measured.','Choose an appropriate measuring tool and unit.','Align the object correctly and read the scale carefully.','Record the number with its unit and check whether it is reasonable.'],
question:'A rectangle is 6 cm long and 4 cm wide. Calculate its perimeter and show your working.',
answer:'6 + 4 + 6 + 4 = 20 cm. Perimeter is the total distance around the outside.',
check:'The area of a shape is the distance around its outside edge.',
correct:false,reason:'The distance around the outside is perimeter. Area measures the surface inside the shape.',
visual:'measurement'
}},
{subject:/Mathematics/,match:/geometric shapes|space and shape|shape|geometry|angle|symmetry/i,key:'geometry',d:{
intro:'Look around the classroom. A window, a clock and a road sign have shapes that can be described using sides, corners and angles.',
definition:'Geometry is the study of shapes, position and space. We classify 2-D shapes by their flat sides and angles, and 3-D objects by faces, edges and vertices.',
teach:'A triangle has 3 straight sides and 3 angles. A quadrilateral has 4 sides. A rectangle has 4 right angles and opposite sides equal. A square has 4 equal sides and 4 right angles. A circle is curved and has no straight sides or vertices. For 3-D objects, identify flat or curved surfaces, edges and vertices.',
example:'A shape with four equal sides and four right angles is a square. A shape with four right angles but only opposite sides equal is a rectangle.',
steps:['Look at the shape carefully.','Count sides, corners or faces as appropriate.','Check side lengths and angle properties.','Name the shape and justify the name using its properties.'],
question:'A flat shape has 3 straight sides. What is it called? Give one property that proves your answer.',
answer:'A triangle. It has exactly three straight sides and three vertices.',
check:'Every quadrilateral has exactly three sides.',
correct:false,reason:'A quadrilateral has four sides. A triangle has three sides.',
visual:'geometry'
}},
{subject:/Mathematics/,match:/data handling|data|graphs|charts|tables/i,key:'data',d:{
intro:'A class asks learners how they travel to school. The answers are collected so the class can compare the most and least common choices.',
definition:'Data handling is the process of collecting, organising, representing and interpreting information. Tables and graphs help us see patterns and compare values.',
teach:'First decide what question the data must answer. Collect responses fairly and record each response once. Organise totals in a frequency table. In a bar graph, categories go along one axis and numbers along the other. Use equal-width bars with spaces between them. Read the scale carefully before comparing the heights.',
example:'A survey records 8 learners walking, 5 travelling by car and 3 using a taxi. Walking is the most common method because 8 is the largest total. There are 8 + 5 + 3 = 16 learners altogether.',
steps:['Identify the question and collect accurate information.','Tally and count each category.','Choose a suitable table or graph and label it.','Read values from the scale and explain what the data shows.'],
question:'A survey shows 9 learners walk, 6 travel by car and 4 use a taxi. How many learners were surveyed, and which method is most common?',
answer:'19 learners altogether (9 + 6 + 4). Walking is most common with 9 learners.',
check:'A bar graph should use unequal bar widths to show larger values.',
correct:false,reason:'Bars should have equal widths. Their heights show the different values.',
visual:'data'
}},
{subject:/Mathematics/,match:/decimals|percentages/i,key:'decimal',d:{
intro:'Prices in a shop often include cents. Percentages are also used for discounts, marks and parts of a whole.',
definition:'A decimal uses a decimal point to show parts smaller than one whole. A percentage means a number of parts out of 100.',
teach:'In 3.47, the 3 is 3 ones, the 4 is 4 tenths and the 7 is 7 hundredths. The decimal 0.5 is the same as 5/10 and 50/100, so it is 50%. To find 10% of an amount, divide by 10. To find 50%, halve the amount. Always line up decimal points when adding or subtracting decimals.',
example:'R20.50 + R3.25 = R23.75. For a 10% discount on R80, calculate 80 ÷ 10 = R8, then subtract: R80 − R8 = R72.',
steps:['Identify the whole and the place value of each decimal digit.','Line up decimal points for addition or subtraction.','For percentages, think “out of 100” and choose a suitable strategy.','Check whether the answer is sensible for the amount.'],
question:'Find 25% of R200. Show a method.',
answer:'25% is one quarter. R200 ÷ 4 = R50.',
check:'0.5 is equal to 5%.',
correct:false,reason:'0.5 is equal to 50%, because 0.5 × 100 = 50.',
visual:'decimal'
}},
{subject:/Afrikaans FAL/,match:/meervoude|plural|verkleinwoorde|diminutives/i,key:'afrikaans-plural',d:{
intro:'Kyk na een boek en daarna na twee boeke. Die woord verander om te wys dat daar meer as een is.',
definition:'’n Meervoud wys dat daar meer as een persoon, dier, plek of ding is. ’n Verkleinwoord wys dat iets klein is of op ’n liefdevolle manier beskryf word.',
teach:'In Afrikaans verander die woord soms deur ’n uitgang by te voeg. Voorbeelde: boek → boeke; hond → honde; tafel → tafels. Verkleinwoorde gebruik dikwels -jie, -tjie, -pie, -kie of -etjie, afhangend van die woord se klank en spelling: huis → huisie; boom → boompie. Moenie net enige uitgang raai nie; lees die woord en leer die korrekte patroon.',
example:'Een kat, twee katte. Een huis, ’n huisie. Die meervoud wys meer as een kat; die verkleinwoord huisie beskryf ’n klein huis.',
steps:['Lees die enkelvoudige woord.','Besluit of die vraag ’n meervoud of verkleinwoord vra.','Kies die korrekte woordpatroon en verander die spelling indien nodig.','Lees die nuwe woord hardop en kyk of dit reg klink en geskryf is.'],
question:'Skryf die meervoud van “boek” en die verkleinwoord van “huis”.',
answer:'Meervoud: boeke. Verkleinwoord: huisie.',
check:'Die meervoud van “hond” is “hondjie”.',
correct:false,reason:'“Hondjie” is ’n verkleinwoord. Die meervoud is “honde”.',
visual:'language'
}},
{subject:/Afrikaans FAL/,match:/ontkenning|negative form/i,key:'afrikaans-negation',d:{
intro:'Lees: “Ek eet brood.” Nou wil ons sê dat die persoon nie brood eet nie. Die sin moet verander.',
definition:'Ontkenning verander ’n bevestigende sin na ’n negatiewe sin. Afrikaans gebruik gewoonlik “nie ... nie” om ’n stelling te ontken.',
teach:'Plaas die eerste “nie” gewoonlik ná die werkwoord of relevante sinsdeel en die tweede “nie” aan die einde van die sin. Voorbeeld: “Ek speel buite.” → “Ek speel nie buite nie.” Met ’n voornaamwoord of tydwoord kan die woordorde verander, daarom moet jy die hele sin lees en die twee dele van die ontkenning behou.',
example:'Bevestigend: “Sy lees ’n boek.” Ontkennend: “Sy lees nie ’n boek nie.” Die betekenis verander na die teenoorgestelde.',
steps:['Lees die oorspronklike sin en verstaan die betekenis.','Identifiseer die werkwoord en die deel wat ontken word.','Voeg “nie” op die korrekte plekke in.','Lees die hele sin om woordorde en betekenis te kontroleer.'],
question:'Skryf die sin in die ontkennende vorm: “Die seun speel sokker.”',
answer:'Die seun speel nie sokker nie.',
check:'Die ontkennende vorm van “Ek sing” is “Ek sing nie”.',
correct:false,reason:'Die gewone Afrikaanse ontkenning gebruik twee dele: “Ek sing nie ... nie.”',
visual:'language'
}},
{subject:/Afrikaans FAL/,match:/werkwoorde|byvoeglike naamwoorde|woordsoorte|klanke|spelling|sinne en leestekens|woordorde|tydsvorme/i,key:'afrikaans-language',d:{
intro:'Wanneer ons ’n Afrikaanse sin lees, help woordsoorte en taalreëls ons om te verstaan wie iets doen, wat gebeur en wanneer dit gebeur.',
definition:'Woordsoorte is groepe woorde met verskillende take. ’n Selfstandige naamwoord benoem; ’n werkwoord wys ’n handeling of toestand; ’n byvoeglike naamwoord beskryf ’n naamwoord.',
teach:'Lees die hele sin: “Die klein hond hardloop vinnig.” “Hond” benoem die dier en is ’n selfstandige naamwoord. “Klein” beskryf die hond en is ’n byvoeglike naamwoord. “Hardloop” wys wat die hond doen en is ’n werkwoord. Gebruik die betekenis van die woord in die sin om sy funksie te bepaal.',
example:'In “Die vrolike meisie sing ’n lied”, is “meisie” die selfstandige naamwoord, “vrolike” beskryf die meisie en “sing” is die werkwoord.',
steps:['Lees die hele sin vir betekenis.','Soek die woord waarna die vraag vra.','Vra watter werk die woord in die sin doen.','Verduidelik jou keuse en gebruik die woord in ’n nuwe sin.'],
question:'Identifiseer die werkwoord in “Die vinnige hond hardloop huis toe” en verduidelik jou antwoord.',
answer:'“Hardloop” is die werkwoord omdat dit wys wat die hond doen.',
check:'In “Die rooi bal rol”, is “rooi” die werkwoord.',
correct:false,reason:'“Rooi” is ’n byvoeglike naamwoord omdat dit die bal beskryf. “Rol” is die werkwoord.',
visual:'language'
}},
{subject:/Afrikaans FAL/,match:/luister en praat|woordeskat|mondelinge taal|leesbegrip|lees en skryf|paragraaf|skryf|transaksionele/i,key:'afrikaans-literacy',d:{
intro:'Jy luister na ’n instruksie, praat met ’n maat, lees ’n kort teks en skryf jou eie boodskap. Elke vaardigheid help jou om betekenis oor te dra.',
definition:'Taalvaardighede sluit luister, praat, lees en skryf in. Ons kies woorde, toon en sinsbou volgens die doel en die persoon met wie ons kommunikeer.',
teach:'Wanneer jy luister, fokus op die spreker en sleutelwoorde. Wanneer jy praat, organiseer jou idees in ’n logiese volgorde. Wanneer jy lees, gebruik die titel, prente en sinne om betekenis te bou. Wanneer jy skryf, beplan jou boodskap, skryf volledige sinne en hersien spelling en leestekens.',
example:'Instruksie: “Pak jou boek weg voordat jy in ’n ry staan.” Die belangrike aksies is “pak weg” en “staan in ’n ry”. ’n Goeie mondelinge antwoord herhaal die instruksie in jou eie woorde.',
steps:['Bepaal die doel: luister, praat, lees of skryf.','Identifiseer die belangrikste boodskap en sleutelwoorde.','Orden jou antwoord sodat dit duidelik en volledig is.','Kontroleer of jou taal by die doel en gehoor pas.'],
question:'Lees die instruksie “Neem jou potlood, maak die boek oop en voltooi vraag twee.” Skryf die drie aksies in die regte volgorde.',
answer:'1. Neem jou potlood. 2. Maak die boek oop. 3. Voltooi vraag twee.',
check:'Wanneer jy leesbegrip doen, hoef jy nie na leidrade in die teks te kyk nie.',
correct:false,reason:'Leesbegrip vereis dat jy die teks lees, sleutelbesonderhede vind en jou antwoord met leidrade ondersteun.',
visual:'language'
}},
{subject:/English/,match:/nouns|verbs|adjectives|pronouns|tenses|sentences|punctuation|phonics|spelling patterns/i,key:'english-grammar',d:{
intro:'Words have different jobs. When we understand each word’s job, we can build clear sentences and explain meaning.',
definition:'Grammar describes how words change and work together in sentences. A noun names, a verb shows an action or state, an adjective describes a noun and a pronoun replaces a noun.',
teach:'Read the whole sentence: “The cheerful learner reads.” “Learner” names a person, so it is a noun. “Cheerful” describes the learner, so it is an adjective. “Reads” tells what the learner does, so it is a verb. Use the sentence meaning rather than guessing from the word alone.',
example:'In “They carried the heavy bags”, “they” is a pronoun, “carried” is the verb and “heavy” is an adjective describing the bags.',
steps:['Read the whole sentence for meaning.','Find the word the question asks about.','Ask what job the word performs in the sentence.','Use the word correctly in a new sentence and check punctuation.'],
question:'Identify the verb in “The careful driver stopped the bus” and explain your choice.',
answer:'“Stopped” is the verb because it tells the action performed by the driver.',
check:'In “The blue bird sings”, the word “blue” is the verb.',
correct:false,reason:'“Blue” is an adjective describing the bird. “Sings” is the verb because it tells the action.',
visual:'language'
}},
{subject:/English/,match:/reading comprehension|reading short texts|reading|vocabulary|listening and speaking|oral communication|paragraph writing|transactional writing/i,key:'english-literacy',d:{
intro:'A good reader or speaker does not simply repeat words. The learner identifies the message, notices details and responds for a clear purpose.',
definition:'Reading comprehension is understanding and interpreting a text. Communication also includes listening carefully, speaking clearly and writing for a particular audience and purpose.',
teach:'Before reading, study the title and predict the topic. While reading, identify the main idea and supporting details. Use nearby words to work out unfamiliar vocabulary. For an inference, combine clues in the text with what you already know. When writing, plan the beginning, middle and ending, then edit your sentences.',
example:'Text: “Mia packed an umbrella. Dark clouds covered the sky.” We can infer that rain may be coming. The text does not state that it is raining; the umbrella and clouds are clues.',
steps:['Identify the purpose and audience.','Read or listen carefully and identify key details.','Use context clues and evidence to interpret meaning.','Answer in a complete, relevant sentence and check your work.'],
question:'A character puts on a coat and wraps a scarf around their neck. What can you infer about the weather? Give one clue.',
answer:'It is probably cold. The coat and scarf are clues that the character is trying to keep warm.',
check:'An inference is always copied word for word from a text.',
correct:false,reason:'An inference is a conclusion made by combining text clues with what you already know.',
visual:'language'
}},
{subject:/Life Skills|Life Orientation/,match:/personal identity|self-concept|development of the self|personal goals/i,key:'identity',d:{
intro:'Every learner has strengths, interests, values and areas where they are still learning. These parts help shape how we understand ourselves.',
definition:'Self-concept is the way a person thinks and feels about who they are. It includes strengths, interests, values, experiences and areas for growth.',
teach:'A healthy self-concept is realistic and respectful. Name a strength, such as being patient or creative. Identify something you want to improve, such as reading fluently. Set a small goal and practise. Your worth does not depend on being better than another person; people develop at different rates.',
example:'A learner says, “I am good at helping others, and I want to improve my multiplication.” The learner recognises a strength and sets an achievable learning goal.',
steps:['Name a personal strength or interest.','Identify one skill or habit you want to develop.','Choose a realistic action that can help you improve.','Reflect on progress and recognise effort.'],
question:'Give one example of a personal strength and one practical step you could take to improve a skill.',
answer:'Example: “I am a helpful friend. I will practise my times tables for ten minutes each day.” Answers should identify a genuine strength and an achievable action.',
check:'Having a healthy self-concept means believing you never make mistakes.',
correct:false,reason:'A healthy self-concept includes recognising strengths and accepting that everyone has areas to improve.',
visual:'life'
}},
{subject:/Life Skills|Life Orientation/,match:/healthy habits|health and safety|safety|nutrition|hygiene|substance abuse/i,key:'health',d:{
intro:'Daily choices such as washing hands, eating a variety of foods, sleeping enough and following safety rules affect our wellbeing.',
definition:'Health is physical, mental and social wellbeing. Healthy habits are repeated actions that protect the body, support feelings and help people live safely.',
teach:'A balanced diet includes different food groups. Clean water supports body functions. Washing hands with soap helps remove germs. Regular movement strengthens the body, while enough sleep helps the body and brain recover. Safety means noticing hazards, following rules and asking a trusted adult for help when needed.',
example:'Before eating, a learner washes hands with soap and clean water. This reduces the spread of germs from hands to food.',
steps:['Identify the health or safety issue.','Think about how it can affect the body or wellbeing.','Choose a safe and healthy action.','Explain how the action reduces risk or supports health.'],
question:'Explain two actions a learner can take to reduce the spread of germs at school.',
answer:'Wash hands with soap and water, especially before eating and after using the toilet; cover coughs and sneezes and dispose of tissues safely.',
check:'Sharing an unwashed water bottle is a safe hygiene habit.',
correct:false,reason:'Sharing bottles can spread germs. Use your own clean bottle and keep it clean.',
visual:'life'
}},
{subject:/Life Skills|Life Orientation/,match:/emotions|empathy|relationships|friendships|conflict|communication|respect/i,key:'relationships',d:{
intro:'A classmate is sitting alone and looks upset. The way you respond can help the person feel respected and supported.',
definition:'Empathy is trying to understand how another person may feel. Respectful relationships use listening, kindness, honest communication and boundaries.',
teach:'Pause before reacting. Listen without interrupting. Notice words and body language, but do not assume you know exactly how someone feels. Ask a kind question, such as “Would you like to talk?” Use “I” statements to explain your own feelings without blaming. If there is danger, bullying or harm, tell a trusted adult.',
example:'Instead of saying “You are overreacting”, say “I can see you are upset. Would you like me to listen?” This response shows care without judging.',
steps:['Notice what is happening and pause.','Listen to the other person’s words and feelings.','Respond calmly and respectfully.','Agree on a safe solution or ask an adult for help.'],
question:'Two learners both want to use the same ball. Describe one respectful way they can solve the disagreement.',
answer:'They can take turns, agree on a time limit or choose a game they can play together. They should listen and speak calmly.',
check:'Empathy means laughing when someone makes a mistake.',
correct:false,reason:'Empathy means trying to understand another person’s feelings and responding with care.',
visual:'life'
}},
{subject:/Life Skills|Life Orientation/,match:/rights|responsibilities|citizenship|community|social responsibility|environmental awareness|environmental and community/i,key:'citizenship',d:{
intro:'A classroom works best when everyone is treated fairly and takes responsibility for shared spaces and learning.',
definition:'A right is a freedom or protection people are entitled to. A responsibility is a duty to act in a way that respects other people, rules and the community.',
teach:'Rights and responsibilities work together. Learners have a right to learn in a safe environment and a responsibility not to disrupt or harm others. People can care for the environment by reducing waste, saving water and keeping shared areas clean. Responsible citizens consider how their choices affect others.',
example:'A learner has the right to use the school library. The learner has a responsibility to return books on time and respect other readers.',
steps:['Identify the right or shared resource.','Name the responsibility connected to it.','Consider how your action affects other people.','Choose an action that is fair, safe and respectful.'],
question:'Give one learner right and the responsibility that goes with it.',
answer:'Right: to learn in a safe classroom. Responsibility: to respect others, follow reasonable class rules and avoid disrupting learning.',
check:'Having rights means a person has no responsibilities.',
correct:false,reason:'Rights and responsibilities go together. Our choices must respect the rights of others.',
visual:'life'
}},
{subject:/Life Skills|Life Orientation/,match:/physical activity|coordination|movement|fitness|creative arts and movement/i,key:'movement',d:{
intro:'When you throw, catch, balance or move to a rhythm, your brain and muscles work together.',
definition:'Movement skills are actions that use the body to travel, balance, control objects or express ideas. Coordination is the ability to control body movements smoothly.',
teach:'Warm up gently before activity. Practise locomotor movements such as walking, running, hopping and jumping. Practise object-control skills such as throwing, catching and kicking. Keep your eyes on the object, use controlled movements and follow safety instructions. Rhythm is a regular pattern of beats that can guide movement.',
example:'To catch a ball, watch it as it approaches, hold your hands ready, move them towards the ball and bend your elbows to absorb the movement.',
steps:['Warm up and check that the space is safe.','Watch the movement or rhythm being demonstrated.','Practise slowly with control.','Repeat and adjust your body position using feedback.'],
question:'Describe two actions that help you catch a ball safely and successfully.',
answer:'Watch the ball, keep hands ready, move hands towards it and bend elbows to absorb the force.',
check:'A warm-up should only happen after vigorous exercise.',
correct:false,reason:'A warm-up happens before activity to prepare the body gradually.',
visual:'movement'
}},
{subject:/Natural Sciences and Technology|Natural Sciences/,match:/living and non-living|life processes|cells|biodiversity/i,key:'living',d:{
intro:'A plant, a dog, a stone and a toy car may all be found in a garden. Which are living? Movement alone cannot answer this question.',
definition:'Living things are organisms that carry out life processes. They obtain or make food, release energy, grow, respond to surroundings, remove waste and reproduce.',
teach:'Animals obtain food by eating; green plants make food using light energy. Living things respire to release energy from food. They grow and develop, respond to changes, remove waste and can reproduce. A seed may be dormant and still be living. A car moves, but its engine is not a biological life process.',
example:'A dog is living because it eats, respires, grows, responds to sound and can reproduce. A bicycle is non-living: it moves only when a person rides it and does not carry out life processes.',
steps:['Observe the object carefully.','Check for several life processes, not movement alone.','Consider whether it is dormant or actively growing.','Classify it and support the decision with evidence.'],
question:'A robot moves and responds to a remote control. Is it living? Explain using life processes.',
answer:'No. It moves and responds because of its motor and programming, but it does not carry out biological processes such as nutrition, respiration, growth and reproduction.',
check:'A seed that is dormant is automatically non-living.',
correct:false,reason:'A dormant seed is living. It can germinate when it receives suitable conditions.',
visual:'living'
}},
{subject:/Natural Sciences and Technology|Natural Sciences/,match:/plants|seed|germination|photosynthesis/i,key:'plants',d:{
intro:'A dry seed can look inactive. Under suitable conditions it begins to germinate and develops into a new plant.',
definition:'Germination is the beginning of growth from a seed. Photosynthesis is the process in which green plants use light energy to make glucose from water and carbon dioxide, releasing oxygen.',
teach:'For germination, a seed needs water, oxygen and a suitable temperature. The root usually emerges first and grows downwards; the shoot grows upwards. As leaves develop, chlorophyll absorbs light. During photosynthesis, water and carbon dioxide are used to make glucose. The plant uses glucose for energy and growth.',
example:'Place seeds on damp cotton wool and keep similar seeds dry as a comparison. Observe them daily. The damp seeds may germinate because water is available; keep warmth and seed type the same for a fair test.',
steps:['Identify the seed and the conditions needed for germination.','Observe the root and shoot as the seedling develops.','Explain how leaves use light during photosynthesis.','Connect the process to plant growth and the release of oxygen.'],
question:'Name two conditions a seed needs to germinate and explain why water is important.',
answer:'A seed needs water, oxygen and a suitable temperature. Water activates processes inside the seed so growth can begin.',
check:'Plants get the energy for photosynthesis from soil.',
correct:false,reason:'Plants use light energy, usually from the Sun. Soil provides minerals and support, not the energy for photosynthesis.',
visual:'plants'
}},
{subject:/Natural Sciences and Technology|Natural Sciences/,match:/materials|matter|solids|liquids|gases|properties/i,key:'matter',d:{
intro:'An ice cube, water in a glass and air in a balloon are all matter, but they behave differently.',
definition:'Matter is anything that has mass and takes up space. The three common states are solid, liquid and gas.',
teach:'In a solid, particles are close together and vibrate in fixed positions, so the solid keeps its shape and volume. In a liquid, particles stay close but move past each other, so a liquid flows and takes the container shape while keeping its volume. In a gas, particles are far apart and move freely, spreading to fill the container.',
example:'Ice keeps its shape on a plate (solid). Melted ice flows in a glass (liquid). Air spreads through a balloon (gas). Heating or cooling can cause changes of state.',
steps:['Observe whether the substance keeps its own shape.','Check whether its volume stays the same.','Use particle arrangement and movement to explain its behaviour.','Name the state and support your answer with an observation.'],
question:'Juice is poured from a jug into a narrow glass. Why does its shape change but its amount stay the same?',
answer:'Juice is a liquid. It flows and takes the shape of the glass, but its volume remains the same.',
check:'A gas has a fixed shape and cannot fill a container.',
correct:false,reason:'A gas spreads out and fills the shape and volume of its container.',
visual:'matter'
}},
{subject:/Natural Sciences and Technology|Natural Sciences/,match:/investigating|investigation|scientific skills|recording/i,key:'investigation',d:{
intro:'Scientists answer questions by collecting evidence. They plan carefully so that their results are useful and fair.',
definition:'A scientific investigation is a planned method for answering a testable question through observations or measurements.',
teach:'Write a question that can be tested. Make a prediction and give a reason. Identify the independent variable (what you change), dependent variable (what you measure) and controlled variables (what you keep the same). Follow the same method, record results in a table and use the evidence to write a conclusion.',
example:'Question: Does light affect plant growth? Grow the same type of seed in the same soil and containers. Give them equal water, but place them in different light conditions. Measure growth over the same number of days.',
steps:['Write a clear testable question and prediction.','Identify what changes, what is measured and what stays the same.','Carry out the same method and record observations honestly.','Use the results to write a conclusion that answers the question.'],
question:'When investigating whether light affects plant growth, name two factors that should be kept the same.',
answer:'Keep the seed type, soil, water amount, container and observation period the same so light is the main changed factor.',
check:'A fair test changes several variables at once.',
correct:false,reason:'A fair test changes one main variable while keeping other relevant variables the same.',
visual:'investigation'
}},
{subject:/Natural Sciences and Technology|Natural Sciences/,match:/animals|habitats|food chain|ecosystem|environment|energy transfer/i,key:'ecosystem',d:{
intro:'A habitat is a place where an organism lives. Organisms depend on one another and on the conditions in their environment.',
definition:'An ecosystem includes living organisms and the non-living parts of their environment interacting. A food chain shows one pathway through which energy is transferred.',
teach:'A producer, such as grass, makes its own food. A primary consumer eats the producer. Other consumers may eat those animals. Arrows point from the food to the organism that receives the energy. Organisms also need water, shelter, space and suitable environmental conditions.',
example:'Grass → grasshopper → frog → snake. Grass is the producer. The grasshopper eats the grass; the frog eats the grasshopper; the snake eats the frog. The arrows show energy transfer.',
steps:['Identify the habitat and organisms.','Classify organisms as producers or consumers.','Arrange the food chain from food source to eater.','Explain how a change to one population may affect others.'],
question:'In grass → mouse → owl, identify the producer and explain what the arrow from mouse to owl means.',
answer:'Grass is the producer. The arrow from mouse to owl shows energy is transferred from the mouse to the owl when the owl eats it.',
check:'In a food chain, arrows point towards the organism being eaten.',
correct:false,reason:'Arrows point in the direction of energy transfer: from the food to the organism that eats it.',
visual:'ecosystem'
}},
{subject:/Natural Sciences and Technology|Natural Sciences/,match:/energy|electricity|circuits|magnet|light|sound|force|friction|gravity|motion/i,key:'physical-science',d:{
intro:'A torch lights when its circuit is complete. A ball changes movement when it is pushed. These everyday events can be explained using science.',
definition:'Energy is the ability to cause change. Electricity is associated with electric charges and current in a circuit. A force is a push or pull that can change an object’s movement or shape.',
teach:'For a simple circuit, a cell provides energy, wires form a conducting path, and a bulb changes electrical energy into light and heat. The path must be closed for current to flow. A force can start, stop, speed up, slow down or change the direction of an object. Friction acts between surfaces and opposes movement.',
example:'A torch bulb lights when the switch closes the circuit. If a wire is disconnected, the path is broken and the bulb goes out. A bicycle slows when brakes create friction.',
steps:['Identify the system or object being observed.','Name the energy transfer, force or circuit component involved.','Explain the cause and the effect.','Use the evidence from the example to justify the answer.'],
question:'Why does a bulb in a simple circuit go out when one wire is disconnected?',
answer:'The circuit becomes open, so there is no complete conducting path for current to flow through the bulb.',
check:'A bulb will light in a circuit even when the conducting path is broken.',
correct:false,reason:'The circuit must be complete and closed for current to flow.',
visual:'electricity'
}},
{subject:/Social Sciences/,match:/maps|direction|place|geography skills/i,key:'maps',d:{
intro:'A map is a smaller representation of a real place. It helps people locate places and describe how to travel between them.',
definition:'A map uses symbols, colours, labels and direction to represent places. A key explains symbols, a title identifies the map and a compass direction helps describe location.',
teach:'Read the title first to identify the area or theme. Use the key to interpret symbols. North is usually at the top unless a compass arrow shows otherwise. Use north, south, east and west to describe direction. A scale compares map distance with real distance; do not estimate distance without checking the scale.',
example:'If the library is east of the school on a map, a learner travelling from the school to the library moves east. The map key must be checked to identify the library symbol.',
steps:['Read the map title and identify the area.','Check the key and compass direction.','Locate the starting point and destination.','Describe the direction or distance using the map evidence.'],
question:'A clinic is north of the school on a map. In which direction must you travel from the school to reach the clinic?',
answer:'North. The map shows the clinic above or north of the school, using the map’s compass direction.',
check:'A map key tells you the distance between two places.',
correct:false,reason:'A map key explains symbols. A scale is used to compare map distance with real distance.',
visual:'maps'
}},
{subject:/Social Sciences/,match:/history|historical|heritage|leaders|sources|timelines|communities/i,key:'history',d:{
intro:'We learn about the past by asking questions and examining evidence such as photographs, objects, letters, buildings and oral accounts.',
definition:'History is the study of people, places and events in the past. A historical source is evidence that helps us investigate and understand the past.',
teach:'A primary source comes from the time being studied, such as a photograph, diary or artefact. A secondary source is created later and explains or interprets the past, such as a textbook. Ask who created the source, when, why and what it can tell us. One source may not tell the whole story, so compare evidence.',
example:'An old photograph of a railway station is a primary source from the time it was taken. A modern textbook explaining the station’s history is a secondary source.',
steps:['Ask a clear question about the past.','Identify the source and when it was created.','Look for details that provide evidence.','Compare sources and make a conclusion supported by evidence.'],
question:'Is a diary written by a person during an event a primary or secondary source? Explain.',
answer:'A primary source, because it was created by someone who experienced or lived during the time being studied.',
check:'A textbook written many years later is always a primary source.',
correct:false,reason:'A textbook written later is usually a secondary source because it interprets or explains earlier events.',
visual:'history'
}},
{subject:/Social Sciences/,match:/landscapes|weather|climate|physical features|settlement|land use|resources|economic activity/i,key:'geography',d:{
intro:'The place where people live affects how they travel, build homes, grow food and use natural resources.',
definition:'Geography studies places, environments and how people interact with them. Physical features are natural parts of the landscape; human features are made or changed by people.',
teach:'Mountains, rivers, valleys and coastlines are physical features. Roads, bridges, farms and settlements are human features. Weather describes short-term atmospheric conditions; climate describes the usual weather pattern of a place over a long period. People choose settlement locations based on water, transport, land and work opportunities.',
example:'A settlement near a river may have access to water, but it must also consider flood risk. A road is a human feature; the river is a physical feature.',
steps:['Identify the place or environment.','Separate natural features from human-made features.','Describe how the environment affects people or activities.','Support the explanation with a specific example.'],
question:'Give one physical feature and one human feature that may be found in a rural settlement.',
answer:'Physical feature: a river, hill or valley. Human feature: a road, bridge, farm building or school.',
check:'A road is a physical feature because it is found on land.',
correct:false,reason:'A road is made by people, so it is a human feature. A mountain or river is a physical feature.',
visual:'geography'
}},
{subject:/Technology/,match:/design process|investigating needs|constraints|sketching|planning|design project/i,key:'design',d:{
intro:'A community needs a safe footbridge over a small stream. Before building, a designer must understand the problem and plan a suitable solution.',
definition:'The design process is a series of steps used to solve a problem: investigate, design, make, evaluate and communicate.',
teach:'Investigate the need, user, site, materials, safety and constraints. Write a design brief that states the problem and what the solution must do. Generate ideas and sketch possible solutions with labels. Choose a suitable idea, make a model or product, test it against the specifications and improve weak areas. Communicate the final solution.',
example:'For a bridge model, investigate the gap and load it must carry. Sketch two designs, choose strong materials, build the model, test it with weights and strengthen parts that bend.',
steps:['Investigate the problem, user and constraints.','Write a design brief and list specifications.','Sketch and label possible solutions.','Make, test, evaluate and improve the selected solution.'],
question:'Why should a designer test a model after making it?',
answer:'Testing shows whether the model meets the design specifications and reveals weaknesses that can be improved.',
check:'A designer should start making before understanding the problem.',
correct:false,reason:'Investigating the need first helps the designer create a solution that addresses the real problem.',
visual:'design'
}},
{subject:/Technology/,match:/structures|materials|strengthening|mechanical systems|control|levers|electrical systems|circuits|processing|technical drawings|communication/i,key:'technology-systems',d:{
intro:'A product works because its parts and materials have been selected and arranged for a purpose.',
definition:'A structure supports a load and resists forces. A mechanism transfers or changes movement. An electrical circuit provides a path for current. Technical drawings communicate how a product should be made.',
teach:'For structures, consider shape, material, joints and forces. Triangles often strengthen frames because they resist changing shape. A lever is a rigid bar that turns around a pivot; effort applied at one point can move a load at another. In a circuit, a source, conductors and components must form a complete path. Use labels and clear lines in technical drawings so another person can understand the design.',
example:'A triangular brace can strengthen a rectangular frame. A seesaw is a lever: the pivot is in the middle, the effort is applied on one side and the load is on the other.',
steps:['Identify the purpose and parts of the system.','Name the material, structure or mechanism involved.','Explain how the parts work together.','Use a labelled sketch or example to show the system clearly.'],
question:'Explain how a triangular brace can make a frame stronger.',
answer:'A triangle helps keep the frame’s shape and distributes forces through its sides, making it less likely to deform.',
check:'A lever turns around a point called the load.',
correct:false,reason:'A lever turns around a pivot or fulcrum. The load is the object or resistance being moved.',
visual:'technology'
}},
{subject:/EMS/,match:/needs, wants|resources|entrepreneurs|businesses|goods and services/i,key:'ems-foundations',d:{
intro:'A family has limited money. It must decide which items are essential and which items can wait.',
definition:'Needs are things essential for living, such as basic food, clean water, shelter and clothing. Wants are things people would like but can live without. Resources are used to satisfy needs and wants.',
teach:'Because resources such as money, time and materials are limited, people make choices. An entrepreneur identifies an opportunity, organises resources and takes a risk to provide a good or service. Goods are physical items; services are activities done for customers.',
example:'Bread is a need, while a new video game is usually a want. A bakery sells goods (bread) and may provide a service such as delivery.',
steps:['Identify the item or activity being discussed.','Decide whether it is a need or a want and explain why.','Identify the resources needed.','Explain how a business or entrepreneur can provide a good or service.'],
question:'Classify clean drinking water and a new game console as a need or want. Explain your choices.',
answer:'Clean drinking water is a need because it is essential for life. A new game console is usually a want because it is not essential.',
check:'A service is always a physical object that can be held.',
correct:false,reason:'A service is an activity provided to someone, such as hairdressing, transport or teaching.',
visual:'ems'
}},
{subject:/EMS/,match:/economic cycle|economy|financial literacy|budget|saving|spending|records|markets|prices|production|trade|business functions|economic growth|development/i,key:'ems-economy',d:{
intro:'A household receives income and must plan how to use it. Businesses also make decisions about costs, prices, sales and resources.',
definition:'A budget is a plan for expected income and expenses. The economy is the system through which households, businesses and government produce, exchange and use goods and services.',
teach:'Income is money received; expenses are money spent. A budget lists both so that spending does not exceed available income. Saving means setting aside money for a future goal or unexpected need. Businesses use resources to produce goods or services, set prices and keep records. Markets bring buyers and sellers together.',
example:'A learner receives R100. They plan R40 for transport and food, R20 for school needs and save R40. The budget balances because R40 + R20 + R40 = R100.',
steps:['Identify income and available resources.','List needs and expected expenses.','Calculate the total and compare it with income.','Adjust spending, save where possible and keep clear records.'],
question:'A learner has R150. They spend R65 on transport and R35 on lunch. How much remains, and how could a budget help?',
answer:'R150 − R65 − R35 = R50 remains. A budget helps plan spending and avoid using more money than is available.',
check:'A budget should ignore expenses that happen regularly.',
correct:false,reason:'A useful budget includes regular and occasional expenses so that money can be planned accurately.',
visual:'ems'
}},
{subject:/Creative Arts/,match:/visual art|art elements|design|two-dimensional|three-dimensional|techniques|media|portfolio/i,key:'visual-art',d:{
intro:'Artists use lines, shapes, colour, texture and space to communicate ideas and feelings.',
definition:'The elements of art are the visual building blocks used to create artwork. These include line, shape, colour, texture, form and space.',
teach:'A line can be straight, curved, thick or thin. Shapes are flat and have height and width; forms have three dimensions. Colours can create mood and contrast. Texture describes how a surface looks or feels. Artists choose materials and techniques to support the message of the artwork.',
example:'A poster about a clean river may use blue colours, flowing lines and images of water to communicate the topic. Dark colours and rough textures may show pollution.',
steps:['Identify the message or idea you want to communicate.','Choose suitable art elements and materials.','Create the artwork using a planned technique.','Review the result and explain how your choices communicate meaning.'],
question:'Name two elements of art and explain how one could help communicate a message.',
answer:'Examples include line, shape, colour, texture, form and space. Colour can create mood; for example, blue may suggest water or calm.',
check:'Texture describes only the size of an artwork.',
correct:false,reason:'Texture describes how a surface looks or feels, such as rough, smooth or bumpy.',
visual:'arts'
}},
{subject:/Creative Arts/,match:/drama|voice|movement|role-play|storytelling|dance|music|rhythm|notation|performance/i,key:'performing-arts',d:{
intro:'A performance communicates an idea to an audience through voice, movement, rhythm, expression and cooperation.',
definition:'Drama uses role, character and action to tell a story. Dance uses planned body movements and patterns. Music organises sound through rhythm, pitch, tempo and dynamics.',
teach:'In drama, use voice, facial expression and body language to show a character’s feelings. In dance, use space, levels, direction and repeated movement patterns. In music, keep a steady beat and notice how fast or slow the tempo is. Practise, listen to others and work safely as a group.',
example:'A group performs a short scene about sharing. One learner uses a calm voice and open body posture to show kindness. The group keeps the scene clear by taking turns and listening.',
steps:['Identify the message and audience.','Choose suitable voice, movement or sound techniques.','Practise the sequence and coordinate with others.','Perform, reflect and explain how the choices communicate meaning.'],
question:'How can a performer show that a character is worried without saying the word “worried”?',
answer:'Use facial expression, body posture, movement and tone of voice, such as a tense posture, frown or hesitant speech.',
check:'Tempo in music means how loud or soft the music is.',
correct:false,reason:'Tempo is the speed of the music. Dynamics describe how loud or soft it is.',
visual:'arts'
}},
{subject:/Life Orientation/,match:/career|learning skills|decision-making|substance|rights|responsibilities|healthy relationships|health/i,key:'life-orientation',d:{
intro:'Learners make choices every day about health, friendships, learning and future goals. Good decisions consider consequences.',
definition:'Life Orientation develops knowledge and skills for personal wellbeing, relationships, responsible citizenship and informed decision-making.',
teach:'When faced with a choice, pause and define the problem. List possible options and consider short- and long-term consequences. Think about safety, rights, values and reliable information. Choose the safest responsible option and reflect on the outcome. For learning goals, break a large goal into smaller actions and monitor progress.',
example:'A learner is pressured to skip homework. They consider the consequence, explain that completing schoolwork matters and suggest meeting friends after the task is finished.',
steps:['Describe the situation clearly.','List possible choices and their consequences.','Consider safety, values and responsibilities.','Choose a responsible action and explain your reason.'],
question:'A friend pressures you to do something unsafe. Describe one safe response and explain why it is responsible.',
answer:'Say no clearly, move away from the unsafe situation and seek help from a trusted adult. This protects wellbeing and avoids harm.',
check:'A responsible decision considers only what feels good immediately.',
correct:false,reason:'A responsible decision considers safety and both short- and long-term consequences.',
visual:'life'
}}
];
packs.unshift(
{subject:/Mathematics/,match:/mental mathematics/i,key:'operations',d:{intro:'Mental mathematics helps you calculate efficiently without writing every small step. You still need a strategy and a way to check your answer.',definition:'Mental strategies are ways of breaking numbers apart, rounding, compensating or using known facts to calculate accurately in your head.',teach:'For 48 + 27, break 27 into 20 and 7: 48 + 20 = 68, then 68 + 7 = 75. For 63 − 29, subtract 30 and add 1 back: 63 − 30 = 33, then 33 + 1 = 34. Choose a strategy that makes the numbers easier, then estimate to check.',example:'Calculate 199 + 36. Think of 199 as 200 − 1: 200 + 36 = 236, then subtract 1 to get 235.',steps:['Choose a strategy such as partitioning, rounding or compensation.','Break a difficult number into easier parts.','Calculate each part in order.','Estimate or use the inverse operation to check.'],question:'Use a mental strategy to calculate 398 + 25. Explain your steps.',answer:'398 + 2 = 400, then add the remaining 23: 400 + 23 = 423.',check:'To calculate 199 + 20, it is easiest to calculate 200 + 20 + 1.',correct:false,reason:'Use compensation: 199 is one less than 200, so calculate 200 + 20 − 1 = 219.',visual:'operations'}},
{subject:/Afrikaans FAL/,match:/selfstandige naamwoorde/i,key:'afrikaans-language',d:{intro:'Kyk na die sin: “Die meisie lees ’n boek.” Die woorde “meisie” en “boek” benoem mense of dinge.',definition:'’n Selfstandige naamwoord is ’n woord wat ’n mens, dier, plek of ding benoem.',teach:'Vra: Wie? of Wat? In “Die hond slaap”, is “hond” die selfstandige naamwoord omdat dit die dier benoem. In “Ons besoek Ermelo”, is “Ermelo” ’n eienaam en begin dit met ’n hoofletter. Soek die woord se taak in die sin, nie net sy posisie nie.',example:'In “Die onderwyser skryf op die bord”, is “onderwyser” ’n selfstandige naamwoord (mens) en “bord” ’n selfstandige naamwoord (ding).',steps:['Lees die hele sin.','Vra wie of wat benoem word.','Identifiseer die selfstandige naamwoord.','Gebruik die woord in ’n nuwe sin en kontroleer hoofletters by eiename.'],question:'Identifiseer die twee selfstandige naamwoorde in “Die meisie dra ’n tas”.',answer:'“Meisie” en “tas” is selfstandige naamwoorde omdat hulle ’n mens en ’n ding benoem.',check:'In “Die voël sing”, is “sing” die selfstandige naamwoord.',correct:false,reason:'“Sing” is die werkwoord. “Voël” is die selfstandige naamwoord.',visual:'language'}},
{subject:/Afrikaans FAL/,match:/teenoorgesteldes/i,key:'afrikaans-language',d:{intro:'Sommige woorde het teenoorgestelde betekenisse. As iets warm is, is die teenoorgestelde koud.',definition:'Teenoorgesteldes is woorde met kontrasterende of omgekeerde betekenisse.',teach:'Lees die woord in sy sin sodat jy die betekenis verstaan. Kies dan ’n woord wat die teenoorgestelde betekenis het. Voorbeelde: groot/klein, vinnig/stadig, vroeg/laat. Die teenoorgestelde moet by die konteks pas.',example:'“Die water is warm.” Die teenoorgestelde kan wees: “Die water is koud.” Die twee byvoeglike naamwoorde beskryf teenoorgestelde temperature.',steps:['Lees die woord en die sin.','Verduidelik wat die woord beteken.','Kies ’n woord met die teenoorgestelde betekenis.','Lees die nuwe sin om seker te maak dit maak sin.'],question:'Gee die teenoorgestelde van “vinnig” en gebruik albei woorde in sinne.',answer:'“Stadig” is die teenoorgestelde van “vinnig”. Voorbeeld: Die motor ry vinnig. Die trekker ry stadig.',check:'Die teenoorgestelde van “hoog” is “lank”.',correct:false,reason:'Die teenoorgestelde van “hoog” is “laag”. “Lank” beskryf lengte.',visual:'language'}},
{subject:/Afrikaans FAL/,match:/luister na instruksies|vertel gebeure/i,key:'afrikaans-literacy',d:{intro:'Wanneer iemand instruksies gee, moet jy die belangrike aksies hoor en in die regte volgorde uitvoer.',definition:'Luisterbegrip beteken dat jy aandagtig luister, die boodskap verstaan en belangrike besonderhede onthou. Mondelinge taal gebruik woorde om idees en gebeure duidelik te vertel.',teach:'Kyk na die spreker en luister sonder om te onderbreek. Let op volgordewoorde soos eerste, daarna en laastens. Herhaal die instruksie in jou eie woorde. Wanneer jy ’n gebeurtenis vertel, gebruik ’n begin, middel en einde sodat die luisteraar die volgorde kan volg.',example:'Instruksie: “Maak jou boek oop, skryf die datum en lees paragraaf een.” Die volgorde is: maak oop; skryf die datum; lees paragraaf een.',steps:['Luister na die hele boodskap.','Identifiseer aksiewoorde en volgordewoorde.','Voer die stappe in die regte volgorde uit.','Vertel die boodskap terug in duidelike sinne.'],question:'Gee die instruksie “Staan op, skuif jou stoel in en vorm ’n ry” in die regte volgorde terug.',answer:'1. Staan op. 2. Skuif jou stoel in. 3. Vorm ’n ry.',check:'Jy moet begin praat voordat die spreker die instruksie voltooi het.',correct:false,reason:'Luister eers na die volledige instruksie sodat jy al die stappe en die regte volgorde verstaan.',visual:'language'}},
{subject:/Natural Sciences and Technology/,match:/investigating and recording|scientific investigation and revision/i,key:'investigation',d:{intro:'A learner notices that one plant near a window is taller than a plant kept in a dark cupboard. A scientific question can help investigate why.',definition:'An investigation uses a planned method to collect observations or measurements that answer a question.',teach:'Write a question that can be tested, such as “Does light affect plant growth?” Predict the result. Change only the light exposure. Keep the seed type, soil, water and time the same. Measure plant height regularly and record results in a table. Use the results, not your prediction alone, to write the conclusion.',example:'Two similar seedlings are watered equally. One receives sunlight and one receives very little light. Measure both plants over seven days and compare the recorded heights.',steps:['Write a testable question and prediction.','Identify the changed, measured and controlled variables.','Follow the same method and record results accurately.','Compare results and write a conclusion supported by evidence.'],question:'In an investigation about light and plant growth, what is the dependent variable?',answer:'The plant growth or height measured. It is the result that is observed when light exposure changes.',check:'A prediction is the same as a measured result.',correct:false,reason:'A prediction is what you think may happen before testing. A result is what you actually observe or measure.',visual:'investigation'}},
{subject:/Natural Sciences and Technology/,match:/designing solutions|systems and mechanisms/i,key:'technology',d:{intro:'A design problem may be to build a bridge model that can hold books without collapsing. The solution must be planned and tested.',definition:'A technological solution is a product, system or process designed to meet a need. A mechanism uses connected parts to transfer or change movement.',teach:'First investigate the need and constraints. Sketch possible solutions and label important parts. Choose suitable materials and mechanisms. Make a model, test it against the requirements and record what works or fails. Improve the design and explain why the changes make it better.',example:'A model bridge can use triangular supports to resist bending. Test it with small weights, observe where it bends and add support where necessary.',steps:['Identify the need and requirements.','Sketch and label a possible solution.','Select materials and make a model safely.','Test, evaluate and improve the model.'],question:'A model bridge bends in the middle when a weight is added. Suggest one design improvement and explain why it may help.',answer:'Add a support or triangular brace under the middle. It can distribute the load and reduce bending.',check:'A model that fails a test should never be changed.',correct:false,reason:'Testing helps identify weaknesses. A designer should improve the model and test it again.',visual:'technology'}},
{subject:/Social Sciences/,match:/local history|historical leaders|historical evidence|timelines|heritage/i,key:'history',d:{intro:'A local building, photograph or family story can provide clues about how a community has changed over time.',definition:'Local history investigates the people, places and events of a particular community. Heritage includes traditions, places, objects and practices that people value and pass on.',teach:'Choose a question about the past. Look for evidence in photographs, maps, objects, written records and oral histories. Place events in chronological order on a timeline. Ask who created each source and what it can reveal. Compare accounts because people may remember or describe events differently.',example:'A photograph of the town centre from many years ago can be compared with a recent photograph. Look for changes in buildings, roads, shops and transport, then explain what may have caused them.',steps:['Choose a question about the community or past event.','Find sources and identify when and by whom they were created.','Arrange events in chronological order if using a timeline.','Compare evidence and explain what changed or stayed the same.'],question:'Name one source you could use to investigate how your town has changed and explain what information it may provide.',answer:'A dated photograph can show changes in buildings, roads, transport or land use. An oral history can describe what a resident remembers.',check:'A timeline places events in random order.',correct:false,reason:'A timeline places events in chronological order, usually from earliest to latest.',visual:'history'}},
{subject:/Social Sciences/,match:/people and communities|south africa and the wider world/i,key:'history',d:{intro:'People live in communities and depend on one another for services, work, culture and support.',definition:'A community is a group of people connected by place, interests or shared activities. Communities have different needs, resources, cultures and services.',teach:'Identify groups and roles in a community. Consider services such as schools, clinics, transport and shops. People may have different languages, traditions and experiences. Respectful communities recognise diversity and work together to solve shared problems. Compare communities using evidence rather than stereotypes.',example:'A rural community may have farms and fewer nearby services, while an urban community may have more transport routes and larger shopping areas. Both have people with different skills and needs.',steps:['Identify the community and its location.','Describe its people, services and resources.','Notice similarities and differences without judging groups.','Explain how people contribute to community life.'],question:'Name two services a community needs and explain how each helps residents.',answer:'A clinic supports health and treatment; a school provides education and learning opportunities. Other valid services include water, transport and safety.',check:'Every community has exactly the same services and needs.',correct:false,reason:'Communities differ in size, location, resources and the services available to residents.',visual:'geography'}},
{subject:/Social Sciences/,match:/resources and economic activity/i,key:'geography',d:{intro:'People use natural and human-made resources to meet needs and earn a living.',definition:'Resources are things people use to produce goods and provide services. Economic activities include work such as farming, mining, manufacturing, trade and tourism.',teach:'Natural resources include water, soil, minerals and forests. Human resources are people’s skills and labour. Capital resources include tools, buildings and machines. Economic activities depend on resources and location. For example, fertile soil and water can support farming, while minerals may support mining and related industries.',example:'A farm uses soil, water, seeds, workers and machinery to grow crops. The crops may be sold to shops and markets.',steps:['Identify the economic activity.','Name the natural, human and capital resources it uses.','Explain how the location supports the activity.','Describe the goods or services produced and who uses them.'],question:'A farm grows maize. Name one natural resource, one human resource and one capital resource used by the farm.',answer:'Natural: soil or water. Human: farmers or workers. Capital: tractor, tools or buildings.',check:'A tractor is a natural resource.',correct:false,reason:'A tractor is a capital resource made by people. Soil and water are natural resources.',visual:'geography'}},
{subject:/Life Skills/,match:/making responsible choices/i,key:'life',d:{intro:'A learner finds money on the classroom floor. The learner must decide what to do rather than simply keeping it.',definition:'A responsible choice is a decision that considers safety, honesty, fairness and how other people may be affected.',teach:'Pause and identify the problem. Think of possible actions and their consequences. Consider school rules and other people’s rights. Choose the honest and safe action. In this example, hand the money to the teacher or office so the owner can be found.',example:'If you see a classmate being excluded, you can invite them to join, speak kindly and ask a teacher for help if the behaviour continues.',steps:['Describe the situation and identify who is affected.','Think of possible actions and consequences.','Choose the safest and fairest option.','Explain why your choice is responsible.'],question:'You see a learner being bullied. Describe two safe actions you could take.',answer:'Support the learner without putting yourself in danger, and report the bullying to a trusted teacher or adult.',check:'A responsible choice is always the one that makes your friends happy, even if someone is hurt.',correct:false,reason:'A responsible choice considers safety, fairness and the wellbeing and rights of everyone involved.',visual:'life'}},
{subject:/Life Skills/,match:/creative expression|creative arts/i,key:'arts',d:{intro:'You can communicate a feeling or idea through drawing, rhythm, movement, drama or making an object.',definition:'Creative expression is using artistic choices to communicate thoughts, feelings and ideas.',teach:'Choose what you want the audience to understand. Select materials, colours, shapes, sounds or movements that support the idea. Practise or create carefully. Look at the result and explain how your choices communicate the message.',example:'To show a rainy day in a drawing, use grey clouds, blue lines for rain and darker colours to create a mood. Explain why you chose those elements.',steps:['Choose an idea or feeling to communicate.','Select suitable materials or movement techniques.','Create or perform your idea.','Reflect on the choices and explain their effect.'],question:'Describe one art element or movement you could use to show excitement and explain your choice.',answer:'Bright colours, energetic lines, quick movements or a lively rhythm can communicate excitement. Explain how the chosen feature creates that effect.',check:'An artist should not think about what the audience may understand.',correct:false,reason:'Artists make choices to communicate ideas to an audience, even when the meaning can be interpreted in different ways.',visual:'arts'}}
);
const visual = {
place:'<svg viewBox="0 0 700 180"><text x="350" y="25" text-anchor="middle" font-size="18" fill="#234">4 582 = 4 000 + 500 + 80 + 2</text>'+[['4','Thousands','4 000'],['5','Hundreds','500'],['8','Tens','80'],['2','Units','2']].map((x,i)=>'<rect x="'+(20+i*170)+'" y="48" width="155" height="100" rx="12" fill="#edf3f8" stroke="#9fb3c7"/><text x="'+(97+i*170)+'" y="82" text-anchor="middle" font-size="24" fill="#234">'+x[0]+'</text><text x="'+(97+i*170)+'" y="108" text-anchor="middle" font-size="13" fill="#234">'+x[1]+'</text><text x="'+(97+i*170)+'" y="132" text-anchor="middle" font-size="15" fill="#98712d">'+x[2]+'</text>').join('')+'</svg>',
operations:'<svg viewBox="0 0 700 160"><text x="350" y="25" text-anchor="middle" font-size="18" fill="#234">4 equal groups of 6 = 24</text>'+[0,1,2,3].map((g)=>'<rect x="'+(45+g*165)+'" y="48" width="145" height="72" rx="10" fill="#edf3f8" stroke="#9fb3c7"/>'+[0,1,2,3,4,5].map((n)=>'<circle cx="'+(65+g*165+(n%3)*36)+'" cy="'+(68+Math.floor(n/3)*30)+'" r="9" fill="#d3aa58"/>').join('')).join('')+'<text x="350" y="148" text-anchor="middle" font-size="14" fill="#234">Count 6 in each group, then multiply 4 × 6.</text></svg>',
pattern:'<svg viewBox="0 0 700 160"><text x="350" y="22" text-anchor="middle" font-size="17" fill="#234">Add 5 each time</text>'+[7,12,17,22,27,32].map((n,i)=>'<rect x="'+(20+i*112)+'" y="45" width="88" height="55" rx="10" fill="'+(i<4?'#e8eef5':'#f8edcf')+'" stroke="#d3aa58"/><text x="'+(64+i*112)+'" y="80" text-anchor="middle" font-size="23" fill="#234">'+n+'</text>'+(i<5?'<text x="'+(120+i*112)+'" y="125" text-anchor="middle" font-size="13" fill="#276">+5</text>':'')).join('')+'</svg>',
fraction:'<svg viewBox="0 0 700 170"><text x="350" y="25" text-anchor="middle" font-size="18" fill="#234">4 of 10 equal pieces = 4/10</text>'+Array.from({length:10},(_,i)=>'<rect x="'+(100+i*50)+'" y="50" width="46" height="65" rx="4" fill="'+(i<4?'#d3aa58':'#e7edf3')+'" stroke="#fff" stroke-width="2"/>').join('')+'<text x="350" y="150" text-anchor="middle" font-size="14" fill="#234">Numerator = selected parts • Denominator = all equal parts</text></svg>',
measurement:'<svg viewBox="0 0 700 160"><text x="350" y="25" text-anchor="middle" font-size="18" fill="#234">Read a ruler from zero</text><rect x="70" y="55" width="560" height="40" rx="5" fill="#f7e9c8" stroke="#98712d"/>'+Array.from({length:15},(_,i)=>'<path d="M'+(70+i*40)+' 55 v'+(i%5===0?25:13)+'" stroke="#234" stroke-width="2"/><text x="'+(70+i*40)+'" y="120" text-anchor="middle" font-size="11" fill="#234">'+i+'</text>').join('')+'<text x="350" y="148" text-anchor="middle" font-size="13" fill="#234">Always include the unit in your answer.</text></svg>',
geometry:'<svg viewBox="0 0 700 170"><polygon points="90,125 150,35 210,125" fill="#e8f3eb" stroke="#357a55" stroke-width="3"/><rect x="300" y="50" width="110" height="75" fill="#edf3f8" stroke="#47647b" stroke-width="3"/><rect x="510" y="50" width="75" height="75" fill="#fff4d6" stroke="#98712d" stroke-width="3"/><text x="150" y="150" text-anchor="middle" font-size="13" fill="#234">3 sides</text><text x="355" y="150" text-anchor="middle" font-size="13" fill="#234">4 right angles</text><text x="547" y="150" text-anchor="middle" font-size="13" fill="#234">4 equal sides</text></svg>',
data:'<svg viewBox="0 0 700 180"><text x="350" y="22" text-anchor="middle" font-size="17" fill="#234">Class travel survey</text><path d="M100 145 H620 M100 145 V45" stroke="#234" stroke-width="2"/>'+[['Walk',9],['Car',6],['Taxi',4]].map((x,i)=>'<rect x="'+(170+i*145)+'" y="'+(145-x[1]*9)+'" width="70" height="'+(x[1]*9)+'" fill="'+['#7eae8e','#9bbbd2','#d3aa58'][i]+'"/><text x="'+(205+i*145)+'" y="'+(135-x[1]*9)+'" text-anchor="middle" font-size="13" fill="#234">'+x[1]+'</text><text x="'+(205+i*145)+'" y="165" text-anchor="middle" font-size="13" fill="#234">'+x[0]+'</text>').join('')+'</svg>',
decimal:'<svg viewBox="0 0 700 155"><text x="350" y="28" text-anchor="middle" font-size="18" fill="#234">0.5 = 5 tenths = 50 out of 100 = 50%</text><rect x="90" y="60" width="520" height="35" rx="6" fill="#e7edf3"/><rect x="90" y="60" width="260" height="35" rx="6" fill="#d3aa58"/><text x="350" y="130" text-anchor="middle" font-size="14" fill="#234">Half of the bar is shaded.</text></svg>',
language:'<svg viewBox="0 0 700 150"><text x="350" y="25" text-anchor="middle" font-size="19" fill="#234">The cheerful learner reads.</text>'+[['The','Article'],['cheerful','Adjective'],['learner','Noun'],['reads','Verb']].map((x,i)=>'<rect x="'+(20+i*170)+'" y="50" width="150" height="70" rx="10" fill="'+['#edf3f8','#f8edcf','#e6f2e9','#f4e8e8'][i]+'"/><text x="'+(95+i*170)+'" y="78" text-anchor="middle" font-size="17" fill="#234">'+x[0]+'</text><text x="'+(95+i*170)+'" y="103" text-anchor="middle" font-size="12" fill="#234">'+x[1]+'</text>').join('')+'</svg>',
life:'<svg viewBox="0 0 700 155"><rect x="25" y="25" width="195" height="100" rx="12" fill="#edf3f8"/><rect x="252" y="25" width="195" height="100" rx="12" fill="#fff5df"/><rect x="480" y="25" width="195" height="100" rx="12" fill="#e8f3eb"/><text x="122" y="65" text-anchor="middle" font-size="17" fill="#234">PAUSE</text><text x="122" y="92" text-anchor="middle" font-size="12" fill="#234">Understand</text><text x="349" y="65" text-anchor="middle" font-size="17" fill="#234">THINK</text><text x="349" y="92" text-anchor="middle" font-size="12" fill="#234">Consider choices</text><text x="577" y="65" text-anchor="middle" font-size="17" fill="#234">ACT</text><text x="577" y="92" text-anchor="middle" font-size="12" fill="#234">Choose safely</text></svg>',
movement:'<svg viewBox="0 0 700 155"><text x="350" y="25" text-anchor="middle" font-size="18" fill="#234">Movement skills</text>'+[['Walk','🚶'],['Jump','🤸'],['Throw','⚾'],['Balance','🧍']].map((x,i)=>'<rect x="'+(20+i*170)+'" y="45" width="150" height="85" rx="10" fill="#edf3f8"/><text x="'+(95+i*170)+'" y="85" text-anchor="middle" font-size="30">'+x[1]+'</text><text x="'+(95+i*170)+'" y="115" text-anchor="middle" font-size="13" fill="#234">'+x[0]+'</text>').join('')+'</svg>',
living:'<svg viewBox="0 0 700 170"><rect x="10" y="10" width="330" height="145" rx="14" fill="#eaf5ed"/><rect x="360" y="10" width="330" height="145" rx="14" fill="#eef2f7"/><text x="175" y="38" text-anchor="middle" font-size="18" fill="#205b3b">LIVING</text><text x="525" y="38" text-anchor="middle" font-size="18" fill="#34495e">NON-LIVING</text><text x="175" y="90" text-anchor="middle" font-size="40">🌱 🐕</text><text x="525" y="90" text-anchor="middle" font-size="40">🪨 🚲</text><text x="175" y="130" text-anchor="middle" font-size="13" fill="#205b3b">Life processes</text><text x="525" y="130" text-anchor="middle" font-size="13" fill="#34495e">No life processes</text></svg>',
plants:'<svg viewBox="0 0 700 165"><path d="M30 125 H670" stroke="#8a6545" stroke-width="7"/>'+[['🌰','Seed'],['🌱','Sprout'],['🌿','Young plant'],['🌻','Mature plant']].map((x,i)=>'<text x="'+(95+i*170)+'" y="75" text-anchor="middle" font-size="37">'+x[0]+'</text><text x="'+(95+i*170)+'" y="105" text-anchor="middle" font-size="13" fill="#234">'+x[1]+'</text>').join('')+'<path d="M130 65 H230 M300 65 H400 M470 65 H570" stroke="#d3aa58" stroke-width="3"/></svg>',
matter:'<svg viewBox="0 0 700 160">'+[['SOLID','🧊','Keeps shape'],['LIQUID','💧','Takes container shape'],['GAS','💨','Fills container']].map((x,i)=>'<rect x="'+(20+i*230)+'" y="20" width="205" height="120" rx="12" fill="#edf3f8"/><text x="'+(122+i*230)+'" y="50" text-anchor="middle" font-size="16" fill="#234">'+x[0]+'</text><text x="'+(122+i*230)+'" y="90" text-anchor="middle" font-size="35">'+x[1]+'</text><text x="'+(122+i*230)+'" y="120" text-anchor="middle" font-size="12" fill="#234">'+x[2]+'</text>').join('')+'</svg>',
investigation:'<svg viewBox="0 0 700 155">'+[['Question','Ask'],['Plan','Fair test'],['Observe','Record'],['Conclude','Use evidence']].map((x,i)=>'<rect x="'+(20+i*170)+'" y="25" width="150" height="100" rx="12" fill="#edf3f8" stroke="#d3aa58"/><text x="'+(95+i*170)+'" y="65" text-anchor="middle" font-size="16" fill="#234">'+x[0]+'</text><text x="'+(95+i*170)+'" y="92" text-anchor="middle" font-size="12" fill="#526477">'+x[1]+'</text>').join('')+'</svg>',
ecosystem:'<svg viewBox="0 0 700 160">'+[['🌿','Grass'],['🦗','Grasshopper'],['🐸','Frog'],['🐍','Snake']].map((x,i)=>'<rect x="'+(10+i*174)+'" y="30" width="150" height="105" rx="10" fill="#edf3f8"/><text x="'+(85+i*174)+'" y="75" text-anchor="middle" font-size="32">'+x[0]+'</text><text x="'+(85+i*174)+'" y="110" text-anchor="middle" font-size="12" fill="#234">'+x[1]+'</text>'+(i<3?'<path d="M'+(160+i*174)+' 82 h20" stroke="#98712d" stroke-width="3"/>':'')).join('')+'</svg>',
electricity:'<svg viewBox="0 0 700 160"><text x="350" y="22" text-anchor="middle" font-size="17" fill="#234">A closed circuit makes a complete path</text><path d="M130 70 H300 M400 70 H570 V130 H130 V70" fill="none" stroke="#d3aa58" stroke-width="5"/><rect x="55" y="45" width="75" height="50" rx="8" fill="#dce8f2" stroke="#47647b"/><text x="92" y="75" text-anchor="middle" font-size="13" fill="#234">Cell</text><circle cx="350" cy="70" r="28" fill="#fff4d6" stroke="#98712d" stroke-width="3"/><text x="350" y="125" text-anchor="middle" font-size="12" fill="#234">Bulb</text><rect x="570" y="45" width="90" height="50" rx="8" fill="#e8f3eb" stroke="#47647b"/><text x="615" y="75" text-anchor="middle" font-size="12" fill="#234">Switch</text></svg>',
maps:'<svg viewBox="0 0 700 155"><rect x="30" y="15" width="640" height="125" rx="12" fill="#edf3f8"/><path d="M100 115 L250 45 L420 100 L570 35" stroke="#8eb5a1" stroke-width="18" fill="none"/><path d="M100 115 L250 45 L420 100 L570 35" stroke="#fff" stroke-width="3" fill="none"/><text x="350" y="32" text-anchor="middle" font-size="13" fill="#234">Use the title, key, compass and scale.</text><text x="620" y="125" font-size="18" fill="#234">N ↑</text></svg>',
history:'<svg viewBox="0 0 700 150"><path d="M75 75 H625" stroke="#d3aa58" stroke-width="5"/>'+[['Source','Find evidence'],['Context','When / who'],['Compare','Check details'],['Conclusion','Explain']].map((x,i)=>'<circle cx="'+(100+i*165)+'" cy="75" r="22" fill="#fff" stroke="#98712d" stroke-width="3"/><text x="'+(100+i*165)+'" y="80" text-anchor="middle" font-size="14" fill="#234">'+(i+1)+'</text><text x="'+(100+i*165)+'" y="35" text-anchor="middle" font-size="14" fill="#234">'+x[0]+'</text><text x="'+(100+i*165)+'" y="120" text-anchor="middle" font-size="11" fill="#526477">'+x[1]+'</text>').join('')+'</svg>',
geography:'<svg viewBox="0 0 700 150"><rect x="25" y="15" width="650" height="120" rx="12" fill="#edf3f8"/><path d="M35 105 Q150 50 260 105 T480 90 T665 100" stroke="#6da9cb" stroke-width="15" fill="none"/><path d="M40 35 L160 65 L260 35 L390 55" stroke="#8ca77d" stroke-width="22" fill="none"/><rect x="500" y="45" width="100" height="55" fill="#d7bd91"/><text x="550" y="78" text-anchor="middle" font-size="12" fill="#234">Settlement</text><text x="350" y="145" text-anchor="middle" font-size="12" fill="#234">Natural features and human features</text></svg>',
design:'<svg viewBox="0 0 700 150">'+[['1','Investigate'],['2','Design'],['3','Make'],['4','Test & improve']].map((x,i)=>'<rect x="'+(15+i*172)+'" y="25" width="150" height="95" rx="12" fill="#edf3f8" stroke="#d3aa58"/><text x="'+(90+i*172)+'" y="60" text-anchor="middle" font-size="22" fill="#234">'+x[0]+'</text><text x="'+(90+i*172)+'" y="92" text-anchor="middle" font-size="14" fill="#234">'+x[1]+'</text>').join('')+'</svg>',
technology:'<svg viewBox="0 0 700 150"><rect x="70" y="30" width="160" height="90" rx="10" fill="#edf3f8" stroke="#789"/><rect x="270" y="30" width="160" height="90" rx="10" fill="#fff4d6" stroke="#98712d"/><rect x="470" y="30" width="160" height="90" rx="10" fill="#e8f3eb" stroke="#357a55"/><text x="150" y="70" text-anchor="middle" font-size="15" fill="#234">Structure</text><text x="350" y="70" text-anchor="middle" font-size="15" fill="#234">Mechanism</text><text x="550" y="70" text-anchor="middle" font-size="15" fill="#234">Circuit</text><text x="350" y="100" text-anchor="middle" font-size="12" fill="#234">Parts work together to meet a need.</text></svg>',
ems:'<svg viewBox="0 0 700 155"><rect x="40" y="15" width="620" height="40" rx="9" fill="#e8f3eb"/><text x="350" y="42" text-anchor="middle" font-size="17" fill="#205b3b">Income: R150</text><rect x="60" y="75" width="175" height="55" rx="8" fill="#dcefe3"/><rect x="265" y="75" width="175" height="55" rx="8" fill="#f7e9c8"/><rect x="470" y="75" width="175" height="55" rx="8" fill="#edf3f8"/><text x="147" y="108" text-anchor="middle" font-size="14" fill="#234">Needs</text><text x="352" y="108" text-anchor="middle" font-size="14" fill="#234">Wants</text><text x="557" y="108" text-anchor="middle" font-size="14" fill="#234">Savings</text></svg>',
arts:'<svg viewBox="0 0 700 155"><text x="350" y="25" text-anchor="middle" font-size="17" fill="#234">Elements and performance choices</text>'+[['Line','〰'],['Colour','🎨'],['Rhythm','♫'],['Movement','↗']].map((x,i)=>'<rect x="'+(20+i*170)+'" y="45" width="150" height="85" rx="10" fill="#edf3f8"/><text x="'+(95+i*170)+'" y="80" text-anchor="middle" font-size="27" fill="#234">'+x[1]+'</text><text x="'+(95+i*170)+'" y="112" text-anchor="middle" font-size="13" fill="#234">'+x[0]+'</text>').join('')+'</svg>'
};
function resolve(c){
 const subject=String(c.subject||''), name=String(c.concept||'');
 let p=packs.find(x=>x.subject.test(subject)&&x.match.test(name));
 if(!p){
  // Subject-specific fallback: retains the exact curriculum topic and uses its supplied
  // definition/example/tip as the lesson source rather than a generic unrelated science pack.
  const fallbacks={
   'Afrikaans FAL':{key:'language',intro:'Ons gaan hierdie taalvaardigheid stap vir stap leer. Dink aan waar jy dit by die huis, in die klas of wanneer jy lees en skryf gebruik.',definition:'Die onderwerp vandag is '+name+'. '+(c.explain||'Dit is ’n taalvaardigheid wat ons help om duidelik te kommunikeer.'),teach:'Bestudeer die sleutelwoorde. Lees die voorbeeld hardop. Identifiseer die taalreël of vaardigheid wat gebruik word. Kyk hoe die voorbeeld betekenis oordra en probeer daarna jou eie voorbeeld maak.',example:c.examples||'Lees ’n sin, identifiseer die belangrike woorde en verduidelik hoe hulle die betekenis help vorm.',steps:['Lees of luister aandagtig en identifiseer die doel.','Soek die sleutelwoorde of taalpatroon.','Gebruik die reël in ’n nuwe sin of mondelinge antwoord.','Kontroleer betekenis, spelling en woordorde.'],question:'Gebruik '+name.toLowerCase()+' in ’n eie voorbeeld en verduidelik jou keuse.',answer:'’n Goeie antwoord gebruik die taalvaardigheid korrek en verduidelik hoe die voorbeeld by die onderwerp pas.',check:'Jy kan ’n taalreël toepas sonder om na die betekenis van die hele sin te kyk.',correct:false,reason:'Lees die hele sin. Betekenis en woordorde help jou om die taalreël korrek toe te pas.'},
   'English':{key:'language',intro:'Think about where you use this language skill when speaking, reading or writing at school and at home.',definition:'Today’s topic is '+name+'. '+(c.explain||'It is a language skill that helps us communicate clearly.'),teach:'Read the example carefully. Identify the key words and the language feature being used. Explain how the feature affects meaning. Then apply the same skill in a new sentence or short response.',example:c.examples||'Read a sentence, identify the important words and explain how they help communicate meaning.',steps:['Read or listen carefully and identify the purpose.','Find the key words or language pattern.','Apply the skill in a new sentence or response.','Check meaning, spelling, punctuation and sentence order.'],question:'Create your own example using '+name.toLowerCase()+' and explain your choice.',answer:'A suitable answer applies the language skill correctly and explains how the example demonstrates it.',check:'You can apply a language rule without considering the meaning of the whole sentence.',correct:false,reason:'Read the whole sentence. Meaning and word order help you apply a language rule correctly.'},
   'Mathematics':{key:'operations',intro:'Mathematics helps us solve everyday problems involving quantities, patterns, shapes and measurements.',definition:'Today’s concept is '+name+'. '+(c.explain||'It is a mathematical idea that can be understood, represented and applied to solve a problem.'),teach:'Read the question and identify what it asks. Choose a suitable mathematical representation or method. Work carefully one step at a time, explain why each step is needed and check whether the answer is reasonable.',example:c.examples||'Use a drawing, number sentence, table or labelled diagram to represent the problem before calculating.',steps:['Identify what is given and what must be found.','Choose a suitable operation, representation or strategy.','Show the working clearly, one step at a time.','Check the result and include units where needed.'],question:'Create a simple example of '+name.toLowerCase()+', solve it and explain your method.',answer:'A correct answer shows a suitable example, accurate working and an explanation of why the method fits.',check:'A mathematical answer is complete even if no working or explanation is shown.',correct:false,reason:'Show working so another person can follow your method and check your reasoning.'},
   'Natural Sciences and Technology':{key:'investigation',intro:'Science and technology help us explain how the natural world works and solve practical problems.',definition:'Today’s topic is '+name+'. '+(c.explain||'It is a concept that can be explored through observation, evidence and practical examples.'),teach:'Start with what you observe. Identify the important parts, conditions or materials. Explain what happens and why. Use evidence from an example or investigation, then apply the idea to a new situation.',example:c.examples||'Observe a real object or process, record what happens and explain the result using scientific words.',steps:['Identify the object, process or problem.','Observe details and identify relevant factors.','Explain the process using correct scientific or technical vocabulary.','Support your answer with evidence or a labelled diagram.'],question:'Explain '+name.toLowerCase()+' and give an example that shows how it works.',answer:'A suitable answer explains the concept accurately, gives a relevant example and links the evidence to the explanation.',check:'A scientific explanation can be based only on a guess.',correct:false,reason:'Scientific explanations should be supported by observations, measurements or other evidence.'},
   'Natural Sciences':{key:'investigation',intro:'Science helps us investigate the natural world by asking questions and using evidence.',definition:'Today’s topic is '+name+'. '+(c.explain||'It is a scientific concept that can be explained using observations and evidence.'),teach:'Identify what is being studied. Describe the process or system in the correct order. Explain what causes each change and what happens as a result. Use scientific vocabulary and connect the explanation to evidence.',example:c.examples||'Describe an observation, identify the scientific idea that explains it and state what evidence supports your answer.',steps:['Identify the scientific process or system.','Name the important parts, conditions or variables.','Explain the cause-and-effect relationship.','Use evidence and scientific vocabulary in your conclusion.'],question:'Explain '+name.toLowerCase()+' using one example and at least two relevant scientific terms.',answer:'A suitable answer explains the concept accurately, uses relevant scientific vocabulary and links the example to the concept.',check:'A scientific explanation does not need evidence if it sounds reasonable.',correct:false,reason:'Use observations or measurements to support scientific explanations.'},
   'Social Sciences':{key:'history',intro:'Social Sciences helps us understand people, places, environments and events using evidence.',definition:'Today’s topic is '+name+'. '+(c.explain||'It helps us explain how people and places change and how they are connected.'),teach:'Identify the place, people or event being studied. Examine the source, map or example. Pick out key details and explain what they show. Support your conclusion with evidence rather than an unsupported opinion.',example:c.examples||'Use a map, timeline, photograph or written source to identify details and explain what they tell you.',steps:['Identify the place, event or people.','Study the map, timeline or source carefully.','Select relevant evidence and explain its meaning.','Write a clear conclusion supported by evidence.'],question:'Explain '+name.toLowerCase()+' and support your answer with one example or piece of evidence.',answer:'A suitable answer explains the topic and uses a relevant example, map detail or source as evidence.',check:'A conclusion in Social Sciences should be based only on personal opinion.',correct:false,reason:'Use evidence from maps, sources, observations or examples to support a conclusion.'},
   'Technology':{key:'technology',intro:'Technology uses knowledge, skills and materials to meet needs and solve problems.',definition:'Today’s topic is '+name+'. '+(c.explain||'It is part of designing, making, understanding or evaluating a technological solution.'),teach:'Identify the need or system. Name the parts, materials and requirements. Explain how they work together. Consider safety, strength, function and constraints. Use a labelled sketch or practical example to communicate your thinking.',example:c.examples||'Investigate a simple product, identify its parts and explain how its design helps it do its job.',steps:['Identify the need, system or product.','Name the materials, parts and design requirements.','Explain how the parts work together.','Evaluate whether the solution is safe and fit for purpose.'],question:'Describe how '+name.toLowerCase()+' can be used in a practical design task.',answer:'A suitable answer identifies the design feature or process and explains how it helps meet the need or specification.',check:'A technological solution does not need to meet the user’s needs.',correct:false,reason:'A solution must address the need and meet the agreed specifications.'},
   'EMS':{key:'ems',intro:'Economic and Management Sciences helps us understand how people and businesses make choices with limited resources.',definition:'Today’s topic is '+name+'. '+(c.explain||'It is an economic or business idea that affects households, businesses or communities.'),teach:'Identify the people or business involved. Explain the economic idea and the resources, money or decisions connected to it. Work through any calculation carefully and use a practical example to show how the idea applies.',example:c.examples||'Use a household or small-business example to show how the economic concept works.',steps:['Identify the household, business or economic activity.','Name the resources, income, costs or choices involved.','Apply the concept or calculation step by step.','Explain the result and why it matters.'],question:'Give a practical example of '+name.toLowerCase()+' and explain how it affects a household or business.',answer:'A suitable answer applies the economic idea to a realistic example and explains the effect on a decision or activity.',check:'A business can make decisions without considering costs or resources.',correct:false,reason:'Businesses must consider costs, available resources and the needs of customers.'},
   'Creative Arts':{key:'arts',intro:'Creative Arts allows learners to communicate ideas and feelings through making, performing and responding to art.',definition:'Today’s topic is '+name+'. '+(c.explain||'It is a creative skill or idea that helps communicate meaning.'),teach:'Explore the elements or techniques involved. Notice how artists or performers use them. Practise the skill, make a creative choice and explain how that choice supports the message or effect.',example:c.examples||'Create or perform a short example, then identify the techniques you used and what they communicate.',steps:['Identify the idea or message.','Choose suitable elements, materials or techniques.','Practise and create or perform.','Reflect on the result and explain your choices.'],question:'Describe one way to apply '+name.toLowerCase()+' in a creative activity.',answer:'A suitable answer describes a relevant technique or creative choice and explains its effect.',check:'Creative work has no purpose or choices that can be explained.',correct:false,reason:'Artists and performers make choices about materials, techniques and expression to communicate meaning.'},
   'Life Skills':{key:'life',intro:'Life Skills helps learners make healthy, safe and respectful choices in everyday situations.',definition:'Today’s topic is '+name+'. '+(c.explain||'It helps us understand ourselves, other people and our responsibilities.'),teach:'Think about a real situation at school, home or in the community. Identify the people involved and what matters. Consider possible choices and their consequences. Choose a safe, respectful action and explain why it is appropriate.',example:c.examples||'Describe a familiar situation and explain a healthy, safe or respectful choice.',steps:['Understand the situation and identify the issue.','Think about choices and possible consequences.','Choose a safe and respectful response.','Explain your reason and identify when help is needed.'],question:'Describe a real-life situation where '+name.toLowerCase()+' is important and explain what a responsible learner should do.',answer:'A suitable answer describes a realistic situation, gives a safe and respectful action and explains the reason.',check:'A responsible choice ignores how other people may be affected.',correct:false,reason:'Responsible choices consider safety, wellbeing and the rights and feelings of others.'},
   'Life Orientation':{key:'life',intro:'Life Orientation develops the knowledge and skills needed for healthy living, relationships and responsible choices.',definition:'Today’s topic is '+name+'. '+(c.explain||'It helps learners apply knowledge to personal and social situations.'),teach:'Read the situation carefully. Identify the challenge, choices and possible consequences. Consider safety, rights, responsibilities and reliable information. Select a responsible response and explain why it is appropriate.',example:c.examples||'Use an everyday situation to show how a learner can make a safe and responsible decision.',steps:['Identify the issue and people affected.','List possible choices and consequences.','Consider safety, rights and responsibilities.','Choose and justify a responsible action.'],question:'Apply '+name.toLowerCase()+' to a new everyday situation and explain your decision.',answer:'A suitable answer identifies the issue, selects a responsible response and supports it with a clear reason.',check:'A good decision considers only the immediate result.',correct:false,reason:'Responsible decisions consider safety and both immediate and longer-term consequences.'}
   };
  const f=fallbacks[subject]||fallbacks.English;
  p={key:f.key,d:{...f,visual:f.key}};
 }
 const d={...p.d};
 // Preserve the actual curriculum topic and grade context in each lesson.
 d.definition=d.definition+(c.explain&&!d.definition.includes(c.explain)?'\n\nIn this Grade '+c.grade+' course: '+c.explain:'');
 d.example=d.example+(c.examples&&!d.example.includes(c.examples)?'\n\nCourse example: '+c.examples:'');
 d.steps=d.steps.slice(0,4);
 d.visual=p.key;
 const visualKey=({
  'afrikaans-plural':'language','afrikaans-negation':'language','afrikaans-language':'language','afrikaans-literacy':'language',
  'english-grammar':'language','english-literacy':'language',
  'identity':'life','health':'life','relationships':'life','citizenship':'life','life-orientation':'life',
  'plants':'plants','physical-science':'electricity','technology-systems':'technology',
  'design':'design','visual-art':'arts','performing-arts':'arts',
  'ems-foundations':'ems','ems-economy':'ems','history':'history','geography':'geography'
 })[p.key]||p.key;
 d.visualMarkup=visual[visualKey]||visual.language;
 return d;
}
window.GM_TOPIC_LESSONS={version:'2026.12.04',resolve};
})();