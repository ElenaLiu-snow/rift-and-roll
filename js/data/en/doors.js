/* The Doors · John Densmore × Ray Manzarek
 * Script note: Fictionalized dialogue based on public accounts, not a verbatim transcript.
 * Setting: 2010 · Los Angeles (after the 2008 band-name lawsuit settled, before Ray's passing in 2013)
 * Fact-checked: 2026-12-13
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.doors = {
  id: 'doors',
  name: 'The Doors',
  cn: '',
  setting: '2010 · Los Angeles',
  sleeveColor: '#6a3a2a',
  labelColor: '#e8b44a',
  hook: 'The $15 million Cadillac ad veto that sparked a bitter courtroom war',
  timeline: [
    ['1968', 'Jim Morrison opposes licensing their songs to car commercials, and all four sign a strict "unanimous consent" pact'],
    ['1971', 'Frontman Jim Morrison dies in Paris at age 27'],
    ['2003', 'John Densmore exercises his sole veto to kill a $15 million Cadillac ad deal'],
    ['2003–08', 'Ray and Robby tour as "The Doors of the 21st Century," triggering five years of bitter lawsuits and countersuits'],
    ['2013', 'Shortly before Ray Manzarek passes away, the two old bandmates reconcile over a heartfelt phone call']
  ],
  premise: 'Los Angeles, 2010. The five-year, multi-million-dollar courtroom battle has finally ended. Fighting over how to honor Jim\'s name nearly burned through forty-five years of brotherhood. The producers have put them in the same van down by Venice Beach.',
  finalCards: [
    { key: 'reunite', name: 'Reconciled', en: 'BREAK ON THROUGH' },
    { key: 'apart', name: 'Peaceful Parting', en: 'PEACEFUL PARTING' },
    { key: 'never', name: 'Done for Good', en: 'THE END' }
  ],
  characters: {
    densmore: { name: 'John Densmore', role: 'Drums', avatar: 'densmore' },
    manzarek: { name: 'Ray Manzarek', role: 'Keyboards', avatar: 'manzarek' }
  },
  sides: {
    /* ============ Playing as Densmore vs. Manzarek ============ */
    densmore: {
      me: 'densmore',
      opp: 'manzarek',
      blurb: 'Stubborn, principled, and immovable on Jim\'s legacy—he\'d rather walk away from fifteen million bucks than sell out.',
      difficulty: 4,
      guardStart: 58,
      softAt: 52,
      moods: [
        { max: 42, text: 'Ray adjusts his glasses, smiling with the easy warmth of the old days' },
        { max: 64, text: 'Ray leans back in his seat, looking worn down and guarded' },
        { max: 999, text: 'Ray\'s jaw is set tight, still simmering from five years of lawsuits' }
      ],
      stations: [
        {
          id: 'A1', title: 'Back in the Van', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside a tour van parked off Venice Beach. Ray sits across from you in his vintage shades, twirling a set of keys and eyeing you.',
          prompt: 'Well, John—you won the case, the judge handed you the trophy. Sitting in this van today, can you finally drop the holier-than-thou act for five minutes?',
          fact: 'During the 2003–2008 litigation, rhetoric on both sides turned ferocious—opposing counsel even painted the principled Densmore in court as an anti-commercial crank.',
          options: [
            { tag: 'Soften the tone', text: 'Ray, winning that lawsuit didn\'t bring me an ounce of joy. I\'m not here to wave a verdict in your face—I just wanted to see my old friend.',
              reply: '...Hearing you say that actually takes some of the chill out of this van.',
              d: { s: -4, b: 10, r: 4, g: -8 } },
            { tag: 'Clap back', text: 'If I hadn\'t held the line, our songs would be looping behind luxury-sedan commercials right now. That\'s called integrity, not playing saint.',
              reply: 'Sure. Your integrity comes with a fifteen-million-dollar price tag—pretty steep for the rest of us.',
              d: { s: 12, b: -8, r: 2, g: 9 } },
            { tag: 'Recall Venice Beach', text: 'Look out the window—Venice Beach. Forty-five years ago you and Jim started this whole thing right on that sand. Can we leave the lawyers outside today?',
              reply: '(Looks out the window, his eyes softening) ...Yeah. Who the hell ever thought we\'d end up here.',
              d: { s: 0, b: 9, r: 2, g: -7 } },
            { tag: 'Set ground rules', text: 'The courts have already had their say. Today let\'s just stick to the facts and clear the air between us.',
              reply: 'Fine. We\'ll do it your way, step by step.',
              d: { s: 2, b: -4, r: 10, g: 4 } }
          ],
          silence: { tag: 'Watch the surf', text: '(Turn toward the palms and breaking waves outside, letting his jab pass)',
            reply: 'Ray lets out a long breath and settles into silence too.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner of Grievances · Pt. 1', depth: 'Core Conflict · The Cadillac Ad', timer: 30,
          scene: 'Dinner at a seaside restaurant. Ray lifts his glass and goes straight for the sorest spot: the $15 million Cadillac offer from 2003.',
          prompt: 'Cadillac put fifteen million dollars on the table for thirty seconds of "Break On Through." And because you clung to a 1968 handshake rule, you killed the deal single-handedly. John, did it ever cross your mind that the rest of us had families to feed?',
          fact: 'In 1968, when the other three considered licensing "Light My Fire" to Buick, a furious Jim Morrison threatened to smash a Buick onstage with a sledgehammer, sealing the "unanimous vote" rule. Densmore invoked it in 2003 to veto Cadillac\'s $15 million offer.',
          options: [
            { tag: 'Cite Jim\'s pact', text: 'When Jim nearly took a sledgehammer to that Buick in \'68, all four of us swore we\'d never hawk cars. He\'s not here to cast his vote—I wasn\'t going to sell him out behind his back.',
              reply: '...If Jim were alive, yeah, he might\'ve blown a gasket. I just think times changed, and letting a new generation hear our music wasn\'t a crime.',
              d: { s: 2, b: 8, r: 8, g: -6 } },
            { tag: 'Acknowledge the sting', text: 'I know watching that kind of money vanish hurts like hell, and I never wanted to cut anyone off. I just couldn\'t sell something we\'d never get back—I\'m sorry it put you in that spot.',
              reply: '(His expression eases) ...Alright. I know it wasn\'t personal, John. You\'re just hardwired that way.',
              d: { s: -6, b: 12, r: 4, g: -10 } },
            { tag: 'Stand your ground', text: 'Our royalties have kept us comfortable for decades—were we really starving for fifteen million? Turning art into a car pitch? I\'d burn the bridge before I signed.',
              reply: 'Great. Stay up on your pedestal while you drag the rest of us through court!',
              d: { s: 14, b: -10, r: -2, g: 12 } },
            { tag: 'Point to contract', text: 'The veto right is written in black and white in our partnership agreement. Voting my conscience doesn\'t make me a traitor.',
              reply: 'Paper\'s dead ink, John. People aren\'t.',
              d: { s: 4, b: -5, r: 12, g: 5 } }
          ],
          silence: { tag: 'Spin your glass', text: '(Look down and swirl your water glass, refusing to relitigate the paycheck)',
            reply: 'Ray shakes his head. "Forget it. That money\'s long gone anyway."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner of Grievances · Pt. 2', depth: 'Core Conflict · 21st Century Doors', timer: 30,
          scene: 'The plates are cleared. Ray takes off his glasses, pinches the bridge of his nose, and brings up the five-year touring name lawsuit and the $40 million countersuit.',
          prompt: 'Fine, you wouldn\'t do the commercial. So Robby and I get another singer, call it "The Doors of the 21st Century," and just want to play the songs live—and you team up with Jim\'s parents to sue us? Sure, countersuing you for forty million was heat of the moment, but did you really have to try and stop us from playing?',
          fact: 'Starting in 2003, Ray Manzarek and guitarist Robby Krieger toured with singer Ian Astbury as "The Doors of the 21st Century." Densmore and the Morrison estate sued; Manzarek and Krieger countersued for $40 million before the California Supreme Court upheld Densmore\'s victory in 2008.',
          options: [
            { tag: 'Name, not gigs', text: 'I never tried to stop you guys from playing! I sued over slapping the classic Doors logo on the marquee without Jim. Go out as Manzarek-Krieger and I\'ll cheer from the front row.',
              reply: '...Honestly, by the end of it, even I thought the lawsuit got ugly. The only people who cleaned up were the lawyers.',
              d: { s: 2, b: 8, r: 10, g: -7 } },
            { tag: 'Own the hurt', text: 'Seeing you and Robby across that courtroom tore me up inside. If we\'d just sat in a room and hashed out the billing, we never would\'ve wasted five years in front of a judge.',
              reply: '(Lets out a heavy sigh) ...Yeah. Five whole years burned up on subpoenas.',
              d: { s: -6, b: 12, r: 4, g: -11 } },
            { tag: 'Bring up countersuit', text: 'You slapped me with a forty-million-dollar countersuit and had your lawyers call me anti-American in open court! Who threw the first real punch here?',
              reply: 'Lawyers write that garbage! You dragged us into court first—what were we supposed to do, roll over?',
              d: { s: 12, b: -10, r: -2, g: 12 } },
            { tag: 'Close the book', text: 'The California Supreme Court already made the final call. The record\'s settled—there\'s no point retrying the case over dessert.',
              reply: 'Easy to say when you walked out with the win.',
              d: { s: 4, b: -6, r: 12, g: 6 } }
          ],
          silence: { tag: 'Set fork down', text: '(Lay your fork gently beside the plate and let out a quiet sigh)',
            reply: 'Ray slips his glasses back on. "Alright. Let\'s just call those five years a bad dream."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Venice Beach Boardwalk', depth: 'Heart-to-Heart', timer: 20,
          scene: {
            soft: 'After dinner, you stroll together along the Venice Beach boardwalk. The ocean breeze cools the last of the heat; Ray pauses under a streetlamp, his voice much gentler than at the table.',
            hard: 'A chilly wind rolls off Venice Beach at night. Dinner ended on a raw note; Ray leans alone against the boardwalk railing listening to the surf before finally speaking.'
          },
          prompt: {
            soft: 'John, my health hasn\'t been what it used to be lately, and it hit me how stupid it was fighting an old brother for five years. Back in \'65 on this exact stretch of sand, barefoot and talking music—man, how good was that? Think we can still find our way back to some of that?',
            hard: 'The lawsuits are over, and neither of us is getting any younger. Level with me: forget the lawyers and the logo—do you still think of me as your bandmate?'
          },
          fact: 'In May 2013, Ray Manzarek passed away from cancer in Germany. Shortly before his death, he and Densmore shared a warm phone call, finally putting years of legal bitterness behind them.',
          options: [
            { tag: 'Brothers for life', text: 'Of course I do. We lived through the wildest nights of the sixties together—no lawsuit wipes out forty-five years. Take care of yourself, Ray, and pick up the phone more often.',
              reply: '(Takes off his glasses to wipe his eyes, smiling through a nod) Deal. I\'ll call. Hearing you say that takes a real weight off.',
              d: { s: -2, b: 12, r: 4, g: -12 } },
            { tag: 'Remember the music', text: 'I was just writing about recording the first album in my memoir, and all I could hear was that Vox organ of yours. Forget the courtrooms—keep the music.',
              reply: 'Haha, my organ locked into your jazz groove—nobody could touch us.',
              d: { s: 4, b: 12, r: 2, g: -11 } },
            { tag: 'Keep the truce', text: 'You\'ll always be my bandmate. As long as we both honor the original pact, my door\'s always open for coffee and a catch-up.',
              reply: 'Got it. No more lawsuits—ever.',
              d: { s: 2, b: 6, r: 12, g: -5 } },
            { tag: 'Too much damage', text: 'To be honest, five years of tearing each other apart in court isn\'t something one dinner erases. Let\'s just enjoy our quiet years separately, Ray.',
              reply: '(Gives a slow, quiet nod) ...Alright. Take care of yourself, John.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Take his hand', text: '(Step beside him, rest a hand lightly on his shoulder, and listen to the Pacific together)',
            reply: 'Ray chuckles softly and pats the back of your hand. "Been way too long since we just stood here like this."',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You reached out to pull your old bandmate back in, though Ray still has a sliver of hurt left to let go. In real life, they found their warm reconciliation before 2013.',
      oneWayThem: 'Ray finally let go of the courtroom bitterness; you chose to keep your distance.'
    },

    /* ============ Playing as Manzarek vs. Densmore ============ */
    manzarek: {
      me: 'manzarek',
      opp: 'densmore',
      blurb: 'Passionate, pragmatic, and desperate to keep The Doors\' music alive onstage—convinced the drummer is too rigid for his own good.',
      difficulty: 4,
      guardStart: 60,
      softAt: 52,
      moods: [
        { max: 42, text: 'John finally smiles, the tension around his eyes melting away' },
        { max: 64, text: 'John sits ramrod straight, watching you with careful scrutiny' },
        { max: 999, text: 'John folds his arms across his chest, dug in and ready for a fight' }
      ],
      stations: [
        {
          id: 'A1', title: 'Back in the Van', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside the tour van by Venice Beach. John wears a simple cotton-linen shirt and gives you a polite nod as you climb aboard.',
          prompt: 'Hey, Ray. Long time. Driving past the beach just now, I remembered those first rehearsals—you pedaling over on that beat-up bicycle every day.',
          fact: 'Keyboardist Ray Manzarek was the musical architect of The Doors—and the one who heard Jim Morrison recite poetry on Venice Beach and suggested they start a band.',
          options: [
            { tag: 'Ride the nostalgia', text: 'Broke as hell and happy as clams—no lawyers, no legal bills. Good to see you, John. You\'re looking well.',
              reply: '(Cracks a rare smile) Yeah, life was definitely quieter before the lawyers showed up.',
              d: { s: -2, b: 10, r: 2, g: -8 } },
            { tag: 'Needle him back', text: 'Back then I never imagined I\'d have to ask your attorney for permission just to play my own songs forty years later.',
              reply: 'Ray, do we really have to start throwing punches the second you sit down?',
              d: { s: 12, b: -8, r: 0, g: 10 } },
            { tag: 'Talk music now', text: 'Forty-some years in a blink. I still get antsy if my fingers stay off the keys too long. You still sitting behind the kit?',
              reply: 'Play a little jazz now and then. Keeps me sane.',
              d: { s: 2, b: 6, r: 4, g: -4 } },
            { tag: 'Cut to chase', text: 'Save the nostalgia for later. Five years of court just wrapped—if we\'re stuck in this van together, let\'s put everything on the table.',
              reply: 'Alright. Let\'s put it on the table.',
              d: { s: 2, b: -4, r: 10, g: 4 } }
          ],
          silence: { tag: 'Adjust glasses', text: '(Nudge your glasses up your nose and nod toward the window without a word)',
            reply: 'John stays quiet too, and a heavy hush settles over the van.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner of Grievances · Pt. 1', depth: 'Core Conflict · The Tour Name', timer: 30,
          scene: 'Halfway through dinner by the water, John sets his fork down, locks eyes with you, and brings up The Doors of the 21st Century tour.',
          prompt: 'Ray, I never had a problem with you playing our songs onstage. But hiring a new singer, plastering The Doors name ten feet high across the posters, and ticking off Jim\'s parents on top of it—without Jim, how do you call that The Doors?',
          fact: 'Densmore and Jim Morrison\'s estate argued that touring under The Doors name and classic logo violated both the band\'s agreement and Jim\'s ethos—a stance the courts ultimately upheld.',
          options: [
            { tag: 'Own the mistake', text: 'I pushed too hard on the name, I\'ll admit that. I was obsessed with keeping the live spirit breathing and figured "21st Century" made it distinct. I didn\'t stop to think how it felt to you or Jim\'s family.',
              reply: '...Look, as long as the original logo\'s off the marquee, I actually admire that you\'re still tearing up stages in your seventies.',
              d: { s: -6, b: 12, r: 4, g: -11 } },
            { tag: 'Defend the band', text: 'The band wasn\'t a solo act! Those intros and grooves came from the three of us too. Just because Jim\'s gone doesn\'t mean we lock our best music in a glass case!',
              reply: 'Play all you want—just don\'t pretend The Doors reunited to sell high-dollar tickets!',
              d: { s: 12, b: -8, r: 4, g: 10 } },
            { tag: 'Respect the ruling', text: 'The court spoke, and we switched to touring under our own names. Legally it\'s done—we won\'t touch the classic logo again.',
              reply: 'Good. Stick to what\'s on paper, and we won\'t have a problem.',
              d: { s: 2, b: 4, r: 12, g: -4 } },
            { tag: 'Blame his refusal', text: 'If you\'d gotten off the bench and toured with us, none of this mess happens! You walked away from the stage and then sued your own bandmates broke!',
              reply: 'I stayed off that stage because Jim is dead! Ten years later and you still won\'t hear me!',
              d: { s: 14, b: -10, r: -4, g: 12 } }
          ],
          silence: { tag: 'Sip your wine', text: '(Look down and take a slow sip of red wine, letting the name fight drop)',
            reply: 'John sighs. "Whatever. The court already settled the name."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner of Grievances · Pt. 2', depth: 'Core Conflict · $40M Countersuit', timer: 30,
          scene: 'Dessert arrives. John\'s face turns grave as he brings up the ugliest chapter of the legal war.',
          prompt: 'Even if we saw things differently, you and Robby countersued me for forty million dollars and let your lawyers paint me as the guy trying to wreck the band. Ray, after all those nights in the studio, were you really trying to bankrupt me?',
          fact: 'In response to Densmore\'s suit, Manzarek and Krieger filed a $40 million countersuit, freezing the relationship between the surviving members for years.',
          options: [
            { tag: 'Apologize flat out', text: 'That forty-million countersuit was madness—I let the lawyers talk me into playing hardball to scare you off. I never wanted to ruin you, John. That cut deep, and I\'m truly sorry.',
              reply: '(Exhales a long breath and sinks back in his chair) ...Hearing you say that finally lifts a weight I\'ve carried for years.',
              d: { s: -8, b: 12, r: 4, g: -12 } },
            { tag: 'Blame the lawyers', text: 'Once you step into a courtroom, lawyers crank every number to eleven. Forty million was just leverage—I never expected to see a dime of your money.',
              reply: 'Leverage? The night I got served with a forty-million-dollar claim, I didn\'t sleep a wink.',
              d: { s: 4, b: -4, r: 8, g: 5 } },
            { tag: 'Fire back', text: 'You killed a fifteen-million-dollar ad and sued to shut down our tour! You backed us into a corner—what did you think we\'d do?',
              reply: 'So you try to bury an old brother under forty million bucks? Right. Good to know where you stand.',
              d: { s: 12, b: -10, r: -2, g: 12 } },
            { tag: 'Admit mutual loss', text: 'Both of us saw red and swung as hard as we could in that courtroom. Aside from the attorneys, nobody walked out a winner—we both lost.',
              reply: '...You\'re right about that. Nobody won.',
              d: { s: 2, b: 8, r: 10, g: -7 } }
          ],
          silence: { tag: 'Rub your eyes', text: '(Take off your glasses, rub the corners of your eyes, and sit in heavy silence)',
            reply: 'Seeing how worn out you look, John\'s voice softens. "Forget it. Let\'s leave it in the past."',
            d: { s: 0, b: 2, r: 0, g: -2 } }
        },
        {
          id: 'B1', title: 'Venice Beach Boardwalk', depth: 'Heart-to-Heart', timer: 20,
          scene: {
            soft: 'After dinner, you walk the Venice Beach boardwalk in the cool ocean air. With the worst of the lawsuits spoken aloud, John leans on the railing looking far more at ease.',
            hard: 'A brisk night breeze sweeps across Venice Beach. The tension from dinner hasn\'t quite cleared; John stands at the far end of the boardwalk railing with his hands in his pockets, gazing out at the dark water.'
          },
          prompt: {
            soft: 'Ray, digging up old photos from \'67 for my book, I kept thinking how pointless those five years of fighting were. Whatever we disagreed on, you\'re still the finest keyboard player I ever sat behind. Can we still talk like friends from here on out?',
            hard: 'The case is closed, even if the scars aren\'t. Give it to me straight: after tonight, are you ready to let it go, or are you still holding a grudge over the tour?'
          },
          fact: 'Before Ray passed away in 2013, the two traded deep affection and mutual respect over the phone; Densmore later wrote a moving tribute honoring his lifelong musical partner.',
          options: [
            { tag: 'Let it go', text: 'Already let it go. Life\'s too short to keep swinging—creating "Riders on the Storm" with you and Jim was more than enough. Let\'s keep in touch without the lawyers.',
              reply: '(Smiles and sticks out his hand) You\'ve got a deal. Phone calls only—no more legal letters.',
              d: { s: 0, b: 12, r: 4, g: -12 } },
            { tag: 'Grab a coffee', text: 'No grudge left. Send me a copy when your book comes out—coffee\'s on me, and we\'ll reminisce about \'65 on this beach.',
              reply: 'You bet. First signed copy\'s got your name on it.',
              d: { s: 2, b: 11, r: 2, g: -10 } },
            { tag: 'Respect boundaries', text: 'I can drop the anger, even if we\'ll never see eye to eye on business. Wishing you well and checking in on holidays works just fine.',
              reply: 'Fair enough. Easier on both of us that way.',
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Can\'t fake it', text: 'I\'d be lying if I said it doesn\'t still sting—five years in court took a lot out of me. Take care of yourself, John.',
              reply: '(Pauses, then nods slowly) Alright. Take care, Ray.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Listen to surf', text: '(Walk over, lean beside him on the wooden rail, and listen to the Pacific roll in)',
            reply: 'John lets out a quiet laugh. "Just like 1965."',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You let go of the lawsuit bitterness, though John still keeps a little guard up. Thankfully, in real life, they found their cherished peace before 2013.',
      oneWayThem: 'John was ready to bury the hatchet; you chose to take some quiet space first.'
    }
  },
  history: {
    reunion: 'You brought their moving 2013 phone reconciliation forward by three years: some friendships are far too precious to spend in a courtroom.',
    farewell: 'No more arguing over the marquee, no more subpoenas—protecting their shared youth from a peaceful distance is ending enough.',
    nitl: 'Just like the bruising 2003–2008 courtroom standoff. Thankfully, in real life, neither man said goodbye carrying that weight.',
    split: 'From the magic of Venice Beach to Supreme Court filings—it\'s the ending no fan ever wanted to see.'
  }
};
