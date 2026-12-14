/* The Rolling Stones · Keith Richards × Mick Jagger
 * Script note: Fictionalized dialogue based on public accounts, not verbatim transcripts.
 * Setting: 2011 · London (after Keith's memoir Life, ahead of the 50th anniversary tour)
 * Fact-check date: 2026-12-12
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.stones = {
  id: 'stones',
  name: 'The Rolling Stones',
  cn: '',
  setting: '2011 · London',
  sleeveColor: '#a02a2a',
  labelColor: '#e8b44a',
  hook: 'Half a century of rows, never once broke up',
  timeline: [
    ['1961', 'Recognized each other at Dartford station over a stack of blues records'],
    ['1985', 'Mick releases solo album \'She\'s the Boss\', sparking "World War III" between them'],
    ['1980s', 'Keith starts privately calling Mick "Brenda"'],
    ['2010', 'Keith publishes \'Life\', unleashing barbed jabs at Mick and reigniting the cold war'],
    ['2012', 'Keith apologizes before the 50th anniversary tour; they hit the stage side by side again']
  ],
  premise: 'In 2011, Keith\'s memoir Life is a runaway bestseller, and Mick is furious enough to ignore his calls for nearly a year. With the band\'s 50th anniversary looming, the producers get the rock world\'s oldest sparring partners into the same car.',
  characters: {
    keith: { name: 'Keith Richards', role: 'Guitar', avatar: 'keith' },
    mick: { name: 'Mick Jagger', role: 'Vocals', avatar: 'mick' }
  },
  sides: {
    /* ============ Playing as Keith, opposite Mick ============ */
    keith: {
      me: 'keith',
      opp: 'mick',
      blurb: 'Pirate swagger, zero filter, fiercely protective of the Stones name underneath it all.',
      difficulty: 2,
      guardStart: 48,
      softAt: 48,
      moods: [
        { max: 38, text: 'Mick cracks a reluctant grin and waves you off' },
        { max: 58, text: 'Mick sits back with arms folded, legs crossed, unreadable' },
        { max: 999, text: 'Mick lifts his chin—clearly in no mood to humor you' }
      ],
      stations: [
        {
          id: 'A1', title: 'Back in the Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'A drizzly London morning inside the tour van. Fresh off his morning run, Mick holds a green juice and eyes the tumbler and bandana you walked in with.',
          prompt: 'Drinking before noon, Keith? We\'re taping a show today, not shooting another Pirates of the Caribbean sequel.',
          fact: 'Mick Jagger has long been famous for strict fitness—daily runs, gym sessions, and clean eating—while Keith Richards leaned into his outlaw pirate persona (and directly inspired Johnny Depp\'s Jack Sparrow).',
          options: [
            { tag: 'Trade jabs', text: 'Beats drinking lawn clippings at eight in the morning, doesn\'t it? For all that clean living, Mick, you still wait on my guitar to cue you in.',
              reply: '(Rolls his eyes, fighting back a smirk) Don\'t flatter yourself. Who do you think spends two hours running around the stage saving the show?',
              d: { s: 10, b: 4, r: 0, g: -2 } },
            { tag: 'Use the nickname', text: 'Whoa, Brenda\'s got her claws out early today. Bad morning jog?',
              reply: '(His face hardens instantly) Try calling me that one more time. See what happens.',
              d: { s: 14, b: -8, r: -4, g: 10 } },
            { tag: 'Rare praise', text: 'Well, I never had your discipline, mate. Pushing seventy and still sprinting for two hours a night—nobody else on earth pulls that off.',
              reply: '...Did hell just freeze over, or did Keith Richards actually pay me a compliment?',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Talk business', text: 'Forget what\'s in my glass. Next year\'s our fiftieth, Mick. Sooner or later the two of us have to clear the air.',
              reply: 'Now you remember the fiftieth? Funny, that didn\'t cross your mind when you were writing the book.',
              d: { s: 0, b: -2, r: 10, g: 4 } }
          ],
          silence: { tag: 'Raise glass', text: '(Lifts his glass toward Mick with a crooked grin and says nothing)',
            reply: 'Mick sighs and looks out at the rain. "Right. Same old Keith."',
            d: { s: 2, b: 0, r: 0, g: 1 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Pt. 1', depth: 'Core Clash · The \'80s Solo Years', timer: 30,
          scene: 'At dinner, a 1985 vinyl record sits on the edge of the table: Mick\'s solo debut, She\'s the Boss.',
          prompt: 'Every row we have, you drag up the eighties and claim I stabbed the band in the back to go solo. Do you remember what shape you were in back then? If I hadn\'t gone out and done something on my own, the Stones would\'ve gone straight to the bottom.',
          fact: 'In the mid-1980s, Mick Jagger signed a solo deal, released She\'s the Boss (1985), and refused to tour behind the Stones\' Dirty Work. Keith called that era their "World War III," feeling Mick had abandoned the band.',
          options: [
            { tag: 'Own the mess', text: 'I was a trainwreck back then, I\'ll give you that. But you wouldn\'t even tour Dirty Work with us—you just took off to shoot solo videos. How else was I supposed to take that?',
              reply: '...Fair enough. Back then I was hell-bent on proving I could do it without the Stones. Turns out, nothing beats playing with you lot.',
              d: { s: 2, b: 9, r: 8, g: -9 } },
            { tag: 'Roast the album', text: 'I never stopped you from having a side hustle. Trouble is, everybody bought that solo record as a coaster—did anyone actually make it to side two?',
              reply: 'Keith, do you really think the meaner you sound, the more rock and roll you look?',
              d: { s: 14, b: -10, r: -4, g: 12 } },
            { tag: 'Talk it through', text: 'Going solo wasn\'t the crime—hell, I put together the X-Pensive Winos myself later. What pissed me off was you calling all the shots without saying a word to the rest of us.',
              reply: '...All right, I handled it badly. Though try having a rational conversation with you back in \'85.',
              d: { s: 4, b: 2, r: 10, g: -2 } },
            { tag: 'Let it go', text: 'Look, the eighties were over twenty years ago. You went out, had your fling, and came right back. I stopped actually caring about that ages ago.',
              reply: 'Stopped caring, yet you still bring it up in every press junket? Whatever—let\'s leave it in the past.',
              d: { s: -6, b: 10, r: -2, g: -7 } }
          ],
          silence: { tag: 'Light up', text: '(Leans back, slowly spinning his lighter between his fingers without a word)',
            reply: 'Mick shakes his head. "Right. Cornered, so out comes the cool-guy act."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Pt. 2', depth: 'Core Clash · Life Memoir', timer: 30,
          scene: 'The waiter clears the plates. On the corner of the table sits a thick hardcover—your smash memoir, Life. Mick taps a finger on the jacket.',
          prompt: 'Fine, we\'ll bury the eighties. But what the hell was Life about last year? Calling me "Brenda," painting me as a control freak, printing cheap private jokes for the whole world to gawk at—every journalist on earth was shoving mics in my face. Where did that leave me?',
          fact: 'In October 2010, Keith Richards published his bestselling memoir Life, taking blunt shots at Mick Jagger—calling him "Brenda," mocking his solo work, and making intimate jabs that deeply stung Mick. Before the 2012 50th anniversary tour, Keith apologized privately and publicly.',
          options: [
            { tag: 'Give real apology', text: 'I went too far in those chapters. Cheap shot. Busting each other\'s chops in private is one thing—putting it in print for the whole world to laugh at, I\'m sorry, Mick. Truly.',
              reply: '(Holds your gaze for three seconds, then lets out a long breath) ...All right. Hearing an actual "I\'m sorry" out of you? Maybe dinner wasn\'t a total waste.',
              d: { s: -6, b: 12, r: 4, g: -12 } },
            { tag: 'Blame publishers', text: 'The publishers kept screaming for juicier stories, and you know how my mouth runs when I\'m talking into a tape recorder. Fifty years, Mick—you know I don\'t have an off switch.',
              reply: 'Knowing you run your mouth doesn\'t mean I signed up to be your marketing campaign.',
              d: { s: 6, b: -4, r: 4, g: 6 } },
            { tag: 'Own half', text: 'The personal crack was out of line, I\'ll take that back. But calling you bossy and a control freak? Come on, that\'s just the truth—you didn\'t want me writing a fairy tale, did you?',
              reply: '(Gives a dry bark of a laugh) Well, at least you aren\'t blaming the ghostwriter for all of it.',
              d: { s: 6, b: 2, r: 10, g: 0 } },
            { tag: 'Double down', text: 'Nobody buys a rock book for polite tea-party manners. Besides, if you\'re still sore about it, go write your own and swing back.',
              reply: 'Keith, not all of us need to trash our oldest friend to move copies.',
              d: { s: 12, b: -10, r: -4, g: 12 } }
          ],
          silence: { tag: 'Push book aside', text: '(Slides the book toward the edge of the table and scratches the back of his neck)',
            reply: 'Mick watches you. "Playing dumb whenever you\'re caught red-handed. You haven\'t changed in fifty years."',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'B1', title: 'Old Pub Courtyard', depth: 'Heart-to-Heart', timer: 20,
          scene: {
            soft: 'The London rain has stopped. It\'s just the two of you in the pub courtyard; dinner cleared a lot of the air, and Mick leans against the brick wall cradling a mug of hot tea.',
            hard: 'The rain just quit, leaving a chill in the pub courtyard. Dinner was all teeth and claws; Mick stands two wooden tables away, taking a long time before speaking.'
          },
          prompt: {
            soft: 'Mad when you think about it—since Dartford station in \'61, we\'ve been at each other\'s throats for fifty years straight. Tell me straight, Keith: every time it blew up, did you really think it was all on me?',
            hard: 'We\'ve been fighting since 1961. The book\'s out, the dirt\'s aired—be honest with me for once. After half a lifetime together, are you actually sick to death of me?'
          },
          fact: 'In October 1961, 18-year-olds Mick and Keith crossed paths at Dartford railway station. Spotting rare American blues records under Mick\'s arm sparked the conversation that launched the Rolling Stones. Fifty-plus years of friction never broke them up.',
          options: [
            { tag: 'Need each other', text: 'Sick to death of you? Mate, I want to boot you off the stage at least twice a week. Then again, who else on earth am I gonna play that opening riff for?',
              reply: '(Breaks into a wide laugh) All right—coming from you, that\'s basically a love letter.',
              d: { s: 6, b: 12, r: 0, g: -12 } },
            { tag: 'Remember Dartford', text: 'I still see you standing on that platform in \'61 with those records tucked under your arm. Fight all we want—without you, I\'d still be noodling in somebody\'s basement.',
              reply: '...Same here. Good thing we caught that train.',
              d: { s: -2, b: 12, r: 4, g: -10 } },
            { tag: 'Share the wheel', text: 'I hate it when you play boss and lock things down behind closed doors. Give us a say on the setlists and the schedule, and I\'ll cut the complaining in half.',
              reply: 'Deal. Provided you show up to rehearsal in the same postcode as on time.',
              d: { s: 2, b: 6, r: 12, g: -4 } },
            { tag: 'Stay stubborn', text: 'Did I not spell it out in the book? If it weren\'t for keeping the Stones flag flying, nobody alive would put up with your ego.',
              reply: 'Fine. Have your manager call mine once you\'ve cooled off.',
              d: { s: 12, b: -8, r: 2, g: 10 } }
          ],
          silence: { tag: 'Nudge arm', text: '(Steps over, lightly bumps Mick\'s arm with his elbow, and grins)',
            reply: 'Mick lets out a helpless laugh and bumps you back. "All right, you old bastard."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You\'re ready to roll, while Mick\'s still nursing a grudge. Give it a week—once management floats the tour dates, he\'ll be back.',
      oneWayThem: 'Mick\'s laced up for the 50th anniversary run, and you\'re the one pumping the brakes. Now that\'s a first in Stones history.'
    },

    /* ============ Playing as Mick, opposite Keith ============ */
    mick: {
      me: 'mick',
      opp: 'keith',
      blurb: 'Sharp, disciplined, runs the whole show—cannot stand watching things fall into chaos.',
      difficulty: 2,
      guardStart: 46,
      softAt: 48,
      moods: [
        { max: 38, text: 'Keith breaks into that crooked, trademark grin' },
        { max: 58, text: 'Keith leans back, tapping a slow rhythm with his fingers' },
        { max: 999, text: 'Keith scowls, looking thoroughly fed up' }
      ],
      stations: [
        {
          id: 'A1', title: 'Back in the Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside the tour van in London. You\'re checking the day\'s shooting schedule; Keith is sprawled across the bench in a red bandana, eyeing your binder.',
          prompt: 'Oh look, the CEO\'s doing an inspection. You bring spreadsheets to a bloody TV shoot too? Doesn\'t that wear you out?',
          fact: 'In his memoir, Keith frequently teased Mick for acting like a buttoned-up corporate CEO who micromanaged every tour budget and logistics sheet.',
          options: [
            { tag: 'Snap back', text: 'If I didn\'t bring a schedule, we\'d still be at Heathrow hunting for your guitar case.',
              reply: '(Laughs) Oh, bollocks—that was the baggage handlers, not me!',
              d: { s: 10, b: 4, r: 2, g: -3 } },
            { tag: 'Defend the work', text: 'There are a hundred crew members on our payroll, Keith. Somebody has to keep the lights on. And yes, I\'ve got a three o\'clock call right after this.',
              reply: '(Purses his lips) See? Talking to you is always like sitting through a board meeting.',
              d: { s: 0, b: -6, r: 12, g: 6 } },
            { tag: 'Play along', text: 'Can\'t help how I\'m wired, mate. One of us has to write the schedule so the other one has something to tear up.',
              reply: 'Ha! Fair enough—sounds like a balanced partnership to me.',
              d: { s: 2, b: 9, r: 2, g: -7 } },
            { tag: 'Hit a nerve', text: 'If I hadn\'t kept the books straight, the Stones would\'ve gone bust in \'74, and you wouldn\'t have had a career left to write a memoir about.',
              reply: 'Yes, yes, all hail Sir Mick, carrying the entire planet on his shoulders.',
              d: { s: 12, b: -8, r: 0, g: 10 } }
          ],
          silence: { tag: 'Close binder', text: '(Snaps the binder shut and slips it into his bag without taking the bait)',
            reply: 'Keith shrugs and starts humming a lazy blues riff to himself.',
            d: { s: 0, b: -2, r: 2, g: 2 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Pt. 1', depth: 'Core Clash · Control & Solo Years', timer: 30,
          scene: 'Halfway through dinner, Keith lifts his glass and steers the conversation straight back to the eighties.',
          prompt: 'Come on, Mick, level with me. Back in the eighties when you ran off to go solo and ditched the tour—did you honestly think you were going to be bigger without us?',
          fact: 'Mick Jagger\'s 1985 solo deal and refusal to tour behind Dirty Work marked the deepest rift in his partnership with Keith.',
          options: [
            { tag: 'Be honest', text: 'A part of me did, yes. We were butting heads every day in the studio, and I needed air—I wanted to see what I could build outside the Stones bubble.',
              reply: '...Well, at least you admit it now. Back then I wanted to drag you right off that stage by your collar.',
              d: { s: 0, b: 10, r: 6, g: -9 } },
            { tag: 'Cite reality', text: 'I was looking for a lifeboat. Look at the shape you were in during the eighties—was I supposed to bet my whole future on a band that might not survive the year?',
              reply: 'So the second the ship starts taking on water, your first instinct is to jump overboard?',
              d: { s: 8, b: -6, r: 10, g: 8 } },
            { tag: 'Flip it back', text: 'You put out solo records and started your own band right after. Funny how it\'s a side project when you do it, and betrayal when I do.',
              reply: 'Only because you left me stranded with nothing else to do! Not remotely the same thing.',
              d: { s: 12, b: -8, r: -2, g: 10 } },
            { tag: 'Back the band', text: 'I took my lap around the track and learned my lesson fast. Doesn\'t matter what I do on my own—people come to see the two of us up there together.',
              reply: '(Breaks into a satisfied grin) Now that I like hearing. Could\'ve saved us twenty years if you\'d said it sooner.',
              d: { s: -4, b: 12, r: 0, g: -10 } }
          ],
          silence: { tag: 'Sip water', text: '(Takes a slow sip of mineral water, letting the question hang)',
            reply: 'Keith shakes his head. "Always buttoned up. Never give an inch."',
            d: { s: 0, b: -3, r: 2, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Pt. 2', depth: 'Core Clash · Life Memoir', timer: 30,
          scene: 'Dessert arrives. Keith scratches his head and brings up Life—the book that put you in a year-long freeze.',
          prompt: 'All right, I know you\'re still steaming about the book. Look, we\'ve busted each other\'s chops our whole lives—calling you bossy, calling you Brenda, that\'s just how we talk. Was it really worth freezing me out for a year?',
          fact: 'Keith\'s 2010 memoir Life took merciless jabs at Mick—including personal digs—infuriating the image-conscious frontman.',
          options: [
            { tag: 'Draw the line', text: 'Calling me a control freak, fine, I can live with the nicknames. Printing private cracks in a bestseller so every reporter on earth could ambush me with them—that crossed a line.',
              reply: '(Drops the grin and taps his ash into the tray) ...Yeah. That bit was a cheap shot. I shouldn\'t have put it in print. I\'m sorry, Mick.',
              d: { s: 4, b: 8, r: 8, g: -9 } },
            { tag: 'Return fire', text: 'Just how we talk? Great—maybe I\'ll write a hardcover detailing every stupid thing you pulled backstage in the seventies and see how much you laugh.',
              reply: 'Ha! Go right ahead—the police already put most of my greatest hits in the papers!',
              d: { s: 12, b: -4, r: 2, g: 5 } },
            { tag: 'Set ground rules', text: 'It\'s sold a few million copies already; staying mad won\'t unprint it. Just one rule going forward: stop using me as promo bait in every interview.',
              reply: 'Right, right, cross my heart—nothing but guitar talk from here on out.',
              d: { s: 0, b: -2, r: 12, g: 2 } },
            { tag: 'Brush it off', text: 'I was furious, sure. Then again, I\'m the idiot who partnered up with you in the first place. Just don\'t do it again, and we\'ll call it square.',
              reply: '(Slaps the table with a huge grin) There he is! That\'s the Mick I know!',
              d: { s: -6, b: 12, r: -2, g: -10 } }
          ],
          silence: { tag: 'Check watch', text: '(Glances down at his wristwatch and lets the silence linger)',
            reply: 'Keith lets out a breath. "All right. I get it—you\'re genuinely pissed."',
            d: { s: 0, b: -2, r: 2, g: 3 } }
        },
        {
          id: 'B1', title: 'Old Pub Courtyard', depth: 'Heart-to-Heart', timer: 20,
          scene: {
            soft: 'The courtyard air feels crisp after the rain. Dinner took the weight off both your shoulders; Keith leans against the wooden fence, lighting a smoke with an easy grin.',
            hard: 'A damp chill hangs in the courtyard after the rain. Neither of you gave an inch at dinner; Keith smokes alone in the corner before finally glancing over.'
          },
          prompt: {
            soft: 'Don\'t let this go to your head, Mick, but out of everybody on this planet, you\'re the only bloke I could\'ve dragged the Stones through fifty years with. Reckon what we\'d be doing if we hadn\'t bumped into each other at that station?',
            hard: 'All right, we\'ve dug up every bone in the yard. Fifty years of scrapping—just give it to me straight: right before we walk out on stage, are you still glad I\'m standing next to you?'
          },
          fact: 'In 2012, the Rolling Stones kicked off their 50th anniversary tour as planned—and kept touring for over a decade more, cementing their place as rock\'s most indestructible odd couple.',
          options: [
            { tag: 'Magic on stage', text: 'Offstage I\'d happily strangle you. Then you hit that first chord, and everything clicks into place. Fifty years on, the stage still feels wrong without you.',
              reply: '(Rubs his fingers together, caught off guard) ...Knock it off, you\'re making me sound respectable. Come on, let\'s grab a drink.',
              d: { s: -2, b: 12, r: 0, g: -11 } },
            { tag: 'Demand discipline', text: 'Depends on you. Show up to rehearsal vaguely on time and stop taking potshots at me in the press, and we\'ll get along fine.',
              reply: 'Ha, deal—I\'ll try to keep my lateness under thirty minutes.',
              d: { s: 2, b: 6, r: 12, g: -5 } },
            { tag: 'Laugh it off', text: 'If we\'d missed that train? I\'d probably be an economics professor, and you\'d be running up a tab at some dive bar. Honestly, this turned out way more fun.',
              reply: '(Cracks up) Professor Jagger? God, what a dull universe that\'d have been!',
              d: { s: 6, b: 12, r: 2, g: -12 } },
            { tag: 'Admit fatigue', text: 'Truthfully? Fighting nonstop while staying chained together gets exhausting sometimes.',
              reply: 'Suit yourself. Long as the guitars still work, I\'m not retiring anytime soon.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Stand beside him', text: '(Smiles faintly and leans against the railing beside him, looking out into the night)',
            reply: 'Keith chuckles under his breath. "Yeah. Say no more, mate."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You\'re ready to tour, and Keith\'s pulling a rare sulk. Don\'t worry—sixty years of fighting couldn\'t kill the Stones; this round won\'t either.',
      oneWayThem: 'Keith\'s got his guitar strapped on and ready to roll, and you\'re the one calling time-out. Not often the frontman pulls the plug first.'
    }
  },
  history: {
    reunion: 'Classic Stones: fight for half a century, trade an apology after the tell-all, and go right back out to tear the roof off the 50th anniversary tour.',
    farewell: 'In real life they never actually stopped touring. Still, calling a graceful timeout for once has its own kind of cool.',
    nitl: 'The Stones breaking up? That\'s rarer than Axl hitting the stage on time—even the real Mick and Keith couldn\'t pull that off.',
    split: 'Congratulations: you just pulled off the one thing Mick and Keith couldn\'t manage in sixty years of fighting—you actually broke up the Rolling Stones.'
  }
};
