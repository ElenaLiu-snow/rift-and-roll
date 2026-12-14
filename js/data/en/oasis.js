/* Oasis · Liam Gallagher × Noel Gallagher
 * Script note: Fictionalized dialogue inspired by public interviews and press reports, not an actual transcript.
 * Setting: 2024 · Manchester (after 15 years of brotherly cold war, on the eve of the reunion announcement)
 * Fact-checked: 2026-12-13
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.oasis = {
  id: 'oasis',
  name: 'Oasis',
  cn: '',
  setting: '2024 · Manchester',
  sleeveColor: '#3a5f8a',
  labelColor: '#e8b44a',
  hook: 'One plum, one guitar, fifteen years of war',
  timeline: [
    ['1994', 'Debut album Definitely Maybe detonates Britpop'],
    ['2009.8', 'Backstage bust-up at Rock en Seine in Paris; Noel quits the same night'],
    ['2010–2023', 'Fifteen years of Twitter jabs and press slagging matches ("Potato" goes viral)'],
    ['2024.8', 'After a 15-year freeze, they announce the 2025 stadium reunion tour']
  ],
  premise: 'Summer 2024. After fifteen years of blocking each other’s numbers, the producers lock Britain’s most famously feuding brothers into the back of the same car.',
  characters: {
    liam: { name: 'Liam Gallagher', role: 'Vocals / Younger Brother', avatar: 'liam' },
    noel: { name: 'Noel Gallagher', role: 'Guitar / Songwriter / Older Brother', avatar: 'noel' }
  },
  sides: {
    /* ============ You play Liam, facing Noel ============ */
    liam: {
      me: 'liam',
      opp: 'noel',
      blurb: 'All mouth and swagger, Twitter warrior, permanently zipped into a parka. Talks the loudest trash—and wants the band back more than anyone.',
      difficulty: 4,
      guardStart: 60,
      softAt: 52,
      moods: [
        { max: 42, text: 'Noel’s brow uncreases; there’s almost a smirk tugging at his mouth' },
        { max: 64, text: 'Noel folds his arms, wearing his best "go on then, entertain me" face' },
        { max: 999, text: 'Noel rolls his eyes so hard he’s one line away from bailing out of the car' }
      ],
      stations: [
        {
          id: 'A1', title: 'Backseat Reunion', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Grey Manchester drizzle outside. You climb into the backseat in your trademark army-green parka. Noel’s already sitting there and gives you the once-over.',
          prompt: 'A parka in the middle of summer, and the shades still on. What’s the matter—too bright in here, or are you hiding the extra stone you’ve put on over the last fifteen years?',
          fact: 'Liam has practically lived in parkas and round sunglasses for decades, while Noel is legendary for deadpan, merciless digs at his little brother.',
          options: [
            { tag: 'Drop "Potato"', text: 'Look who’s talking, you massive potato. Same lid as fifteen years ago—looks like you just rolled off the supermarket veg aisle.',
              reply: '(snorts) Brilliant. Straight into the Twitter greatest hits. Not a single new gag in the locker.',
              d: { s: 12, b: -6, r: -2, g: 8 } },
            { tag: 'Self-deprecating banter', text: 'It’s proper Manchester rock ’n’ roll uniform, mate, wouldn’t expect you to get it. More to the point, you actually got in the same car—hell must’ve frozen over.',
              reply: '…I only showed up for Mam’s sake. Otherwise I wouldn’t cross the street to listen to you waffle.',
              d: { s: 6, b: 6, r: 0, g: -4 } },
            { tag: 'Rare soft spot', text: 'Give it a rest with the fashion tips. Fifteen years without sitting this close feels mental, doesn’t it? You keeping alright?',
              reply: '(clears his throat) …Yeah, not bad. Your voice actually sounds sharper than it did a few years back.',
              d: { s: -4, b: 10, r: 2, g: -9 } },
            { tag: 'Ask the fee', text: 'Forget the coat—how much did the producers pay to drag you down here? Let’s get the numbers straight before we start.',
              reply: 'Relax, it’s nowhere near what you rake in turning yourself into a walking billboard for your clothing line.',
              d: { s: 2, b: -6, r: 10, g: 6 } }
          ],
          silence: { tag: 'Zip up parka', text: '(zips the parka right up to your nose and stares out the window)',
            reply: 'Noel scoffs, "What, big man behind a keyboard and suddenly mute in person?"',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner of Reckoning · Pt. 1', depth: 'Core Clash · Paris Backstage, 2009', timer: 30,
          scene: 'At dinner, the waiter drops off a fruit platter—two plums sitting right on top. Noel stares at it and nudges one with his fork.',
          prompt: 'Backstage in Paris, 2009. First you peg a plum at the wall, then you pick up my acoustic and swing it like an axe an inch from my face. Liam, we’ve had a hundred punch-ups—do you honestly think I overreacted that night?',
          fact: 'On August 28, 2009, minutes before Oasis were due onstage at Rock en Seine in Paris, a backstage row erupted. According to Noel, Liam threw a plum at the wall and wielded Noel’s guitar like an axe, prompting Noel to quit that night.',
          options: [
            { tag: 'Own the guitar', text: 'Swinging your guitar was out of order, I’ll cop to that—red mist came down. But you were taking the piss out of my gear and my voice in front of a room full of people. What did you think was gonna happen?',
              reply: '…Alright, I was mouthing off a bit. Still, I’d played that guitar for fifteen years. Minute you raised it, I knew we were done.',
              d: { s: 2, b: 9, r: 6, g: -8 } },
            { tag: 'Deny it all', text: 'You walked out over that? Bollocks. You’d wanted out for ages so you could go solo and play boss man—Paris was just the excuse you were waiting for!',
              reply: '(slams his fork onto the plate) Right! It was all a master plan, and you swinging a Gibson at my head was just cooling me down, yeah?',
              d: { s: 14, b: -10, r: -4, g: 12 } },
            { tag: 'Blame the burnout', text: 'We were both losing the plot that night. Months on the road nonstop, backstage was a powder keg. If it hadn’t blown in Paris, it’d have blown at the next gig.',
              reply: '…Can’t argue with that. By that summer the wheels had well and truly come off.',
              d: { s: 2, b: 5, r: 12, g: -5 } },
            { tag: 'Flat-out apologize', text: 'Fair enough, Paris was on me. Lost my head, smashed your guitar, wrecked the show. That’s fifteen years overdue—I’m sorry.',
              reply: '(stares at you for five solid seconds) …Did someone spike your drink tonight? Alright. I heard you.',
              d: { s: -10, b: 12, r: 0, g: -11 } }
          ],
          silence: { tag: 'Twirl the fork', text: '(picks up a fork and spins it idly between your fingers without a word)',
            reply: 'Noel shakes his head. "Yeah, still got that thick skull, haven’t you?"',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner of Reckoning · Pt. 2', depth: 'Core Clash · 15 Years of Tweets', timer: 30,
          scene: 'The mains are cleared. Noel pulls out his phone, scrolls twice, and reads out one of your vintage tweets.',
          prompt: 'We split up, fine. So why spend fifteen years slagging me off on Twitter, dragging my wife into it, and begging me to ring you for a reunion? Calling me a cunt in one tweet and asking me home in the next—how does that even work in your head?',
          fact: 'Across the fifteen-year split, Liam became a relentless Twitter presence—alternating between calling Noel "Potato" and publicly pleading for an Oasis reunion.',
          options: [
            { tag: 'Unapologetic logic', text: 'I slagged you off ’cause you deserved it, and I shouted for a reunion ’cause Oasis belongs to both of us! Where’s the contradiction? There isn’t one!',
              reply: '(laughs despite himself) Only you in the whole of England could sound that proud of being completely unhinged.',
              d: { s: 10, b: 2, r: -4, g: -2 } },
            { tag: 'Admit the truth', text: 'If I didn’t @ you every other day, you wouldn’t even pick up my calls! Taking a swipe at you was the only way I knew you were still reading—otherwise we’d have turned into total strangers.',
              reply: '(looks down and takes a sip of water) …Would it kill you to just send a normal text?',
              d: { s: -2, b: 12, r: 2, g: -10 } },
            { tag: 'Fire back', text: 'Oh, and you were a saint in interviews? Calling me "a man with a fork in a world of soup"? We traded shots from opposite ends of town—neither of us kept our mouths shut.',
              reply: 'Mine’s called wit. Yours is playground name-calling. Bit of a difference.',
              d: { s: 8, b: -4, r: 8, g: 5 } },
            { tag: 'Call a truce', text: 'Alright, those tweets were childish, and bringing family into it was out of line. No more online nonsense—if I’ve got something to say, I’ll say it to your face.',
              reply: '…Good. Leaving family out of it—that’s the line.',
              d: { s: -6, b: 10, r: 8, g: -9 } }
          ],
          silence: { tag: 'Lock the phone', text: '(shrugs and flips your phone face-down on the table)',
            reply: 'Noel lets out a dry laugh. "Only brave behind a screen, then."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Mam’s Hallway', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After dinner, you swing by your mum’s place in Manchester. She puts the kettle on and slips into the kitchen. With most of the old poison talked out at dinner, Noel leans against the hallway wall looking at childhood photos.',
            hard: 'You stop by your mum’s house in Manchester to pick something up. Dinner went sideways, and you collide head-on in the narrow hallway. Neither budges; Noel speaks up, stone-faced.'
          },
          prompt: {
            soft: 'Every Christmas Mam sighs and says she wishes she’d bought a dog instead of having the two of us. Forget the band, forget the money—be straight with me, Liam. In fifteen years, did you ever miss having me as your brother, even for a minute?',
            hard: 'Mam’s right there in the kitchen, so let’s not have a screaming match. Just tell me straight: strip away the Oasis cash cow, do you even think of me as your brother anymore?'
          },
          fact: 'Their mother, Peggy Gallagher, openly hoped for years that her sons would make peace, saying in interviews that her greatest wish was simply for Liam and Noel to talk again.',
          options: [
            { tag: 'Drop the act', text: 'Course I did, you daft sod! I’m singing your songs every night, fifty thousand people belting out Live Forever with me—you think I don’t feel that? Stop making Mam worry.',
              reply: '(turns toward the framed photos on the wall) …Pack it in, will you? Mam walks out now, she’ll think I’m winding you up again.',
              d: { s: 2, b: 12, r: 0, g: -12 } },
            { tag: 'Brother for life', text: 'Doesn’t matter how hard we row, you’re still my brother. Back when we were kids, anyone tried it on with me, you stepped in. I haven’t forgotten that.',
              reply: '…Yeah. You were a lot easier to look after back then.',
              d: { s: -2, b: 12, r: 4, g: -11 } },
            { tag: 'Separate business', text: 'You’re always my brother—Christmas dinner’s no problem. Just keep the work ledger separate from the family table from now on.',
              reply: 'Deal. Business stays at work, family stays at home. First grown-up thing you’ve said all night.',
              d: { s: 2, b: 6, r: 12, g: -5 } },
            { tag: 'Keep walls up', text: 'Miss you? I’ve been flat out on my own tour, mate, haven’t got time for nostalgia. Only came today ’cause Mam asked.',
              reply: '(nods once) Sound. Keeps things simple, then.',
              d: { s: 12, b: -10, r: 0, g: 12 } }
          ],
          silence: { tag: 'Pass the tea', text: '(picks up a mug of tea your mum left on the side table and hands it to him quietly)',
            reply: 'Noel takes the mug and has a sip. "…Nobody makes a brew like Mam."',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'For once you put your pride down to get Oasis back together, and Noel’s still playing hard to get. Hang tight—in real life it took him until 2024 to budge.',
      oneWayThem: 'Miracles do happen: Noel actually said yes, and you—the bloke who spent fifteen years begging for a reunion—walked away at the finish line.'
    },

    /* ============ You play Noel, facing Liam ============ */
    noel: {
      me: 'noel',
      opp: 'liam',
      blurb: 'Dry-tongued, too proud to blink first, holding all the songwriting cards. Swears blind he’ll never look back—yet remembers every single lyric.',
      difficulty: 3,
      guardStart: 54,
      softAt: 50,
      moods: [
        { max: 40, text: 'Liam breaks into a grin—suddenly he’s that cheeky kid from Burnage again' },
        { max: 62, text: 'Liam bounces his knee, chewing gum with his eyes darting around' },
        { max: 999, text: 'Liam tilts his chin at the ceiling, primed to kick off any second' }
      ],
      stations: [
        {
          id: 'A1', title: 'Backseat Reunion', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside the Manchester people carrier. Liam swaggers in wearing his parka, pulls off his round shades, and jerks his chin at you.',
          prompt: 'Alright, Potato? Finally crawled out of your mansion then? Been down in London that long, do you even remember your way round Manchester?',
          fact: 'Liam spent years mocking Noel’s move to London as "forgetting his Manchester roots" and famously christened him "Potato."',
          options: [
            { tag: 'Deadpan clapback', text: 'I know every street here, thanks. Question is, in fifteen years, have you learned more than two new words to go with that nickname?',
              reply: 'Haha, if it ain’t broke! One tweet from me and half the country’s howling.',
              d: { s: 10, b: 2, r: 2, g: -2 } },
            { tag: 'Mock his parka', text: 'Sitting in a sauna wearing an army coat in July—I reckon you’ve finally cooked whatever’s left of your brain.',
              reply: 'Jog on, it’s called style. Dressed like an estate agent and lecturing me on rock ’n’ roll?',
              d: { s: 12, b: -6, r: -2, g: 7 } },
            { tag: 'Give rare praise', text: 'Save the comedy routine. Good to see you, Liam. Caught some clips of your Knebworth gig—you sounded mega.',
              reply: '(stops chewing mid-bite) …Wait, what? You actually watched my gig?',
              d: { s: -4, b: 12, r: 2, g: -10 } },
            { tag: 'All business', text: 'Skip the small talk. I’ve got the train back to London tonight, so let’s get through this and keep it moving.',
              reply: 'Tch. Still looking down your nose at everyone, aren’t you?',
              d: { s: 2, b: -6, r: 12, g: 6 } }
          ],
          silence: { tag: 'Shut your eyes', text: '(leans back against the headrest and shuts your eyes, refusing the bait)',
            reply: 'Liam curls his lip. "Alright, play the ice man. Keep it up."',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner of Reckoning · Pt. 1', depth: 'Core Clash · Who Was Oasis', timer: 30,
          scene: 'Halfway through dinner, Liam sets his glass down and fixes you with a stare—finally asking the question he’s sat on for half a lifetime.',
          prompt: 'Let’s have it straight, Noel. You wrote the tunes, never once tried to nick credit for that. But back in the band, did you just see me as your hired mouthpiece—like any bloke could’ve stepped up to the mic?',
          fact: 'Noel penned nearly all of Oasis’s classics, yet Liam’s unmistakable snarl and stage presence defined the band’s soul—fuelling a lifelong tug-of-war over who really was Oasis.',
          options: [
            { tag: 'Credit his voice', text: 'Bollocks. If I thought anyone could sing them, I’d have sung them myself. Live Forever and Supersonic don’t mean half as much without your voice on them.',
              reply: '(fights back a grin and fakes a cough) …If you’d said that in 2009, I wouldn’t have gone near your guitar.',
              d: { s: -2, b: 12, r: 4, g: -11 } },
            { tag: 'Call out chaos', text: 'I never thought you were spare parts. What drove me mental was you blowing your voice before gigs, skipping rehearsals, throwing tantrums, and using the band as your personal punchbag.',
              reply: 'So when I had a rough night, your big solution was going to the papers and making me look like a mug?',
              d: { s: 10, b: -6, r: 8, g: 8 } },
            { tag: 'Pull rank', text: 'Without the songs I wrote, you’d still be kicking round Burnage with nothing to do. I took the bigger cut and made the calls—end of story.',
              reply: '(slaps the table) Sound! Stay tucked up in bed with your royalty statements for the rest of your life, then!',
              d: { s: 14, b: -10, r: -2, g: 12 } },
            { tag: 'Split the credit', text: 'I put the words on the page, you put them in the chests of a million people. We both did alright on our own, sure—but together, that’s Oasis.',
              reply: '…Alright. That’s fair. I’ll take that.',
              d: { s: 2, b: 8, r: 10, g: -7 } }
          ],
          silence: { tag: 'Cut your steak', text: '(slowly saws into your steak, letting the silence stretch)',
            reply: 'Liam gives a bitter laugh. "See? Silence says it all."',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner of Reckoning · Pt. 2', depth: 'Core Clash · The 15-Year Freeze', timer: 30,
          scene: 'Dessert hits the table. Liam leans back in his chair and brings up fifteen years of olive branches you flatly snapped in half.',
          prompt: 'Say Paris in ’09 was on me—I apologize, buy you a new guitar, done. Fifteen years I’ve been shouting for a reunion, and every interview you freeze me out with "never happening." How much do you actually hate me?',
          fact: 'Throughout the 15-year estrangement, Liam repeatedly floated a reunion in public while Noel stood firm against it—until the truce of August 2024.',
          options: [
            { tag: 'Name the hurt', text: 'Forget the guitar. What pissed me off was you calling for a reunion in one breath and dragging my family through the mud in the next, sicking your followers on us. Would you sign a tour contract with someone doing that?',
              reply: '(rubs the back of his neck) …Alright, fair play. Dragging your family in was a cheap shot.',
              d: { s: 4, b: 8, r: 8, g: -8 } },
            { tag: 'Stay defiant', text: 'Don’t flatter yourself—I haven’t got the energy to hate you. I’m writing my own records, doing my own tours, loving life. Why sign back up to be your babysitter?',
              reply: 'Great, keep enjoying yourself then. Waste of bloody time coming down here!',
              d: { s: 12, b: -10, r: 0, g: 12 } },
            { tag: 'Admit stubbornness', text: 'Truth is, the anger burned out years ago. We’re just both too stubborn—whoever blinked first felt like they’d lost. Blink once, and fifteen years are gone.',
              reply: '(chuckles and lets out a breath) Mam wasn’t wrong. Both our heads are solid concrete.',
              d: { s: -4, b: 12, r: 4, g: -10 } },
            { tag: 'Talk logistics', text: 'A reunion isn’t a tweet. Rehearsals, profit splits, cancellation insurance—every bit of it is ten times harder than it was fifteen years ago.',
              reply: 'Is there anything inside your head besides spreadsheets and contracts?',
              d: { s: 2, b: -4, r: 12, g: 4 } }
          ],
          silence: { tag: 'Sip your tea', text: '(lifts your teacup, blows across the steam, and says nothing)',
            reply: 'Liam sighs. "Yeah, knew I wouldn’t get a straight answer out of you."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Mam’s Hallway', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'You stop by your mum’s in Manchester for a cuppa. She slips into the kitchen to give her boys some air. Dinner cleared a lot of the old static, and Liam leans quietly against the hallway wall.',
            hard: 'Back at your mum’s to pick up some bits. Dinner ended on a sour note, and you run straight into each other in the narrow hall. Liam’s hands are shoved in his pockets, his tone sharp.'
          },
          prompt: {
            soft: 'Noel, Mam just whispered to me she’s scared she’ll never see us share one proper Christmas dinner again. Forget the band—can we just be brothers again?',
            hard: 'Mam’s right in the kitchen, so no shouting. Give it to me straight: once the cameras turn off today, are we brothers again, or playing dead till we’re in the ground?'
          },
          fact: 'In August 2024, Oasis announced their 2025 reunion world tour with the statement: "The guns have fallen silent. The stars have aligned. The great wait is over." Millions scrambled for tickets worldwide.',
          options: [
            { tag: 'Christmas dinner', text: 'I’ll come back to Manchester this Christmas. Proper family dinner. Just keep your trap shut and don’t flip the table over the turkey.',
              reply: '(breaks into a wide grin and punches your shoulder) Done! Not a single nickname all night, swear down!',
              d: { s: 4, b: 12, r: 2, g: -12 } },
            { tag: 'Claim your brother', text: 'You’re my little brother. We can tear strips off each other all day, but if things really went south, you know I’d be there. Fifteen years is long enough—stop putting Mam through it.',
              reply: '(actually looks a bit sheepish) …Yeah, alright. You’ve got a point, big bro.',
              d: { s: -2, b: 12, r: 4, g: -11 } },
            { tag: 'Take it slow', text: 'Start by saving my number again and having a phone call now and then. Don’t expect 1995 overnight—we’ll take it one step at a time.',
              reply: 'Deal. Beats shouting at you on Twitter.',
              d: { s: 2, b: 6, r: 12, g: -5 } },
            { tag: 'Keep your distance', text: 'I’ll swing by for Mam on holidays, sure. But you and me are oil and water—staying out of each other’s hair keeps the peace.',
              reply: 'Fine. Same old Noel. Cold as ice.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Pat his back', text: '(gives him a quick pat on the back as you brush past, saying nothing)',
            reply: 'Liam grins under his breath. "Alright. Got it."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You finally blinked first—and Liam suddenly played it coy. Don’t worry, give him an hour at home and he’ll be tweeting second thoughts anyway.',
      oneWayThem: 'Liam’s laced up and ready for the mic, while you kept the drawbridge raised—just like you did for fifteen straight years.'
    }
  },
  history: {
    reunion: 'Summer 2024—rock fans around the globe were praying for this exact moment, and you just beat the Gallaghers to their own historic reunion!',
    farewell: 'In real life they announced the stadium reunion in 2024—but even getting back to one peaceful Christmas dinner as brothers is already a win.',
    nitl: 'Just like Noel swore blind in every interview for fifteen years. Lucky for the rest of us, reality delivered a plot twist in the summer of 2024.',
    split: 'Congrats—you’ve faithfully recreated the entire 2009–2023 Oasis Twitter soap opera, bar for bar.'
  }
};
