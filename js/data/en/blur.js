/* Blur · Damon Albarn × Graham Coxon
 * Script note: Fictionalized dialogue based on public interviews and accounts.
 * Setting: 2008 · London (after the 2002 "Think Tank" split, before the 2009 Hyde Park reunion)
 * Fact-checked: 2026-12-13
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.blur = {
  id: 'blur',
  name: 'Blur',
  cn: '',
  setting: '2008 · London',
  sleeveColor: '#2d7a6e',
  labelColor: '#e8b44a',
  hook: 'Best mates since twelve, undone by Think Tank',
  timeline: [
    ['1980', '12-year-old Damon and Graham meet at school in Colchester'],
    ['1995', 'The Battle of Britpop: Blur go head-to-head with Oasis'],
    ['2002', 'During Think Tank sessions, Graham gets sober and is told he is out of the band'],
    ['2008', 'Damon casually tells the press "Blur are over"; Graham fumes back on a fan forum'],
    ['2009', 'The pair bury the hatchet over lunch, reuniting that summer before tens of thousands at Hyde Park']
  ],
  premise: 'Late 2008. Fresh off another flare-up over a newspaper quote claiming "Blur are over," the producers put these two childhood friends—mates since twelve, barely speaking for six years—into the back of the same London car.',
  characters: {
    damon: { name: 'Damon Albarn', role: 'Vocals / Keyboards', avatar: 'damon' },
    graham: { name: 'Graham Coxon', role: 'Guitar', avatar: 'graham' }
  },
  sides: {
    /* ============ You play Damon, opposite Graham ============ */
    damon: {
      me: 'damon',
      opp: 'graham',
      blurb: 'Restless, overflowing with ideas, always charging ahead—and too often forgetting to check on his oldest mate.',
      difficulty: 3,
      guardStart: 56,
      softAt: 50,
      moods: [
        { max: 40, text: 'Graham nudges up his black-rimmed glasses with a shy half-smile' },
        { max: 62, text: 'Graham picks at his jumper cuff, avoiding your eyes' },
        { max: 999, text: 'Graham shrinks into the corner, clearly done talking' }
      ],
      stations: [
        {
          id: 'A1', title: 'Backseat Reunion', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside a tour van in West London. You just rushed over from the Gorillaz studio. Graham sits tucked in the back behind thick black frames, eyeing the animation sketches on your phone.',
          prompt: 'What, done with the cartoon band? Amazing the big man actually found time to share a car with a real person today.',
          fact: 'From 2001 onward, Damon Albarn poured huge energy into his virtual band Gorillaz to massive acclaim, leaving the introverted Graham feeling increasingly sidelined in Blur.',
          options: [
            { tag: 'Disarm with charm', text: "Give it a rest, yeah? No cartoon character can pull off that guitar fuzz like you do. How's the painting and the record going?",
              reply: "...Not bad. Still know how to sweet-talk your way out of anything, don't you?",
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Tease him back', text: "At least the cartoons don't show up late to rehearsal—or slag me off on forums under an alias.",
              reply: "(ears turning red) You drove me to that!",
              d: { s: 10, b: 2, r: 0, g: 2 } },
            { tag: 'Explain earnestly', text: "Gorillaz was just another outlet, mate. I never meant it to replace Blur. Today I just want to actually talk to you.",
              reply: "Right... alright then. Let's talk.",
              d: { s: 0, b: 4, r: 10, g: -4 } },
            { tag: 'Snap right back', text: "Bit bitter, isn't it? Am I supposed to sit around on pause waiting for you to be in a good mood?",
              reply: "(turns toward the window) ...Yeah, always Mr. Effortless, aren't you.",
              d: { s: 12, b: -8, r: -2, g: 10 } }
          ],
          silence: { tag: 'Pocket your phone', text: '(switches off the screen and slips the phone into a pocket, saying nothing)',
            reply: 'Graham adjusts his glasses. The silence in the van grows thick.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Pt. 1', depth: 'Core Conflict · 2002 Exit', timer: 30,
          scene: 'On the edge of the dinner table sits a copy of 2003\'s Think Tank. Across the entire record, Graham\'s guitar appears on only one track—the closer, "Battery in Your Leg".',
          prompt: 'Back in 2002, when you were recording Think Tank, I was fighting to get sober and lying awake all night with anxiety. And you couldn\'t even show your face—you had the manager call and tell me my services were "no longer required." Damon, we\'ve known each other since we were twelve. You couldn\'t even tell me to my face?',
          fact: 'During the 2002 Think Tank sessions, Graham—newly sober and struggling with severe anxiety—stopped communicating with the band altogether. Management eventually called to say he was no longer needed, leaving only one of his tracks, "Battery in Your Leg," on the three-piece album.',
          options: [
            { tag: 'Own the cowardice', text: "After the manager made that call, I sat on my sofa for two hours too scared to look at my phone. It was cowardly. I didn't know how to face you sober and hurting, so I hid. I'm sorry, Graham.",
              reply: "(fiddles with a coaster before speaking) ...I was a mess back then too. Hearing you actually say that... it takes a weight off.",
              d: { s: -8, b: 12, r: 4, g: -12 } },
            { tag: 'Explain the deadlock', text: "You barely spoke a word in the studio, the whole record was stuck in mud, and everyone was cracking up. Passing it through management was awful, yeah, but I genuinely didn't know how else to reach you.",
              reply: "So the three of you huddled up and decided cutting me loose was easiest, right?",
              d: { s: 4, b: -2, r: 10, g: 4 } },
            { tag: 'Push blame back', text: "Nobody could get through to you while you were getting sober—you wouldn't even walk into the studio. You can't pin the whole thing on me.",
              reply: "I never said I was blameless! What kills me is ending twenty-odd years of friendship with a phone call from a manager!",
              d: { s: 12, b: -10, r: -4, g: 12 } },
            { tag: 'Mention the track', text: 'I kept your guitar on "Battery in Your Leg" as the final track because I never wanted to erase you. Still, I owed you a proper apology for how it went down.',
              reply: "...I've listened to that song on my own more than a few times. Alright. What's done is done.",
              d: { s: -2, b: 11, r: 2, g: -9 } }
          ],
          silence: { tag: 'Stare at plate', text: '(stares down at your plate, fingers drumming unconsciously on the table edge)',
            reply: 'Graham lets out a bitter little laugh. "See? Guilt kicks in and you vanish."',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Pt. 2', depth: 'Core Conflict · Press Row', timer: 30,
          scene: 'Dessert arrives. Graham adjusts his glasses and brings up the recent headline that had the two of you sniping at each other from afar.',
          prompt: 'And just recently—telling some foreign paper out of nowhere that "Blur are over," so I have to find out on the internet! You do this every time: tell reporters the door\'s always open, then turn around and announce the breakup on everyone\'s behalf.',
          fact: 'In late 2008, Damon casually told an overseas interviewer that Blur were over. Reading it in the press, Graham vented on a fan forum under the handle "tweed0" about Damon speaking for the band without asking.',
          options: [
            { tag: 'Admit big mouth', text: "My mouth ran ahead of my brain. A journalist tossed out a question and I blurted it out without thinking. From now on, I won't say a word about the band without checking with you first.",
              reply: "...Fair enough. Just stop making me read the papers to find out what my own band is doing.",
              d: { s: -4, b: 11, r: 6, g: -10 } },
            { tag: 'Call out forum', text: "I shouldn't have run my mouth, sure—but you went straight onto a fan forum to take potshots instead of picking up the phone and asking me?",
              reply: "Would you have answered? Your phone's permanently roaming somewhere on the other side of the planet!",
              d: { s: 10, b: -6, r: 2, g: 8 } },
            { tag: 'Mean it genuinely', text: "I meant it when I said you're always welcome back. Years went by with nothing, so I figured you were done with me and just said it off the cuff.",
              reply: "(adjusts his frames, mouth softening) ...Next time you're wondering, why not just ask me to lunch?",
              d: { s: 0, b: 10, r: 4, g: -9 } },
            { tag: 'Blame the press', text: "Reporters twist everything for a clickbait headline—that wasn't what I meant at all. After all these years, are we really fighting over a tabloid quote?",
              reply: "It's not about the reporter. It's that you always decide things for everyone else.",
              d: { s: 4, b: -4, r: 10, g: 5 } }
          ],
          silence: { tag: 'Sip your water', text: '(takes a sip of water without offering an excuse)',
            reply: 'Graham sighs. "Right. Forget it."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Notting Hill Booth', depth: 'Heart-to-Heart', timer: 20,
          scene: {
            soft: 'After dinner, you slip into a corner booth at a quiet Notting Hill pub. Sharing a pint this close after six years feels strangely natural.',
            hard: 'You duck into a roadside pub out of the rain; the corner booth feels cramped. The tension from dinner still hangs in the air as Graham stares at his beer mat before finally speaking.'
          },
          prompt: {
            soft: 'Funny, isn\'t it? Two twelve-year-olds meeting in a Colchester playground—who\'d have thought we\'d end up like this? Forget the records and the press for a second, Damon. Do you still think of me as your best mate?',
            hard: 'Six years of barely speaking. Tonight\'s rare enough—just give it to me straight. Do you still count me as an old friend, or not?'
          },
          fact: 'Lifelong friends since meeting at twelve in Colchester, Damon later admitted the biggest driving force behind Blur\'s 2009 reunion was mending the deep rift between him and Graham.',
          options: [
            { tag: 'Always have been', text: "Always have. Six years playing with the sharpest musicians on earth, and looking back, nobody gets me like the kid I met at twelve.",
              reply: "(smiles shyly, clinking his glass against yours) ...Same here, mate.",
              d: { s: 0, b: 12, r: 2, g: -12 } },
            { tag: 'Book a lunch', text: "Let's not just say it on camera. Next week, quiet pub lunch—no band talk, just the kids and your painting.",
              reply: "Deal. Your shout this time—consider it an apology.",
              d: { s: 2, b: 12, r: 6, g: -10 } },
            { tag: 'Rebuild slowly', text: "The scar's there—we can't pretend six years didn't happen. But I want to patch it up bit by bit, no rush.",
              reply: "Yeah... no rush. Let's take it slow.",
              d: { s: 0, b: 6, r: 12, g: -5 } },
            { tag: 'People grow apart', text: "Honestly, people grow up and move in different circles. You can't go back to being twelve. Best we just wish each other well.",
              reply: "(nods, nudging his glasses) ...Got it. Take care, Damon.",
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Clink glasses', text: '(raises your pint and gently taps his glass with a quiet smile)',
            reply: 'Graham pauses, then smiles and clinks back. "Same old Damon."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You tried to pull your oldest mate back in, though Graham\'s guard isn\'t quite down yet. Thankfully, in real life, they met for lunch in 2009 and buried the hatchet for good.',
      oneWayThem: 'Graham\'s ready to stand shoulder to shoulder again, while you decided to keep moving forward on your own.'
    },

    /* ============ You play Graham, opposite Damon ============ */
    graham: {
      me: 'graham',
      opp: 'damon',
      blurb: 'Sensitive, guarded, hiding his heart behind walls of guitar noise—and terrified of being left behind by the people he loves most.',
      difficulty: 3,
      guardStart: 54,
      softAt: 50,
      moods: [
        { max: 40, text: 'Damon flashes a wide, twenty-year-old grin, eyes shining' },
        { max: 62, text: 'Damon rubs his chin, hard to read' },
        { max: 999, text: 'Damon leans back in his seat, clearly losing patience' }
      ],
      stations: [
        {
          id: 'A1', title: 'Backseat Reunion', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside the London van. Damon hops in and immediately hands you a hot Americano, acting as if six years of radio silence never happened.',
          prompt: 'Graham! Long time no see—you look loads better than a few years back. Getting sober really cleared the fog, huh?',
          fact: 'After getting sober in 2002, Graham gradually pulled out of severe anxiety and won strong acclaim for his solo albums.',
          options: [
            { tag: 'Roll with it', text: "Yeah, it's nice waking up without a splitting headache, at least. You haven't aged a day—still burning energy all over the globe?",
              reply: "(laughs) Ha, knew you'd still go easy on me.",
              d: { s: -2, b: 10, r: 2, g: -8 } },
            { tag: 'Bite back', text: "Oh yeah, getting sober clears your head right up. Makes you see everything crystal clear—including how I got booted from the band.",
              reply: "(smile freezes) ...Three minutes in the car and we're starting like this?",
              d: { s: 12, b: -8, r: 2, g: 9 } },
            { tag: 'Poke fun', text: "Never mind me—word is you're busy writing for cartoon characters. Still remember what a real guitar looks like?",
              reply: "Ha, as if I could forget. My amp's still waiting on you.",
              d: { s: 6, b: 6, r: 0, g: -5 } },
            { tag: 'Cut to chase', text: "Cheers. Small talk's done—what are we actually here to talk about today?",
              reply: "Fair enough. Straight to the point, then.",
              d: { s: 2, b: -4, r: 10, g: 4 } }
          ],
          silence: { tag: 'Take the coffee', text: '(cups the hot coffee in both hands, looking down without a word)',
            reply: 'Damon rubs his hands together, dialing back the forced cheer.',
            d: { s: 0, b: -2, r: 0, g: 2 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Pt. 1', depth: 'Core Conflict · 2002 Radio Silence', timer: 30,
          scene: 'Halfway through dinner, Damon sets down his fork and brings up the 2002 Think Tank impasse himself.',
          prompt: 'Graham, sending the manager to tell you you were out—I admit I handled that terribly. But be honest: in the studio back then you wouldn\'t say a word, wouldn\'t let anyone near you. Part of you already wanted out of Blur, didn\'t it?',
          fact: 'During Think Tank, Damon was pivoting toward electronics and experimental grooves while Graham craved raw guitar noise; combined with the strain of getting sober, communication between them flatlined.',
          options: [
            { tag: 'Share the truth', text: "I didn't want out of Blur—I felt like there was no room left for me in it. You were all in on electronics and Gorillaz, and I felt like spare furniture.",
              reply: "(stares, caught off guard) ...I never thought of you as spare. Without your guitar, Blur isn't Blur.",
              d: { s: 0, b: 12, r: 6, g: -11 } },
            { tag: 'Push back hard', text: 'If I wanted out, would I have dragged myself in to record "Battery in Your Leg"? You and the other two froze me out, then blamed me for not fitting in!',
              reply: "I didn't freeze you out! You were the one who locked the door!",
              d: { s: 14, b: -10, r: -2, g: 12 } },
            { tag: 'Share the blame', text: "I was in a rough place, freshly sober and raw as a nerve. I clammed up, you backed off, and between the two of us we wrecked it.",
              reply: "...Yeah. Both of us were running away those two years.",
              d: { s: 2, b: 8, r: 10, g: -8 } },
            { tag: 'Own your part', text: "My temper was rotten back then and I stalled the whole record. I let everyone down.",
              reply: "Don't take it all on yourself—half of that mess was mine.",
              d: { s: -8, b: 11, r: -2, g: -9 } }
          ],
          silence: { tag: 'Adjust glasses', text: '(looks down and nudges your glasses up, saying nothing)',
            reply: 'Damon exhales. "Still the same—the more hurt you are, the quieter you get."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Pt. 2', depth: 'Core Conflict · Forum Spat', timer: 30,
          scene: 'The mains are cleared. Damon shakes his head with a wry grin and brings up your anonymous fan-forum rant.',
          prompt: 'Alright, telling the papers "Blur are over" was stupid of me. But going straight onto a fan forum to slag me off while half the country took screenshots? Couldn\'t you have just texted me to tell me off?',
          fact: 'In late 2008, Graham posted on a Blur fan forum under the username "tweed0" to voice his frustration at Damon unilaterally declaring the band finished, sparking fierce fan chatter.',
          options: [
            { tag: 'Own the rant', text: "I regretted posting it straightaway—felt like a schoolkid. Reading that quote just made my blood boil, and I figured you wouldn't pick up anyway.",
              reply: "(bursts out laughing) Alright, since you picked the most obvious username on earth, we'll call it even.",
              d: { s: -4, b: 11, r: 4, g: -9 } },
            { tag: 'Stand your ground', text: "You made the call for me in a national paper first! If you won't ask me in private, why should I come to you in private?",
              reply: "Fine, fine—tit for tat. Let's call a truce on that one.",
              d: { s: 12, b: -8, r: 4, g: 9 } },
            { tag: 'Call directly next', text: "Let's quit talking through newspapers and message boards. Still got the same number? Next time I'll ring and chew you out directly.",
              reply: "Same number! Ring anytime—I swear I'll pick up.",
              d: { s: 4, b: 8, r: 10, g: -7 } },
            { tag: 'Tease right back', text: "Learned it from you, mate—you love holding court with the press, so I had to find somewhere to get a word in.",
              reply: "Touché. Guess I asked for that.",
              d: { s: 8, b: 0, r: 2, g: 2 } }
          ],
          silence: { tag: 'Sip your tea', text: '(takes a quiet sip of hot tea without defending yourself)',
            reply: 'Damon looks at you and smiles. "Alright—consider the post deleted."',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'B1', title: 'Notting Hill Booth', depth: 'Heart-to-Heart', timer: 20,
          scene: {
            soft: 'After dinner, you settle into a Notting Hill pub booth. Six years since you last hung out this easily; Damon rests his chin in his hand, looking at you with that familiar spark.',
            hard: 'Light rain taps the window as you sit across from each other in a pub booth. Dinner left things stiff; Damon sets down his half-finished pint and looks you squarely in the eye.'
          },
          prompt: {
            soft: 'Graham, truth is, I\'ve felt like something\'s been missing for six years. Those two mates who met on a Colchester playground at twelve—can we find our way back to that?',
            hard: 'Six years, and we\'ve finally aired it out. Just give me an honest answer: after tonight, are we mates again, or do we walk away?'
          },
          fact: 'In summer 2009, Blur played triumphant reunion shows at Hyde Park and Glastonbury, moving fans to tears as Damon and Graham embraced onstage.',
          options: [
            { tag: 'Never really broke', text: "Truth is, it never really broke. Every time one of your new tunes comes on the radio, I still stop and listen till the end. Let's grab lunch soon.",
              reply: "(grins like a kid) You're on! Next week!",
              d: { s: 0, b: 12, r: 2, g: -12 } },
            { tag: 'Bring a guitar', text: "Course we can. Next time, don't just talk about the old days—bring a guitar. I've got a few riffs kicking around.",
              reply: "(eyes lighting up) Say when. I'm free whenever.",
              d: { s: 4, b: 12, r: 4, g: -11 } },
            { tag: 'Keep it easy', text: "We can be mates again, just without living in each other's pockets till we suffocate. Cup of tea, a proper chat—that's plenty.",
              reply: "Got it. Whatever feels easy.",
              d: { s: 2, b: 6, r: 12, g: -5 } },
            { tag: 'Go separate ways', text: "Clearing the air tonight is enough for me. I've settled into making music on my own—best not to stir it all back up.",
              reply: "(nods gently) ...Alright. As long as you're happy, mate.",
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Tap glasses gently', text: '(lifts your pint to tap his glass with a shy smile)',
            reply: 'Damon beams. "Say no more, old mate."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You finally took a step forward, while Damon is still processing tonight\'s conversation. In real life, they ended up hugging onstage before tens of thousands at Hyde Park.',
      oneWayThem: 'Damon\'s ready to get back together, while you chose to protect your quiet solo life for now.'
    }
  },
  history: {
    reunion: 'Summer 2009 arrives early at Hyde Park—two childhood mates since twelve finally back on the same stage.',
    farewell: 'Even without an instant reunion, untangling six years of hurt over a proper lunch does most of the healing.',
    nitl: 'Just like that late-2008 forum flare-up—though thankfully, in real life, Blur patched things up on a London street just months later.',
    split: 'From Think Tank to a bolted door—easily the timeline Britpop fans lose the most sleep over.'
  }
};
