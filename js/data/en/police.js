/* The Police · Sting × Stewart Copeland
 * Script note: Fictionalized dialogue adapted from public interviews and press reports, not verbatim transcripts.
 * Setting: 2025 · London (amid the streaming royalties lawsuit)
 * Fact-check date: 2026-12-16
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.police = {
  id: 'police',
  name: 'The Police',
  cn: '',
  setting: '2025 · London',
  sleeveColor: '#b8962e',
  labelColor: '#e8b44a',
  hook: 'Recorded their masterpiece in separate rooms; met in court forty years later',
  timeline: [
    ['1977', 'Stewart Copeland forms The Police, recruiting Sting and Andy Summers'],
    ['1983', 'Synchronicity tops charts worldwide while the trio records in separate rooms, barely speaking'],
    ['2007–08', '30th-anniversary reunion tour grosses over $300M, then ends for good'],
    ['2025.8', 'Copeland and Summers sue Sting in London\'s High Court over streaming arrangement royalties']
  ],
  premise: 'Autumn 2025. The streaming-royalty lawsuit has just been filed in London\'s High Court. Producers put this pair—who have sparred for nearly half a century yet still crack each other up off-camera—into the back of the same tour van.',
  characters: {
    sting: { name: 'Sting', role: 'Vocals / Bass', avatar: 'sting' },
    copeland: { name: 'Stewart Copeland', role: 'Drums', avatar: 'copeland' }
  },
  sides: {
    /* ============ Playing as Sting, opposite Copeland ============ */
    sting: {
      me: 'sting',
      opp: 'copeland',
      blurb: 'Poised, dry, and always in control—prefers logic, restraint, and the fine print.',
      difficulty: 4,
      guardStart: 58,
      softAt: 52,
      moods: [
        { max: 42, text: 'Copeland breaks into a grin and taps a beat on his knee' },
        { max: 64, text: 'Copeland leans against the window, deadpan humor laced with an edge' },
        { max: 999, text: 'Copeland folds his arms, clearly ready to settle every last score' }
      ],
      stations: [
        {
          id: 'A1', title: 'Back in the Van', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'A production van cutting through London\'s autumn drizzle. You climb into the back cradling a warm mug of herbal tea. Copeland shoves his drumsticks into a backpack and eyes you sideways.',
          prompt: 'Well, hello, Gordon—even on a rainy van ride you\'ve got the organic herbal tea going. After we wrap this chat, are you dashing off for two hours of Ashtanga?',
          fact: 'Born Gordon Sumner, Sting is famously devoted to yoga and clean living; hyperkinetic drummer Stewart Copeland loves puncturing that aloof mystique by calling him Gordon.',
          options: [
            { tag: 'Dry Counter-Jab', text: '"At least yoga keeps my pulse steady. Better than reaching seventy and still wanting to hit people with drumsticks two minutes into a conversation."',
              reply: '(Laughs out loud) Come on, mate—if I hadn\'t played that fast, you\'d have dragged half our catalog into a lullaby.',
              d: { s: 10, b: 3, r: 2, g: -2 } },
            { tag: 'Warm Deflection', text: '"The tea\'s actually quite good—want a sip? Stop winding me up and tell me how the film-scoring gig\'s been treating you."',
              reply: '...Not bad, actually. Huh. Already a friendlier vibe than outside the courthouse.',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Cool Rebuke', text: '"You tell the press it\'s just an \'accountants and lawyers\' squabble, then use my Christian name the moment I sit down. Still got too much energy, Stewart."',
              reply: 'Hey, I was doing the accountants a favor—trying to stop the papers from framing this as a blood feud.',
              d: { s: 12, b: -6, r: 4, g: 8 } },
            { tag: 'Straight to Business', text: '"Let\'s save the tea and yoga jokes for later. Since we\'re stuck in traffic together, we might as well clear up a few recent misunderstandings."',
              reply: 'Fair enough. I\'m never one to dance around the point anyway.',
              d: { s: 2, b: -4, r: 10, g: 4 } }
          ],
          silence: { tag: 'Sip the Tea', text: '(Takes a slow, unbothered sip from the mug and lets the crack hang in the air)',
            reply: 'Copeland shrugs and rattles off a crisp triplet along the armrest.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Score-Settling Dinner · Pt. 1', depth: 'Core Conflict · 1983 Separate Rooms', timer: 30,
          scene: 'A 1983 vinyl pressing of Synchronicity rests beside the dinner table. Copeland taps the sleeve with a knowing smirk.',
          prompt: 'During Synchronicity, you were locked in the control room, I was stuck in the dining room, Andy was down the hall—three guys who couldn\'t even make eye contact. Gordon, I started this band so we could play together. How did it turn into me working for you?',
          fact: 'By 1983\'s Synchronicity, tensions ran so high that the trio tracked parts in separate rooms. Copeland founded The Police, but as Sting became the dominant songwriter, creative control tilted sharply.',
          options: [
            { tag: 'Admit the Hubris', text: '"I was churning out hits back to back and, frankly, it went to my head. I wanted every bar on my terms. Boxing in your instincts like that—yeah, I was a tyrant."',
              reply: '(Raises an eyebrow and lifts his glass) Hearing you say the word "tyrant" out loud? Worth the price of dinner right there.',
              d: { s: -6, b: 12, r: 4, g: -11 } },
            { tag: 'Point to Results', text: '"Synchronicity sold eight million copies and swept three Grammys. Would we have reached that altitude if I hadn\'t policed every single track?"',
              reply: 'Sure, sold eight million records—and sold the band right out of existence in the process.',
              d: { s: 12, b: -8, r: 6, g: 10 } },
            { tag: 'Meet Halfway', text: '"We both wanted the helm, and a ship that small can\'t take two captains. Recording in separate rooms was ugly, I\'ll grant you, but it saved the songs."',
              reply: '...Alright, fair point. For three guys ready to throttle each other, the record still sounds pretty damn good.',
              d: { s: 2, b: 7, r: 10, g: -6 } },
            { tag: 'Blame His Tempo', text: '"I moved rooms because you kept hijacking my tempos! I\'d bring in a slow ballad and you\'d turn it into reggae punk behind my back."',
              reply: 'That\'s called feel, man! You wanted the drums bolted to a click track like a bloody machine!',
              d: { s: 14, b: -10, r: -4, g: 12 } }
          ],
          silence: { tag: 'Set Down Cutlery', text: '(Sets knife and fork neatly beside the plate, eyes lingering on the vinyl sleeve)',
            reply: 'Copeland smirks: "Right. Clearly not eager to revisit \'83."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Score-Settling Dinner · Pt. 2', depth: 'Core Conflict · 2025 Royalty Suit', timer: 30,
          scene: 'The mains are cleared. Copeland leans across the tablecloth, steering straight toward the August 2025 High Court filing.',
          prompt: 'Fine, leave the old days alone—what about 2025? Every Breath You Take has billions of streams now. Andy\'s guitar riff and my drums are all over it. Why did the 15 percent arranger split we agreed on in \'77 suddenly stop counting in the digital age?',
          fact: 'In August 2025, Copeland and Andy Summers sued Sting in London\'s High Court over unpaid digital-era 15% arranger royalties. Sting\'s camp argued streaming counts as public performance rather than sales, paying over $800,000 while disputing the rest.',
          options: [
            { tag: 'Stand on Contract', text: '"The 2016 agreement spells it out in black and white: streaming is legally public performance, not physical record sales. I\'ve already paid over eight hundred grand in back sums. Let the judge read the rest."',
              reply: 'See? The second money comes up, you turn straight into the chairman of a publishing house.',
              d: { s: 4, b: -6, r: 12, g: 6 } },
            { tag: 'Acknowledge & Settle', text: '"Those clauses were drafted for another era—nobody pictured streaming on this scale. Andy\'s guitar line made that record, and your groove held it together. Let\'s settle the math privately instead of feeding the barristers."',
              reply: '(Laughs and slaps the table) Why couldn\'t you have said that six months ago? Trust me, I hate putting on a suit for the High Court too.',
              d: { s: -4, b: 12, r: 6, g: -11 } },
            { tag: 'Defend Songwriting', text: '"I wrote the lyrics and melody alone before walking into the studio. Legally, the songwriting copyright is 100 percent mine—that 15 percent arranger cut was goodwill, not an invitation to sue me."',
              reply: 'Goodwill? Without Andy\'s guitar loop, that song isn\'t the most-played track in radio and streaming history.',
              d: { s: 14, b: -10, r: 0, g: 12 } },
            { tag: 'Spare the Friendship', text: '"This is just two sets of accountants and solicitors splitting hairs—you\'ve said as much in interviews. Let the suits argue over decimals; don\'t let it ruin our drink."',
              reply: 'Ha—alright, deal. Courtroom stays in the courtroom; dinner stays at the table.',
              d: { s: 2, b: 6, r: 10, g: -5 } }
          ],
          silence: { tag: 'Swirl the Wine', text: '(Swirls the red wine slowly in the glass, declining to quote figures on camera)',
            reply: 'Copeland chuckles: "Got it. Counsel\'s orders—no numbers in front of the mics."',
            d: { s: 0, b: -2, r: 2, g: 3 } }
        },
        {
          id: 'B1', title: 'Surrey Studio Courtyard', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After dinner, you step out into the courtyard of the old Surrey studio for air. The night is crisp, dinner took the sting out of the room, and Copeland leans against the stone wall with his usual mischievous grin.',
            hard: 'The old studio courtyard feels chilly and empty. Dinner left smoke in the air. Copeland jams his hands in his pockets, kicks a stray autumn leaf, and glances sideways at you.'
          },
          prompt: {
            soft: 'Funny thing, isn\'t it? Put the three of us in one room and we\'ll tear the roof off arguing—yet the second I think back to \'77 rehearsing Roxanne in that basement, I still think we were the best band on earth. Gordon, strip away the lawsuits and royalties—you still miss those years, don\'t you?',
            hard: 'The case isn\'t going away tomorrow, and the lawyers aren\'t clocking out. Give it to me straight: take The Police nameplate off the door—are we still actually friends, or not?'
          },
          fact: 'Even amid the 2025 High Court battle, Stewart Copeland repeatedly told interviewers the dispute was a technical contract issue between legal teams and insisted he and Sting remained old friends.',
          options: [
            { tag: 'Remember the Basement', text: '"Of course I do. If you hadn\'t dragged me down into that damp basement in \'77, I\'d probably still be teaching primary school in Newcastle. Suits come and go, Stewart—you\'re still my mate."',
              reply: '(Bursts out laughing) Damn right! I rescued you from the chalkboard, and don\'t you ever forget it!',
              d: { s: -2, b: 12, r: 4, g: -12 } },
            { tag: 'Irreplaceable Chemistry', text: '"The alchemy the three of us had—I\'ve played with the finest jazz musicians alive since then, and nothing comes close. Come down to the estate for a drink soon. Leave the accountants at home."',
              reply: 'You\'re on. I\'ll bring a decent bottle and swear off the word "streaming" all night.',
              d: { s: 2, b: 11, r: 6, g: -10 } },
            { tag: 'Keep Lanes Separate', text: '"Friends we can always be, provided business stays cleanly in its own lane. The clearer we keep the ledger from the friendship, the longer we\'ll last."',
              reply: 'Fair enough. Classic Sting—neat, clear, and signed in ink.',
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Keep Some Distance', text: '"The memories are lovely, truly, but if every disagreement ends up in the High Court, we\'re probably both happier making our own music in peace."',
              reply: '(Spreads his hands) Alright then—friendly waves from opposite sides of the street it is.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Nod and Smile', text: '(Leans against the stone wall, smiles quietly, and raises his mug of tea)',
            reply: 'Copeland grins and clinks his wine glass softly against your mug.',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You\'re ready to pull an old friend back in, but Copeland still has an unsettled score waiting in the High Court.',
      oneWayThem: 'Copeland already has his sticks in hand, while you\'d rather keep walking forward on your own.'
    },

    /* ============ Playing as Copeland, opposite Sting ============ */
    copeland: {
      me: 'copeland',
      opp: 'sting',
      blurb: 'Fast-talking, witty, quick to flare and quicker to forgive—allergic to anyone pulling rank.',
      difficulty: 4,
      guardStart: 60,
      softAt: 52,
      moods: [
        { max: 42, text: 'A wry smile touches Sting\'s mouth as the frost melts away' },
        { max: 64, text: 'Sting sits upright, wrapped in polite, measured poise' },
        { max: 999, text: 'Sting\'s face turns to stone, one breath away from calling counsel' }
      ],
      stations: [
        {
          id: 'A1', title: 'Back in the Van', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside the London production van. Sting is already settled in a sharply tailored black coat. As you scramble in breathless with your stick bag, he glances coolly at his watch.',
          prompt: 'Stewart, ever the whirlwind. Tell me—you haven\'t hidden your solicitor under the seat today, have you?',
          fact: 'After the August 2025 filing became public, both men maintained dry British humor in press appearances, though the underlying tension remained unmistakable.',
          options: [
            { tag: 'Quick-Fire Joke', text: '"Relax—lawyers bill by the hour, they can\'t afford a BBC-style van budget. Just one old drummer riding shotgun today."',
              reply: '(Chuckles softly) Good. Nice to have a conversation that doesn\'t run on a six-minute billing clock.',
              d: { s: 6, b: 8, r: 2, g: -6 } },
            { tag: 'Poke His Majesty', text: '"No lawyer, just two drumsticks. And look at you—Lord Gordon finally slumming it in a van with the help?"',
              reply: 'Forty years on and that mouth of yours still hasn\'t learned restraint.',
              d: { s: 12, b: -6, r: 0, g: 8 } },
            { tag: 'Compliment Him First', text: '"Good to see you, man. Whatever you\'re doing keeps you looking sharp—I barely recognize the guy splitting cold sandwiches with me in a busted Transit."',
              reply: '...I haven\'t forgotten those cold sandwiches. You\'re looking well yourself.',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Cut to Chase', text: '"The lawyers are busy at their desks. We rarely get a quiet hour face-to-face anymore—let\'s just lay our cards on the table."',
              reply: 'Very well. No need for pleasantries then.',
              d: { s: 2, b: -2, r: 10, g: 3 } }
          ],
          silence: { tag: 'Drum on Knees', text: '(Winks at him, looks down, and taps out a silent groove on his knees)',
            reply: 'Sting shakes his head: "Some habits never die."',
            d: { s: 0, b: -1, r: 0, g: 2 } }
        },
        {
          id: 'A2', title: 'Score-Settling Dinner · Pt. 1', depth: 'Core Conflict · 2025 Royalty Suit', timer: 30,
          scene: 'Dinner arrives. Sting sets down his wine glass and brings up the 2025 London High Court action in measured, serious tones.',
          prompt: 'Stewart, we\'ve known each other nearly fifty years. If you and Andy had an issue over streaming splits, you could have come to my house for dinner. Did you really need to serve a High Court writ and put us across every front page in Britain?',
          fact: 'When news of the August 2025 lawsuit broke, it made global headlines—shocking fans that one of rock\'s wealthiest, long-established trios had ended up in court.',
          options: [
            { tag: 'Explain the Deadlock', text: '"We tried talking to your camp for years! The accountants went round in circles and got nowhere—legal action was the only lever left. It\'s not personal, Gordon, our companies just read the contract completely differently."',
              reply: '...I know there\'s a wall of managers and lawyers between us. Still, seeing my name on a court writ stings.',
              d: { s: 0, b: 9, r: 10, g: -8 } },
            { tag: 'Hold the Line', text: '"Every Breath You Take pulls in millions a year on streaming while we aren\'t even getting the 15 percent arranger cut you agreed to. Without that writ, would you have paid the eight hundred grand?"',
              reply: '(His expression turns icy) If you genuinely believe I\'ve been shortchanging you, then let the court decide it.',
              d: { s: 14, b: -10, r: 2, g: 12 } },
            { tag: 'Own the Spectacle', text: '"The headlines are brutal, I\'ll give you that—I\'m sick of reporters ambushing me too. If we hadn\'t hit a brick wall, who on earth wants to sue their oldest mate?"',
              reply: '(His shoulders ease slightly) ...Right. Once this dust settles, let\'s tell the lawyers to rewrite the damn language cleanly.',
              d: { s: -6, b: 12, r: 4, g: -10 } },
            { tag: 'Defuse with Humor', text: '"Don\'t look so grim! Since the lawsuit hit the papers, our streaming numbers actually jumped. Might make us both a few extra quid."',
              reply: 'You really are an incorrigible optimist—only a drummer could laugh at a High Court filing.',
              d: { s: 8, b: 2, r: -2, g: 2 } }
          ],
          silence: { tag: 'Take a Sip', text: '(Lifts his glass for a slow sip of red wine without rushing to answer)',
            reply: 'Sting studies you: "Clearly you\'ve handed the whole thing over to counsel."',
            d: { s: 0, b: -3, r: 2, g: 4 } }
        },
        {
          id: 'A3', title: 'Score-Settling Dinner · Pt. 2', depth: 'Core Conflict · Who Ran the Stage', timer: 30,
          scene: 'Dessert arrives. Sting leans back in his chair and brings up the power struggle that haunted the band from the start.',
          prompt: 'Truthfully, from \'79 onward, you could never stand me bringing in finished arrangements. Even on the 2007 reunion tour, you blogged that rehearsals were a mess. Stewart, did you ever actually make peace with the fact that this band became my voice?',
          fact: 'Early in The Police\'s 2007 30th-anniversary tour, Copeland famously blogged tongue-in-cheek jabs about a shaky opening night and Sting looking like a "petulant elf," sparking a media storm.',
          options: [
            { tag: 'Admit Old Envy', text: '"When we were young, it drove me nuts—I put the band together and suddenly every spotlight locked onto you. Looking back now, though? Your songs were extraordinary. I\'m proud I got to drum on them."',
              reply: '(Breaks into a rare, genuine smile) ...Thanks, mate. Truth be told, without your drums underneath, half those songs wouldn\'t stand up.',
              d: { s: -4, b: 12, r: 4, g: -11 } },
            { tag: 'Push Back Hard', text: '"I never envied you standing center stage! What drove me crazy was you strangling every ounce of jazz freedom out of the room—telling me down to the bar when to hit a hi-hat."',
              reply: 'I was trying to hold the show to the highest standard possible, not play dictator.',
              d: { s: 12, b: -8, r: 4, g: 10 } },
            { tag: 'Credit the Friction', text: '"The band needed your melodies and lyrics, and it needed my chaos crashing right into them. We\'re oil and water—that friction was the whole magic of The Police."',
              reply: 'Hmm. On that much we agree. Smooth sailing rarely writes great records.',
              d: { s: 2, b: 8, r: 10, g: -6 } },
            { tag: 'Laugh Off the Blog', text: '"That 2007 blog post was pure banter—how was I supposed to know the tabloids would slap it on page one? You still grinned your way through all 150 dates!"',
              reply: 'Those 150 shows certainly paid well, though they nearly ran me into the ground.',
              d: { s: 6, b: 4, r: 2, g: -3 } }
          ],
          silence: { tag: 'Twirl the Spoon', text: '(Spins his dessert spoon between his fingers, grinning and shaking his head)',
            reply: 'Sting exhales softly: "You never will concede a point outright, will you?"',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'B1', title: 'Surrey Studio Courtyard', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After dinner you walk out into the cool courtyard of the old studio. Sting leans against a low stone wall, the usual stage armor gone.',
            hard: 'A sharp breeze cuts across the empty courtyard. Dinner ended with edges still raw. Sting pulls his coat tighter in the lamplight and watches you calmly.'
          },
          prompt: {
            soft: 'Back in August 2008, coming off stage at Madison Square Garden, I swore I\'d never drag The Police out again just to cash in. Stewart—even if we never play another tour, when we run into each other in London, can we still share a proper drink?',
            hard: 'It\'s good we cleared the air tonight. I just want one answer: once this lawsuit finally wraps up, can the two of us sit down like none of it ever happened?'
          },
          fact: 'After closing their 30th-anniversary world tour at Madison Square Garden in August 2008, The Police never toured again, though all three continued praising each other\'s musicianship.',
          options: [
            { tag: 'Always Up for Drinks', text: '"Damn right we can! Lawsuits are for lawyers; drinking is for old friends. Next time I\'ll drag Andy down to your place to raid the cellar—zero talk about money."',
              reply: '(Laughs warmly) Deal. The cellar\'s always open for the two of you.',
              d: { s: 2, b: 12, r: 4, g: -12 } },
            { tag: 'Pitch a Basement Jam', text: '"No more stadium tours—thank god, I never want another year on a tour bus. Give me a couple drinks and an acoustic jam in a basement any day."',
              reply: '(His eyes light up) Acoustic in a basement just for kicks? Now that actually sounds tempting.',
              d: { s: 4, b: 12, r: 0, g: -11 } },
            { tag: 'Once Books Clear', text: '"Once both sides get the streaming split down on paper and there\'s no bad blood left, grabbing a drink will feel a whole lot lighter."',
              reply: 'Understood. Clean ledger, clear air.',
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Keep Doing Own Thing', text: '"We\'re in our seventies, Gordon. You\'ve got your tours, I\'ve got my scores—no point forcing cozy reunions just for show."',
              reply: '(Nods slightly) Fair enough. Best of luck with the new score, Stewart.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Clap His Shoulder', text: '(Smiles, claps a hand warmly on his shoulder, and listens to distant London traffic)',
            reply: 'Sting\'s mouth curves slightly: "Look after yourself, old friend."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You\'re ready for one more round together, but Sting keeps the door on The Police firmly bolted.',
      oneWayThem: 'Against all odds, Sting is open to another go—and now you\'re the one happier doing your own thing.'
    }
  },
  history: {
    reunion: 'From the 2025 High Court streaming battle back to a handshake—you just talked rock\'s two toughest perfectionists back onto the same page!',
    farewell: 'Leave the lawsuit to the barristers and keep the friendship at the bar: no forced reunion tour, just mutual respect—very much the real Sting and Copeland.',
    nitl: 'Just like after the final curtain fell at Madison Square Garden in 2008, the trio never stepped onto a stadium stage together again.',
    split: 'From separate rooms in 1983 to opposing sides in the High Court in 2025, you recreated the coldest chapter of this legendary partnership.'
  }
};
