// New cards for the extra posters. Every line comes from the Season 3 sources checked on 16 Dec 2026
// (season-3/SCRIPTS.md, "Checked:" lines). Same item types as cheat-sheet/content.js.
CARDS.push(
  { id: 'co', title: 'Carbon monoxide', col: '#e8352e', src: 'NHS (Carbon monoxide poisoning)', items: [
    'Signs: <b>headache</b>, dizzy, feeling sick. Often <b>better when you leave the house</b>.',
    '<b>Turn off the appliance</b> (heater, boiler, fire) if you can.',
    'Everyone <b>outside into fresh air</b>. Don\'t go back in until you\'ve had advice.',
    { call: 'Struggling to breathe, confused, chest pain or passed out? Call emergency services.' },
    { note: 'Milder signs? Get medical advice today (UK: 111). Fit a CO alarm in every room with a gas, oil, coal or wood appliance.' }] },
  { id: 'shock', title: 'Electric shock', col: '#f2b51d', src: 'NHS 111 Wales · AHA / Red Cross First Aid Guidelines', items: [
    { dont: 'Don\'t touch them while the power is on. You\'ll get it too.' },
    '<b>Switch off at the mains</b> first.',
    'Can\'t switch it off? <b>Stay away</b> until you\'re sure it\'s off.',
    'Power off? Now <b>check on them</b>.',
    { call: 'Not breathing? Call emergency services.' },
    'Even if they seem fine, they <b>still need a doctor</b>.'] },
  { id: 'battery', title: 'Swallowed button battery', col: '#8a4fd6', src: 'NHS (Great Ormond Street Hospital: Button batteries)', items: [
    { call: 'Go to A&E / the ER now, or call emergency services. Even a tiny one is an emergency.' },
    { dont: 'Don\'t wait for it to pass. Nothing to eat or drink. Don\'t make them sick.' },
    'Grab the <b>packet</b> so the hospital knows the type, but <b>don\'t waste time</b> looking.',
    'Keep batteries <b>out of reach</b> and away from pills.'] },
  { id: 'panic', title: 'Panic attack', col: '#20a39a', src: 'NHS (Panic disorder) · NHS (Heart attack)', items: [
    'Racing heart, shaking, can\'t catch their breath, and <b>they\'ve had these before</b>? It may be a panic attack.',
    'Scary, but <b>not dangerous</b>. Most last <b>5 to 20 minutes</b>.',
    'Stay with them. <b>Breathe slowly together</b>: in... and out.',
    'Remind them <b>it will pass</b>. Help them picture somewhere calm.',
    { call: 'Never had one before, or crushing chest pain? Don\'t guess: call emergency services.' },
    { note: 'Keep coming back? See a doctor (UK: GP).' }] },
  { id: 'tooth', title: 'Knocked-out tooth', col: '#2f7fe0', src: 'NHS (Knocked-out tooth) · AHA / Red Cross', items: [
    'Pick it up by the <b>top</b>. Never touch the root.',
    'Dirty? Rinse it quickly in <b>milk</b> or their own spit. <b>Not tap water.</b>',
    '<b>Push it back</b> in the gap. Goes in easily? They bite on a clean cloth to hold it.',
    'Won\'t go back? Keep it <b>in milk</b>. <b>Emergency dentist</b> as soon as possible.',
    { dont: 'Adult teeth only. Never put a baby tooth back.' }] },
  { id: 'crash', title: 'Car crash: first on scene', col: '#e8352e', src: 'NHS 111 Wales (First aid) · British Red Cross', items: [
    'Is it <b>safe for you</b>? Check for traffic before you go near.',
    'Talk to them. <b>Awake? Breathing?</b>',
    { call: 'Call emergency services.' },
    { dont: 'Neck or back might be hurt? Don\'t move them.' },
    'Keep them <b>still and talking</b> until help arrives. Bleeding? <b>Press on it hard.</b>'] },
  { id: 'bone', title: 'Broken bone', col: '#f28c28', src: 'British Red Cross (Broken bones and fractures)', items: [
    { dont: 'Never force it back into line.' },
    '<b>Don\'t move it</b> more than you have to.',
    '<b>Support it</b>: their other hand, a cushion or rolled-up clothes. Above and below the break if you can.',
    'Then get them to <b>hospital</b>.',
    { call: 'Can\'t move, or in a lot of pain? Call emergency services. Keep supporting it until help arrives.' }] },
  { id: 'shoulder', title: 'Dislocated shoulder', col: '#d0508f', src: 'NHS (Dislocated shoulder) · British Red Cross', items: [
    { dont: 'Never try to put it back yourself.' },
    '<b>Don\'t move the upper arm.</b> Support it in a <b>sling</b>, scarf or towel.',
    '<b>Ice pack</b> wrapped in a cloth, up to <b>20 minutes</b>.',
    'Go to <b>A&E / the ER</b>. Someone else drives.',
    { call: 'Can\'t get there? Call emergency services.' }] },
  { id: 'blackeye', title: 'Black eye', col: '#6c3fc0', src: 'NHS (Black eye)', items: [
    { call: 'Blood in the eye, odd-shaped pupil, trouble seeing, or can\'t move the eye? A&E / the ER (someone else drives) or call emergency services.' },
    'No? <b>Ice pack wrapped in a cloth</b>, 10 to 20 minutes at a time.',
    { dont: 'No ice straight on the skin. Don\'t press or rub it. No aspirin unless a doctor says.' },
    { note: 'Headache that won\'t go, or blurry vision later? Get medical advice (UK: 111).' }] },
  { id: 'dehyd', title: 'Dehydration', col: '#3d8fd1', src: 'NHS (Dehydration)', items: [
    'Signs: thirsty, <b>dry mouth</b>, dizzy, dark pee, <b>peeing less</b>, tired.',
    '<b>Small sips, little and often.</b> Big gulps can come back up.',
    { dont: 'No tea, coffee or alcohol.' },
    'Sick or diarrhoea? A <b>pharmacist</b> can give rehydration sachets.',
    { call: 'Confused, hard to wake, cold blotchy skin, blue or grey lips, or hard to breathe? Call emergency services.' }] },
  { id: 'tick', title: 'Tick bite', col: '#3fa35b', src: 'NHS (Lyme disease)', items: [
    { dont: 'Don\'t squeeze or crush it.' },
    'Use <b>fine tweezers</b> or a <b>tick tool</b>.',
    'Grab it <b>as close to the skin</b> as you can. <b>Pull up slowly.</b>',
    '<b>Wash the bite</b> with soap and water.',
    { note: 'Round or oval rash, or feeling fluey, in the next 3 months? See a doctor (UK: GP or 111).' }] },
  { id: 'dog', title: 'Dog or animal bite', col: '#c98a52', src: 'NHS (Animal and human bites)', items: [
    '<b>Wash it</b> with soap and warm water.',
    'Not bleeding? <b>Gently squeeze</b> so it bleeds a little. Bleeding a lot? Press a dry pad on it.',
    '<b>Pat it dry and cover it.</b>',
    { call: 'Deep, large, or won\'t stop bleeding? A&E / the ER.' },
    { note: 'Bite on the hand, foot, face or head, red, hot or swollen later, a fever, or no tetanus jab in 10 years? Get advice today (UK: 111).' }] },
  { id: 'jelly', title: 'Jellyfish sting', col: '#d0508f', src: 'NHS (Jellyfish and other sea creature stings)', items: [
    { dont: 'Don\'t pee on it. No ice. Don\'t touch it with bare hands.' },
    'Rinse with <b>seawater</b>, not fresh water.',
    'Bits stuck on? Lift them off with <b>tweezers</b> or the edge of a <b>bank card</b>.',
    'Soak in <b>very warm water</b> (as hot as they can bear) for at least <b>30 minutes</b>.',
    { call: 'Trouble breathing, chest pain, a fit, bad swelling, or fainting? Call emergency services.' }] },
  { id: 'snake', title: 'Snake bite', col: '#3fa35b', src: 'NHS (Snake bites)', items: [
    { call: 'Call emergency services or go to A&E / the ER now.' },
    '<b>Keep them calm</b> and the bitten part <b>still</b>.',
    'Take off <b>rings, watches, tight shoes</b> near the bite.',
    { dont: 'Don\'t suck it, cut it, or tie anything tight. Don\'t go near the snake.' },
    'Snap a <b>photo from far away</b>. For pain: <b>paracetamol</b>, not ibuprofen or aspirin.'] },
  { id: 'frost', title: 'Frostbite', col: '#3d8fd1', src: 'NHS (Frostbite)', items: [
    'Fingers or toes <b>white and numb</b> in the cold?',
    'Get <b>inside</b>. Take off <b>wet gloves, rings and boots</b>.',
    'Warm hands in <b>armpits</b>, then soak in <b>warm (not hot) water</b>.',
    { dont: 'Don\'t rub. No fire, radiator, hot water bottle, heat lamp or hot bath.' },
    { call: 'Skin hard and frozen, or blisters? Call emergency services or go to A&E / the ER.' },
    'Warm drink, <b>no alcohol</b>.'] },
  { id: 'ice', title: 'Fell through ice or into water', col: '#2f7fe0', src: 'American Red Cross · NHS (Hypothermia) · AHA / Red Cross', items: [
    { dont: 'Don\'t go in or onto the ice. Then there are two of you in.' },
    { call: 'Call emergency services.' },
    '<b>Reach or throw, don\'t go.</b> Reach with a branch, scarf or anything long.',
    'Or <b>throw</b> something that floats, tied to a rope.',
    'Once out: <b>inside</b>, wet clothes off, <b>wrap them up</b>. No hot bath.'] },
);
const SOURCES2 = {
  outdoor: [
    'NHS: Frostbite · Hypothermia · Snake bites · Lyme disease · Animal and human bites · Jellyfish and other sea creature stings · Dislocated shoulder · Black eye · Knocked-out tooth · Dehydration · Sprains and strains · Head injury and concussion. NHS 111 Wales: First aid (after an accident).',
    'British Red Cross: Broken bones and fractures · Don\'t stop at 999 · Bleeding heavily · Hypothermia · Head injury · Strains and sprains. American Red Cross: Would You Know What to Do? (water safety). AHA / American Red Cross: 2020 First Aid Guidelines.',
  ],
  home: [
    'NHS: Carbon monoxide poisoning · Panic disorder · Heart attack · Knocked-out tooth · Poisoning. NHS 111 Wales: First aid (electric shock). Great Ormond Street Hospital (NHS): Button batteries. AHA / American Red Cross: 2020 First Aid Guidelines. British Red Cross: Poisoning.',
  ],
  sitter: [
    'American Heart Association · NHS · British Red Cross: CPR. British Red Cross: Choking (adult and child) · Choking baby · Burns · Poisoning. American Red Cross: Infant choking. NHS: Burns and scalds · Poisoning. Great Ormond Street Hospital (NHS): Button batteries.',
  ],
};
