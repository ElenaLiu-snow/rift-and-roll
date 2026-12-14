/* Led Zeppelin · Jimmy Page × Robert Plant
 * Script note: Fictionalized dialogue based on public reporting, not a verbatim transcript.
 * Setting: 2014 · London (After the 2007 O2 reunion show, Plant repeatedly turned down a full reunion tour)
 * Fact-check date: 2026-12-12
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.zeppelin = {
  id: 'zeppelin',
  name: 'Led Zeppelin',
  cn: '',
  setting: '2014 · London',
  sleeveColor: '#5b4a3a',
  labelColor: '#e8b44a',
  hook: '"I\'m not a jukebox"',
  timeline: [
    ['1980', 'Drummer John Bonham passes away; the band officially disbands'],
    ['1994', 'Page & Plant release "No Quarter" — without bassist John Paul Jones'],
    ['2007', 'One-off reunion at London\'s O2 Arena; 20 million fans try for tickets'],
    ['2008', 'Page and JPJ audition other singers, but eventually pull the plug'],
    ['2014', 'Plant tells Rolling Stone: "I\'m not part of a jukebox"']
  ],
  premise: 'One night at the O2 Arena in 2007 shook the world, yet seven years on, the tour still hasn\'t happened. In 2014, the producers put Page—still waiting on an answer—and Plant—already miles down another road—into the same car.',
  characters: {
    page: { name: 'Jimmy Page', role: 'Guitar / Producer', avatar: 'page' },
    plant: { name: 'Robert Plant', role: 'Lead Vocals', avatar: 'plant' }
  },
  sides: {
    /* ============ Play as Page, facing Plant (Hard) ============ */
    page: {
      me: 'page',
      opp: 'plant',
      blurb: 'Obsessive, nostalgic, fiercely protective of the legacy—still hoping for one more run.',
      difficulty: 5,
      guardStart: 64,
      softAt: 52,
      moods: [
        { max: 40, text: 'Plant cracks a smile, his eyes lighting up at the mention of music' },
        { max: 62, text: 'Plant smiles politely, keeping a careful distance' },
        { max: 999, text: 'Plant leans toward the window, closing the door with effortless charm' }
      ],
      stations: [
        {
          id: 'A1', title: 'Reunion Ride', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside a touring van on the outskirts of London. You\'ve brought along a deluxe proof book for the Led Zeppelin remasters. Fresh off a folk tour, Plant glances down at the brick of a book in your lap.',
          prompt: 'Jimmy, why on earth are you hauling Zeppelin master proofs around with you? We\'re supposed to be having a chat today, not an archive committee meeting.',
          fact: 'Around 2014, Jimmy Page poured huge energy into overseeing the remastering of Led Zeppelin\'s entire catalogue, while Robert Plant was busy with folk, Americana, and genre-crossing solo projects—two men living at completely different tempos.',
          options: [
            { tag: 'Play it casual', text: 'I spent two years wrestling with these masters, so I brought the new mixes along for you to hear. If you\'re not bothered, I\'ll put it away.',
              reply: 'It\'s not that I\'m not bothered, Jimmy. It just feels like you\'ve spent the last decade living inside those old tape boxes.',
              d: { s: -2, b: 6, r: 4, g: -4 } },
            { tag: 'Call him out', text: 'Somebody has to look after what we built, Robert. You\'re out gallivanting round the globe with new bands—practically forgot where you came from.',
              reply: '(Gives a polite little laugh) I haven\'t forgotten. I just don\'t fancy living in a museum seven days a week.',
              d: { s: 12, b: -6, r: 2, g: 8 } },
            { tag: 'Tease his folk', text: 'Fair enough—let\'s talk about your new record, then. Word has it you\'re completely hooked on country-folk these days?',
              reply: 'Haha, don\'t knock folk, mate. Writing something fresh beats belting out the same forty-year-old numbers every night.',
              d: { s: 4, b: 8, r: 0, g: -6 } },
            { tag: 'Push the paperwork', text: 'The remasters lock next month. There are a few clearance signatures needed—figured we could sort them while we\'re sitting here.',
              reply: '...Right. Just have management email the forms over later.',
              d: { s: 0, b: -6, r: 12, g: 5 } }
          ],
          silence: { tag: 'Shut the book', text: '(Slowly close the proof book and rest it on your lap without a word)',
            reply: 'Plant looks out at the trees rolling past and lets out a quiet sigh.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Pt. 1', depth: 'Core Clash · Post-2007', timer: 30,
          scene: 'Over dinner, a screen plays live footage of "Kashmir" from the 2007 O2 Arena show. Twenty thousand people are losing their minds, and the four guys onstage look untouchable.',
          prompt: 'That night was brilliant—I\'ve never said it wasn\'t. But the second we walked offstage, every promoter in the world swarmed in waving nine-figure world-tour offers. Jimmy, did you really want me spending the rest of my life as a human jukebox?',
          fact: 'In December 2007, Led Zeppelin reunited at London\'s O2 with Jason Bonham on drums for a one-off tribute, drawing 20 million ticket requests worldwide. Page and JPJ wanted to tour on the back of it, but Plant flatly refused, famously telling Rolling Stone in 2014: "I\'m not part of a jukebox."',
          options: [
            { tag: 'Defend the tour', text: 'That wasn\'t a jukebox! You felt it at the O2—with Jason on the kit, the lightning was still there. Millions of young fans never saw us live. How is one proper tour selling out?',
              reply: 'One tour? You know better than anyone—once you sign onto a stadium juggernaut like that, it\'s endless extra dates and bean-counters until there\'s nothing left.',
              d: { s: 8, b: -4, r: 6, g: 6 } },
            { tag: 'Get his fear', text: 'I get that you didn\'t want to be chained to the old name or sing "Stairway to Heaven" every night. What stung was that after the O2, you didn\'t even talk it through—you just bolted the door.',
              reply: '...Alright, maybe I bolted pretty fast. I knew if I sat down at a table with you and the managers, I\'d end up getting talked back into it.',
              d: { s: 0, b: 10, r: 6, g: -8 } },
            { tag: 'Call him selfish', text: 'You didn\'t want to be a jukebox, fine—did you spare a thought for me and JPJ? You walked off to do your new side projects and left us hanging around in limbo for months.',
              reply: '(Expression cools) I didn\'t stop you two from playing. You went off and auditioned other singers anyway, didn\'t you?',
              d: { s: 14, b: -10, r: -2, g: 12 } },
            { tag: 'Lower the stakes', text: 'It never had to be a massive world tour, Robert. Even writing a couple of new songs or playing a few smaller rooms—I\'d have matched your pace.',
              reply: '...Now that actually sounds like music, Jimmy. Not a promoter\'s cash-grab.',
              d: { s: -8, b: 12, r: 0, g: -10 } }
          ],
          silence: { tag: 'Watch the screen', text: '(Keep your eyes fixed on the O2 footage for a long moment, saying nothing)',
            reply: 'Plant says softly: "Isn\'t leaving that one night as a legend enough?"',
            d: { s: 0, b: -2, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Pt. 2', depth: 'Core Clash · Replacements', timer: 30,
          scene: 'Dessert arrives and the air feels heavy. Plant picks up his teacup and follows that thread straight to the elephant in the room from 2008.',
          prompt: 'Since we\'re laying cards on the table, I\'ll ask. After I turned down the tour in \'08, you and JPJ quietly auditioned other singers to replace me and go out anyway. Did you honestly think Led Zeppelin could run without me?',
          fact: 'After Plant declined to tour in 2008, Jimmy Page, John Paul Jones, and Jason Bonham rehearsed privately with singers including Alter Bridge\'s Myles Kennedy and Aerosmith\'s Steven Tyler—before calling it off because Page felt Zeppelin without Plant wouldn\'t be right.',
          options: [
            { tag: 'Own the itch', text: 'I was climbing the walls back then, desperate to get back onstage and play. After a couple of sessions I realized nobody else sounded right—so I pulled the plug myself.',
              reply: '...Yeah, I know you were the one who stopped it. Fair enough, maybe I\'m holding onto it too tight.',
              d: { s: -2, b: 11, r: 4, g: -9 } },
            { tag: 'Stand your ground', text: 'You\'d slammed the door shut. Surely I had the right to see if I could still make a noise? Or was I supposed to lock my Les Pauls in a vault just because you clocked out?',
              reply: 'Play with whoever you like, Jimmy. What rubbed me wrong was nearly taking the Led Zeppelin name out on the road with another bloke at the mic.',
              d: { s: 12, b: -8, r: 4, g: 10 } },
            { tag: 'Downplay the tryouts', text: 'Those were just exploratory jams—no band name, no tour booked, nothing came of it. It was a logistical test that didn\'t pan out, not some personal vendetta.',
              reply: 'Right. Just a logistical test. I hear you loud and clear.',
              d: { s: 2, b: -4, r: 12, g: 4 } },
            { tag: 'Bring up \'94', text: 'At least I was trying to keep Zeppelin alive. What about you? When the two of us did "No Quarter" in \'94, you didn\'t even think to ring JPJ.',
              reply: '(Gives a dry chuckle) Dragging Jonesy into this is a bit rich—we were both in on \'94, Jimmy.',
              d: { s: 10, b: -6, r: -4, g: 8 } }
          ],
          silence: { tag: 'Stir your coffee', text: '(Look down and slowly stir your coffee, offering no explanation)',
            reply: 'Plant smiles faintly: "Alright then. Clearly you\'d rather leave \'08 buried too."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Tape Vault Corridor', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After dinner you swing by the studio housing the master tapes. Framed photos from 1975 line the hallway. Plant stops in front of one with a mug of tea, his posture noticeably softer.',
            hard: 'Dinner ends on a frosty note. You walk down the long studio corridor one behind the other in silence, until Plant stops dead in front of a framed photo from 1975.'
          },
          prompt: {
            soft: 'Look at us in that shot, Jimmy—completely fearless. Tell me straight: all these years guarding the Zeppelin tapes, is it because you can\'t let go of the past, or because you feel like I betrayed it?',
            hard: 'We\'ve danced around it all night, so let\'s just say it out loud. In your eyes, me going off to make folk records and refusing to look back—do you think I sold out our roots?'
          },
          fact: 'As of 2026, Led Zeppelin never reunited for a tour after the 2007 O2 show. Page and Plant remain polite in private, though their musical paths diverged for good.',
          options: [
            { tag: 'Bless his path', text: 'Not for a second. When you swept those Grammys, I was genuinely chuffed for you. Guarding the tapes is my obsession; moving forward is your freedom. Nobody betrayed anybody.',
              reply: '(Lifts his mug with a quiet smile) ...Thanks, Jimmy. Means a lot hearing you actually say that.',
              d: { s: -4, b: 12, r: 8, g: -12 } },
            { tag: 'Amp stays warm', text: 'Never thought you forgot your roots—I just still get the itch. My amps are always warmed up, so if you ever fancy making a loud racket again, you\'ve got my number.',
              reply: 'Haha, deal. The day I feel like blowing the roof off a room, you\'re my first call.',
              d: { s: 4, b: 10, r: 2, g: -9 } },
            { tag: 'Mourn the songs', text: 'It\'s not betrayal—it just breaks my heart leaving those songs locked in a vault. You\'re right to look ahead, and I\'m not wrong for wanting to keep them alive.',
              reply: 'Let it break a little, then. The best things aren\'t meant to be milked until there\'s nothing left.',
              d: { s: 6, b: 2, r: 10, g: 0 } },
            { tag: 'Agree to differ', text: 'You stick to your folk records, I\'ll finish the remasters. Zeppelin\'s chapter is already carved in stone—neither of us needs to convince the other.',
              reply: 'Fair enough. Wishing you all the best with the releases, Jimmy.',
              d: { s: 12, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Watch the night', text: '(Slide your hands into your pockets and gaze out at the London night beside him)',
            reply: 'Plant pats your arm: "Old friend, some things don\'t need forcing."',
            d: { s: 0, b: 4, r: 0, g: -3 } }
        }
      ],
      oneWay: 'You still tried to pull the band back onto the stage, and Plant shook his head—polite, warm, and completely immovable. In rock history, talking Robert Plant into a reunion tour was always nightmare mode.',
      oneWayThem: 'Against all odds, Plant actually cracked the door open—only for you to decide the legend belonged right where it was, on that single night in 2007.'
    },

    /* ============ Play as Plant, facing Page ============ */
    plant: {
      me: 'plant',
      opp: 'page',
      blurb: 'Freewheeling, restless for new sounds, politely declining every trip down memory lane.',
      difficulty: 3,
      guardStart: 56,
      softAt: 50,
      moods: [
        { max: 40, text: 'A faint smile reaches Page\'s lips, the tension easing from his shoulders' },
        { max: 62, text: 'Page\'s gaze is heavy, quietly weighing every word' },
        { max: 999, text: 'Page\'s brow is knitted tight, holding back a storm of frustration' }
      ],
      stations: [
        {
          id: 'A1', title: 'Reunion Ride', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside the touring van. Dressed head to toe in black, Page holds out a freshly pressed test disc of the new Led Zeppelin remasters.',
          prompt: 'Fresh off the lathe. You\'ve been crisscrossing the globe touring with country singers, so I doubt you\'ve had a spare minute to hear these yet.',
          fact: 'Plant\'s 2007 collaboration with bluegrass star Alison Krauss, "Raising Sand", swept five Grammys in 2009—cementing his commitment to exploring new ground rather than trading on past glories.',
          options: [
            { tag: 'Laugh it off', text: 'Ooh, hear the edge on that? Reckon I\'m slumming it in country-folk, do you? Hand the disc over—course I\'ll give it a spin.',
              reply: '(Smirks slightly) Wouldn\'t dare tell a five-time Grammy winner he\'s slumming it. Let me know how the low end sounds.',
              d: { s: 6, b: 8, r: 0, g: -6 } },
            { tag: 'Defend new music', text: 'It wasn\'t some little lark, Jimmy. Making that record with Alison gave me the joy of writing back. You can\'t expect me to scream hard rock till I\'m eighty.',
              reply: 'I never said you couldn\'t try new things. It\'s just that whenever you mention Zeppelin in the press, you talk like it happened in a past life.',
              d: { s: 10, b: -6, r: 4, g: 8 } },
            { tag: 'Praise his craft', text: 'You\'ve put real graft into this, Jimmy. Only you have the patience to nurse forty-year-old master tapes back to life track by track. I\'ll listen properly.',
              reply: '...Yeah, well. Somebody\'s got to tidy them up so kids don\'t end up hearing muddy bootlegs.',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Set boundaries', text: 'Leave the disc there. And before the cameras roll today—let\'s agree not to turn this show into another ambush about a reunion.',
              reply: '(Gaze turns cool) Relax, Robert. I haven\'t stooped to using a TV crew to corner you into signing a contract.',
              d: { s: 2, b: -6, r: 12, g: 6 } }
          ],
          silence: { tag: 'Take the disc', text: '(Take the test pressing, turn the sleeve over in your hands, and say nothing)',
            reply: 'Page pulls his hand back, and a quiet hush settles over the van.',
            d: { s: 0, b: -2, r: 0, g: 2 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Pt. 1', depth: 'Core Clash · Why No Tour', timer: 30,
          scene: 'At dinner, the big screen bursts to life with the 2007 O2 Arena show. Page unmutes the audio and turns squarely to face you.',
          prompt: 'We rehearsed six solid weeks for the O2, and we blew the roof off for twenty thousand people. I still can\'t wrap my head around it—we were firing on all cylinders, so why did you kill the tour without even trying?',
          fact: 'Ahead of the 2007 O2 show, the surviving members rehearsed intensively for weeks. After the triumphant night, Page assumed a world tour was the natural next step—and publicly voiced deep disappointment when Plant refused.',
          options: [
            { tag: 'Give real reasons', text: 'Jimmy, it was brilliant precisely because it was one night—not night one of a hundred. My voice isn\'t twenty-five anymore, and once that stadium machine starts rolling, it chews us both up.',
              reply: '...I thought you just couldn\'t be bothered with me anymore. If it was about your voice and the schedule, we could\'ve scaled the dates way back.',
              d: { s: 0, b: 9, r: 8, g: -8 } },
            { tag: 'Reject jukebox gig', text: 'Plainly? I don\'t want to be a jukebox. Trotting out forty-year-old songs in stadiums every night just to stack cash—it feels like hollowing ourselves out.',
              reply: 'Playing great music for a new generation makes us a "jukebox"? What does that make the Stones, then?',
              d: { s: 12, b: -8, r: 2, g: 10 } },
            { tag: 'Bring up Bonzo', text: 'Jason played his heart out, Jimmy, he really did. But every time I turned around and Bonzo wasn\'t there, it left a hole. One tribute night I could manage—a whole tour, I couldn\'t.',
              reply: '(Drops his eyes and traces the rim of his glass for a long beat) ...Alright. When you bring up Bonzo, I\'ve got no comeback.',
              d: { s: -4, b: 12, r: 2, g: -11 } },
            { tag: 'Prioritize your life', text: 'I already had a new tour booked, and I wasn\'t going to blow up my own plans for the old band. At some point a man\'s got to look after his own life first.',
              reply: 'Message received. Bottom line, Zeppelin isn\'t anywhere near top of your list anymore.',
              d: { s: 4, b: -6, r: 12, g: 6 } }
          ],
          silence: { tag: 'Sip your wine', text: '(Lift your glass of red wine and take a slow sip, dodging the question)',
            reply: 'Page sighs: "Every time this comes up, you slip right out the back door."',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Pt. 2', depth: 'Core Clash · Press Sniping', timer: 30,
          scene: 'Dessert is served. Page traces the rim of his glass, steering straight toward the barbed comments traded in the press.',
          prompt: 'Not wanting to tour is one thing. But telling a magazine "I\'m not bored"—basically painting me as some sad bloke sitting around with nothing better to do—did you really have to twist the knife like that, Robert?',
          fact: 'In 2014, when asked again about Page still hoping for a reunion tour, Plant quipped that Page "might be bored, I\'m not"—sparking headlines and cooling their relationship.',
          options: [
            { tag: 'Own the jab', text: 'That was out of line. Journalists badgered me with the same bloody question every day until I snapped and aimed it at you. I\'m sorry for that, Jimmy.',
              reply: '...Yeah, the press can be vultures. Hearing you say that takes the sting out of it.',
              d: { s: -6, b: 12, r: 4, g: -10 } },
            { tag: 'Hit back', text: 'Why do you think they keep hounding me? Because every time you drop a remaster, you hint to the papers that I\'m the only obstacle. I\'m allowed to swing back.',
              reply: 'I just answered honestly that I was ready! When did I ever blame you?',
              d: { s: 12, b: -8, r: 0, g: 10 } },
            { tag: 'Blame the print', text: 'They took a throwaway joke out of context. Sarcasm looks nasty when it\'s flattened into black-and-white print. We\'ve known each other fifty years—you really believe the tabloids?',
              reply: 'Looked plenty sharp in print. Alright—next time we\'ve got something to say, let\'s leave the reporters out of it.',
              d: { s: 2, b: 5, r: 10, g: -5 } },
            { tag: 'Double down', text: 'Came out blunt, maybe, but I meant every word. I\'m sick to death of being asked ten thousand times about a reunion, and I wish you\'d stop stringing fans along.',
              reply: '(Gives a cold laugh) Fine. I won\'t breathe another word about it. Happy now?',
              d: { s: 10, b: -8, r: 6, g: 10 } }
          ],
          silence: { tag: 'Set spoon down', text: '(Gently lay your dessert spoon down without defending yourself)',
            reply: 'Page looks across at you, shakes his head, and lets the subject drop.',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Tape Vault Corridor', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After dinner you wander into the studio hallway stacked with master reels. With most of the static cleared, Page leans against a flight case, noticeably less wound up than usual.',
            hard: 'Dinner left a chill in the room. In the dimly lit studio corridor, Page leans against a flight case with his arms folded, waiting a long moment before he speaks.'
          },
          prompt: {
            soft: 'Honestly, Robert—walking past these photos from forty years ago, it still feels like yesterday to me. Forget the press and the interviews for a second: when you think about Zeppelin now, does it still make you happy?',
            hard: 'Everything\'s out in the open tonight. Just give me a straight answer: when someone says "Led Zeppelin" to you now, do you feel proud—or just sick of it?'
          },
          fact: 'Though they never toured again, Page and Plant still stood shoulder to shoulder in court during the 2016 "Stairway to Heaven" copyright trial to defend the band\'s work.',
          options: [
            { tag: 'Best ten years', text: 'How could I be sick of it? Those were ten magical years. I just refuse to run our best memories into the ground—but grabbing a drink and spinning old records with you? Anytime.',
              reply: '(Finally breaks into a genuine smile) Deal. Next time I\'ll bring a decent bottle—and zero contracts.',
              d: { s: 2, b: 12, r: 4, g: -12 } },
            { tag: 'Small pub gig', text: 'Course I\'m proud! Stadiums are dead to me, Jimmy—but one night, two pints in, sneaking into some tiny pub to play a couple of acoustic tunes? Who knows.',
              reply: '(Eyes light up) You actually said that out loud. I\'m holding you to it.',
              d: { s: 4, b: 12, r: 0, g: -11 } },
            { tag: 'Keep healthy space', text: 'Proud, always—but nobody can live inside an old photo album forever. We make our own music separately, and when it really counts, we\'ve got each other\'s backs.',
              reply: 'Fair enough. A bit of breathing room suits us both.',
              d: { s: 2, b: 4, r: 12, g: -3 } },
            { tag: 'Drop the rearview', text: 'Truthfully? After the ten-thousandth question, yeah, it gets exhausting. Jimmy, you ought to look ahead too—stop staring in the rearview mirror.',
              reply: '(Goes quiet for a beat) ...I\'ll decide which way I\'m looking myself. Take care, Robert.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Hum old blues', text: '(Lean against the railing and softly hum a bar of an old blues riff)',
            reply: 'Page listens for a second, the corner of his mouth lifting: "Voice still sounds bloody good, you know."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You tried to step a little closer, but seven years of quiet frustration still sits heavy in Page\'s chest.',
      oneWayThem: 'Page is still waiting on a nod for one more tour, while you choose peace on separate roads—perhaps the truest version of Led Zeppelin there ever was.'
    }
  },
  history: {
    reunion: 'You pulled off what 20 million fans around the world prayed for: you actually got Robert Plant to say yes to another Led Zeppelin run!',
    farewell: 'You landed on Led Zeppelin\'s truest real-life ending: leave the legend untouched, go your own ways in peace, and let 2007 stand forever as the final peak.',
    nitl: 'Just like Plant\'s famous line: "I\'m not part of a jukebox." Some legends were only ever meant to belong to their own time.',
    split: 'From the roar of 2007 to a door shut tight—the ending no fan wanted to see, yet only one step away from how things nearly went.'
  }
};
