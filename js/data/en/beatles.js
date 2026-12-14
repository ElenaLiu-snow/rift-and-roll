/* The Beatles · Paul McCartney × John Lennon
 * Script note: Fictionalized dialogue based on public accounts, not a verbatim transcript.
 * Setting: 1973 · New York (after the 1971 diss-track feud, before the 1974 thaw)
 * Historical check: 2026-12-12
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.beatles = {
  id: 'beatles',
  name: 'The Beatles',
  cn: '',
  setting: '1973 · New York',
  sleeveColor: '#2f4f6f',
  labelColor: '#e8b44a',
  hook: 'From songwriting partners to courtroom opponents',
  timeline: [
    ['1967', 'Manager Brian Epstein dies; band business starts unraveling'],
    ['1969', 'The band splits 3–1 over new manager Allen Klein'],
    ['Apr 1970', 'Paul announces he is leaving; The Beatles effectively break up'],
    ['Dec 1970', 'Paul sues his three bandmates to legally dissolve the partnership'],
    ['1971', '"Too Many People" and "How Do You Sleep?" trade shots on wax']
  ],
  premise: 'Autumn 1973. The lawsuits still haven’t fully settled, and the two of them haven’t shared a civil meal in over two years. The show’s producers have put them in the same car in New York.',
  finalCards: [
    { key: 'reunite', name: 'One More Song', en: 'ONE MORE SONG' },
    { key: 'apart', name: 'Solo Career', en: 'SOLO CAREER' },
    { key: 'never', name: 'Let It Be', en: 'LET IT BE' }
  ],
  characters: {
    paul: { name: 'Paul McCartney', role: 'Bass / Vocals', avatar: 'paul' },
    john: { name: 'John Lennon', role: 'Guitar / Vocals', avatar: 'john' }
  },
  sides: {
    /* ============ Playing as Paul, facing John ============ */
    paul: {
      me: 'paul',
      opp: 'john',
      blurb: 'Polished, particular, perpetually organizing—used to swallowing a sting with a smile.',
      difficulty: 4,
      guardStart: 58,
      softAt: 52,
      moods: [
        { max: 42, text: 'John nudges his round specs up; the edge leaves his mouth' },
        { max: 64, text: 'John tilts his head toward the window, hard to read' },
        { max: 999, text: 'John folds his arms, clearly done with small talk' }
      ],
      stations: [
        {
          id: 'A1', title: 'The Car Ride', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside a black town car weaving through New York traffic. You’re in a tailored blazer; John’s slouched in the corner in a battered army jacket, giving you a slow once-over.',
          prompt: 'Blimey, still buttoned up to the chin, aren’t you, Mr. McCartney? Dressing for a board meeting just to sit in the back of a telly car?',
          fact: 'In the late Beatles era, Paul was usually the one chasing studio schedules and minding the band’s image, while John grew allergic to the polish—sparring over work habits on tape almost daily.',
          options: [
            { tag: 'Return fire', text: 'Look who’s talking, Mr. Lennon. That jacket makes it look like you’re about to hijack a soapbox on Fifth Avenue.',
              reply: '(snorts) Better than looking like an A&R suit. Fair play, though—your tongue hasn’t gone soft.',
              d: { s: 10, b: 0, r: 2, g: 3 } },
            { tag: 'Self-deprecate', text: 'Just trying not to look rough on camera. Besides, you weren’t complaining when we used to wear the matching suits and take a bow.',
              reply: '...Don’t remind me of those bloody suits, my skin still crawls thinking about them. (But his shoulders drop an inch.)',
              d: { s: -2, b: 9, r: 2, g: -7 } },
            { tag: 'Call out jab', text: 'Three minutes in the car and you’re already having a go. Can we just talk like normal people today?',
              reply: 'Having a go? It was a joke, Paul. Still can’t take a ribbing, can you?',
              d: { s: 4, b: -5, r: 8, g: 6 } },
            { tag: 'Pull rank', text: 'I dress like this because somebody in this outfit still had to look like a grown-up.',
              reply: 'Give it a rest. That whole "I’m holding it all together" act hasn’t changed a bit.',
              d: { s: 12, b: -7, r: 0, g: 9 } }
          ],
          silence: { tag: 'Look out window', text: '(Offers a polite smile, lets it slide, and turns toward the Manhattan streetscape.)',
            reply: 'John shrugs and starts humming something flat under his breath. The back seat goes stiff.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Part I', depth: 'Core Clash · 1970 Lawsuit', timer: 30,
          scene: 'Dinner arrives. Sitting at the edge of the table is a photocopy of a late-1970 newspaper clipping: "Paul McCartney Sues The Beatles."',
          prompt: 'Even if you couldn’t stand Allen Klein, we voted three to one. And what’d you do? Slapped all three of us with a writ. Paul, what kind of mate does that?',
          fact: 'After Brian Epstein died, John, George, and Ringo backed American businessman Allen Klein to run Apple, while Paul fiercely opposed him. On Dec 31, 1970, on legal advice, Paul filed suit in London’s High Court to dissolve the partnership before Klein could lock up the assets. By 1973, the other three discovered Klein’s accounting irregularities and fired him too.',
          options: [
            { tag: 'Cite the facts', text: 'If I hadn’t sued, my royalties and our publishing would’ve been locked in Klein’s vault. You three just sacked him yourselves—so tell me I called it wrong.',
              reply: 'Alright, you were right, happy now? You saved the ledger and dragged fifteen years of friendship into court while you were at it.',
              d: { s: 8, b: -5, r: 12, g: 6 } },
            { tag: 'Explain no choice', text: 'The lawyers told me the only legal way to rescue The Beatles from Klein was to sue the partnership. It was never aimed at the three of you.',
              reply: '...I get the legalities now. Still didn’t stop every paper in the world from printing "Paul Sues John." You think that didn’t burn?',
              d: { s: 0, b: 9, r: 8, g: -8 } },
            { tag: 'Push back hard', text: 'Three to one meant I had to sign my life away? Klein had you lot wrapped around his finger—I wasn’t jumping off the cliff to keep you company.',
              reply: 'Right, always the only clever one in the room. And the three of us were just thick, yeah?',
              d: { s: 14, b: -10, r: -4, g: 12 } },
            { tag: 'Own the hurt', text: 'The way I handled the lawsuit was brutal. Even if the assets were at stake, serving writs on my own mates was a rotten thing to do.',
              reply: '(sets his spoon down by the soup bowl and lets out a quiet sigh) ...Forget it. Klein turned out to be a crook to all of us anyway.',
              d: { s: -10, b: 12, r: -4, g: -9 } }
          ],
          silence: { tag: 'Fold napkin', text: '(Looks down and folds your napkin into a neat square without raising your eyes.)',
            reply: '"Funny—you weren’t shy about sending the lawyers in, and now you’ve got nothing to say?"',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Part II', depth: 'Core Clash · Diss Tracks', timer: 30,
          scene: 'The mains are cleared; the waiter sets down two black coffees. John leans forward over the table, bringing up the 1971 war on wax.',
          prompt: 'Don’t just point at "How Do You Sleep?" like I swung out of nowhere. You started taking sly digs on Ram—"too many people preaching practices"—I just pulled the curtains open.',
          fact: 'In May 1971, Paul’s "Too Many People" (on Ram) jabbed at John for preaching and taking his piece of the cake. That September, John fired back on Imagine with "How Do You Sleep?"—mocking that the only thing Paul had done was "Yesterday," with George Harrison playing slide guitar on the track.',
          options: [
            { tag: 'Admit the dig', text: 'Alright, I slipped a few jabs into "Too Many People"—I was steaming at the time. Still, going straight for my throat on "How Do You Sleep?" and roping George in? That was cold.',
              reply: '...I was seeing red back then. Halfway through writing it I knew it was over the line, honestly, but the tape was rolling.',
              d: { s: 4, b: 8, r: 4, g: -7 } },
            { tag: 'Play innocent', text: 'I wrote "too many people"—never dropped your name once. You’re the one who put the shoe on. Meanwhile you slagged off "Yesterday" so loud half of London heard it.',
              reply: 'Save the word games, Paul. Those little needles you hide in your lyrics draw blood better than anybody.',
              d: { s: 12, b: -6, r: 2, g: 10 } },
            { tag: 'State the facts', text: 'We’ve always fought inside the songs—this time we just stopped hiding it. The records are pressed; arguing over who threw the first stone gets us nowhere.',
              reply: 'Cool as ice, aren’t you. Fine. Call it even then?',
              d: { s: 0, b: 0, r: 12, g: 2 } },
            { tag: 'Call it quits', text: 'I threw the first sly punch in a lyric, I’ll own that. If you got it out of your system, can we turn the page?',
              reply: '(lets out a dry laugh and shakes his head) ...Truth is, soon as the vocal was done I felt like a right idiot. Two grown blokes in their thirties having a scrap on vinyl.',
              d: { s: -8, b: 10, r: -2, g: -8 } }
          ],
          silence: { tag: 'Sip coffee', text: '(Lifts the black coffee and takes a sip, wincing slightly at the bitterness.)',
            reply: 'John watches you with a crooked grin: "Right. Gotta keep up appearances, even when you’re fuming."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'The Dakota Stairwell', depth: 'Private Word', timer: 20,
          scene: {
            soft: 'After dinner, the two of you duck into the stairwell outside the Dakota to get out of the wind. Dinner cleared out plenty of old poison; John leans against the brick wall, the spikes finally down.',
            hard: 'After dinner, you wait for the car in the stairwell downstairs. Dinner went sour fast, and neither of you says a word until John stubs out his cigarette and speaks up.'
          },
          prompt: {
            soft: 'Every day somebody’s asking when The Beatles are getting back together, or blaming Yoko for breaking us up—and you know damn well it wasn’t her. Forget the band name for a second: stripped of all that, are we still mates?',
            hard: 'The press keeps begging for a reunion, though we both know that ship’s sailed. Give it to me straight: without The Beatles holding us in the same room, is there anything left between us?'
          },
          fact: 'Paul later stated publicly many times that Yoko Ono did not break up The Beatles—the band was already coming apart from within. From 1974 onward, John and Paul patched things up, often phoning each other in New York to talk about baking bread, cats, and raising kids.',
          options: [
            { tag: 'Be mates first', text: 'Forget any reunion talk for now. I just miss sitting around a front room with two acoustics, messing about with chord changes. Come by sometime—no contracts, just hang out.',
              reply: '(pauses a long beat, then smiles) ...Yeah, alright. Long as you don’t make me do twenty takes.',
              d: { s: 2, b: 12, r: 2, g: -12 } },
            { tag: 'Speak honestly', text: 'Look, sometimes your mouth drives me up the wall. But when it comes to what I’m actually trying to say in a song, nobody else on earth gets it like you.',
              reply: '...Oh, stow the soppy stuff. (Still, you can tell it landed.)',
              d: { s: 0, b: 10, r: 6, g: -9 } },
            { tag: 'Ditch the press', text: 'The band’s done, sure, but we can still be mates at our own pace. No more talking through the music papers—just pick up the phone.',
              reply: 'On that we agree. Half the rubbish they print about us makes me want to deck somebody.',
              d: { s: 4, b: 5, r: 10, g: -4 } },
            { tag: 'Draw the line', text: 'Honestly? Going solo these past few years—not having to tiptoe around whatever mood you woke up in—it’s been a relief.',
              reply: 'Fair enough. Best of luck with the new band then, Paul.',
              d: { s: 12, b: -10, r: 2, g: 12 } }
          ],
          silence: { tag: 'Watch the river', text: '(Stands beside him looking out toward the river, in no rush to answer.)',
            reply: 'John doesn’t push either. Two lads from Liverpool just stand there in the New York wind for a few quiet minutes.',
            d: { s: 0, b: 4, r: 0, g: -3 } }
        }
      ],
      oneWay: 'You reached out first, though John hadn’t quite dropped his guard yet. Thankfully in real life, after 1974 they actually found that friendship again.',
      oneWayThem: 'John wanted to give it another shot, while you figured it was healthier to keep walking your own road. Sometimes leaving the best years on vinyl is its own kind of grace.'
    },

    /* ============ Playing as John, facing Paul ============ */
    john: {
      me: 'john',
      opp: 'paul',
      blurb: 'Sharp-tongued, blunt, allergic to phoniness—yet thinner-skinned underneath than anyone.',
      difficulty: 3,
      guardStart: 54,
      softAt: 50,
      moods: [
        { max: 40, text: 'Paul drops the PR smile and actually looks at ease' },
        { max: 62, text: 'Paul keeps a polite smile fixed, turning his coffee cup in his hands' },
        { max: 999, text: 'Paul sits ramrod straight, visibly biting back his temper' }
      ],
      stations: [
        {
          id: 'A1', title: 'The Car Ride', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside the town car in New York. Paul got here early and hands you a hot cup of tea, polite as a hotel concierge.',
          prompt: 'Hit traffic on the way over? Here, have a hot tea. Oh, and I ran through the rundown with the director—let’s try not to make things too frosty today, yeah?',
          fact: 'Even in the Get Back footage, Paul naturally steps in to organize the room and smooth over tension—a habit John often found suffocating, feeling managed before he’d even sat down.',
          options: [
            { tag: 'Needle him', text: 'Two seconds in and you’re already directing the crew? Ease up a bit, Paul.',
              reply: '(gives a tight smile) Just trying to keep things smooth. Fine—your show, I’ll zip it.',
              d: { s: 10, b: -5, r: 2, g: 6 } },
            { tag: 'Crack a joke', text: 'Sure thing—long as you don’t make me put on a suit and sing "Yesterday" in the back seat, we’ll get along great.',
              reply: '(can’t help laughing) Relax, I left the acoustic at home.',
              d: { s: 8, b: 6, r: 0, g: -4 } },
            { tag: 'Take the tea', text: 'Cheers. Been ages since I had a brew made by you—still remember no sugar?',
              reply: '...Course I remember. (The rehearsed politeness melts right off his face.)',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Cut to chase', text: 'Frosty or not, if we’re doing this, let’s talk straight instead of putting on a reunion act for the cameras.',
              reply: '...Right. No pleasantries then.',
              d: { s: 2, b: -4, r: 10, g: 4 } }
          ],
          silence: { tag: 'Hold the cup', text: '(Takes the paper cup in both hands and doesn’t say a word.)',
            reply: 'Paul watches you for a beat, drops the host act, and lets the car go quiet.',
            d: { s: 0, b: -2, r: 0, g: 2 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Part I', depth: 'Core Clash · 1971 Diss Tracks', timer: 30,
          scene: 'At dinner, a copy of Imagine sits propped on a display shelf nearby. Paul catches sight of the sleeve and lets out a breath.',
          prompt: 'Forget the lawsuit for a minute, John. When you wrote "How Do You Sleep?"—saying the only thing I ever did was "Yesterday"—did you actually believe that?',
          fact: 'In 1971, John put the scorching "How Do You Sleep?" on Imagine, aiming straight at Paul. Paul later admitted the song genuinely hurt him at the time.',
          options: [
            { tag: 'Own the sting', text: 'Course I didn’t mean it. You’d just slapped me with a lawsuit, then I heard those digs on Ram—I saw red and swung where I knew it’d hurt.',
              reply: '...I figured you didn’t mean half of it. Still, hearing it pressed on vinyl with the whole world spinning it? That was rough.',
              d: { s: -4, b: 11, r: 4, g: -9 } },
            { tag: 'Bring up Ram', text: 'When you were taking cheap shots at me and Yoko on "Too Many People," did you stop to wonder how that sounded to me? At least I don’t hide behind hints.',
              reply: 'Mine were a couple of passing gripes. You took ten years of history and stomped it into the floorboards.',
              d: { s: 12, b: -8, r: 0, g: 10 } },
            { tag: 'Be blunt', text: 'Half of that song was aimed at you, and the other half was me tearing into myself. Once it was down on tape, I let it go. I wasn’t trying to hold a lifelong grudge.',
              reply: '(shakes his head with a wry smile) Your way of blowing off steam comes with a hell of a price tag.',
              d: { s: 4, b: 6, r: 8, g: -5 } },
            { tag: 'Double down', text: 'Least I said it to your face on wax—beats grinning for the cameras while your lawyers draw up the papers.',
              reply: '(his face goes ice cold) Fine. Looks like there’s no point finishing dinner then.',
              d: { s: 14, b: -10, r: -4, g: 12 } }
          ],
          silence: { tag: 'Eat your soup', text: '(Keeps your head down over the soup bowl, pretending not to hear.)',
            reply: 'Paul glances across the table, drops it, and quietly sets down his fork.',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Part II', depth: 'Core Clash · Who Broke Up the Band', timer: 30,
          scene: 'Dessert hits the table. Paul hesitates for a second, then lays out the grievance he’s carried for three years.',
          prompt: 'And another thing—the 1970 split. You’re the one who walked into that meeting and said you wanted a "divorce," then let Klein talk us into keeping quiet for the new deal. So when I finally went public, the whole world blamed me for breaking up The Beatles.',
          fact: 'In September 1969, John first told the band he wanted a "divorce" from The Beatles, though Allen Klein urged everyone to keep it quiet while renegotiating royalties. Six months later Paul made his departure public first—leaving him to take the blame for decades.',
          options: [
            { tag: 'Take the blame', text: 'I owe you one for that, Paul. I called time first and left you out in the rain to take the flak. I bottled it instead of backing you up.',
              reply: '(looks down, turning his coffee cup slowly, voice barely above a whisper) ...Honestly, that’s all I ever wanted to hear. Carrying that can for three years was exhausting.',
              d: { s: -8, b: 12, r: 4, g: -11 } },
            { tag: 'Point to press', text: 'Sure, I said I wanted out first—but you’re the one who handed the press a Q&A just in time to plug your solo record. Neither of us is a saint here.',
              reply: 'I put out that statement because I couldn’t stomach pretending the band was still alive! Not to shift records!',
              d: { s: 10, b: -6, r: 4, g: 8 } },
            { tag: 'Blame business', text: 'The band was already dead; who read the eulogy didn’t change a thing. Klein kept the gag on us—we were both boxed in by the contracts.',
              reply: 'Maybe so... except nobody was throwing bricks at Klein’s window.',
              d: { s: 2, b: 0, r: 12, g: 2 } },
            { tag: 'Clear the air', text: 'People just love a villain—first they blamed you, then they blamed Yoko. Both of us know four lads in their twenties couldn’t stay locked in that pressure cooker forever.',
              reply: '...True enough. And for the record, I never blamed Yoko either. Everyone was just raw back then.',
              d: { s: 2, b: 8, r: 8, g: -7 } }
          ],
          silence: { tag: 'Push plate away', text: '(Pushes the dessert plate aside and leans back in the booth.)',
            reply: 'Paul lets out a breath: "Alright. Guess you’re not in the mood to dig that one up either."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'The Dakota Stairwell', depth: 'Private Word', timer: 20,
          scene: {
            soft: 'Out in the stairwell after dinner, neon spills through the glass. With the air cleared, Paul’s daytime stiffness is gone; he leans against the banister watching you.',
            hard: 'Waiting for the car in the stairwell feels like an eternity. After a bruising dinner, Paul stands a step below with his hands shoved in his pockets and turns back to you.'
          },
          prompt: {
            soft: 'After tonight, I actually feel lighter. Whether The Beatles ever play another note or not, John—can we still ring each other up, drop by now and then, like old mates?',
            hard: 'The lawyers will wrap it up sooner or later, and we’re out of diss tracks. Just tell me where we stand: after the cameras pack up tonight, are we mates again, or is this goodbye?'
          },
          fact: 'In 1976, John and Paul famously watched Saturday Night Live together in John’s New York apartment when Lorne Michaels jokingly offered $3,000 for a Beatles reunion—they nearly grabbed a cab to the studio before deciding they were too tired.',
          options: [
            { tag: 'Open door', text: 'Don’t make a federal case out of it. Next time you’re in New York, ring my buzzer. Leave the solicitors at home—bring a guitar if you fancy.',
              reply: '(finally grins like his old self) Deal. Just don’t blame me if I try to tweak one of your middle eights.',
              d: { s: 4, b: 12, r: 2, g: -12 } },
            { tag: 'Admit missing it', text: 'I know I wind you up about your granny music, alright? Still—half the time I finish a chorus, I catch myself wondering what chord Paul would throw in next.',
              reply: '...Same here. Never found that kind of shorthand with anyone else.',
              d: { s: 0, b: 12, r: 0, g: -10 } },
            { tag: 'Keep boundaries', text: 'Mates, sure—just don’t start dreaming about a tour. We’re both better off in our own lanes. A phone call now and then is plenty.',
              reply: 'Got it. Honestly, getting back to being mates is more than I expected tonight.',
              d: { s: 4, b: 4, r: 12, g: -3 } },
            { tag: 'Move forward', text: 'Leave the past in the rearview, Paul. You keep moving, I’ll keep moving—no sense staring back at Liverpool forever.',
              reply: '(goes quiet for a second, then gives a small nod) ...Right. Take care of yourself, John.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Pat his shoulder', text: '(Reaches out and gives his shoulder a quiet pat without speaking.)',
            reply: 'Paul presses his lips together, nods once, and stands beside you taking in the New York skyline.',
            d: { s: 0, b: 5, r: 0, g: -4 } }
        }
      ],
      oneWay: 'For once you met him halfway, though Paul wasn’t quite ready to let go of the hurt. Fortunately, time eventually closed that gap for real.',
      oneWayThem: 'Paul wanted to mend the old bond; you chose to keep walking forward. Nobody’s the villain—just two lads who grew up.'
    }
  },
  history: {
    reunion: 'In real life, The Beatles never shared a stage again—but after 1974, John and Paul genuinely made their peace. You just moved that day up a little.',
    farewell: 'In real life, that’s pretty much where they landed: no forced reunion, just two old friends talking about baking bread, cats, and music.',
    nitl: 'Back in 1971, they swore they’d never speak again either. A few years later, they were laughing together in a New York apartment.',
    split: 'You replayed the knives-out tension of 1971 London and New York. Thankfully, reality turned out a little kinder than this round.'
  }
};
