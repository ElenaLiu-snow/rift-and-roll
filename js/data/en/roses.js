/* The Stone Roses · Ian Brown × John Squire
 * Script note: Fictionalized dialogue based on public interviews and reporting, not a verbatim transcript.
 * Setting: 2011 · Manchester (after 15 years of silence, on the eve of the 2011 reunion)
 * Fact-check date: 2026-12-12
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.roses = {
  id: 'roses',
  name: 'The Stone Roses',
  cn: '',
  setting: '2011 · Manchester',
  sleeveColor: '#c96f2d',
  labelColor: '#e8b44a',
  hook: 'Fifteen years of dead air between childhood mates',
  timeline: [
    ['1989', 'Debut album The Stone Roses stuns Britain and defines the Madchester sound'],
    ['1994', 'After a five-year wait, Second Coming drops amid creative imbalance'],
    ['1996.4', 'John Squire quits the band; the Roses split later that year'],
    ['1996–2010', 'Fifteen years of zero contact, with Ian taking regular shots at Squire in the press'],
    ['2011', 'Reunited after Mani’s mother’s funeral, announcing the reunion later that year']
  ],
  premise: 'After their 1996 fallout, these childhood mates from Manchester went fifteen straight years without exchanging a single word. In the spring of 2011, the show puts both of them into the same car in the Manchester rain.',
  characters: {
    ian: { name: 'Ian Brown', role: 'Vocals', avatar: 'ian' },
    squire: { name: 'John Squire', role: 'Guitar / Artwork', avatar: 'squire' }
  },
  sides: {
    /* ============ Playing as Ian, opposite Squire ============ */
    ian: {
      me: 'ian',
      opp: 'squire',
      blurb: 'Stubborn, fiercely loyal, wears his heart on his sleeve—and he’s been nursing this grudge for fifteen years.',
      difficulty: 4,
      guardStart: 58,
      softAt: 52,
      moods: [
        { max: 42, text: 'Squire actually looks up and meets your eye—his guard is slipping' },
        { max: 64, text: 'Squire stares down, twisting a ring on his finger, barely saying a word' },
        { max: 999, text: 'Squire turns toward the window, radiating a do-not-disturb chill' }
      ],
      stations: [
        {
          id: 'A1', title: 'In the Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'A steady Manchester drizzle taps against the glass. Inside the tour van, Squire sits across from you in a paint-speckled denim jacket, silent for ages before finally shooting you a cool glance.',
          prompt: 'Fifteen years on and you’re still popping that tracksuit collar up to your ears. Doesn’t the wind cut right through you walking round Manchester?',
          fact: 'Ian Brown’s signature look—zipped-up tracksuit tops, parkas, and that unmistakable Mancunian swagger—contrasted sharply with the quiet, introverted John Squire, who retreated into painting after leaving the band (having painted the Roses’ iconic Jackson Pollock–inspired album sleeves himself).',
          options: [
            { tag: 'Fire right back', text: 'Look who’s talking—still got the same paint stains on that jacket fifteen years later. What dragged Picasso out of the studio today, then?',
              reply: '(Mouth twitches) At least it’s quiet in the studio. Nobody slating me in the papers every other week.',
              d: { s: 12, b: -6, r: 2, g: 8 } },
            { tag: 'Play the nostalgia', text: 'Keeps the rain off, doesn’t it? Come to think of it, when was the last time we two got soaked together in Manchester—the nineties?',
              reply: '...Yeah. Back when you wouldn’t even carry a brolly.',
              d: { s: -2, b: 10, r: 2, g: -8 } },
            { tag: 'Skip the banter', text: 'Leave the wardrobe out of it. Mani’s been waiting over a decade to get us in the same room. Can we actually have a proper talk today?',
              reply: 'Alright. I didn’t get in this van looking for a row either.',
              d: { s: 2, b: 2, r: 10, g: -2 } },
            { tag: 'Take a dig', text: 'Still beats hiding indoors for fifteen years too scared to show your face.',
              reply: '(Turns back to the window) ...Yeah, should’ve known better than to get in this car.',
              d: { s: 14, b: -9, r: -4, g: 11 } }
          ],
          silence: { tag: 'Zip up jacket', text: '(Zips the tracksuit all the way to his chin and leans against the glass, listening to the rain)',
            reply: 'Squire doesn’t bother filling the quiet either. Nothing left in the van but the rhythmic thump of the wipers.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Table · Part I', depth: 'Core Clash · Second Coming', timer: 30,
          scene: 'Two vinyl sleeves sit by the edge of the dinner table: on the left, the debut that electrified Britain; on the right, Second Coming, five years in the making.',
          prompt: 'I know you’ve always resented how I took over on Second Coming—wrote nearly the whole record myself. But after five years of lawsuits and everyone drifting apart, if I hadn’t put my head down and carried it, that album never happens.',
          fact: 'After their debut exploded, the Stone Roses lost years to a bitter legal battle with Silvertone Records. By the time Second Coming arrived in 1994, John Squire had written almost all the material himself, steering the band toward heavy Led Zeppelin–style guitar rock that clashed with Ian’s groove-first instincts.',
          options: [
            { tag: 'Share the hurt', text: 'I never said you didn’t graft. But the Roses were always us two writing together. Suddenly the second record turns into the John Squire guitar showcase, and I’m stood behind the mic feeling like a spare part.',
              reply: '...I had tunnel vision back then. Obsessed with proving I could make a massive guitar record, and yeah—I never stopped to ask what you wanted out of it.',
              d: { s: 0, b: 10, r: 6, g: -9 } },
            { tag: 'Slam the record', text: 'Carried it? The debut floated, it had life in it. Second Coming was wall-to-wall seven-minute guitar solos—you played the soul right out of the band.',
              reply: 'Right, so the first album’s a team effort and everything wrong with the second one’s on me. Got it.',
              d: { s: 14, b: -10, r: -2, g: 12 } },
            { tag: 'Blame the grind', text: 'Truth is, those court cases bled us dry. You buried yourself in heavy riffs, I couldn’t find my footing on them, and neither of us spoke up before the gap got too wide.',
              reply: '...You’re right. Half those studio sessions, we barely even looked each other in the eye.',
              d: { s: 2, b: 6, r: 10, g: -6 } },
            { tag: 'Let music slide', text: 'Musical differences are whatever—honestly, parts of Second Coming still bang when you put it on now. It’s what came after that I couldn’t get past.',
              reply: '(Nods slowly) I know. You mean ’96.',
              d: { s: -4, b: 8, r: 4, g: -5 } }
          ],
          silence: { tag: 'Spin his glass', text: '(Stares at the two sleeves, drumming his fingers silently on the table edge)',
            reply: 'Squire lets out a breath: "Either way, those five years burned up the best years we had."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner Table · Part II', depth: 'Core Clash · The 1996 Exit', timer: 30,
          scene: 'The plates are cleared. The talk finally lands on April 1996—the day Squire walked out, leaving the Roses to fold months later.',
          prompt: 'When I left in ’96, you told the press I’d left you for dead and wrecked the band. Ian, I was at breaking point. Stay any longer and I’d have cracked completely. Can’t you see I wasn’t out to stab you in the back?',
          fact: 'John Squire walked out in April 1996, and Ian Brown and Mani formally dissolved the Stone Roses that October after a rough Reading Festival set. When Squire sent a peace-offering demo in 2009, Ian—still raw from feeling abandoned—turned it down flat.',
          options: [
            { tag: 'Admit the wound', text: 'If you were cracking up, you could’ve told me to my face. We grew up together—you think I wouldn’t have had your back? Walking out without a word, leaving me and Mani getting booed onstage at Reading—that cut deep, mate.',
              reply: '(Drops his gaze, voice quiet) ...I’m sorry. All I knew how to do was run. I never looked back to see what I left you holding.',
              d: { s: 2, b: 10, r: 6, g: -10 } },
            { tag: 'Hold the grudge', text: 'Breaking point? Funny how fast you recovered to start The Seahorses. Come off it—you just thought the Roses were holding you back.',
              reply: 'That wasn’t the same thing and you know it. I needed air, not a leg up over your backs.',
              d: { s: 12, b: -8, r: 2, g: 10 } },
            { tag: 'Share the blame', text: 'You went when you went. Honestly, the split wasn’t all on you—Reni had already walked a year earlier. I was just too proud and angry to swallow it at the time.',
              reply: 'Yeah... all four of us were running on fumes long before the end.',
              d: { s: 2, b: 4, r: 12, g: -4 } },
            { tag: 'Clear the slate', text: 'It’s been fifteen years, our kids are grown. Hearing you actually say that out loud today—alright, we’re square on that one.',
              reply: '(Looks up, knuckles white around his glass) ...Cheers, Ian.',
              d: { s: -8, b: 12, r: 0, g: -11 } }
          ],
          silence: { tag: 'Take a swig', text: '(Lifts his pint of Manchester lager and takes a long pull without a word)',
            reply: 'Squire watches his glass and says softly: "Fair enough. I know that kind of anger doesn’t just vanish."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Rainy Street Corner', depth: 'One-on-One', timer: 20,
          scene: {
            soft: 'The rain eases off as the two of you duck under the awning of a side-street Manchester pub. Dinner cleared out plenty of stale air; Squire holds half a pint, his voice noticeably warmer.',
            hard: 'The Manchester rain refuses to quit, pinning you at opposite ends of a pub awning. Dinner went nowhere. Squire stares into a puddle at his boots for a beat before speaking up.'
          },
          prompt: {
            soft: 'Truth is, when I sent you that demo back in ’09 and you sent it straight back, I figured we’d never speak again in this lifetime. Go on then, Ian—did you even listen to the disc?',
            hard: 'When you bounced that ’09 demo straight back to my door, I knew you still hated my guts. Just tell me straight: after fifteen years of slagging me off, have you got it out of your system yet?'
          },
          fact: 'In early 2011, the pair crossed paths at Mani’s mother’s funeral and ended up sharing a few quiet drinks in a pub, finally burying the hatchet. By October 2011 they announced the reunion, culminating in three legendary 2012 homecoming gigs at Manchester’s Heaton Park in front of over 200,000 fans. (Note: Bassist Gary "Mani" Mounfield passed away in November 2025; this scenario is set on the eve of the 2011 reunion.)',
          options: [
            { tag: 'Confess you listened', text: 'Spun it twice, actually. Proper classic Squire guitar work on it. Too proud to admit it at the time—and my lad was egging me on—so I boxed it back up.',
              reply: '(Breaks into a grin) Alright. Knowing you actually stuck it on—that’s good enough for me.',
              d: { s: 2, b: 12, r: 4, g: -11 } },
            { tag: 'Grab a pint', text: 'Forget that ’09 disc. Fifteen years without a drink together—let’s get inside, catch up on the pints we owe each other, and settle the tab properly.',
              reply: '(Finally cracks a real smile) Deal. First round’s on me.',
              d: { s: 6, b: 12, r: 2, g: -12 } },
            { tag: 'Let it go', text: 'We’re in our forties now—who’s got the energy to stay that mad? Hated you back then, yeah. Now it’s just water under the bridge.',
              reply: 'Yeah... just being able to stand here and talk feels like a miracle in itself.',
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Returned unopened', text: 'Didn’t even break the seal. Back then just seeing your name on the envelope wound me up, and I’m not gonna stand here and fake being gracious about it.',
              reply: '(Silent for a beat, then nods) ...Fair enough. At least you’re honest.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Clink glasses', text: '(Steps over and gently taps his bottle against Squire’s glass without saying a word)',
            reply: 'Squire smiles and taps back: "Say no more, old mate."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You’re ready to march the Stone Roses straight back into Heaton Park, while Squire’s still hovering on the doorstep. Give it a minute—in real life, it took a few rounds at the pub before he nodded yes.',
      oneWayThem: 'Squire’s ready to strap the guitar back on, and you’re the one deciding to leave the Roses in your youth. Honestly? There’s something cool about walking away clean too.'
    },

    /* ============ Playing as Squire, opposite Ian ============ */
    squire: {
      me: 'squire',
      opp: 'ian',
      blurb: 'Quiet, thin-skinned, happiest lost in guitars and canvases—terrible at rowing, fiercely stubborn once his heels dig in.',
      difficulty: 4,
      guardStart: 60,
      softAt: 52,
      moods: [
        { max: 42, text: 'Ian’s mouth curves into that cheeky Manchester lad’s grin' },
        { max: 64, text: 'Ian leans back with his arms folded, still sizing you up' },
        { max: 999, text: 'Ian’s chin is tilted sky-high, looking one word away from kicking off' }
      ],
      stations: [
        {
          id: 'A1', title: 'In the Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside the tour van on a rainy Manchester night. Ian sits sprawled across from you in his high-collared tracksuit top, giving you the once-over.',
          prompt: 'Well, look who it is—the great painter finally steps out of the studio. Thought you were planning to spend the rest of your life only talking to canvases.',
          fact: 'After leaving the Stone Roses, John Squire gradually stepped back from music to focus on painting and solo exhibitions, while the outspoken Ian Brown stayed front and center on the road with a long solo touring career.',
          options: [
            { tag: 'Play it cool', text: 'Painting’s a lot less hassle than touring. Good to see you though, Ian—genuinely. You’re looking well.',
              reply: '...Hmph. Don’t start with the charm offensive already. (Still, his shoulders drop an inch)',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Dry clapback', text: 'At least a canvas doesn’t slate me in the music press for fifteen years straight.',
              reply: 'Name one word I said that wasn’t true. What, I’m not allowed to speak my mind?',
              d: { s: 12, b: -8, r: 2, g: 9 } },
            { tag: 'Lighten the mood', text: 'If someone popped into the studio now and then to talk United with me, I wouldn’t have to stare at paint all day.',
              reply: '(Lets out a reluctant laugh) Alright—United always works, I’ll give you that.',
              d: { s: 4, b: 8, r: 0, g: -6 } },
            { tag: 'Get to it', text: 'I got in this car because I’m done hiding. Whatever you’ve been wanting to throw at me, let’s have it.',
              reply: 'Sound. Glad you’re up for it, ’cause I’m not holding back.',
              d: { s: 2, b: -2, r: 10, g: 3 } }
          ],
          silence: { tag: 'Check his hands', text: '(Looks down and rubs a stubborn fleck of paint off his knuckles without answering)',
            reply: 'Ian snorts: "Fifteen years later and you’re still a man of few words."',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Table · Part I', depth: 'Core Clash · Walking Out in ’96', timer: 30,
          scene: 'Halfway through dinner, Ian sets down his knife and fork and brings up that spring in 1996 without blinking.',
          prompt: 'In ’96 you walked out without a word and left me and Mani stranded mid-tour. John, we’ve been mates since we were kids—even if you wanted out, you couldn’t sit down over a brew and tell me to my face?',
          fact: 'Ian Brown and John Squire grew up together in Manchester. When Squire abruptly quit in 1996, Ian felt deeply betrayed and refused to speak to him for fifteen years.',
          options: [
            { tag: 'Own it flat', text: 'I handled it like a coward. My head was completely gone, and the thought of having a massive row with you face-to-face made my skin crawl, so I just bolted. I’m sorry, Ian.',
              reply: '(Stares at you for several long seconds) ...If you’d said that to me back then, do you think we’d have wasted fifteen years not speaking?',
              d: { s: -6, b: 12, r: 4, g: -11 } },
            { tag: 'Explain the strain', text: 'Nobody in that band was even speaking by then. Reni had gone, every rehearsal felt like pulling teeth. I didn’t want to ditch you—I was genuinely suffocating.',
              reply: 'You were suffocating—what, you think we were having a laugh? Me and Mani still stuck it out to the end.',
              d: { s: 4, b: 2, r: 8, g: -2 } },
            { tag: 'Push back hard', text: 'The way you lot were kicking off backstage, even if I’d sat down to talk, would you have listened? Staying would’ve dragged all of us under.',
              reply: 'Oh, so you walking out on us was actually doing us a favour, was it?',
              d: { s: 12, b: -10, r: -2, g: 12 } },
            { tag: 'Inevitable end', text: 'Looking back, even if I’d stayed, the Roses weren’t making it past ’96. Ending was only a matter of time—I just made a proper mess of how I did it.',
              reply: '...Sometimes the ugly exit hurts worse than the ending itself.',
              d: { s: 0, b: 4, r: 10, g: -5 } }
          ],
          silence: { tag: 'Stare at plate', text: '(Keeps his eyes fixed on his dinner plate, saying nothing for ages)',
            reply: 'Ian shakes his head: "Right. Still can’t get a straight answer out of you."',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner Table · Part II', depth: 'Core Clash · The 15-Year Freeze', timer: 30,
          scene: 'The mains are cleared. Ian takes a sip of his beer and brings up the 2009 demo you posted him—and got sent straight back.',
          prompt: 'And ’09. Twelve, thirteen years of radio silence, and out of nowhere you post me a demo expecting me to sing on it? Couldn’t even pick up the phone first—what am I, a session singer on call?',
          fact: 'Around 2009, John Squire tried to break the ice by sending Ian Brown a new song demo, but with years of bad blood still unresolved, Ian turned the offer down.',
          options: [
            { tag: 'Bad with words', text: 'I’m hopeless on the phone—didn’t have a clue what my opening line would be. We started out writing tunes together, so sending a guitar track was the only olive branch I knew how to offer.',
              reply: '(Pauses, his tone softening) ...You really don’t know how to do anything the normal way, do you?',
              d: { s: -2, b: 11, r: 4, g: -9 } },
            { tag: 'Stand your ground', text: 'At least I made the first move. You didn’t even give it a proper listen before slagging me off in interviews again—how was I supposed to call after that?',
              reply: 'You vanish for thirteen years, drop a CD through my letterbox to call it even, and expect a brass band welcoming you back?',
              d: { s: 12, b: -8, r: 2, g: 10 } },
            { tag: 'Heard your voice', text: 'When I finished writing that track, yours was the first voice I heard on it—no hidden agenda. You didn’t want it, I left it alone. End of.',
              reply: '...Alright. At least you still remembered what my voice sounds like.',
              d: { s: 2, b: 6, r: 10, g: -5 } },
            { tag: 'Laugh it off', text: 'Alright, my bad. Next time I want you on a track, I’ll ring you like a proper human being and buy the first two rounds.',
              reply: '(Cracks up) Now you’re talking.',
              d: { s: -6, b: 10, r: 0, g: -8 } }
          ],
          silence: { tag: 'Turn the glass', text: '(Turns the glass slowly between his fingers, offering no defense)',
            reply: 'Ian sighs: "That’s you all over—expecting everybody else to read your mind."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Rainy Street Corner', depth: 'One-on-One', timer: 20,
          scene: {
            soft: 'The rain has stopped along the Manchester street corner, leaving the air cool and damp. Dinner cleared out most of the ghosts; Ian leans against the pub brickwork without an ounce of his earlier edge.',
            hard: 'A chill hangs in the damp Manchester night. Dinner ended sourly, leaving you both on opposite sides of the pub doorway until Ian shoves his hands in his pockets and speaks up.'
          },
          prompt: {
            soft: 'Honestly, John, talking tonight made me realize I only slagged you off for fifteen years because you meant that much to me as a mate. Manchester’s tiny—we can’t spend the rest of our lives crossing the street to avoid each other.',
            hard: 'Alright, we’ve dragged up enough ancient history. Give it to me straight: next time we bump into each other in Manchester, are we nodding and grabbing a pint, or walking past like strangers?'
          },
          fact: 'In October 2011, all four classic Stone Roses members held a press conference in London to announce their reunion. Ian Brown joked to reporters: "We’re back together—feels like day one all over again."',
          options: [
            { tag: 'Come for tea', text: 'Why cross the street? Come over to the studio for a brew sometime. Still got that old guitar case sitting right there—ready to plug in whenever.',
              reply: '(Eyes light up, clapping a heavy hand on your shoulder) Done. I’m definitely coming round for that brew.',
              d: { s: 4, b: 12, r: 2, g: -12 } },
            { tag: 'Call up Mani', text: 'I’m done hiding too. We grew up together—forget doing this just for the cameras, let’s get Mani out for dinner tomorrow.',
              reply: 'Yeah—Mani hears we’re both inviting him to dinner, he’ll lose his mind.',
              d: { s: 0, b: 11, r: 6, g: -10 } },
            { tag: 'Keep it direct', text: 'Pint’s a deal. Just one rule: next time you’re pissed off with me, say it to my face instead of through the NME.',
              reply: 'Shake on it. Just as long as you actually talk back.',
              d: { s: 2, b: 6, r: 12, g: -5 } },
            { tag: 'Just a nod', text: 'Getting all this off our chests is enough for me. A nod and a "y’alright" in the street’s plenty—I’m happy with my quiet life painting.',
              reply: '(Shoves his hands back in his pockets and nods) Fair enough, then. Keep painting, take care.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Raise a glass', text: '(Leans against the railing and raises his pint toward Ian without a word)',
            reply: 'Ian smiles and clinks his glass against yours: "Say no more, mate."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You’ve finally taken that step, even if Ian still has a bit of fire left in his chest. In real life, it took a few rounds together before old mates truly let the past go.',
      oneWayThem: 'Ian’s ready to walk back out at Heaton Park, and you’re choosing the quiet of the studio. Maybe there’s peace in leaving the canvas untouched.'
    }
  },
  history: {
    reunion: 'You pulled off Manchester’s sweetest rock ’n’ roll fairy tale of 2011: fifteen years of silence melted away, and 200,000 fans sang every word at Heaton Park.',
    farewell: 'In reality they reunited in 2011 and quietly bowed out again in 2017. Stepping back into being old mates might outlast any tour.',
    nitl: 'Just like that bounced 2009 demo. Sometimes the feeling is already there—the timing just hasn’t caught up yet.',
    split: 'Congrats—you just recreated the long, freezing Manchester downpour of 1996–2010.'
  }
};
