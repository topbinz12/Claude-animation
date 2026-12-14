// Card text. Every line is taken from a Stick Saves episode's checked description, or a page checked on 14 Dec 2026.
// Item types: plain string = step; {call: ''} = red call line; {dont: ''} = don't line; {note: ''} = small grey note.
const CARDS = [
  { id: 'cpr', title: 'Not breathing: CPR', col: '#e8352e', src: 'American Heart Association · NHS · British Red Cross', items: [
    { call: 'No answer and not breathing normally? Call emergency services and shout for an AED (defibrillator).' },
    'Push <b>hard and fast</b> in the middle of the chest: about <b>2 pushes a second</b>.',
    'AED arrives? <b>Turn it on.</b> It talks you through every step. Pads go on the bare chest, where the pictures show.',
    'When it says so, <b>stand clear</b>. Nobody touches them.',
    '<b>Keep pushing</b> until help takes over.'] },
  { id: 'choke', title: 'Choking (adult or child over 1)', col: '#f28c28', src: 'British Red Cross', items: [
    'Encourage them to <b>cough</b>.',
    'Up to <b>5 back blows</b>: bend them forwards and hit firmly between the shoulder blades with the heel of your hand.',
    'Up to <b>5 abdominal thrusts</b>: arms round their waist, pull <b>inwards and upwards</b> above the belly button.',
    { call: 'Still choking? Call emergency services. Repeat the back blows and thrusts until they can breathe or help arrives.' },
    'Becomes unresponsive? Lower them to the floor and <b>start CPR</b>.',
    { dont: 'No abdominal thrusts on a baby under 1.' }] },
  { id: 'baby', title: 'Choking baby (under 1)', col: '#d0508f', src: 'British Red Cross · American Red Cross', items: [
    'Lay baby <b>face down along your thigh</b>, head lower than their bottom. Support the head.',
    'Up to <b>5 firm back blows</b> between the shoulder blades.',
    'Still stuck? Turn baby face up. <b>Two fingers</b> in the middle of the chest, just below the nipple line: up to <b>5 sharp pushes</b>.',
    { call: 'Still choking? Call emergency services. Keep repeating back blows and chest pushes until help arrives.' },
    { dont: 'Never squeeze the tummy or hold them upside down. Don\'t sweep the mouth unless you can clearly see the object.' }] },
  { id: 'stroke', title: 'Stroke: think FAST', col: '#2f7fe0', src: 'NHS · American Stroke Association · British Red Cross', items: [
    '<b>F</b>ace: ask them to smile. Does one side droop?',
    '<b>A</b>rms: can they lift both arms and keep them up?',
    '<b>S</b>peech: is it slurred or muddled?',
    { call: 'Time: see any one of these? Call emergency services right away.' },
    'Note the <b>time it started</b>. Doctors will ask.',
    'Stay with them. <b>Nothing to eat or drink.</b> Stops responding and not breathing normally? Start CPR.'] },
  { id: 'heartattack', title: 'Heart attack', col: '#e8352e', src: 'NHS · British Red Cross · American Heart Association', items: [
    'Signs: <b>crushing chest pain</b>, maybe spreading to the arm, neck or jaw. Sweaty, short of breath.',
    { call: 'Call emergency services now, even if they say it\'s nothing.' },
    '<b>Sit them on the floor</b>, back supported, knees bent.',
    'Not allergic? Give <b>one adult aspirin (300 mg)</b> to chew slowly.',
    'Stay with them. Stops responding and not breathing normally? <b>Start CPR</b>.'] },
  { id: 'allergy', title: 'Severe allergic reaction', col: '#8a4fd6', src: 'NHS (Anaphylaxis)', items: [
    'Signs: <b>swelling</b> of the lips, mouth, throat or tongue; struggling to breathe; tight throat; blue, grey or pale skin; confused or faint.',
    'Use their <b>adrenaline auto-injector</b> (such as an EpiPen). Instructions are on the side.',
    { call: 'Call emergency services and say you think it\'s anaphylaxis.' },
    '<b>Lie them down</b>, legs raised. Struggling to breathe? Raise their shoulders or sit them up slowly.',
    'No better after <b>5 minutes</b>? Use a <b>2nd auto-injector</b>.',
    { dont: 'Don\'t let them stand or walk, even if they feel better.' }] },
  { id: 'bleed', title: 'Heavy bleeding', col: '#c4282a', src: 'British Red Cross', items: [
    '<b>Press hard on the wound</b> with whatever you have to stop or slow the blood.',
    { call: 'Call emergency services.' },
    '<b>Keep pressing</b> until help arrives.',
    'Something stuck in it? <b>Leave it in</b> and press around it.',
    'Pale, cold or dizzy? Keep pressing, lie them down and <b>raise their feet</b>.',
    { dont: 'Don\'t wash a wound that\'s bleeding heavily.' }] },
  { id: 'seizure', title: 'Seizure (fit)', col: '#6c3fc0', src: 'NHS · British Red Cross', items: [
    '<b>Don\'t hold them down.</b> Move hard things away and <b>cushion their head</b>.',
    '<b>Nothing in their mouth:</b> not a spoon, not a drink, not your fingers.',
    '<b>Time it.</b>',
    { call: 'Call if it lasts over 5 minutes (and you don\'t know how long theirs usually last), it\'s their first one, they\'re hurt, don\'t wake up properly, or struggle to breathe after.' },
    'Shaking stops? Put them <b>on their side</b> and stay with them, talking calmly. No food or drink until fully recovered.'] },
  { id: 'burn', title: 'Burns', col: '#f28c28', src: 'NHS · British Red Cross · American Red Cross', items: [
    'Clothes on fire? <b>Stop, drop and roll.</b> Don\'t run.',
    'Cool it under <b>cool running water for 20 minutes</b>. Start now (it still helps up to 3 hours later).',
    'Take off clothing or jewellery near the burn, <b>never anything stuck to it</b>.',
    'Lay <b>cling film</b> over it (don\'t wrap it round).',
    { dont: 'No butter, oils or creams.' },
    { call: 'Big or deep burn, a burn on the face, or a child burned? Call emergency services and keep cooling.' }] },
  { id: 'asthma', title: 'Asthma attack', col: '#2f7fe0', src: 'NHS (Asthma: how to treat an asthma attack)', items: [
    'Stay calm. <b>Sit them up straight.</b> Don\'t lie them down.',
    'Blue reliever inhaler: <b>1 puff every 30 to 60 seconds</b>, up to <b>10 puffs</b>. Use a spacer if they have one.',
    { call: 'Call emergency services if they get worse, aren\'t better after 10 puffs, or have no inhaler.' },
    'Help not there after 10 minutes? Repeat the puffs, up to 10 again.',
    'Even if they recover, see a doctor within 2 days.',
    { note: 'Uses an AIR or MART inhaler, or has an asthma action plan? Follow that plan.' }] },
  { id: 'faint', title: 'Fainting', col: '#20a39a', src: 'NHS (Fainting)', items: [
    'Stay calm. Most people <b>wake up within 30 seconds</b>.',
    'Gently shake their shoulders and ask loudly if they\'re OK.',
    'No response? Shout for help. Tilt the head back, lift the chin and <b>check breathing</b> for 10 seconds.',
    'Breathing normally? Lay them on their back and <b>raise their legs</b>. (Pregnant? On their side.)',
    { call: 'Call if not breathing, can\'t be woken within 1 minute, chest pain or a racing heartbeat, seriously hurt, a seizure, or fainted while exercising or lying down.' },
    'Anyone who faints should see a doctor afterwards.'] },
  { id: 'head', title: 'Head injury', col: '#8a4fd6', src: 'NHS · British Red Cross', items: [
    '<b>Sit them down</b> to rest. Sport? They don\'t go back until a medical professional checks them.',
    'Something cold wrapped in a tea towel, up to <b>20 minutes</b>. Never ice straight on the skin.',
    { call: 'Call if very sleepy, sick, confused, knocked out, a fit, clear fluid or blood from the ears or nose, new numbness or weakness, or trouble seeing, speaking or walking.' },
    'They <b>can sleep</b> if tired. An adult stays with them for the <b>first 24 hours</b>.'] },
  { id: 'hypo', title: 'Low blood sugar (diabetes)', col: '#3fa35b', src: 'British Red Cross · NHS', items: [
    'Sweaty, shaky, confused or drowsy, and they have diabetes? It could be a <b>hypo</b>.',
    'Sit them down. Give <b>something sugary</b>: fruit juice, a non-diet fizzy drink, sweets, or their glucose tablets.',
    'Better? Follow with something longer-lasting, like a <b>sandwich or biscuits</b>.',
    { call: 'Not improving? Call emergency services.' },
    { dont: 'Diet drinks won\'t help. Unresponsive? No food or drink: recovery position, and call.' }] },
  { id: 'poison', title: 'Swallowed poison', col: '#f28c28', src: 'British Red Cross · NHS', items: [
    { dont: 'Don\'t make them sick. Don\'t give food or drink.' },
    'Find the packet: <b>what, when, and how much?</b>',
    { call: 'Call emergency services, even if they seem fine.' },
    'Keep checking them. Unconscious but breathing: <b>recovery position</b>. Not breathing: <b>CPR</b>.',
    'Take the packet with you. Store pods and cleaners <b>up high, ideally locked</b>.'] },
  { id: 'eye', title: 'Chemical in the eye', col: '#2f7fe0', src: 'NHS (Eye injuries)', items: [
    '<b>Rinse with clean water straight away</b> (not hot): a tap, shower or bottled water.',
    'Hold the eye open and let water run gently over it for <b>at least 20 minutes</b>.',
    { dont: 'Don\'t touch or rub the eye.' },
    { call: 'Strong chemical like bleach or oven cleaner? Call emergency services or go to A&E / the ER, rinsing as you wait. Don\'t drive yourself.' },
    'Take the bottle with you: the label helps doctors.'] },
  { id: 'cold', title: 'Hypothermia', col: '#3d8fd1', src: 'NHS · British Red Cross', items: [
    'Signs: <b>shivering</b>, pale cold skin, confusion, slurred speech, slow breathing, very tired.',
    'Get them <b>inside</b> or sheltered. Take off wet clothes. Wrap them in a <b>blanket</b> and cover their head.',
    { call: 'Call emergency services.' },
    { dont: 'No hot bath, hot water bottle or heat lamp. Don\'t rub their arms, legs, hands or feet.' },
    'Fully awake? A <b>warm drink</b> (not alcohol) and something sugary. Stay with them.'] },
  { id: 'sprain', title: 'Sprained ankle', col: '#3fa35b', src: 'NHS · British Red Cross', items: [
    'Stop and <b>rest it</b>.',
    '<b>Ice</b> (or frozen veg) wrapped in a tea towel, <b>no more than 10 minutes</b> at a time.',
    'Wrap a bandage round it: <b>snug, not tight</b>. Keep it <b>raised</b> on a pillow.',
    { dont: 'For the first couple of days: no heat, no massage, no alcohol.' },
    { call: 'Heard a crack, it looks bent, or it\'s numb or tingling? Call or go to A&E / the ER. Can\'t put weight on it? Get it checked.' }] },
];
const SOURCES = [
  'NHS: What to do if someone has a seizure (fit) · Stroke symptoms · Heart attack · Anaphylaxis · Asthma: how to treat an asthma attack · Fainting · Head injury and concussion · Low blood sugar (hypoglycaemia) · Poisoning · Eye injuries · Burns and scalds · Hypothermia · Sprains and strains · CPR',
  'British Red Cross: Choking (adult and child) · Choking baby · Bleeding heavily · Seizures · Stroke · Heart attack · Diabetic emergency · Poisoning · Burns · Hypothermia · Head injury · Strains and sprains · CPR',
  'American Heart Association: CPR and AED · Warning signs of a heart attack. American Stroke Association: Stroke warning signs. American Red Cross: Infant choking · Stop, drop and roll.',
];
