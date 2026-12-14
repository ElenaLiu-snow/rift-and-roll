/* The Libertines · Pete Doherty × Carl Barât
 * Script note: Fictionalized dialogue based on public interviews and press accounts.
 * Setting: 2010 · London (after the 2003 flat burglary and 2004 split, ahead of the Reading reunion)
 * Fact-checked: 2026-12-13
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.libertines = {
  id: 'libertines',
  name: 'The Libertines',
  cn: '',
  setting: '2010 · London',
  sleeveColor: '#8a2a4a',
  labelColor: '#e8b44a',
  hook: 'Burgled his best mate’s flat, did time, and hugged it out onstage',
  timeline: [
    ['2002', 'Debut album Up the Bracket detonates London’s indie-rock scene'],
    ['2003', 'Pete spirals into addiction, breaks into Carl’s flat while the band tours Japan, and goes to prison'],
    ['2004', 'Bitter split right after their self-titled second album'],
    ['2010.8', 'Make peace and reunite triumphantly at Reading and Leeds'],
    ['2024', 'Top the UK charts with new album All Quiet on the Eastern Esplanade']
  ],
  premise: 'Summer 2010, six years after their brutal 2004 implosion. The show’s producers have put London’s most romantic—and most chaotic—soulmates back into the same car on the streets of the East End.',
  characters: {
    pete: { name: 'Pete Doherty', role: 'Vocals / Guitar', avatar: 'pete' },
    carl: { name: 'Carl Barât', role: 'Vocals / Guitar', avatar: 'carl' }
  },
  sides: {
    /* ============ Playing as Pete, opposite Carl ============ */
    pete: {
      me: 'pete',
      opp: 'carl',
      blurb: 'Romantic, chaotic, all poetry and trouble—impossible to hate for long.',
      difficulty: 3,
      guardStart: 56,
      softAt: 50,
      moods: [
        { max: 40, text: 'Carl breaks into a reluctant grin, his eyes softening' },
        { max: 62, text: 'Carl drags on a moody cigarette, giving you the “let’s see what act you’re putting on” look' },
        { max: 999, text: 'Carl’s brow is knotted tight, clearly biting back his temper' }
      ],
      stations: [
        {
          id: 'A1', title: 'The Reunion Ride', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside a tour van in East London. Sporting your trademark trilby, you climb in twenty minutes late. Carl’s been waiting with his arms folded.',
          prompt: 'Only twenty minutes late? By your standards, Pete, you’re practically early.',
          fact: 'In the early days, Pete Doherty was notorious for missed shows and chronic lateness, throwing gigs and rehearsals into chaos; his trilby hat became his signature.',
          options: [
            { tag: 'Charm it off', text: 'I set three alarms last night just to see you, mate. What, no hug after all this time?',
              reply: '(cracks a reluctant smile) Save it. Take the hat off and sit down properly.',
              d: { s: 4, b: 9, r: 0, g: -7 } },
            { tag: 'Throw it back', text: 'Still watching the clock like a bloody headmaster, aren’t you? Six years and you haven’t loosened up one bit.',
              reply: 'If I hadn’t watched the clock, we’d never have made it past the stage door!',
              d: { s: 12, b: -6, r: -2, g: 8 } },
            { tag: 'Own it', text: 'Sorry, Carl—got held up on the way. I mean it this time. I don’t want to cock this up again.',
              reply: '...Alright. Let’s hear just how serious you are this time.',
              d: { s: -4, b: 10, r: 6, g: -8 } },
            { tag: 'Cut to chase', text: 'My bad on the timing. Reading’s still waiting on an answer, so let’s clear the air properly.',
              reply: 'Fine. There’s a few things I’ve been wanting to square with you anyway.',
              d: { s: 2, b: -2, r: 10, g: 2 } }
          ],
          silence: { tag: 'Tip the brim', text: '(rubs the back of his neck sheepishly and spins his trilby in his hands)',
            reply: 'Carl sighs: "Right. Just sit down."',
            d: { s: 0, b: -1, r: 0, g: 2 } }
        },
        {
          id: 'A2', title: 'Dinner of Ghosts · I', depth: 'Core Clash · 2003 Burglary', timer: 30,
          scene: 'An East End caff. Carl takes a swig of beer, his gaze darkening as he brings up the 2003 incident that shocked all of British rock.',
          prompt: 'In 2003 I took the band to Japan without you because your addiction had completely spun out of control. So you broke into my flat while I was gone and flogged my gear for cash. Pete—did I even count as a mate to you back then?',
          fact: 'In 2003, with Pete’s addiction spiraling, the band toured Japan without him. Heartbroken and unravelling, Pete broke into Carl’s London flat, pleaded guilty, and served prison time—yet Carl was waiting outside the prison gates on release day, and they played a legendary reunion gig that very night.',
          options: [
            { tag: 'Confess outright', text: 'Being left behind in London felt like the whole world had binned me off, and with my head gone from the addiction, I did something unforgivable. But when I walked out those prison gates, you were standing there waiting. I’ve never forgotten that.',
              reply: '(taps his lighter twice on the table, voice thick) ...Idiot. Who else turns up at a prison gate for the bloke who robbed him?',
              d: { s: -8, b: 12, r: 4, g: -12 } },
            { tag: 'Get defensive', text: 'You booted me off the Japan tour and flew out without a word! I felt like you’d betrayed me first, and I lost my head.',
              reply: 'I left you behind so you wouldn’t end up dead on a Tokyo street! And you’re pinning my smashed door on me?',
              d: { s: 12, b: -10, r: -4, g: 12 } },
            { tag: 'Admit the spiral', text: 'I couldn’t stop myself back then—I was a total wreck, hurting anyone who got close. Those two months inside? I earned every day.',
              reply: '...Hearing you say that sober means you’re at least miles ahead of where you were.',
              d: { s: 0, b: 8, r: 10, g: -7 } },
            { tag: 'Shut it down', text: 'I did my time, paid it back, and the tabloids chewed on it for seven years. Do we really have to rip the scab off all over again tonight?',
              reply: 'If we don’t lay it out now, how am I supposed to trust you won’t pull it again?',
              d: { s: 6, b: -6, r: 2, g: 7 } }
          ],
          silence: { tag: 'Stare at glass', text: '(stares down at the pint glass in both hands, silent for a long beat)',
            reply: 'Carl exhales softly: "Forget it. We were both a mess that year."',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A3', title: 'Dinner of Ghosts · II', depth: 'Core Clash · 2004 Split', timer: 30,
          scene: 'The plates have gone cold. Carl leans back in his chair, bringing up the 2004 self-titled album sessions—so volatile that security guards had to stand by the studio door.',
          prompt: 'I brought you back out of prison to cut the second record, and we were at each other’s throats every day until bouncers had to keep us apart in the studio. When I finally bit the bullet and kicked you out, you slagged me off in the press as cold-blooded. Put yourself in my boots, Pete—what else was I meant to do?',
          fact: 'During the 2004 sessions for The Libertines, fights between Pete and Carl grew so intense that security had to separate them in the studio. Right after the album dropped, the band split and they formed Babyshambles and Dirty Pretty Things.',
          options: [
            { tag: 'Back his call', text: 'Looking back now, you were right to cut me loose. I never learned until I hit a brick wall, and keeping me around would’ve dragged you and the band straight into the mud.',
              reply: '(visibly exhales) ...Do you have any idea how long I cried backstage the day I signed the papers?',
              d: { s: -4, b: 12, r: 6, g: -11 } },
            { tag: 'Blame his rush', text: 'You kept saying it was for my own good, yet the second we broke up you couldn’t wait to launch Dirty Pretty Things. You didn’t even have the patience to wait for me to get steady.',
              reply: 'I waited two whole years for you! What was I supposed to do, rot on the sidelines forever?',
              d: { s: 12, b: -8, r: -2, g: 10 } },
            { tag: 'Own the growth', text: 'Back then we lived in each other’s pockets—when it was good we were one person, when it was bad it was mutual destruction. Six years apart doing our own bands probably saved us both.',
              reply: 'Yeah. Being on my own taught me how to hold a stage without you.',
              d: { s: 2, b: 7, r: 10, g: -6 } },
            { tag: 'Look ahead', text: 'I can’t rewrite what happened, but I’m on solid ground now. You don’t have to babysit me anymore, and I’m not smashing up any studios.',
              reply: 'Let’s hope you mean that, Pete.',
              d: { s: 2, b: 4, r: 12, g: -4 } }
          ],
          silence: { tag: 'Drum the table', text: '(taps his knuckles lightly against the wood, offering no excuse)',
            reply: 'Carl shakes his head: "Alright. Leave the past where it is."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Outside an East End Boozer', depth: 'Heart-to-Heart', timer: 20,
          scene: {
            soft: 'After dinner, the two of you share a smoke under a streetlamp outside an old Bethnal Green pub. Six years since you stood shoulder to shoulder like this, and Carl’s wearing that familiar crooked grin.',
            hard: 'There’s a chill on the East End corner. Dinner wasn’t easy; Carl leans against the pub’s red brick wall, smoking in silence before glancing sideways at you.'
          },
          prompt: {
            soft: 'Remember when we first hit London, freezing in that draughty little flat, daydreaming about a ship called Albion? After all these detours, Pete—is that ship still sailing in your head?',
            hard: 'Six years down the road, and we’ve both taken plenty of knocks. Give it to me straight: are we brothers for life, or is this just an old youth club that’s long past closing time?'
          },
          fact: '“Arcadia” and “Albion” formed the shared utopian mythos running through Pete and Carl’s songwriting. After reuniting in 2010, they not only stayed close but scored a UK No. 1 album together in 2024.',
          options: [
            { tag: 'Ship still sails', text: 'Still there—never sank. Doesn’t matter if I run off to Paris or start ten other bands, I only ever feel properly alive when I’m sharing a mic with you.',
              reply: '(crows’ feet crinkling as he throws an arm round your neck) Smooth bastard. Still got all the best lines.',
              d: { s: 2, b: 12, r: 0, g: -12 } },
            { tag: 'Step up now', text: 'You were always the one mopping up after me. My turn to be solid. Let’s patch up the hull and sail that ship nice and steady.',
              reply: 'Alright. I’ll give you one more shot.',
              d: { s: -2, b: 12, r: 6, g: -11 } },
            { tag: 'Mates first', text: 'Forget whether the band lasts forever—I just don’t want to lose my mate again. Next time things go sideways, don’t vanish. Call me for a pint.',
              reply: 'Deal. Your round this time.',
              d: { s: 2, b: 6, r: 12, g: -5 } },
            { tag: 'Leave it young', text: 'Albion belonged to us at twenty. We’re in our thirties now—trying to force it back together might just feel tragic.',
              reply: '(gives a quiet nod and stubs out his fag) ...Maybe you’re right. Take care of yourself.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Flick a light', text: '(leans in to light his cigarette, nudging his shoulder with a grin)',
            reply: 'Carl chuckles: "Yeah. Same old us."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You finally laid your heart out clean and sober, though Carl’s still half-braced for another wreck. Good thing in real life they hugged it out onstage at Reading 2010.',
      oneWayThem: 'Carl was ready to trust you one more time, and you were the one who blinked.'
    },

    /* ============ Playing as Carl, opposite Pete ============ */
    carl: {
      me: 'carl',
      opp: 'pete',
      blurb: 'Fiercely loyal, stoic, and sick of cleaning up the mess—terrified of being burned again.',
      difficulty: 2,
      guardStart: 50,
      softAt: 48,
      moods: [
        { max: 38, text: 'Pete grins like a cheeky lad begging forgiveness after nicking the biscuits' },
        { max: 58, text: 'Pete looks down, twirling his trilby, his eyes darting away' },
        { max: 999, text: 'Pete tilts his head with a cold smirk, every guard up' }
      ],
      stations: [
        {
          id: 'A1', title: 'The Reunion Ride', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside an East London tour van. Wearing a vintage suit and trilby, Pete has somehow beaten you there and is swinging his legs, humming to himself.',
          prompt: 'Look who it is—London’s most dependable Carl Barât. Tell me, does me actually showing up on time throw your whole world off balance?',
          fact: 'In The Libertines, Carl usually shouldered the job of keeping the band afloat, fixing disasters, and facing the press—the steady foil to Pete’s wild streak.',
          options: [
            { tag: 'Play along', text: 'Hell must’ve frozen over. On time and every coat button done up? Looks like life’s been treating you alright.',
              reply: 'Ha—dug my best suit out of the wardrobe just for you, mate.',
              d: { s: 4, b: 10, r: 0, g: -8 } },
            { tag: 'Jab back', text: 'One punctual afternoon doesn’t wipe out fifty no-shows. Right, let’s hear how we’re doing this today.',
              reply: 'Tch. Still holding a grudge, I see.',
              d: { s: 10, b: -5, r: 4, g: 6 } },
            { tag: 'Check on him', text: 'Good on you—you look sharper than you have in years. Honestly, I’m glad to see it.',
              reply: '(rubs his neck, his smile suddenly genuine) ...Cheers, Carl.',
              d: { s: -4, b: 11, r: 2, g: -9 } },
            { tag: 'Keep it brisk', text: 'Save the banter. Reading’s breathing down our necks for an answer, so let’s talk brass tacks.',
              reply: 'Fair enough. Still all business, eh?',
              d: { s: 2, b: -4, r: 10, g: 4 } }
          ],
          silence: { tag: 'Nod and sit', text: '(climbs into the back seat, clicks his seatbelt, and shoots him a cool glance)',
            reply: 'Pete shrugs and pulls his trilby down over his brow.',
            d: { s: 0, b: -2, r: 0, g: 2 } }
        },
        {
          id: 'A2', title: 'Dinner of Ghosts · I', depth: 'Core Clash · Firing Pete', timer: 30,
          scene: 'Halfway through dinner at the little restaurant, Pete sets down his half-empty glass, his eyes unusually steady.',
          prompt: 'Carl, in 2003 you flew to Japan without me, and in 2004 you officially kicked me out of The Libertines. I know I was a total state back then, but you wouldn’t spare me one last ounce of patience. Felt like the sky fell in.',
          fact: 'After finishing their 2004 self-titled second album in a pressure cooker, Carl made the painful call not to share a stage with Pete until he got clean and steady—shattering their partnership.',
          options: [
            { tag: 'Show the fear', text: 'Pete, I left you off Japan and told you to go because watching you destroy yourself made me think the next gig I’d go to was your funeral. It wasn’t a lack of patience—I was scared out of my mind.',
              reply: '(picks quietly at the tablecloth, voice dropping) ...I’m sorry. All I heard was that you didn’t want me. Never stopped to think what it did to you.',
              d: { s: -2, b: 12, r: 6, g: -11 } },
            { tag: 'Tally the cost', text: 'Bouncers breaking us up in the studio, our singer missing before gigs, the label screaming breach of contract. Put yourself in my chair—how long would you have lasted?',
              reply: 'Right, so I single-handedly ruined your whole career, did I?',
              d: { s: 12, b: -8, r: 6, g: 9 } },
            { tag: 'Own the hurt', text: 'I was cracking under the pressure too—said things too harsh, left you no way back. Truth is, after we split, every song I wrote felt like it was missing half its soul.',
              reply: '...Me too. Loud as Babyshambles got, the stage still felt empty without you.',
              d: { s: -6, b: 12, r: 2, g: -10 } },
            { tag: 'Hit back', text: 'You’re playing the victim? Who broke into whose flat first? Turning up at the prison gates to collect you was more grace than most mates would ever give.',
              reply: '(face hardens) Great. Guess you’re going to hold that over my head till we’re dead.',
              d: { s: 14, b: -10, r: -4, g: 12 } }
          ],
          silence: { tag: 'Swig the beer', text: '(takes a long pull of beer without answering right away)',
            reply: 'Pete drops his gaze: "Yeah. Alright. I had it coming."',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A3', title: 'Dinner of Ghosts · II', depth: 'Core Clash · Trust Deficit', timer: 30,
          scene: 'Dessert arrives. Pete watches you across the table, a rare note of caution in his voice.',
          prompt: 'Six years on, I swear I’ve changed. Yet every time you mention me in an interview, you tiptoe around like you’re handling a live grenade. Be honest, Carl—do you still dare trust me?',
          fact: 'For six years after the split, they traded longing and barbs through the music press before finally deciding in 2010 to trust each other again.',
          options: [
            { tag: 'Risk it again', text: 'I’d be lying if I said I wasn’t still a bit gun-shy—you put me through the wringer. But seeing you sat here clean and sharp tonight, yeah, I’m willing to try.',
              reply: '(his eyes light up at once) Won’t let you down this time. I swear it.',
              d: { s: -4, b: 12, r: 6, g: -11 } },
            { tag: 'Judge by deeds', text: 'I’ve got a skip full of your promises. Trust won’t come from pretty speeches tonight—it’ll come if you actually turn up on time for rehearsal tomorrow.',
              reply: '(laughs) Fair play. I’ll be outside half an hour early.',
              d: { s: 4, b: 6, r: 12, g: -5 } },
            { tag: 'Be brutally honest', text: 'Honestly? It’s a stretch. Broken trust doesn’t magically mend over two pints, and I’m not sure I’ve got another gamble left in me.',
              reply: '...Right. Guess I wasted a cab fare then.',
              d: { s: 10, b: -8, r: 4, g: 10 } },
            { tag: 'Tease with rules', text: 'Keep your mug off the front pages and stop pawning your guitars, and I’ll think about trusting you halfway.',
              reply: 'Ha! Deal—halfway beats zero.',
              d: { s: 8, b: 4, r: 2, g: -3 } }
          ],
          silence: { tag: 'Light a smoke', text: '(stares at the table for a few seconds, holding back his answer)',
            reply: 'Pete gives a wry smile: "Fair enough. I know you need time."',
            d: { s: 0, b: -2, r: 2, g: 3 } }
        },
        {
          id: 'B1', title: 'Outside an East End Boozer', depth: 'Heart-to-Heart', timer: 20,
          scene: {
            soft: 'After dinner, you stand shoulder to shoulder beneath a streetlamp outside an East End pub. The night air is mild; Pete takes off his trilby and holds it in his hands, unusually shy.',
            hard: 'The East End corner feels quiet and cold. Dinner wasn’t easy; Pete pulls his trilby low and smokes half a cigarette against the brick wall before speaking.'
          },
          prompt: {
            soft: 'Carl, cheers for showing up tonight. Six years, a dozen cities—and every time I finish a new tune, you’re still the first person I want to play it to. Whatever happens next, we’re still best mates, yeah?',
            hard: 'Alright, we’ve said our worst tonight. Straight up: six years on, have you still got a spot left for me in there?'
          },
          fact: 'After reuniting at Reading 2010, The Libertines went back on the road and released two acclaimed albums in 2015 and 2024—one of rock’s rare genuine happy endings.',
          options: [
            { tag: 'Keep his spot', text: 'Never gave that spot to anyone else. Bring those new tunes round, mate—we’ve still got half a songbook left to write.',
              reply: '(bursts out laughing and pulls you into a bear hug) Knew you couldn’t quit me!',
              d: { s: 2, b: 12, r: 2, g: -12 } },
            { tag: 'Live well first', text: 'Course we’re brothers. Drop the grand tragedy act—just look after yourself and come round for dinner now and then.',
              reply: 'You’re on. I’ll bring a guitar and a decent bottle.',
              d: { s: 0, b: 11, r: 6, g: -10 } },
            { tag: 'Healthy distance', text: 'We can rebuild the friendship slowly, just without burning each other out like we used to. Separate lives, good nights out—works for me.',
              reply: 'Got it. That does sound a hell of a lot healthier.',
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Stay in 2004', text: 'Leave the past in 2004, Pete. We already gave each other the best we had. No sense tearing each other apart twice.',
              reply: '(lowers his eyes and nods) ...Right. Goodbye, Carl.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Pat his shoulder', text: '(claps a hand on his shoulder and shakes his head with a smile)',
            reply: 'Pete laughs: "Say no more—skip the mushy stuff."',
            d: { s: 2, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You held out a hand, and Pete got uncharacteristically shy at the doorway. Don’t worry—in real life they not only reunited, they topped the UK album chart together fourteen years later.',
      oneWayThem: 'Pete was ready to share a mic tomorrow; you chose to protect your peace first.'
    }
  },
  history: {
    reunion: 'London’s finest second act: in real life they hugged it out onstage at Reading 2010—and topped the UK charts together in 2024!',
    farewell: 'Done tearing each other apart, stepping back to old mates who can share a quiet pint—a gentle ending for two battered partners.',
    nitl: 'Just like those brutal years after the 2004 split. Thankfully, in real life, the likely lads finally brought their ship home.',
    split: 'From East End flat poetry to separate roads—the good ship Albion stayed anchored in the past.'
  }
};
