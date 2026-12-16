/* Fleetwood Mac · Lindsey Buckingham × Stevie Nicks
 * Script note: Fictionalized dialogue based on public reporting, not a verbatim transcript.
 * Setting: 2018 · Los Angeles (following the firing and lawsuit settlement)
 * Fact-check date: 2026-12-16
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.fleetwood = {
  id: 'fleetwood',
  name: 'Fleetwood Mac',
  cn: '',
  setting: '2018 · Los Angeles',
  sleeveColor: '#7a4a6a',
  labelColor: '#e8b44a',
  hook: 'Sang about their breakup for forty years, then took the tour fight to court',
  timeline: [
    ['1975', 'Lindsey and Stevie join Fleetwood Mac as a couple, transforming the band\'s sound'],
    ['1977', 'Record Rumours mid-breakup, trading accusations in "Go Your Own Way" and "Silver Springs"'],
    ['1997', 'Classic lineup reunites for The Dance; Stevie\'s stare-down singing "Silver Springs" at Lindsey becomes iconic'],
    ['2018.4', 'Lindsey asks to delay the tour to finish his solo album and is fired by the band'],
    ['2018.10', 'Lindsey sues his former bandmates in Los Angeles Superior Court; they settle privately by year\'s end, never sharing a stage again']
  ],
  premise: 'Late 2018. The Los Angeles Superior Court lawsuit has just been quietly settled. After forty years of singing their love and fury at each other, the former lovers are booked into the same town car.',
  characters: {
    lindsey: { name: 'Lindsey Buckingham', role: 'Guitar / Vocals / Arranger', avatar: 'lindsey' },
    stevie: { name: 'Stevie Nicks', role: 'Vocals / Songwriter', avatar: 'stevie' }
  },
  sides: {
    lindsey: {
      me: 'lindsey',
      opp: 'stevie',
      blurb: 'An intense, perfectionist California studio auteur who still believes the band spins off its axis without him.',
      difficulty: 4,
      guardStart: 60,
      softAt: 52,
      moods: [
        { max: 42, text: 'Stevie turns a silver ring on her finger, her tone noticeably softer' },
        { max: 64, text: 'Stevie pulls her black lace shawl tighter, her gaze drifting elsewhere' },
        { max: 999, text: 'Stevie lifts her chin, clearly done listening to excuses' }
      ],
      stations: [
        {
          id: 'A1', title: 'Reunion in the Town Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Dusk in Los Angeles, inside a black town car. You pull the door open to find Stevie already seated in the far corner under her signature black top hat, the cabin thick with sandalwood incense.',
          prompt: 'You haven\'t changed a bit, Lindsey. Waiting out front, I literally heard you telling the crew how to adjust the mic stand. Do you have to produce a simple sit-down chat too?',
          fact: 'Lindsey Buckingham is renowned for his obsessive studio precision and served for decades as Fleetwood Mac\'s de facto musical director; Stevie Nicks has always favored a mystical, free-spirited bohemian atmosphere.',
          options: [
            { tag: 'Self-deprecating deflection', text: 'Occupational hazard—too close and the mic pops. Don\'t put it all on me, though. That hat and the sandalwood just turned this backseat into a 1977 dressing room.',
              reply: '(Lets out a soft laugh, brushing the fringe of her shawl) At least I don\'t measure mic distance with a ruler.',
              d: { s: 10, b: 3, r: 2, g: -2 } },
            { tag: 'Soften first', text: 'Sorry, I\'m a little wired, and when I\'m nervous I start fixing things. It\'s been a long time, Stevie. You look good.',
              reply: '...Yeah, it has been a long time. You holding up alright?',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Snap back', text: 'If I hadn\'t obsessed over the details, how many of our songs over the last forty years would even have an arrangement? Must be nice not having to sweat it.',
              reply: 'Great. Three minutes in the car and you\'re already reading off your credits. Classic you.',
              d: { s: 12, b: -6, r: 4, g: 8 } },
            { tag: 'Reset the tone', text: 'Forget the mic stand. We haven\'t spoken in over a year—let\'s not trade jabs over small stuff before we even start.',
              reply: 'Fine by me. Everything\'s already out on the table anyway.',
              d: { s: 2, b: -4, r: 10, g: 4 } }
          ],
          silence: { tag: 'Buckle up quietly', text: '(Click your seatbelt shut and look out at the palm trees instead of taking the bait)',
            reply: 'Stevie lowers her eyes to smooth her cuff. "Silent treatment works too. Save your breath for later."',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Part I', depth: 'Core Clash · Tour Delay & Firing', timer: 30,
          scene: 'A private dining room in Beverly Hills. Candlelight flickers as Stevie sets down her white wine glass, finally laying the early-2018 rupture across the table.',
          prompt: 'The spring 2018 tour was locked in—everybody was ready to roll—and suddenly you wanted the whole band to sit around for three months while you pushed your solo record. Lindsey, I\'ve waited on you for decades. Why did everything still have to run on your clock?',
          fact: 'In early 2018, Lindsey asked to postpone Fleetwood Mac\'s tour by three months to support a solo album. The band refused, fired him in April, and replaced him with Mike Campbell and Neil Finn.',
          options: [
            { tag: 'Own the misread', text: 'After forty years together, I thought asking for three months was something we could talk through—I didn\'t weigh the pressure you and Mick were under with venues booked. Still, I never imagined you\'d skip a conversation and have the manager fire me by phone.',
              reply: '(Her fingers pause on the rim of her glass) Backstage at that awards show, watching you roll your eyes and smirk through my speech—that was when I knew we couldn\'t sit in a room anymore.',
              d: { s: -6, b: 12, r: 4, g: -11 } },
            { tag: 'Challenge the ultimatum', text: 'Three months was never a dealbreaker! Management told me flat out it was you who told the band, "Either he goes or I go." Look me in the eye, Stevie—did you give them that ultimatum or not?',
              reply: 'I said I couldn\'t share a stage with you anymore! And that wasn\'t about three months—that was forty years catching up to us!',
              d: { s: 14, b: -10, r: -4, g: 12 } },
            { tag: 'Acknowledge both sides', text: 'You wanted one more big run while we can still do it, and I get that. I just needed to finish a solo record I\'d been carrying for years. Our clocks have always been out of sync—neither of us was wrong, we just wouldn\'t bend.',
              reply: '...Maybe. I just couldn\'t spend the last touring years I have left waiting around again.',
              d: { s: 2, b: 7, r: 10, g: -6 } },
            { tag: 'Defend creative autonomy', text: 'I gave forty years of my life to this band, and I can\'t get a three-month window for my own record? What was I to you people—a partner, or a hired sideman you swap out whenever it\'s convenient?',
              reply: 'Nobody treated you like a sideman. You\'re the one who thinks the whole machine stops turning the second you step off.',
              d: { s: 12, b: -8, r: 6, g: 10 } }
          ],
          silence: { tag: 'Stare at candle', text: '(Lace your fingers under your chin and watch the candle flame without answering)',
            reply: 'Stevie sighs. "When you go quiet like that, I know you\'re still keeping score in your head."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Part II', depth: 'Core Clash · Song Scars & Lawsuit', timer: 30,
          scene: 'The waiter clears the appetizers. Stevie\'s voice drops lower as she turns to the song she has sung for forty years—and the legal complaint you filed last fall.',
          prompt: 'For decades you made me stand onstage night after night while you sang that vicious line about me in "Go Your Own Way," right after you cut my "Silver Springs" off Rumours. And now, the second things don\'t go your way, you haul the four of us into Los Angeles court—putting a price tag on whatever grace we had left?',
          fact: 'Stevie deeply resented the pointed personal lyrics in "Go Your Own Way" and the last-minute omission of her "Silver Springs" from Rumours. In October 2018, Lindsey sued his former bandmates for breach of contract; they settled privately in December.',
          options: [
            { tag: 'Explain the lawsuit', text: 'I didn\'t go to court to destroy anyone. The tour contracts were already signed, you cut me out unilaterally, and it cost me over ten million dollars overnight. What was I supposed to do—just eat it?',
              reply: 'You got your settlement check, Lindsey. Meanwhile, every interview you give paints me as the villain who threw you out.',
              d: { s: 4, b: -6, r: 12, g: 6 } },
            { tag: 'Apologize for the past', text: 'Cutting "Silver Springs" back then was petty and personal—I own that. And the lawsuit came out of feeling blindsided and betrayed. Honestly, it wasn\'t even about the money. What hurt was that you never even picked up the phone.',
              reply: '(Looks toward the window, her voice dropping half a beat) ...I was afraid to call. Two sentences in, we\'d have been screaming like it was 1977 again.',
              d: { s: -4, b: 12, r: 6, g: -11 } },
            { tag: 'Point out her songs', text: 'Don\'t act like I was the only one writing knives into the setlist! On The Dance tour in \'97, you locked eyes with me in front of twenty thousand people singing "You\'ll never get away from the sound of the woman that loves you." Did I ever walk offstage on you?',
              reply: 'That was the only way I could ever make you hear me! When did you ever listen to a full sentence from me offstage?',
              d: { s: 14, b: -10, r: 0, g: 12 } },
            { tag: 'Separate past from now', text: 'We were in our twenties on Rumours—both of us drew blood. The lawsuit is settled and the books are closed. Let\'s not tangle forty-year-old lyrics with today\'s contracts.',
              reply: 'Easy for you to say. I\'m the one who still has to sing those lyrics every night on tour.',
              d: { s: 2, b: 6, r: 10, g: -5 } }
          ],
          silence: { tag: 'Swirl the wine', text: '(Look down and slowly swirl the red wine in your glass, letting the lawsuit talk pass)',
            reply: 'Stevie takes a sip. "Well, the lawyers already signed off anyway."',
            d: { s: 0, b: -2, r: 2, g: 3 } }
        },
        {
          id: 'B1', title: 'Beverly Hills Dressing Room', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After filming the dinner segment, the two of you take a breather in a quiet dressing room. Warm bulbs glow around the vanity mirror; Stevie has taken off her black top hat, dropping her onstage armor for once.',
            hard: 'Only a single vanity bulb is lit in the backstage dressing room. After a bitter dinner, Stevie stands with her back to you folding her shawl, pauses mid-motion, and glances back over her shoulder.'
          },
          prompt: {
            soft: 'Sometimes I still think about 1972—both of us dead broke, couldn\'t even make rent, crammed into that tiny San Francisco apartment cutting Buckingham Nicks. No million-dollar tours, no lawyers. Lindsey, strip away the Fleetwood Mac sign above the door—what\'s left in you for that girl in the long dress?',
            hard: 'The lawsuit\'s over and our solo tours are both booked solid. Give me one honest answer. Strip away forty years of fame and score-settling—looking back on our whole life, do you regret ever meeting me?'
          },
          fact: 'Before Fleetwood Mac, Lindsey and Stevie recorded the 1973 duo album Buckingham Nicks. Though it flopped commercially, it led Mick Fleetwood to recruit Lindsey—who insisted that hiring him meant hiring Stevie too.',
          options: [
            { tag: 'Never regretted it', text: 'How could I ever regret it? When Mick called me in \'74, I didn\'t even negotiate—my first words were, "You take me, you take Stevie." Even knowing we\'d fight for forty years, I\'d make the exact same call.',
              reply: '(The corner of her mouth twitches softly as she folds her silk scarf) ...Now that sounds like the Lindsey I knew.',
              d: { s: -2, b: 12, r: 4, g: -12 } },
            { tag: 'We made each other', text: 'We were never an ordinary couple, and never ordinary bandmates. Nobody knows how to frame your melodies the way I do, and my guitar loses half its soul without your voice. Even after all this wreckage, I still revere what we built.',
              reply: '(Exhales softly) Yeah. Nobody ever heard my demos the way you did. I\'ve never denied that.',
              d: { s: 2, b: 11, r: 6, g: -10 } },
            { tag: 'Protect the memories', text: 'I don\'t regret meeting you, and I still treasure \'72. We\'re just two fires that burn each other down whenever we get too close. Admitting that is the kindest thing left for both of us.',
              reply: 'You\'re right. Some things keep their light only when you give them a little distance.',
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Completely burned out', text: 'Seventy-two was a lifetime ago, Stevie. I spent my best years trying to read your weather and keep the peace. Looking back now, all I feel is exhausted.',
              reply: '(Sets the black top hat back on her head) Alright then. Let\'s stop wasting each other\'s time.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Tap the guitar case', text: '(Reach out to pat the acoustic guitar case leaning in the corner, and give her a quiet nod in the mirror)',
            reply: 'Stevie watches your reflection for a beat, then gives a small nod back.',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You tried to pull her back onto the same stage, but Stevie has decided forty years of tug-of-war is enough.',
      oneWayThem: 'In a rare moment, Stevie held out a hand—but you have no appetite left for a stage where you can be voted off at any moment.'
    },

    stevie: {
      me: 'stevie',
      opp: 'lindsey',
      blurb: 'Mystical, fiercely proud, and finally done swallowing forty years of compromise.',
      difficulty: 4,
      guardStart: 60,
      softAt: 52,
      moods: [
        { max: 42, text: 'Lindsey unknits his brow, his fingers absentmindedly strumming air guitar' },
        { max: 64, text: 'Lindsey leans back in his seat, eyes sharp, waiting for an explanation' },
        { max: 999, text: 'Lindsey\'s jaw is locked tight, defiance written all over him' }
      ],
      stations: [
        {
          id: 'A1', title: 'Reunion in the Town Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Dusk in Los Angeles, inside a black town car. You set your black velvet top hat across your lap as Lindsey slides in opposite you, his eyes flicking over the jangling silver bangles on your wrist with a dry smirk.',
          prompt: 'Still the full wardrobe, Stevie. Top hat, lace shawl, and enough sandalwood to fog a dressing room. Did you have your assistant clear the hallway before you walked out too? All this production for a talk show?',
          fact: 'Stevie Nicks is famous for her opulent bohemian gypsy aesthetic and ritualistic backstage prep; Lindsey favors brisk, stripped-down studio efficiency—a clash of temperaments going back to their twenties.',
          options: [
            { tag: 'Tease right back', text: 'Me bringing incense beats you bringing a metronome, doesn\'t it? Watching you glare at the sound guy by the door, I thought we were about to recut Tusk in the driveway.',
              reply: '(Can\'t quite hold back a laugh) Hey, that mic stand really was three inches off.',
              d: { s: 10, b: 3, r: 2, g: -2 } },
            { tag: 'Extend some warmth', text: 'At our age, you keep a few familiar things around to feel grounded. How have you been holding up, Lindsey? I heard you\'ve been busy with the solo shows.',
              reply: '...Doing alright. Feeling good, actually. You look well too.',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Draw the line', text: 'What I wear and how many assistants I bring is my business. You\'re not my producer anymore, and you\'re sure as hell not my boyfriend—save your notes.',
              reply: 'Alright. Two minutes in and the borders are already drawn. Sharp as ever.',
              d: { s: 12, b: -6, r: 4, g: 8 } },
            { tag: 'Move past it', text: 'Skip the wardrobe critique. For once we\'re in the same room without lawyers flanking us—let\'s not waste it nitpicking.',
              reply: 'Agreed. Nitpicking won\'t get us anywhere.',
              d: { s: 2, b: -4, r: 10, g: 4 } }
          ],
          silence: { tag: 'Smooth the shawl', text: '(Look down and unhurriedly comb your fingers through the black fringe of your shawl without biting)',
            reply: 'Lindsey clicks his tongue and turns toward the sunset outside the window.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Part I', depth: 'Core Clash · The 2018 Firing', timer: 30,
          scene: 'A Beverly Hills private room. The mains have just hit the table when Lindsey sets down his fork and knife, pinning you with a flat stare over his spring 2018 dismissal.',
          prompt: 'All I asked was to push the tour three months so I could put out my solo album. Nobody even gave me a face-to-face meeting—just a phone call from management telling me I was fired. Stevie, you told the whole world it wasn\'t you who pushed me out. Say it again looking straight at me.',
          fact: 'After being fired in April 2018, Lindsey publicly accused Stevie of issuing a "him or me" ultimatum; Stevie countered that she never demanded his firing, only stated she could no longer perform with him.',
          options: [
            { tag: 'Own what I said', text: 'Fine, I\'ll look you right in the eye: I did tell the band I couldn\'t step onstage with you again. At MusiCares, when I went up to speak and saw you smirking and making faces at the guys behind my back, something inside me just broke.',
              reply: '(His expression shifts, his hand freezing at the edge of the table) ...I was messing around. I didn\'t realize you held onto that moment like that.',
              d: { s: -6, b: 12, r: 4, g: -11 } },
            { tag: 'Stand by the band vote', text: 'I didn\'t fire you by myself—the other four of us agreed! Every single time, the whole band is supposed to freeze its calendar around your solo plans. We\'re seventy years old, Lindsey. Who has another decade to wait around for you?',
              reply: 'Oh, a unanimous vote! If you hadn\'t drawn the line first, would Mick have laid a finger on me?',
              d: { s: 14, b: -10, r: -4, g: 12 } },
            { tag: 'Cite the logistics', text: 'A world tour locks in dozens of arenas and hundreds of crew members—you don\'t just slide that three months on a whim. Having a manager make the call was cold, yes, but the scheduling wall was real.',
              reply: 'Right, the schedule was real. And having two new guys lined up to take my spot was probably just a happy coincidence too.',
              d: { s: 2, b: 7, r: 10, g: -6 } },
            { tag: 'Call out his control', text: 'Quit playing the victim, Lindsey. For forty years, whenever you weren\'t happy, the entire rehearsal room had to walk on eggshells. I finally found the nerve to say "I\'ve had enough"—what\'s the crime in that?',
              reply: 'You\'ve had enough? You rode forty years of hits I built for you, and the moment you boot me to the curb, you\'re the injured party?',
              d: { s: 12, b: -8, r: 6, g: 10 } }
          ],
          silence: { tag: 'Sip your wine', text: '(Lift your white wine glass for a quiet sip instead of arguing over who made the first move)',
            reply: 'Lindsey lets out a cold laugh. "Not denying it is as good as admitting it."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Part II', depth: 'Core Clash · Creative Control & Old Wounds', timer: 30,
          scene: 'Late in the meal, the room feels sub-zero. Lindsey leans back against his chair and dredges up the forty-year tug-of-war over musical authority.',
          prompt: 'From Rumours through every reunion, you go on record calling me a control freak and a bully. Ask yourself honestly—those three-chord cassette demos you used to bring in, who locked himself in the studio all night turning them into classics? Since when did raising the bar become tearing you down?',
          fact: 'Lindsey shaped and produced signature Stevie Nicks tracks including "Rhiannon," "Dreams," and "Landslide," yet the two clashed endlessly over authorship, with Stevie often feeling her songwriting was sidelined inside the band.',
          options: [
            { tag: 'Credit his genius', text: 'I\'ve never denied you\'re a genius arranger—without your guitar, "The Chain" and "Rhiannon" wouldn\'t be what they are. What hurt was how you acted like my songs couldn\'t stand on their own without you, never once treating me like an equal.',
              reply: '(His eyes stall for a second as his thumb traces the stem of his glass) ...I never thought you couldn\'t write. I\'m just wired to push everything until it hits my mark.',
              d: { s: -4, b: 12, r: 6, g: -11 } },
            { tag: 'Defend solo success', text: 'My solo albums sold over ten million copies and earned Grammys without a single note from you! Don\'t you dare try to put my whole career on your tab, Lindsey.',
              reply: 'Great. Then keep hiring session players who\'ll smile and nod and never challenge a single bar.',
              d: { s: 14, b: -10, r: 0, g: 12 } },
            { tag: 'Separate art from ego', text: 'Musically we were magic—everybody on earth knows that. The problem was you couldn\'t give a studio note without the condescending ex-boyfriend tone baked right into it. Nobody can work inside that.',
              reply: '...Fair enough. I know I ran hot in the studio. Especially with you.',
              d: { s: 2, b: 6, r: 10, g: -5 } },
            { tag: 'Stick to the ledger', text: 'You got publishing, producer credits, and royalties for every arrangement—the band never shorted you a dime. And since you took it to court last year to settle the ledger, let the paperwork speak.',
              reply: 'See? Every time we get close to the music or the heart, you pivot straight back to legal and PR.',
              d: { s: 4, b: -6, r: 12, g: 6 } }
          ],
          silence: { tag: 'Tap the linen', text: '(Tap one fingertip lightly against the white tablecloth and refuse to duel his pride)',
            reply: 'Lindsey leans back. "Forget it. You never wanted to hear me talk arrangements anyway."',
            d: { s: 0, b: -2, r: 2, g: 3 } }
        },
        {
          id: 'B1', title: 'Beverly Hills Dressing Room', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After dinner, the dressing room is hush-quiet. Warm vanity lights glow while Lindsey leans in the doorway, dinner\'s sharp edge gone, rolling a guitar pick between his fingers.',
            hard: 'The backstage dressing room is so quiet you can hear the AC hum. Dinner ended in a deep freeze; Lindsey stands at the threshold with his coat over his arm, pausing before he walks out.'
          },
          prompt: {
            soft: 'Walking down the hall just now, I heard someone on the crew playing "Landslide." Forty-seven years—from a high school auditorium to tonight, fighting half our lives. Stevie, forget the lawsuit and the band. If we could rewind to 1975, would you still walk into that studio with me?',
            hard: 'We\'ve said about everything there is to say tonight. One last question—when you sing "Silver Springs" onstage now, have you actually let it go, or do you still hate me just as much?'
          },
          fact: 'They first met at Menlo-Atherton High School in California, binding them together for nearly half a century. Even after the 2018 split, both continued performing the classics they wrote about each other on separate stages.',
          options: [
            { tag: 'Worth every scar', text: 'In a heartbeat. Give me ten lifetimes and I\'d still follow you through that studio door. We bled our youth and heartbreak into those songs and gave generations something real—I\'d make that trade every time.',
              reply: '(Letting out a small laugh, he slips the pick back into his pocket) ...Me too. Nothing else ever came close to those years.',
              d: { s: -2, b: 12, r: 4, g: -12 } },
            { tag: 'No hate left', text: 'I stopped hating you a long time ago, Lindsey. Hate takes way too much breath. When I sing those songs now, mostly I just picture you playing acoustic for me in that tiny \'72 apartment—and I miss it.',
              reply: '(Nods, his voice unusually gentle) We didn\'t have two nickels to rub together, and we were never happier.',
              d: { s: 2, b: 11, r: 6, g: -10 } },
            { tag: 'Honor it from afar', text: 'Those songs and those years were real, and I\'ll guard them till the day I die. But I know who we are now—we belong together in the music, not in each other\'s daily lives.',
              reply: 'Clear-eyed as ever. Probably for the best, before we tear up what\'s left of the good memories.',
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Leave the past behind', text: 'What happened is done, Lindsey. I only want to look forward now. Go play your solo halls, I\'ll sing my songs, and let\'s stop burning each other out.',
              reply: '(Resting his hand on the doorknob, he nods) Alright. Have a good tour, Stevie.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Smile in the mirror', text: '(Gather your velvet top hat against your chest and offer him a soft smile through the mirror)',
            reply: 'Lindsey lingers in the doorway for two seconds, then answers with the faintest trace of a smile.',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You tried to leave a window cracked for a half-century bond, but Lindsey still can\'t get past being pushed off the stage.',
      oneWayThem: 'In a rare show of vulnerability, Lindsey softened—but you know too well you can\'t step back into that suffocating orbit.'
    }
  },
  history: {
    reunion: 'In reality, Lindsey never returned to Fleetwood Mac after the 2018 settlement. Here, you finally emptied forty years of unspoken weight—and stepped back up to the same microphone.',
    farewell: 'Close to the most graceful truce reality allowed: honoring the legend you forged together, while accepting that walking separate roads is the only way to keep Buckingham Nicks intact.',
    nitl: 'You recreated the coldest 2018 ending: lawsuit settled, bond zeroed out, growing old on separate stages singing the songs you wrote about each other.',
    split: 'The dressing room door clicks shut. From here on out, "Go Your Own Way" and "Silver Springs" get sung on different coasts.'
  }
};
