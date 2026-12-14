/* Pink Floyd · Roger Waters × David Gilmour
 * Script note: Fictionalized dialogue based on public interviews and reporting, not verbatim transcripts.
 * Setting: 2005 · London (Eve of Live 8 charity reunion rehearsals, after nearly two decades of cold war)
 * Fact-check date: 2026-12-13
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.floyd = {
  id: 'floyd',
  name: 'Pink Floyd',
  cn: '',
  setting: '2005 · London',
  sleeveColor: '#222b3a',
  labelColor: '#e8b44a',
  hook: 'Suing your old bandmates over an inflatable flying pig',
  timeline: [
    ['1979', 'The Wall becomes a massive hit, but keyboardist Rick Wright is pushed out'],
    ['1985', 'Roger Waters quits, assuming Pink Floyd is finished for good'],
    ['1986–87', 'Waters sues Gilmour and Mason over the Pink Floyd name and flying pig rights'],
    ['Jul 2005', 'The classic four-piece thaws the ice for a 23-minute Live 8 reunion set']
  ],
  premise: 'Early summer 2005. After two decades of lawsuits and icy silence through the press, the Live 8 organizers put Waters and Gilmour in the same car ahead of Hyde Park.',
  characters: {
    waters: { name: 'Roger Waters', role: 'Bass / Lyrics & Concept', avatar: 'waters' },
    gilmour: { name: 'David Gilmour', role: 'Guitar / Lead Vocals', avatar: 'gilmour' }
  },
  sides: {
    /* ============ Playing as Waters vs. Gilmour (High Difficulty) ============ */
    waters: {
      me: 'waters',
      opp: 'gilmour',
      blurb: 'Commanding, razor-sharp, fiercely protective of the concept—never concedes an inch easily.',
      difficulty: 5,
      guardStart: 63,
      softAt: 52,
      moods: [
        { max: 40, text: 'Gilmour lets out a quiet chuckle, his shoulders finally dropping' },
        { max: 62, text: 'Gilmour stays impeccably polite, saying as little as possible' },
        { max: 999, text: 'Gilmour folds his arms—the wall has gone straight back up' }
      ],
      stations: [
        {
          id: 'A1', title: 'In the Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside a car under grey London skies. David sits back in a plain black T-shirt, glancing at the thick sheaf of setlists in your hands.',
          prompt: 'Twenty years, Roger, and you still walk in with three pages of setlists and stage blocking. Old habits die hard—does everything still have to go through your script first?',
          fact: "In Pink Floyd's later years, Waters steered nearly every concept and lyric, while the laid-back, understated Gilmour hated being unilaterally bossed around.",
          options: [
            { tag: 'Put them away', text: "Force of habit—we've only got twenty minutes at Live 8 and I didn't want us scrambling. Don't worry, we'll hammer out the set together.",
              reply: "...Right. Together, then. Hearing you say that makes me think today's rehearsal might actually go smoothly.",
              d: { s: -4, b: 10, r: 4, g: -8 } },
            { tag: 'Jab his pace', text: "If I didn't write it down, we'd be waiting till next year for you to pick a guitar tone. Somebody's got to keep the wheels turning.",
              reply: "Funny—audiences seemed happy enough waiting twenty years for those guitar tones.",
              d: { s: 12, b: -6, r: 2, g: 8 } },
            { tag: 'Pig joke', text: "Relax, there's no inflatable pig in the margins this time. You won't have to bolt any extra bits onto it.",
              reply: "(Can't help a quick laugh) God, that really was childish. Fair play, you've got a good memory.",
              d: { s: 6, b: 7, r: 0, g: -5 } },
            { tag: 'Stick to timing', text: "Hyde Park only gives us twenty-three minutes. If we don't lock the running order now, we won't even make it through Comfortably Numb.",
              reply: "Fair enough. Let's run through the list, then.",
              d: { s: 2, b: -4, r: 12, g: 4 } }
          ],
          silence: { tag: 'Shut the folder', text: '(You snap the folder shut on your lap and let the dig pass.)',
            reply: 'Gilmour watches you for a beat, then turns to look out the rain-streaked window.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Pt. 1', depth: 'Core Clash · 1986 Lawsuit', timer: 30,
          scene: 'Halfway through dinner, a 1987 sleeve of A Momentary Lapse of Reason sits near the edge of the table. Gilmour sets down his wineglass and looks you dead in the eye.',
          prompt: "In '85 you walked out and declared Pink Floyd a spent force. Then Nick and I decided to keep making music, and you dragged us into the High Court over the name—even the bloody flying pig. Tell me honestly, Roger: what were you actually that angry about?",
          fact: 'When Waters quit in 1985, he assumed the band would fold. When Gilmour and drummer Nick Mason carried on as Pink Floyd, Waters sued them in 1986—a bitter battle that even covered rights to the iconic inflatable pig. Waters later publicly admitted the lawsuit was a mistake.',
          options: [
            { tag: 'Admit mistake', text: "I'll own it: suing you was a mistake. I couldn't stand watching the band go on without me—I saw red and wouldn't listen to anyone.",
              reply: "(Swirls his glass and exhales) Hearing you say that out loud took longer than the bloody lawsuit.",
              d: { s: -8, b: 12, r: 4, g: -11 } },
            { tag: 'Defend your work', text: "Dark Side, The Wall—those lyrics and concepts were mine! I left so it could end with dignity, not so you could sell out stadiums on my name.",
              reply: "Your name? Without my guitar and Rick's keyboards, Dark Side of the Moon is a book of spoken-word poetry!",
              d: { s: 14, b: -10, r: -2, g: 12 } },
            { tag: 'Cite settlement', text: "When I left, I thought the partnership was over, and my lawyers swore I'd win. We settled—I got The Wall, you got the name. Legally, it's been done for years.",
              reply: "Legally, sure. Didn't stop me wanting to smash a guitar every morning a lawyer's letter hit the doormat.",
              d: { s: 2, b: -2, r: 12, g: 3 } },
            { tag: 'Own your ego', text: "Pure arrogance, if I'm honest. I thought without me there was no Pink Floyd. Watching The Division Bell shift millions of copies cured me of that pretty quick.",
              reply: "...For what it's worth, I saw clips of your solo tour. The staging was genuinely impressive.",
              d: { s: -2, b: 10, r: 6, g: -8 } }
          ],
          silence: { tag: 'Sip your wine', text: '(You lift your wineglass, take a slow sip, and offer no defense.)',
            reply: 'Gilmour shakes his head. "Right. Still never one to give an inch on the past."',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Pt. 2', depth: 'Core Clash · Soul of the Band', timer: 30,
          scene: 'The main plates are cleared. Gilmour leans back in his chair and brings up the argument the two of you have fought in the press for twenty years.',
          prompt: "For years you've told every journalist who'll listen that without your words and concepts, Pink Floyd is an empty shell. Did it ever cross your mind that kicking Rick out and shutting everyone else down in the studio was what broke the four of us first?",
          fact: 'During The Wall sessions, clashes between Waters and keyboardist Rick Wright boiled over, forcing Wright out of the band; Gilmour brought him back in 1987. After Wright died in 2008, a full classic-lineup reunion became impossible.',
          options: [
            { tag: 'Apologize for Rick', text: "The Rick thing still sits heavy on me. I was under so much pressure I treated everyone like the enemy. Without your melodies and atmosphere, my lyrics couldn't carry Pink Floyd alone.",
              reply: "(Clears his throat softly) Rick would be glad to hear you say that. Let's do him proud at Live 8.",
              d: { s: -4, b: 12, r: 6, g: -10 } },
            { tag: 'Stand your ground', text: "I took charge because nobody else had a coherent vision for a whole album! If I hadn't played the villain and cracked the whip, The Wall never gets finished.",
              reply: "And that somehow gives you sole title to all the credit?",
              d: { s: 12, b: -9, r: 2, g: 11 } },
            { tag: 'Split credit', text: "Words and architecture were mine; the melody and space in the guitar were yours. We were built to drive each other mad—and somehow the puzzle only worked with both pieces.",
              reply: "...Well, I can't really argue with that.",
              d: { s: 2, b: 7, r: 10, g: -6 } },
            { tag: 'Call a truce', text: "The press loves pitting us against each other over who mattered more. I'll stop knocking your records in interviews if you stop painting me as a tyrant. Deal?",
              reply: "Deal. Honestly, I've been sick of talking about the eighties to journalists for years.",
              d: { s: 0, b: 6, r: 12, g: -5 } }
          ],
          silence: { tag: 'Fold napkin', text: '(You fold your napkin neatly onto the table and refuse the bait.)',
            reply: 'Gilmour lets out a long breath. "Fine. Enough of that for one night."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Abbey Road Corridor', depth: 'One-on-One', timer: 20,
          scene: {
            soft: 'During a break in rehearsals, the two of you catch some air in the corridor outside the London studio. Dinner thawed a lot of the old ice; Gilmour leans by the window, unusually relaxed.',
            hard: 'The corridor is quiet after rehearsal wraps. Dinner went badly, and Gilmour stands a few paces off by the window, waiting a long moment before speaking.'
          },
          prompt: {
            soft: 'Running through Wish You Were Here just now—when you hit those opening notes, I suddenly thought of the years Syd was still with us. Twenty years of fighting, Roger… do you still feel a tug when you remember the four of us crammed into that little studio?',
            hard: "We got through the set, and I won't deny it—the chemistry's still there. Twenty years on, has the bitterness toward me actually faded, or is it still sitting right there?"
          },
          fact: "Wish You Were Here was Pink Floyd's tribute to founding frontman Syd Barrett, who left due to mental illness. At Live 8 in 2005, Waters dedicated the performance of the song directly to Syd.",
          options: [
            { tag: 'Mention Syd', text: "How could it not? Singing Syd's verses just now, my throat nearly closed up. Getting to write songs like that together—hell, it was worth twenty years of rows.",
              reply: "(Looks down with a quiet smile) Yeah. For Syd—and for us—let's nail this show.",
              d: { s: -2, b: 12, r: 2, g: -12 } },
            { tag: 'Drop the grudge', text: "We're in our sixties, David. Who has the energy to nurse a grudge every day? I'm prickly and stubborn, sure, but I don't hate you.",
              reply: "Same here. You're a pain in the arse, Roger, but bloody hell, it still feels good onstage.",
              d: { s: 2, b: 11, r: 6, g: -10 } },
            { tag: 'Keep it musical', text: "We're never going to be best mates, and there's no point pretending. Keep making good records apart, stop slagging each other off in the papers—that's plenty.",
              reply: 'Agreed. Suits us both.',
              d: { s: 2, b: 4, r: 12, g: -3 } },
            { tag: 'Still hurts', text: "I'd be lying if I said it's all gone. Some wounds sit for twenty years—three songs in a rehearsal room won't wipe them clean.",
              reply: "(Gives a slow nod) Understood. Then let's get through the charity gig and wish each other well.",
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Watch the rain', text: '(You lean side by side against the sill, watching the London rain in silence.)',
            reply: 'Gilmour quietly hums two bars of Breathe, and the tension in the hallway eases.',
            d: { s: 0, b: 5, r: 0, g: -4 } }
        }
      ],
      oneWay: "You finally softened, for once—but the wall Gilmour has kept up for twenty years isn't coming down all the way yet.",
      oneWayThem: "Surprisingly, Gilmour was willing to try again. This time it's you who decides to leave Pink Floyd sealed inside that single Live 8 night."
    },

    /* ============ Playing as Gilmour vs. Waters ============ */
    gilmour: {
      me: 'gilmour',
      opp: 'waters',
      blurb: 'Calm, understated, lets the guitar do the talking—has zero patience for tantrums or being bossed around.',
      difficulty: 4,
      guardStart: 60,
      softAt: 52,
      moods: [
        { max: 42, text: 'Waters actually drops his guard, the faintest smile touching his mouth' },
        { max: 64, text: 'Waters knits his brow, drumming his fingers along the armrest' },
        { max: 999, text: "Waters's face goes dark—a full-scale lecture is brewing" }
      ],
      stations: [
        {
          id: 'A1', title: 'In the Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside the London car. Waters is already waiting with a rehearsal schedule clutched in his hand, his eyes snapping up the second you climb in.',
          prompt: 'David! You actually made it on time. I half expected you to stay sunbathing on that studio houseboat of yours until someone reminded you Hyde Park was on.',
          fact: 'David Gilmour owns the famous Astoria houseboat studio moored on the Thames, where much of late-era Pink Floyd and his solo work was recorded.',
          options: [
            { tag: 'Roll with it', text: "The boat is lovely, I'll grant you—but it's Live 8. Couldn't very well stand up Bob Geldof, or you. Good to see you, Roger.",
              reply: "(Huffs, though his expression softens) Good to see you too. Annoyingly, you haven't aged a day.",
              d: { s: -2, b: 10, r: 2, g: -8 } },
            { tag: 'Parry lightly', text: "Well, you haven't changed a bit—straight in with a jab. Relax, I brought my guitar, not my solicitor.",
              reply: "Bring who you like, just don't rewrite my basslines behind my back again.",
              d: { s: 10, b: -4, r: 4, g: 5 } },
            { tag: 'Invite him over', text: "The acoustics on the Astoria are great, actually—drop by sometime if you're free. Shall we look at the setlist?",
              reply: '...Right. Setlist first.',
              d: { s: 0, b: 6, r: 8, g: -4 } },
            { tag: 'Shut it down', text: "I'm here for a charity concert, Roger, not a critique of how I spend my afternoons.",
              reply: 'Fine. Strictly business, then. Saves us both the breath.',
              d: { s: 12, b: -8, r: 6, g: 10 } }
          ],
          silence: { tag: 'Nod quietly', text: '(You give a polite nod, lean back against the headrest, and shut your eyes.)',
            reply: 'Waters flips through the pages in his lap, and the car settles into silence.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Pt. 1', depth: 'Core Clash · Keeping the Name', timer: 30,
          scene: 'Halfway through dinner, Waters sets down his knife and fork, his voice dropping low and sharp as he goes straight for the root of the 1986 war.',
          prompt: "David, when I left, I couldn't have been clearer—I believed Pink Floyd had run its course. And then you went straight off with Nick, slapped our name on a new record, and booked stadiums. Why couldn't you just pick another name instead of cashing in on the one I built?",
          fact: 'After quitting in 1985, Waters felt Pink Floyd should dissolve, while Gilmour insisted the band belonged to all its members and went on to huge commercial success with A Momentary Lapse of Reason and The Division Bell.',
          options: [
            { tag: 'Defend the band', text: "Pink Floyd wasn't your private property, Roger! I joined in '68, and Nick and Rick were there from day one. You had every right to walk—no right to retire the other three of us.",
              reply: "I never tried to stop you playing music! I just couldn't stomach you putting that banner over songs that had lost all the bite!",
              d: { s: 12, b: -8, r: 6, g: 10 } },
            { tag: 'Validate his sting', text: "I get why it stung—you poured your best decade into that band, and seeing us carry on under the name must have felt brutal. We were just trying to save what we'd all built together.",
              reply: "(Runs a hand through his hair) ...All right. Looking at it from your side, I was pretty insufferable back then.",
              d: { s: -2, b: 11, r: 6, g: -10 } },
            { tag: 'Cite the numbers', text: "The lawsuit was settled years ago. Legally we had every right to the name, and a few million ticket-buyers seemed to agree. No sense litigating it over dessert.",
              reply: 'Always your favorite move—shutting me down with box office numbers and solicitors.',
              d: { s: 4, b: -6, r: 12, g: 6 } },
            { tag: 'Admit the spite', text: "Honestly? Half of it was wanting to keep playing. The other half was pure bloody-mindedness—proving we could survive without you. Looking back, we were both spoiling for a fight.",
              reply: '(Gives a wry laugh) Fair enough. Half my lawsuit was pure spite too.',
              d: { s: -4, b: 10, r: 4, g: -8 } }
          ],
          silence: { tag: 'Drink water', text: '(You raise your water glass, take a quiet sip, and hold his gaze.)',
            reply: 'Waters shakes his head. "When you go quiet like that, I know you\'re not budging an inch."',
            d: { s: 0, b: -3, r: 2, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Pt. 2', depth: 'Core Clash · Keeping the Freeze', timer: 30,
          scene: 'The plates are cleared. Waters leans forward over the table, a flash of frustration creeping into his voice.',
          prompt: "I've gone on record saying the lawsuit was wrong. Yet every time someone floats the idea of a reunion—even just a few songs onstage—you slam the door shut. Tell me, David: do you still refuse to forgive me, or are you just terrified I'll take the mic back?",
          fact: 'Before Live 8 in 2005, Waters put out several conciliatory feelers, while Gilmour kept his distance, convinced their personalities and working styles were fundamentally incompatible.',
          options: [
            { tag: 'Tell the truth', text: "I'm not afraid you'll steal the mic, Roger. I'm afraid of going back to 1983, when every day in the studio felt like trench warfare. I have a peaceful life now—I don't want to spend tours shouting.",
              reply: '...I get it. Those years wrung the life out of both of us.',
              d: { s: 0, b: 10, r: 8, g: -9 } },
            { tag: 'Call out jabs', text: "You apologize for the lawsuit in one breath and take snide shots at our later albums in the next. Extend an olive branch with a thorn hidden in it, and who'd step back into a studio with you?",
              reply: "I just said I didn't care for Lapse! What, I'm not even allowed an opinion on a record now?",
              d: { s: 12, b: -8, r: 4, g: 10 } },
            { tag: 'Point to tonight', text: "If I'd slammed the door shut, I wouldn't be sitting here rehearsing Live 8 with you. I don't hold grudges that long—as long as it's civil, I'm not precious about it.",
              reply: "(His shoulders visibly loosen) Right. Then at Hyde Park, I'll try to keep my hands off the steering wheel.",
              d: { s: -4, b: 12, r: 4, g: -11 } },
            { tag: 'Keep it one-off', text: "A full-time reunion wouldn't last a month—we're both far too stubborn. A one-off for something worth doing? Anytime.",
              reply: 'Fair. I appreciate the honesty.',
              d: { s: 2, b: 4, r: 12, g: -3 } }
          ],
          silence: { tag: 'Sigh quietly', text: '(You exhale softly, resting your fingertips on the edge of the table without answering.)',
            reply: 'Waters frowns. "Same old David—locking everything up behind the eyes."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Abbey Road Corridor', depth: 'One-on-One', timer: 20,
          scene: {
            soft: 'Between runs, the two of you stand in the corridor outside the studio with mugs of hot tea. Dinner loosened knots twenty years in the making; Waters leans against the wall, uncharacteristically still.',
            hard: 'The corridor feels chilly once rehearsal wraps. Dinner went sideways, and Waters stands by the window staring out at the rain before finally turning around.'
          },
          prompt: {
            soft: "Playing Comfortably Numb just now—when your solo kicked in, the whole last twenty years felt like a dream. Lawsuits aside, David… what the two of us made together back then, wasn't it unbeatable?",
            hard: "Rehearsal sounded bloody great, I'll give you that. Give me a straight answer, though: once Hyde Park's done tomorrow, do we go right back to pretending the other doesn't exist?"
          },
          fact: "On July 2, 2005, Pink Floyd's classic four-piece played a 23-minute Live 8 set in Hyde Park—one of rock history's most moving reunions. No tour followed, yet that night stayed with fans forever.",
          options: [
            { tag: 'Call it unbeatable', text: "Completely unbeatable. I've played that solo a hundred times since, and it only ever raises the hairs on my neck with your bass and your words underneath it.",
              reply: "(Grins like a kid) Bloody hell, getting a compliment out of you is rare. Let's tear the roof off tomorrow!",
              d: { s: 2, b: 12, r: 2, g: -12 } },
            { tag: 'Stay cordial', text: "We don't have to go back to the deep freeze. A text at Christmas, a cup of tea now and then—beats slagging each other off in the Sunday papers.",
              reply: 'Deal. I promise to keep your name out of my interviews.',
              d: { s: 0, b: 10, r: 8, g: -9 } },
            { tag: 'Savor tonight', text: "If we nail Live 8 tomorrow and give the fans—and ourselves—the goodbye we never had, I'm content. Whatever comes after, comes.",
              reply: 'Yeah. Let it be what it is.',
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Keep your peace', text: "We made magic on tape, Roger, no question. But offstage we've never been the same kind of people. After tomorrow, keeping our distance is probably best.",
              reply: '(Sets his mug down on the sill) Right. Wishing you all the best, David.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Offer him tea', text: '(You hold out the spare mug of hot tea in your hand and give a small nod.)',
            reply: 'Waters takes the mug with both hands. "Thanks, old mate."',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: "You wanted to let the thaw linger a little longer, but Waters hasn't quite set aside his pride or the old scars.",
      oneWayThem: 'Waters actually wanted to keep going, while you calmly chose to leave the reunion sealed in those twenty minutes at Live 8.'
    }
  },
  history: {
    reunion: 'In reality, they only shared the stage for 23 minutes at Live 8 in 2005. Somehow, you got Waters and Gilmour to bury the hatchet for real.',
    farewell: 'Leaving their finest moment onstage that night and walking away clean afterward may be the kindest ending these two rivals could ever hope for.',
    nitl: "Just like the real Pink Floyd, the two drifted right back apart after Live 8—cementing one of rock history's most stubborn standoffs.",
    split: 'Lawsuits, inflatable pigs, and jabs through the press—you recreated their decades-long cold war down to the last bitter detail.'
  }
};
