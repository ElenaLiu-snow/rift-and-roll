/* Metallica · Lars Ulrich × Dave Mustaine
 * Note: Fictionalized dialogue adapted from public accounts, not verbatim transcripts.
 * Setting: 2003 · San Francisco (during the 'Some Kind of Monster' confrontation)
 * Fact-checked: 2026-12-16
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.metallica = {
  id: 'metallica',
  name: 'Metallica',
  cn: '',
  setting: '2003 · San Francisco',
  sleeveColor: '#333333',
  labelColor: '#c84b31',
  hook: 'One four-day Greyhound ticket, twenty years of metal blood feud',
  timeline: [
    ['1982', 'Dave Mustaine joins Metallica on lead guitar and co-writes core tracks for the debut'],
    ['1983.4', 'On the eve of recording the debut in New York, Lars and James wake Dave at dawn, fire him for drinking and clashes, and put him on a four-day bus home'],
    ['1983.6', 'Dave forms Megadeth, vowing to be faster and heavier than Metallica; Kirk Hammett steps in'],
    ['2003', "During filming for 'Some Kind of Monster', Lars and Dave sit down face-to-face for the first time in twenty years"],
    ['2011.12', "Metallica's 30th-anniversary Fillmore shows in San Francisco; Dave is invited onstage to play the early classics"]
  ],
  premise: "It's 2003—twenty years since that four-day Greyhound ride from New York back to California. The crew has put Lars and Dave in the same van, with no music critics and no microphones standing between them for once.",
  characters: {
    lars: { name: 'Lars Ulrich', role: 'Drums / Band Mastermind', avatar: 'lars' },
    mustaine: { name: 'Dave Mustaine', role: 'Ex-Lead Guitar / Megadeth Frontman', avatar: 'mustaine' }
  },
  sides: {
    /* ============ You play Lars, against Dave Mustaine ============ */
    lars: {
      me: 'lars',
      opp: 'mustaine',
      blurb: 'Quick-tongued, media-savvy, and always looking to defuse a knife fight with big-picture spin.',
      difficulty: 4,
      guardStart: 62,
      softAt: 52,
      moods: [
        { max: 42, text: 'Mustaine unclenches his fists, the acid in his voice easing off' },
        { max: 64, text: 'Mustaine flicks back his mane of red hair, twenty years of grievance burning in his eyes' },
        { max: 999, text: 'Mustaine leans forward, ready to blow the lid off every old score' }
      ],
      stations: [
        {
          id: 'A1', title: 'The Reunion Van', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'A production van idling in the San Francisco Bay fog. You are chewing a toothpick and scrolling on your phone when Mustaine climbs into the back in a black leather vest, eyes the interior, and lets out a cold laugh.',
          prompt: "Well, look at you, Lars. Twenty years and you can't even leave the house without leather captain's chairs. What's the plan after we wrap—swing by an art auction and pick up a couple paintings?",
          fact: "Born into a Danish tennis family, Lars Ulrich became a high-profile contemporary art collector, earning endless ribbing from metal purists for going 'corporate.' Dave Mustaine, raised rough and scrapper-blunt, never missed a chance to needle him over it.",
          options: [
            { tag: 'Self-deprecating jab', text: "Art auctions don't have half this juice, Dave. Look, I've still got that beat-up '82 leather jacket in the closet—and honestly, I'm just jealous you've still got every single strand of that red hair.",
              reply: '(snorts a laugh and leans back) Alright, alright. Mouth still runs just as smooth as it did back then.',
              d: { s: 10, b: 3, r: 2, g: -2 } },
            { tag: 'Offer an olive branch', text: "Good to see you, Dave. Honestly, I didn't think you'd even get in the van—let's leave the auction jokes parked outside today.",
              reply: "...If I didn't need to clear a few things out of my own head, I sure as hell wouldn't have hauled myself up to San Francisco.",
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Snap right back', text: "Megadeth's moved tens of millions of records, Dave—drop the starving-underground-kid act. We're here to talk, not watch you play the bitter martyr out the gate.",
              reply: "Me playing martyr? If you guys hadn't booted me off the curb, maybe I'd be the one bidding on paintings today!",
              d: { s: 12, b: -6, r: 4, g: 8 } },
            { tag: 'Cut to business', text: "Forget the art, forget the van—none of this has anything to do with twenty years ago. Catch your breath, and once we sit down we'll lay it all out.",
              reply: "Fine by me. Wasn't planning on blowing my voice out in the backseat anyway.",
              d: { s: 2, b: -4, r: 10, g: 4 } }
          ],
          silence: { tag: 'Chew the toothpick', text: '(turns toward the window, rolling the toothpick between his teeth without taking the bait)',
            reply: 'Mustaine folds his arms: "Right. Still got that Danish aristocrat act locked down."',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner & Old Wounds · Pt. 1', depth: 'Core Conflict · 1983 Greyhound', timer: 30,
          scene: "A private room at a waterfront restaurant in San Francisco. The drinks aren't even poured before Mustaine's voice starts shaking, dragging the clock straight back to a New York morning on April 11, 1983.",
          prompt: "April '83. I wake up in New York, still hungover, and you and James are standing over my bed saying, 'You're fired.' Zero warning! You'd already booked Kirk's flight behind my back and handed me a four-day Greyhound ticket back to California! Lars, who the hell does that to somebody?",
          fact: "On April 11, 1983, right before recording 'Kill 'Em All' in New York, Metallica woke Dave at dawn to fire him—having already lined up Exodus guitarist Kirk Hammett. Dave wrote the earliest seeds of Megadeth during the four-day Greyhound ride home.",
          options: [
            { tag: 'Own the brutal firing', text: "We were nineteen years old, Dave—we didn't have a clue how to handle it. Waking you up like that and shoving you onto a bus was cold and chickenshit. We were terrified a real conversation would blow up in our faces, so we took the coward's way out. I'm sorry.",
              reply: '(stares at the table, letting out a heavy breath) ...Do you have any idea what it does to your head, sitting on that busted bus for four straight days wondering why nobody even gave you one shot?',
              d: { s: -6, b: 12, r: 4, g: -11 } },
            { tag: 'Expose the chaos', text: "No warning? Dave, look in the mirror about what you were like in New York! Wrecking gear, picking fights, making it impossible to even track the record. We were betting our lives on that debut—if we didn't make a change, Metallica died on the spot!",
              reply: "Oh, and you guys were choirboys? Everybody in that band was pounding bottles—why am I the only one who got tossed out in the street?",
              d: { s: 14, b: -10, r: -4, g: 12 } },
            { tag: 'Admit being cowards', text: "From a survival standpoint, we felt backed into a wall on the firing. But sneaking behind your back, lining up a replacement, and ambushing you at dawn? That wasn't strategy—that was us being nineteen and spineless.",
              reply: "...Well, at least you didn't try feeding me some polished PR spin today.",
              d: { s: 2, b: 7, r: 10, g: -6 } },
            { tag: 'Defend the outcome', text: "Look at how it played out—that bus ride lit the fuse for Megadeth, and we survived too. If we'd stayed locked in the same room, both bands probably would've imploded by '84.",
              reply: "Save it! Don't you dare use what I clawed out of the dirt to wash your hands of stabbing me in the back!",
              d: { s: 12, b: -8, r: 6, g: 10 } }
          ],
          silence: { tag: 'Fold your hands', text: '(places both hands flat on the table, holding his gaze without interrupting the storm)',
            reply: 'Mustaine slugs down half a glass of water: "Twenty years, and now you won\'t even bother defending yourself?"',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner & Old Wounds · Pt. 2', depth: 'Core Conflict · Credits & Second Place', timer: 30,
          scene: "The plates are cleared, and the air in the room only gets heavier. Mustaine tugs at his collar and pulls out the splinter he's carried in his chest for twenty years.",
          prompt: "When I walked out, I told you straight—do NOT use my songs! And what happens? Four tracks on 'Kill 'Em All', two on 'Ride the Lightning'—my riffs all over them! You rode those songs to become the biggest metal band on earth, and I busted my ass for twenty years in Megadeth just to walk down the street and still be 'the guy Metallica fired'!",
          fact: "Dave demanded Metallica drop his material after his ouster, yet the band recorded 'The Four Horsemen,' 'Jump in the Fire,' 'Phantom Lord,' 'Metal Militia,' and more—giving him co-writing credits and royalties. In 2003, Dave confessed he had spent two decades haunted by feeling like 'second best.'",
          options: [
            { tag: 'Credit his fire', text: "We never shorted you a single credit or royalty check, because you earned every dime. And let me say this plain, Dave: without the speed and bite you brought in day one, Metallica never finds its sound. You were never anybody's shadow.",
              reply: '(drops his head, rubbing the bridge of his nose) ...Man, if you\'d said that ten years ago, I probably would\'ve drunk half as much.',
              d: { s: -4, b: 12, r: 6, g: -11 } },
            { tag: 'Stick to the facts', text: "You and James hammered those songs out in the rehearsal room together—your name's in the liner notes, and the checks clear every year. As for what the press calls Megadeth, that's journalists stirring shit, not us.",
              reply: "Every time we get here, out come the contracts and royalty statements. You think I give a damn about the money?",
              d: { s: 4, b: -6, r: 12, g: 6 } },
            { tag: 'Call out the obsession', text: "You've sold millions of records—you're one of the Big Four! Yet every time a mic gets stuck in your face, you bring up Metallica yourself. If you won't let go of the grudge, nobody else can pull you out of that shadow.",
              reply: "Easy for you to preach! Try waking up every day and having every kid in a band shirt ask why you got kicked out!",
              d: { s: 14, b: -10, r: 0, g: 12 } },
            { tag: 'Admit mutual envy', text: "You think we were sitting pretty watching you? When 'Rust in Peace' dropped, James and I were in the studio cursing up a storm, scared shitless you'd just lapped us. We've been trading haymakers in our heads for twenty years.",
              reply: '(a crooked smirk breaks through) ...No shit? I figured you guys couldn\'t be bothered to spin my records anymore.',
              d: { s: 2, b: 6, r: 10, g: -5 } }
          ],
          silence: { tag: 'Let out a breath', text: '(leans back in his chair and exhales quietly, refusing to throw record sales in his face)',
            reply: 'Mustaine shakes his head: "Yeah, well—guess you\'ll never know what it feels like standing in second place."',
            d: { s: 0, b: -2, r: 2, g: 3 } }
        },
        {
          id: 'B1', title: 'San Francisco Rehearsal Hallway', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After dinner, the two of you wander down the rehearsal studio hallway lined with eighties gig flyers. Dinner bled off a lot of the twenty-year venom, and Mustaine stops in front of a faded black-and-white snapshot.',
            hard: 'Fluorescent lights hum coldly in the rehearsal hallway over the distant throb of a bass amp. Dinner was a bloodbath; Mustaine leans against the wall, lights a cigarette, and looks sideways at you.'
          },
          prompt: {
            soft: "Look at this shot from '82—four broke kids crammed in a garage, couldn't even scrape together pizza money. Lars, level with me for once. Forget the sales, forget the beef—when you look back at that wild-eyed kid tearing up a guitar in '82, what do you actually see?",
            hard: "Once tonight's over, it'll probably be another ten years before we're in a room together. Give it to me straight—in your book, am I a stain on Metallica's history, or was I your brother in arms?"
          },
          fact: "That raw 2003 sit-down in 'Some Kind of Monster' cracked open a twenty-year freeze; in December 2011, Lars personally invited Dave onstage at the Fillmore in San Francisco to tear through their earliest 'Kill 'Em All' tracks together.",
          options: [
            { tag: 'Founding blood', text: "A stain? Are you out of your mind? Without that fearless kid from '82, there is no Metallica. You helped kick the door down for thrash metal—nobody can ever erase that.",
              reply: '(blows out a long breath and claps a hand on your shoulder) ...Alright. Good to know you still remember the garage.',
              d: { s: -2, b: 12, r: 4, g: -12 } },
            { tag: 'Miss the early days', text: "I miss it, man—crammed in that tiny apartment spinning European metal vinyl, plotting how we were gonna bury every hair-metal band in L.A. Sometimes I really wonder what a record with all of us grown up a little would've sounded like.",
              reply: '(chuckles) Probably would\'ve blown every speaker cabinet in California.',
              d: { s: 2, b: 11, r: 6, g: -10 } },
            { tag: 'Worthy rivals', text: "You've been the toughest rival I've had for twenty years, and one of my oldest brothers. Can't rewrite the past, Dave, but the fact we're both still standing onstage says plenty.",
              reply: "Alright, I can live with that. Big Four wouldn't mean shit with one chair empty.",
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Keep moving forward', text: "'82 was a lifetime ago, Dave. We've both got our own bands, our own families. Tonight was about putting the past on the table—no reason to keep living inside old snapshots.",
              reply: '(stubs out his cigarette with a cold smirk) Got it. Then I\'ll go back to fronting Megadeth and stay out of your hair.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Point at the photo', text: '(raises a finger toward the faded 1982 garage photo on the wall and gives him a small nod)',
            reply: 'Mustaine follows your finger to the frame, and the corner of his mouth softens.',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: "You wanted to invite your old comrade back onstage for one song, but Mustaine still hadn't stepped off that 1983 Greyhound bus.",
      oneWayThem: 'Mustaine dropped twenty years of armor to ask for one more turn together, and you decided Metallica had moved too far down the road to look back.'
    },

    /* ============ You play Dave Mustaine, against Lars Ulrich ============ */
    mustaine: {
      me: 'mustaine',
      opp: 'lars',
      blurb: 'Raw, volatile, and nursing a twenty-year chip on his shoulder—yet never quite over the garage brotherhood.',
      difficulty: 3,
      guardStart: 56,
      softAt: 50,
      moods: [
        { max: 42, text: 'Lars pulls off his sunglasses and grins, unusually candid for once' },
        { max: 64, text: 'Lars taps his fingers on the armrest, sharp and guarded as ever' },
        { max: 999, text: 'Lars furrows his brow and slips straight into PR defense mode' }
      ],
      stations: [
        {
          id: 'A1', title: 'The Reunion Van', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'A production van idling in the San Francisco Bay fog. You slip a guitar pick into your leather vest pocket; Lars is already lounging in the back, chewing on a toothpick and sizing you up.',
          prompt: "Dave! Didn't think you'd actually show up on time. Half expected you to check with the producers at the door to make sure you got the same camera count as Metallica.",
          fact: 'Lars has always operated like a late-night talk-show host with a mogul streak, deflecting years of Dave Mustaine’s blistering press quotes with wry amusement.',
          options: [
            { tag: 'Fire a quip back', text: "Relax, nobody's beating you for airtime—everyone in metal knows you never met a microphone you didn't hug. Gotta admit though, this ride's a hell of a step up from that freezing box van we used to tour in.",
              reply: '(bursts out laughing) No kidding—no heater, freezing our fingers stiff before soundcheck.',
              d: { s: 10, b: 3, r: 2, g: -2 } },
            { tag: 'Lower the guard', text: "Give it a rest, Lars. Twenty years without one real sit-down—I didn't come all this way to fight you for camera angles.",
              reply: "...Alright, fair. Sorry—just trying to break the ice. Glad you're here, man.",
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Call out his smugness', text: "Same old Lars—always gotta get the first dig in. If having me here feels like a favor, pull the van over right now and I'll walk.",
              reply: "Whoa, easy—we've been rolling for sixty seconds. Does everything gotta be at ten right out of the gate?",
              d: { s: 12, b: -6, r: 4, g: 8 } },
            { tag: 'Keep it strictly business', text: "Save the jokes. The cameras are rolling, so let's get to the restaurant and settle the score once and for all.",
              reply: "Alright. Straight to business once we're at the table.",
              d: { s: 2, b: -4, r: 10, g: 4 } }
          ],
          silence: { tag: 'Stare out the window', text: '(leans against the glass, shooting him a cold look without biting on the joke)',
            reply: 'Lars shrugs and spits the toothpick into a napkin: "Okay, guess we\'re treading carefully today."',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner & Old Wounds · Pt. 1', depth: 'Core Conflict · Why 1983 Happened', timer: 30,
          scene: "Private dining room by the bay. Ice clinks in the glasses as Lars drops the glib grin and finally confronts you head-on about that April 1983 morning in New York.",
          prompt: "Dave, I know you've hated our guts for twenty years. But be honest with yourself about New York in '83—every time you got hammered, you went off the rails. Swinging at people, smashing gear, derailing rehearsals. We'd just landed our record deal. Aside from making a change, what the hell else were we supposed to do?",
          fact: "Metallica's members have long maintained that Dave's drinking and volatility in early 1983 put the debut album in jeopardy—yet firing him without warning at dawn onto a four-day bus left a wound that defined his life.",
          options: [
            { tag: 'Own the spiral', text: "I was drowning in booze and my temper was ugly—I'll own the hell I put you guys through. What gutted me wasn't you wanting me clean, it's that you didn't give me one warning or one chance to dry out—just dumped me on a four-day bus like trash!",
              reply: '(sighs, tapping his fingers against the table) ...You\'re right. We were kids, terrified of a confrontation, and we picked the worst way imaginable to cut you loose.',
              d: { s: -6, b: 12, r: 4, g: -11 } },
            { tag: 'Call out the hypocrisy', text: "Don't preach to me like a saint, Lars! Every guy in that band was blackout drunk every night—they didn't call us 'Alcoholica' because of me alone! You were scared I was stealing the spotlight, so you ganged up and pushed me out!",
              reply: "Bullshit! We got rowdy—you got violent and tried to burn the whole house down!",
              d: { s: 14, b: -10, r: -4, g: 12 } },
            { tag: 'Fault the method', text: "Running my own band for twenty years, I get the business logic of replacing a loose cannon. What I'll never respect is sneaking Kirk into town behind my back and waking me up to boot me. Own that part.",
              reply: "...I own it. Today, I'd never handle it like that.",
              d: { s: 2, b: 7, r: 10, g: -6 } },
            { tag: 'Point to your work', text: "Volatile or not, I carried half the songwriting and tore up every stage we played! You squeezed everything you wanted out of me and swapped me for somebody quieter the second it got inconvenient.",
              reply: "We needed teammates who'd survive the next year—not a ticking bomb waiting to blow!",
              d: { s: 12, b: -8, r: 6, g: 10 } }
          ],
          silence: { tag: 'Grip the glass', text: '(knuckles turning white around the water glass, holding back the explosion)',
            reply: 'Lars softens his tone: "I know \'83 hurts to drag back up, Dave. But if we don\'t clear it today, it stays poisoned forever."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner & Old Wounds · Pt. 2', depth: 'Core Conflict · Twenty Years of Fire', timer: 30,
          scene: 'Halfway through dinner, Lars leans in over the table and turns the spotlight onto the twenty years of scorched-earth interviews you aimed straight at Metallica.',
          prompt: "Fine, say we owed you for '83—what about the twenty years after? You got your credits and royalties on 'Kill 'Em All', you built Megadeth into a powerhouse. Yet every few months you're in the press trashing us for selling out, trashing my drumming, saying Kirk stole your solos. Dave, when does it ever stop?",
          fact: "Across two decades, Mustaine routinely tore into Metallica and Kirk Hammett in the metal press—yet in his 2003 therapy sit-down, he admitted his rage had always masked the deeper ache of losing his brothers.",
          options: [
            { tag: 'Confess the real ache', text: "Because every night I walk onstage, somebody in the front row yells 'Metallica'! Every record I drop gets measured against you. I kept swinging in the press because I couldn't swallow being thrown away by the guys I thought were my brothers.",
              reply: '(stops mid-motion and sets his napkin down) ...Honestly, Dave? I never knew that was underneath it. I thought you just hated seeing us win.',
              d: { s: -4, b: 12, r: 6, g: -11 } },
            { tag: 'Stand by the critique', text: "When you guys cut your hair and went radio rock in the nineties, that was a musical critique—not just a grudge. And those royalties? A judge didn't gift me those, I wrote the riffs.",
              reply: "Fine, argue taste all day—but don't pretend that tone in every interview wasn't personal.",
              d: { s: 4, b: -6, r: 12, g: 6 } },
            { tag: 'Double down', text: "Tell me one lie I told! Kirk literally learned my solos note-for-note off the demo, and you acted like I never existed! Long as reporters keep asking me about '83, I'm gonna tell the truth.",
              reply: "Alright then—hug 1983 for the rest of your life, Dave. Knock yourself out.",
              d: { s: 14, b: -10, r: 0, g: 12 } },
            { tag: 'Own the hair trigger', text: "Reporters love handing me a loaded question, and my fuse has always been way too short—yeah, I said shit I shouldn't have. Though don't tell me you weren't cracking jokes about me backstage too. Call it even.",
              reply: '(laughs) Fair enough. The magazines sold a hell of a lot of issues off us taking shots at each other.',
              d: { s: 2, b: 6, r: 10, g: -5 } }
          ],
          silence: { tag: 'Dry chuckle', text: '(looks down with a quiet, bitter laugh, letting the press question hang)',
            reply: 'Lars spreads his hands: "Guess you\'re saving the rest of those quotes for next month\'s guitar magazine."',
            d: { s: 0, b: -2, r: 2, g: 3 } }
        },
        {
          id: 'B1', title: 'San Francisco Rehearsal Hallway', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After dinner, you walk down the rehearsal hall corridor past walls plastered with eighties underground flyers. The meal loosened a twenty-year knot; Lars leans against the wall, the slick mogul act finally gone.',
            hard: 'The rehearsal corridor is dead quiet. Dinner ended ugly; Lars walks ahead with his hands jammed in his pockets, then stops by the exit door and looks back at you.'
          },
          prompt: {
            soft: "Hearing you say that hit me hard, man. All these years I only saw the guy taking swings at us in print—I forgot how tight we were in that '82 garage, spinning records and dreaming crazy big. Leaving the last twenty years at the door... can you ever actually forgive nineteen-year-old Lars?",
            hard: "Alright, we're not breaking any new ground tonight. Before you head out, just tell me one thing—twenty years on, has that Greyhound from New York finally pulled into the station?"
          },
          fact: "In 2003, Mustaine dropped his famously prickly armor and admitted how badly he wanted his old bandmates' respect—paving the way for the Big Four tour in 2010 and the Fillmore reunion in 2011.",
          options: [
            { tag: 'The bus finally stopped', text: "Twenty years is a long ride, Lars—yeah, it's time to step off the bus. I forgive the nineteen-year-old kid you were, and I forgive the mess I was too. Tonight's the first time I felt that old spark in a room with you.",
              reply: '(steps forward and pulls you into a hard hug, clapping your back) Thank you, Dave. Tonight meant a hell of a lot more than I expected.',
              d: { s: -2, b: 12, r: 4, g: -12 } },
            { tag: 'Still call you brother', text: "If I hadn't cared about you guys, I'd have stopped talking about you nineteen years ago. You only stay mad that long at people you loved like brothers. Now that it's out in the air—don't be a stranger.",
              reply: '(breaks into a grin) Deal. Next time Megadeth rolls through San Francisco, leave two passes at will call.',
              d: { s: 2, b: 11, r: 6, g: -10 } },
            { tag: 'Peace without going back', text: "I can turn the page on '83 and stop dragging it through the press. We've each got our own legacy to run—let's just leave it at mutual respect. That's enough for me.",
              reply: "Good. Grown men ought to know how to close a chapter clean. Respect, Dave.",
              d: { s: 2, b: 5, r: 12, g: -4 } },
            { tag: 'Some debts stay open', text: "I heard your apology, Lars, but I can't pretend 1983 never happened. That four-day bus made me who I am—I don't need your absolution, and don't expect me to forget it.",
              reply: '(nods, the warmth draining out of his voice) Alright. I gave it my best shot. Take care, Dave.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Give a quiet nod', text: '(leans against the hallway wall, gives him a small nod, and slips the guitar pick back into his pocket)',
            reply: 'Lars cracks a slight smile and bumps his fist against yours.',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: "You finally stepped off that Greyhound bus, while Lars stayed tangled in twenty years of old interviews and guarded pride.",
      oneWayThem: "Lars swallowed his ego to ask for one more jam together, and you realized you'd spent too long proving yourself in Megadeth to turn back."
    }
  },
  history: {
    reunion: 'You reached the historic 2011 Fillmore 30th-anniversary reunion eight years ahead of schedule: twenty years of scar tissue healed, and the founders of thrash shared a stage again.',
    farewell: "Closer to the truth after the 2003 film: stepping out from the shadow of 'second place,' Metallica and Megadeth each claimed their own throne.",
    nitl: 'You carried the 1983 fracture into another twenty years: the Greyhound pulled away, and neither man looked back.',
    split: 'Twenty years of static still crackle on the line, as both camps keep trading fire from separate stages.'
  }
};
