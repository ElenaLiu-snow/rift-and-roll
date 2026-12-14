/* The Smiths · Morrissey × Johnny Marr
 * Script Note: Fictionalized dialogue adapted from public reports; not a real transcript.
 * Setting: 2025 · Manchester (Following the 2024–2025 tour offer & trademark row)
 * Fact-checked: 2026-12-13
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.smiths = {
  id: 'smiths',
  name: 'The Smiths',
  cn: '',
  setting: '2025 · Manchester',
  sleeveColor: '#7a6a9a',
  labelColor: '#e8b44a',
  hook: '"I didn\'t ignore it — I said no."',
  timeline: [
    ['1982', '18-year-old Johnny Marr knocks on Morrissey\'s door and forms The Smiths'],
    ['1987', 'After four landmark albums in five years, an exhausted Marr quits and the band splits'],
    ['2018', 'Marr registers "The Smiths" trademark to block third-party squatters'],
    ['2024.8', 'Morrissey posts about a huge 2025 reunion tour offer, claiming Marr "ignored it"'],
    ['2024.9', 'Marr\'s camp fires back: "I didn\'t ignore the offer — I said no"']
  ],
  premise: 'Early 2025. A fresh war of press statements over a rejected reunion tour and band trademark rights has just blown up online. The producers have put Manchester\'s greatest estranged songwriting duo back in the same car for the first time in nearly forty years.',
  characters: {
    morrissey: { name: 'Morrissey', role: 'Vocals / Lyrics', avatar: 'morrissey' },
    marr: { name: 'Johnny Marr', role: 'Guitar / Music', avatar: 'marr' }
  },
  sides: {
    /* ============ Play as Morrissey, facing Marr (High Difficulty) ============ */
    morrissey: {
      me: 'morrissey',
      opp: 'marr',
      blurb: 'Aloof, razor-tongued, endlessly wounded — a literary romantic convinced the whole world has misunderstood him.',
      difficulty: 5,
      guardStart: 63,
      softAt: 52,
      moods: [
        { max: 40, text: 'Marr lets out a rare smile; his tone softens a notch' },
        { max: 62, text: 'Marr sits politely, keeping things brisk and strictly professional' },
        { max: 999, text: 'Marr hugs his gig bag, drawing a polite but unbreakable line' }
      ],
      stations: [
        {
          id: 'A1', title: 'Back in the Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'A damp, grey Manchester morning. You adjust your shirt collar with meticulous care as Marr climbs in with his gig bag and gives a polite nod.',
          prompt: 'Morning, Steven. Production made sure there are strictly no meat sandwiches in the car — good to see your house rules haven\'t changed a bit.',
          fact: 'Morrissey is one of rock\'s most famous strict vegetarians, routinely banning meat backstage and around collaborators; he and Marr rarely communicate directly.',
          options: [
            { tag: 'Wry jab', text: 'Since when did having principles become being fussy? Mind you, bringing a guitar to a TV shoot — terrified someone might forget you\'re a guitar hero?',
              reply: '(Chuckles) Force of habit. Guitars are easier to deal with than most people.',
              d: { s: 12, b: -6, r: 2, g: 8 } },
            { tag: 'Rare grace', text: 'Kind of them to bother. Good to see you, Johnny — watching you walk up just now, you\'ve still got that same sharp stride.',
              reply: '...Cheers, Steven. You\'re looking alright yourself.',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Snide dig', text: 'At least the things I stand by haven\'t budged in forty years. Unlike some people, who can\'t even be bothered to reply to an old friend\'s email.',
              reply: 'Issuing a press statement before we\'ve even pulled away? Better buckle up, then.',
              d: { s: 14, b: -10, r: -2, g: 11 } },
            { tag: 'Cut to it', text: 'Never mind the catering. Since we\'re both trapped in this car, let\'s actually say what needs saying today.',
              reply: 'Works for me. Saves us both from reading each other\'s essays online tomorrow.',
              d: { s: 2, b: -2, r: 10, g: 3 } }
          ],
          silence: { tag: 'Fix collar', text: '(Fastidiously smoothes your shirt collar and gazes out at the grey Manchester sky)',
            reply: 'Marr shrugs, leaving only the hum of the engine between you.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner of Reckoning · Pt. 1', depth: 'Core Clash · The 2025 Tour', timer: 30,
          scene: 'A vegetarian dinner is served. Marr sets his napkin down and brings up the 2025 reunion offer that just set the internet on fire.',
          prompt: 'You posted on your website that AEG put a massive 2025 world tour on the table — that you said yes, and I "ignored it." Steven, my manager gave them a very clear "no." Turning a refusal into "ignored" — you did that on purpose, didn\'t you?',
          fact: 'In August 2024, Morrissey claimed on his website that AEG offered a lucrative 2025 Smiths reunion tour which he accepted while Johnny Marr "ignored" it; Marr replied bluntly: "I didn\'t ignore the offer — I said no."',
          options: [
            { tag: 'Admit hurt', text: 'My phrasing was rash. When I saw that offer, I genuinely thought we could give the fans some closure — and when you didn\'t even leave room for a conversation, it stung.',
              reply: '...I get why you\'re disappointed. But it\'s not about the money. We can barely get through a cup of tea in the same room — how are we supposed to survive a year on the road?',
              d: { s: -2, b: 10, r: 6, g: -9 } },
            { tag: 'Double down', text: 'No call, no meeting, just a cold "no" handed down through a manager — how is that any different from ignoring me? I simply gave the fans the unvarnished truth.',
              reply: 'I don\'t owe anyone a reunion tour. Writing a blog post to sic the fans on me is a trick you\'ve pulled way too many times.',
              d: { s: 14, b: -10, r: -2, g: 12 } },
            { tag: 'Ask why', text: 'Fine, poor choice of words. Tell me to my face, then: did you turn down a tour that big because my name\'s too controversial, or because you simply can\'t stand sharing a stage with me?',
              reply: '...Bit of both, honestly. Mostly I just think we\'re miles apart now, and forcing it would wreck what we built.',
              d: { s: 4, b: 2, r: 10, g: -2 } },
            { tag: 'Step back', text: 'I went too far in that post; I\'ll have my team take it down. I just hate the idea that The Smiths are forever frozen in 1987.',
              reply: '(His expression softens slightly) ...Staying in 1987 isn\'t the worst fate in the world.',
              d: { s: -8, b: 12, r: 0, g: -10 } }
          ],
          silence: { tag: 'Sip wine', text: '(Gently swirls your glass of red wine in haughty, wounded silence)',
            reply: 'Marr shakes his head: "Right. You\'re never going to admit you were wrong over dinner."',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner of Reckoning · Pt. 2', depth: 'Core Clash · The Trademark Row', timer: 30,
          scene: 'The mains are cleared. The conversation pivots to the other fresh scandal: ownership of "The Smiths" trademark.',
          prompt: 'And the trademark. You told the press I secretly grabbed 100% of The Smiths\' rights to tour with another singer. You know full well I registered it in 2018 to block outsiders from squatting on it — and I signed a joint ownership transfer in January 2024 that your side still hasn\'t signed!',
          fact: 'In September 2024, Morrissey accused Marr of seizing sole control of The Smiths\' trademark; Marr\'s team clarified he registered it in 2018 after failed attempts to reach Morrissey\'s camp when a third party tried to claim it, and had already signed a co-ownership agreement awaiting Morrissey\'s signature.',
          options: [
            { tag: 'Clear the air', text: 'My team never briefed me properly on 2018 — I saw the name sitting solely under yours and hit the roof. If you truly had no plans to replace me onstage, I\'ll sign the paperwork when I get home.',
              reply: '(Visibly relieved) I\'d never tour The Smiths with another singer. If you\'d just asked me directly, none of this would\'ve ended up online.',
              d: { s: -4, b: 11, r: 8, g: -10 } },
            { tag: 'Stay suspicious', text: 'How am I supposed to know you didn\'t only sign that transfer because of the backlash? You vetoed the greatest hits too — you block everything I touch. What else am I meant to think?',
              reply: 'I vetoed it because there are already a ridiculous number of Smiths compilations out there! It wasn\'t a personal vendetta!',
              d: { s: 12, b: -8, r: 2, g: 10 } },
            { tag: 'Leave to lawyers', text: 'Point-scoring online gets us nowhere. If our camps\' stories don\'t match, let the lawyers lay out every email from 2018 to 2024 and settle it in black and white.',
              reply: 'Fine. Lawyers talking to lawyers beats slinging mud on our websites.',
              d: { s: 2, b: -2, r: 12, g: 2 } },
            { tag: 'Mock coldness', text: 'Funny how swift and decisive you are when fending off strangers, yet picking up the phone to tell your old partner seems utterly beyond you.',
              reply: 'We reached out to your camp and got radio silence! Steven, you\'re the one who bolted every door.',
              d: { s: 10, b: -8, r: -2, g: 9 } }
          ],
          silence: { tag: 'Fold napkin', text: '(Methodically folds your napkin beside your plate without a word)',
            reply: 'Marr sighs: "Alright then. Let the solicitors sort it out."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Outside Salford Lads Club', depth: 'One-on-One', timer: 20,
          scene: {
            soft: 'After dinner the car pulls up outside Salford Lads Club, where that iconic red-brick wall still stands. Having cleared the air over dinner, Marr leans against the bricks, noticeably softer.',
            hard: 'The car stops outside Salford Lads Club. A biting Manchester wind cuts through the night; after a frosty dinner, Marr stands at the far end of the red-brick wall with his hands in his pockets.'
          },
          prompt: {
            soft: 'When I knocked on your door at eighteen back in \'82, who could\'ve guessed people would still be listening to our songs forty years on? Steven, even if we see the world differently now, looking back on those five years still warms you, doesn\'t it?',
            hard: 'We stood against these same bricks nearly forty years ago. Forget the lawsuits and the statements for one second — looking back on that knock at the door in 1982, do you ever wish you hadn\'t answered?'
          },
          fact: 'In 1982, an 18-year-old Johnny Marr knocked on Morrissey\'s door to propose forming a band, sparking one of indie rock\'s most influential songwriting partnerships. The photo outside Salford Lads Club became their defining image.',
          options: [
            { tag: 'No regrets', text: 'Not for a single second. The day you knocked on that door, you hauled me out of a damp Manchester bedroom. Those five years were the brightest thing in my life.',
              reply: '(Smiles against the brick wall) ...Same here. Thank you for saying that, Steven.',
              d: { s: -2, b: 12, r: 2, g: -12 } },
            { tag: 'Honor the spark', text: 'We may live on different planets now, yet I\'ve never met another soul who could hand me an intro and unlock an entire lyric in my head on the spot.',
              reply: '...That kind of chemistry only strikes once in a lifetime.',
              d: { s: 2, b: 11, r: 6, g: -10 } },
            { tag: 'Protect the past', text: 'Those five years are irreplaceable, which is why I hate watching them dragged through endless business squabbles. Let\'s stop taking shots online and leave the fans the good memories.',
              reply: 'Couldn\'t agree more. Probably the best thing we\'ve agreed on all night.',
              d: { s: 2, b: 6, r: 12, g: -5 } },
            { tag: 'Bitter parting', text: 'Of course they were glorious — pity someone packed his bags in \'87 and left me holding the wreckage alone.',
              reply: '(Exhales softly) ...Right. Clearly you\'re taking some grudges to the grave. Take care, Steven.',
              d: { s: 12, b: -10, r: 0, g: 12 } }
          ],
          silence: { tag: 'Touch bricks', text: '(Rests a hand against the familiar red brick and tilts your head back in silence)',
            reply: 'Marr stands quietly beside you for a beat: "Time really flies, doesn\'t it."',
            d: { s: 0, b: 5, r: 0, g: -4 } }
        }
      ],
      oneWay: 'For once you lowered your thorns, yet Marr kept his distance with trademark grace. In real life, The Smiths really might be the hardest band on earth to reunite.',
      oneWayThem: 'Miracles do happen: even Johnny Marr gave a nod, and you were the one who chose to stay aloof.'
    },

    /* ============ Play as Marr, facing Morrissey ============ */
    marr: {
      me: 'marr',
      opp: 'morrissey',
      blurb: 'Level-headed, grounded, still in love with touring and collaborating — politely immune to emotional blackmail.',
      difficulty: 4,
      guardStart: 60,
      softAt: 52,
      moods: [
        { max: 42, text: 'A rare, gentle smile flickers at the corner of Morrissey\'s mouth' },
        { max: 64, text: 'Morrissey tilts his chin up slightly, sizing you up with a sharp eye' },
        { max: 999, text: 'Morrissey\'s face darkens, looking ready to draft a 3,000-word statement on the spot' }
      ],
      stations: [
        {
          id: 'A1', title: 'Back in the Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside a tour van under overcast Manchester skies. Morrissey sits in the back, opening right away with his signature mix of theatricality and pride.',
          prompt: 'How extraordinary — Britain\'s busiest hired-gun guitarist actually cleared his calendar to ride in my van. No other bands needing a rescue act today?',
          fact: 'After leaving The Smiths, Johnny Marr stayed relentlessly active, recording and touring with Electronic, Modest Mouse, The Cribs, and as a solo artist.',
          options: [
            { tag: 'Laugh it off', text: 'I like playing guitar and writing with different people — beats sitting indoors stewing on my own. Good to see you, Steven.',
              reply: '(Snorts softly, though without real malice) Sharper tongue than you used to have.',
              d: { s: 6, b: 4, r: 2, g: -3 } },
            { tag: 'Pay a compliment', text: 'Never too busy when an old partner calls. Caught some clips from your European dates — your voice is still holding up nicely.',
              reply: '...Well. Seems you haven\'t blocked an old friend completely after all.',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Bite back', text: 'Beats cancelling shows at the last minute and leaving fans stranded in the rain, doesn\'t it?',
              reply: '(Turns icy in an instant) If you came here just to sneer at my health, you can get out of the car right now.',
              d: { s: 14, b: -10, r: -2, g: 12 } },
            { tag: 'Get to business', text: 'Let\'s skip the small talk. Things have gotten ugly online lately — let\'s clear up these misunderstandings face-to-face.',
              reply: 'By all means. I\'m dying to hear your official PR line.',
              d: { s: 2, b: -4, r: 12, g: 4 } }
          ],
          silence: { tag: 'Hold gig bag', text: '(Pulls your gig bag closer and offers a polite, tight-lipped smile)',
            reply: 'Morrissey shoots you a glance, then turns back toward the window.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner of Reckoning · Pt. 1', depth: 'Core Clash · Walking Out in \'87', timer: 30,
          scene: 'Halfway through the vegetarian dinner, Morrissey lays down his knife and fork, his voice dropping as he brings up 1987.',
          prompt: 'In 1987 we were at the absolute peak, and you walked out without even a transition — killed the band overnight. Johnny, I\'ve spent thirty-odd years wondering: were you already disgusted with me?',
          fact: 'In August 1987, a 23-year-old Johnny Marr quit The Smiths due to burnout from carrying songwriting, production, and management duties alongside mounting creative friction with Morrissey, ending the band.',
          options: [
            { tag: 'Tell the truth', text: 'I was twenty-three, carrying the writing, arranging, studio sessions, and business side on less than four hours\' sleep a night. If I hadn\'t walked, I\'d have broken down. I was running from the machine, Steven, not from you.',
              reply: '(A flicker of emotion crosses his eyes) ...You never once told me you were drowning. You always looked like you had everything under control.',
              d: { s: 0, b: 11, r: 6, g: -10 } },
            { tag: 'Be blunt', text: 'Truthfully, you were getting impossible to compromise with in the studio, we couldn\'t even agree on a new manager, and I just couldn\'t see a way forward anymore.',
              reply: 'So you kicked the whole table over and torched everything we\'d built together?',
              d: { s: 10, b: -8, r: 6, g: 10 } },
            { tag: 'Own youth', text: 'At twenty-three, who knows how to talk things through calmly? If I\'d had the steadiness I have now, I\'d have taken six months off instead of bolting. I handled it badly.',
              reply: '...True enough. Back then we were both far too young and far too proud.',
              d: { s: -6, b: 12, r: 4, g: -11 } },
            { tag: 'Leave it behind', text: 'That was thirty-eight years ago — everyone was running on fumes. If we\'d dragged it out to a fifth album, we probably would\'ve ruined the legacy.',
              reply: 'You always did know how to dress up your exit in the noblest possible light.',
              d: { s: 4, b: -4, r: 12, g: 5 } }
          ],
          silence: { tag: 'Drink water', text: '(Takes a slow sip of water and lets the silence hang for a few seconds)',
            reply: 'Morrissey huffs softly: "I knew it. You still refuse to talk about \'87."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner of Reckoning · Pt. 2', depth: 'Core Clash · Tour & Trademark', timer: 30,
          scene: 'Plates cleared. Morrissey leans across the table, zeroing in on the 2024–2025 headlines that blew the feud wide open again.',
          prompt: 'Forget \'87 for a moment — what about the 2025 tour offer? I said yes, you shut it down flat, and next thing I know you\'re sitting on the trademark. Are you determined to lock The Smiths in a drawer forever?',
          fact: 'In Aug–Sept 2024, Morrissey publicly accused Marr of blocking a 2025 reunion and hogging the trademark; Marr responded that he registered it solely to stop third-party squatting and had signed a co-ownership transfer, while standing firm against touring.',
          options: [
            { tag: 'State the facts', text: 'I registered the trademark to stop outsiders grabbing it, and I\'ve already signed the co-ownership deal — it belongs to both of us. As for the tour, I just don\'t think we can get onstage now and feel that old joy.',
              reply: '...At least you\'re shooting straight with me. I\'ll have my lawyers sign the trademark papers.',
              d: { s: 0, b: 10, r: 10, g: -9 } },
            { tag: 'Stand firm', text: 'Yeah, I don\'t want to tour. I\'m happy with my life as it is — no amount of millions is worth another circus of rows and press wars.',
              reply: '(Face tightens) Splendid. Enjoy playing on your own, then!',
              d: { s: 12, b: -10, r: 6, g: 12 } },
            { tag: 'Call out spin', text: 'Turning a clear "no" into "ignored," turning trademark protection into "theft" — you fire the first shot online every time. Backing me into a corner isn\'t how you get a yes.',
              reply: 'If I don\'t speak up, nobody ever hears my side of the story!',
              d: { s: 12, b: -8, r: 2, g: 10 } },
            { tag: 'Leave a door', text: 'I turned down a massive stadium cash-in, not the music we made together. Let\'s get the paperwork signed and start rebuilding a bit of trust first, yeah?',
              reply: '(Quiet for a beat) ...Alright. Paperwork first.',
              d: { s: -4, b: 11, r: 4, g: -9 } }
          ],
          silence: { tag: 'Sigh quietly', text: '(Lets out a quiet sigh and looks out the window without biting back)',
            reply: 'Morrissey lifts his glass: "Silence won\'t make this go away, Johnny."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Outside Salford Lads Club', depth: 'One-on-One', timer: 20,
          scene: {
            soft: 'Late at night outside Salford Lads Club, the red-brick wall sits quiet beneath the streetlamps. With the worst cleared up at dinner, Morrissey stands by the wall with none of his usual stage armor.',
            hard: 'A chilly wind sweeps past Salford Lads Club. Dinner didn\'t go well; Morrissey pulls his coat tight beside the red-brick wall, his voice flat and guarded.'
          },
          prompt: {
            soft: 'When we posed in front of these bricks, neither of us imagined we\'d end up speaking through lawyers and press releases. Johnny — forget the tours and trademarks — is there anything left in you of that eighteen-year-old boy who knocked on my door?',
            hard: 'Forty years on, the wall\'s still standing, and we\'ve become strangers. Give it to me straight: after tonight, are we done having anything to do with each other for good?'
          },
          fact: 'Despite decades without a reunion, The Smiths\' four studio albums remain touchstones for generations of indie musicians, and both men have repeatedly praised the other\'s singular genius.',
          options: [
            { tag: 'Treasure it', text: 'How could I ever lose that? Knocking on your door was the best decision I ever made. Whether we share a stage again or not, I\'ll always be proud of those five years.',
              reply: '(Eyes softening, he lets out a quiet laugh) ...That might be the kindest thing you\'ve said in thirty years.',
              d: { s: -2, b: 12, r: 4, g: -12 } },
            { tag: 'Call me direct', text: 'No more lawyers and websites speaking for us. Next time you\'re in Manchester, or just want to talk old records, ring me directly.',
              reply: '...Alright. Just don\'t hand the phone to your manager.',
              d: { s: 2, b: 11, r: 6, g: -10 } },
            { tag: 'Keep the peace', text: 'We\'re on different paths now, no need to force a fit. Let\'s just stop tearing lumps out of each other and leave The Smiths intact for the fans.',
              reply: 'Intact and in peace... alright. That does sound rather like you.',
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Move forward', text: 'Eighteen was a long time ago, Steven. You\'ve got your crowd, I\'ve got my life. Take care of yourself.',
              reply: '(Lifts his chin slightly) Take care of yourself too, Johnny.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Watch the wall', text: '(Stands beside him in silence, taking in the old red-brick wall)',
            reply: 'Morrissey murmurs: "God, we really were young then."',
            d: { s: 0, b: 5, r: 0, g: -4 } }
        }
      ],
      oneWay: 'For once you extended an olive branch, yet Morrissey still couldn\'t quite let go of his wounded pride.',
      oneWayThem: 'Morrissey was still holding out for a reunion, while you chose — politely and firmly — to keep moving forward, just like in autumn 2024.'
    }
  },
  history: {
    reunion: 'You somehow talked "I didn\'t ignore the offer — I said no" all the way into a full reunion. Manchester owes you a medal for diplomacy!',
    farewell: 'No forced comeback, no more dueling blog posts — leaving The Smiths preserved in four untouchable albums might be the finest ending of all.',
    nitl: 'Just like Johnny Marr\'s crisp 2024 line: "I said no." Some chapters of youth belong strictly in memory.',
    split: 'From the 1987 walkout to the 2025 war of press statements, you nailed this estranged duo\'s real-life deep freeze to the letter.'
  }
};
