/* Guns N' Roses · Slash × Axl
 * Note: Fictionalized dialogue adapted from public accounts, not verbatim transcripts.
 * d = stat deltas { s: catharsis, b: bond, r: clarity, g: guard }
 * Fact-checked: 2026-12-12
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.gnr = {
  id: 'gnr',
  name: "Guns N' Roses",
  cn: '',
  setting: '2014 · Los Angeles',
  sleeveColor: '#8c1c13',
  labelColor: '#e8b44a',
  hook: '19 years without a single word',
  timeline: [
    ['1989', 'Axl calls out his spiraling bandmates onstage in front of 70,000 people'],
    ['1992', 'Contract dispute over control of the band name'],
    ['1994', 'The "Sympathy for the Devil" recording fallout'],
    ['1996', 'Slash officially leaves the band'],
    ['2009', 'Axl: "Not in this lifetime" — one of them would have to die first'],
    ['2012', 'Rock Hall induction; Axl refuses to attend']
  ],
  premise: "Imagine it's 2014, and a TV crew puts them in the same van. By now, they haven't had a real conversation in nearly 19 years.",
  characters: {
    slash: { name: 'Slash', role: 'Lead Guitar', avatar: 'slash' },
    axl: { name: 'Axl Rose', role: 'Lead Vocals', avatar: 'axl' }
  },
  sides: {
    /* ============ You play Slash, against Axl ============ */
    slash: {
      me: 'slash',
      opp: 'axl',
      blurb: 'Man of few words, tucked behind a top hat, letting the Les Paul do the talking.',
      difficulty: 4,
      guardStart: 57,
      softAt: 55,
      moods: [
        { max: 44, text: 'Axl takes off his sunglasses' },
        { max: 66, text: "Hard to read Axl's eyes behind the shades" },
        { max: 999, text: 'Axl keeps his sunglasses firmly on' }
      ],
      stations: [
        {
          id: 'A1', title: 'The Reunion Van', depth: 'Icebreaker · Surface', timer: 15,
          scene: "The production van has been idling outside the hotel for forty-seven minutes. The sliding door opens, Axl steps in wearing shades, and his eyes lock straight onto your top hat.",
          prompt: "Almost twenty years and you've still got that thing glued to your head? Never thought about switching it up?",
          fact: "Axl's late arrivals are rock-and-roll folklore, often leaving crowds waiting an hour or two—his early walkoffs in St. Louis (1991) and Montreal (1992) sparked full-blown riots. Meanwhile, the top hat and curtain of curls have been Slash's armor for decades.",
          options: [
            { tag: 'Call out tardiness', text: "Looks like you haven't kicked the late habit either. Just sat downstairs waiting forty-seven minutes for you.",
              reply: "I wasn't in the headspace yet. What's the point of going out there half-cocked? You know how I work.",
              d: { s: 12, b: -4, r: 2, g: 6 } },
            { tag: 'Brush it off', text: "Works for me. Saves me from washing my hair. (shrugs, eyes dropping to the unplugged guitar in his lap)",
              reply: "(dry scoff) Yeah, same old Slash. Two throwaway lines out of three, and let everybody else guess the rest.",
              d: { s: 5, b: -2, r: 0, g: 3 } },
            { tag: 'Own the shield', text: "Force of habit. Easier to breathe under the brim—you know I've never liked cameras.",
              reply: "...Fair enough. (pulls off his shades, wipes them, slides them back on) You were always like that backstage.",
              d: { s: -4, b: 9, r: 2, g: -7 } },
            { tag: 'Set ground rules', text: "Forget the wardrobe. We've got three more days of shooting—can we at least agree to try showing up on time?",
              reply: "Wait, are you here to shoot a show, or did the producers hire you to babysit me?",
              d: { s: 2, b: -6, r: 10, g: 5 } }
          ],
          silence: { tag: 'Stay quiet', text: '(pulls the brim down a notch and turns to stare out the window)',
            reply: 'Ten straight minutes pass without a word—just the GPS calling out turns.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner & Old Wounds · Pt. 1', depth: 'Core Conflict · 1989', timer: 30,
          scene: "Halfway through dinner, a monitor plays grainy 1989 footage from the L.A. Coliseum, opening for the Rolling Stones. In front of 70,000 people, Axl stops the show and warns that if certain members don't clean up, this will be the last gig.",
          prompt: "I know you still hold that night against me—like I hung you out to dry in front of seventy thousand people. But you guys were neck-deep in that poison every day, and talking behind closed doors got nowhere. Put yourself in my boots—what else was I supposed to do?",
          fact: "In October 1989, GN'R opened for the Stones' Steel Wheels tour in L.A. Axl told the crowd that unless 'certain people' in the band got their act together, they'd be seeing the last Guns N' Roses show—a pointed reference to addiction ('Mr. Brownstone'). By the next night, Axl apologized for the outburst and Slash spoke out publicly against hard drugs.",
          options: [
            { tag: 'Own your part', text: "I was a mess back then, nearly dragged myself and the band under—I'll own that. But blasting it over a PA to seventy thousand people? Nobody could stomach that onstage.",
              reply: "...I was panicking, man. Felt like if I didn't drop a hammer, you'd never hear me. Still, up there that night, I didn't think twice about what it did to you.",
              d: { s: 2, b: 8, r: 8, g: -8 } },
            { tag: 'Question his method', text: "So private talks didn't work, and that makes it okay to air it onstage? You didn't drop names, sure, but everybody in that stadium knew who you meant.",
              reply: "Oh, so the crime was me saying it out loud—not the spiral you guys were in?",
              d: { s: 9, b: -6, r: 4, g: 8 } },
            { tag: 'Fire back', text: "What about your side of the street? Showing up two hours late, tossing the mic and walking off mid-set—I wasn't the only one almost wrecking this band.",
              reply: "(slams a palm on the table) Alright, cool. So tonight's just a contest over who was the bigger asshole, right?",
              d: { s: 14, b: -10, r: -6, g: 12 } },
            { tag: 'Wave white flag', text: "Alright, fine, it was all on me. My bad, end of story. Can we drop it?",
              reply: "Don't do that. Throwing out 'all on me' just shuts the door, like I've been stewing for twenty years over nothing.",
              d: { s: -12, b: 5, r: -8, g: -2 } }
          ],
          silence: { tag: 'Cut the steak', text: '(keeps his eyes down, cutting his steak in silence)',
            reply: 'See? Soon as it gets real, you check right out.',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner & Old Wounds · Pt. 2', depth: 'Core Conflict · Name Rights', timer: 30,
          scene: 'The plates are cleared, leaving just two glasses of water. Axl pauses, then brings up the 1992 band-name contract that turned friction into a lifelong rift.',
          prompt: "And the band name thing. In your book, you wrote I held the show hostage backstage until you guys signed. I've said it a hundred times—that's bullshit. I came up with the name in the first place, and with the band spinning out of control, somebody had to protect the brand.",
          fact: "In his 2007 memoir, Slash claimed Axl refused to go onstage during the 1992 tour unless bandmates signed over rights to the Guns N' Roses name. Axl's camp has flatly denied it, calling it standard business protection during a chaotic stretch. The name originally fused L.A. Guns and Hollywood Rose (Tracii Guns + Axl Rose).",
          options: [
            { tag: 'Agree to disagree', text: "There were tens of thousands of people sitting out in that arena, and you weren't walking out until we signed—I remember it clear as day. Whatever. We've each got our version, neither of us is budging.",
              reply: "...Alright. At least you didn't call me a liar on camera.",
              d: { s: 6, b: 3, r: 8, g: 0 } },
            { tag: 'Name the hurt', text: "I stopped caring about the paper years ago. What burned me was after that ink dried, it turned into your solo empire, and the rest of us felt like hired hands.",
              reply: "...I never saw you guys as hired hands. New management, label headaches—my head was just spinning trying to keep the ship from sinking. Didn't clock how it landed on you.",
              d: { s: 4, b: 8, r: 4, g: -6 } },
            { tag: 'Keep it legal', text: "Legally it's been yours forever, and you toured under it with a whole new lineup. That contract's ancient history—no point relitigating it tonight.",
              reply: "Jesus, listen to you. Sounds like a divorce lawyer reading off a settlement.",
              d: { s: -2, b: -8, r: 12, g: 6 } },
            { tag: 'Call his bluff', text: "Protect the brand? You were scared if we walked, you couldn't carry the Guns N' Roses name on your own. Only reason I signed that night was for the crowd.",
              reply: "(snorts) Believe whatever makes you sleep better. After all these years, I'm used to taking the blame for everything.",
              d: { s: 12, b: -4, r: 2, g: 10 } }
          ],
          silence: { tag: 'Push glass aside', text: '(leans back and nudges his water glass half an inch away)',
            reply: 'Axl holds your gaze for a beat, drops it, and takes a sip of water.',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'L.A. Hotel Rooftop', depth: 'Private Talk', timer: 20,
          scene: {
            soft: '1:00 a.m., hotel rooftop. Dinner thawed the ice a little; the cameras are set way back in a corner, and Axl—no shades now—leans against the railing in the night breeze.',
            hard: '1:00 a.m., hotel rooftop. Dinner ended stiff and cold. You stand two paces apart in the chill air for a long minute before Axl finally breaks the silence.'
          },
          prompt: {
            soft: "2012 Hall of Fame—you guys all went up there and took the trophy, and I sent a letter saying I was out. Truth is, I couldn't sleep all night. Kept wondering where I'd even stand if I'd actually shown up.",
            hard: "2012 Hall of Fame—looked like a pretty big night for you guys up onstage. Guess Guns N' Roses picks up its hardware just fine without me."
          },
          fact: "Guns N' Roses were inducted into the Rock and Roll Hall of Fame in 2012. Slash, Duff McKagan, Steven Adler, and Matt Sorum attended and performed; Axl published an open letter declining both the ceremony and his induction.",
          options: [
            { tag: 'Saved your spot', text: "Standing up there that night, all I kept thinking was how different it'd have felt if you'd been next to me when the 'Sweet Child O' Mine' riff kicked in.",
              reply: "(clears his throat) ...You were just noodling around warming up when you wrote that riff. Crazy it's been almost thirty years.",
              d: { s: -2, b: 12, r: 0, g: -10 } },
            { tag: 'Leave door open', text: "I'm terrible at big speeches, man. If you really want to know—whenever you feel like talking, call me. I'll pick up.",
              reply: "...Same number after all these years?",
              d: { s: 2, b: 9, r: 4, g: -9 } },
            { tag: 'Tired of tabloids', text: "The trophy doesn't matter. I'm just sick of having to read the rock press and interviews every time I want to know if you're alright.",
              reply: "Yeah, I hear you on that. Those journalists made a living off our feud for almost twenty years.",
              d: { s: 4, b: 6, r: 10, g: -5 } },
            { tag: 'Deadpan honesty', text: "Honestly? With you sitting that one out, backstage was peaceful as hell. Nobody blew up, nobody was two hours late.",
              reply: "(adjusts his shades) Cool. Appreciate the honesty.",
              d: { s: 12, b: -10, r: 2, g: 12 } }
          ],
          silence: { tag: 'Offer a water', text: '(twists open a bottle of water, hands it over, and leans on the railing without a word)',
            reply: "Axl takes the bottle and stays quiet too. You just stand there together for a long while in the L.A. night air.",
            d: { s: 0, b: 4, r: 0, g: -3 } }
        }
      ],
      oneWay: "You held out an olive branch, and Axl wasn't ready to take it. In real life, Axl was the one who reached out first, in 2015.",
      oneWayThem: 'Axl wanted back in, and you chose peace at a distance. Honestly, most old friendships end up missing each other like that.'
    },

    /* ============ You play Axl, against Slash ============ */
    axl: {
      me: 'axl',
      opp: 'slash',
      blurb: 'Perfectionist, fiercely territorial, and ready to turn a one-liner into a three-hundred-word manifesto.',
      difficulty: 3,
      guardStart: 56,
      softAt: 50,
      moods: [
        { max: 40, text: 'Slash tucks his curls behind an ear' },
        { max: 62, text: 'Slash tilts his brim up a fraction' },
        { max: 999, text: 'Slash keeps his brim pulled low' }
      ],
      stations: [
        {
          id: 'A1', title: 'The Reunion Van', depth: 'Icebreaker · Surface', timer: 15,
          scene: "You're forty-seven minutes late. You slide open the van door to find Slash already slumped in the back seat, top hat pulled low, quietly picking at an unplugged guitar.",
          prompt: '(glances at his wrist) ...Hey, man. Same old, huh?',
          fact: "Axl's chronic lateness became rock legend, often keeping arenas waiting hours; Slash was equally famous for saying next to nothing behind his top hat and wall of hair.",
          options: [
            { tag: 'Defend the delay', text: "What's 'same old' supposed to mean—my timing? I don't walk out until I'm locked in. I refuse to phone it in, alright? It's not about disrespecting anyone.",
              reply: "(waves a hand) Easy, easy. I was literally just saying hi—don't turn it into a deposition right out the gate.",
              d: { s: 10, b: -5, r: 2, g: 6 } },
            { tag: 'Throw it back', text: "Look who's talking. Twenty years later and talking to you still feels like having a conversation with a top hat.",
              reply: "(corner of his mouth twitches) Hat's got great ears, man. Hears everything.",
              d: { s: 10, b: 2, r: -2, g: 1 } },
            { tag: 'Actually apologize', text: "My bad for keeping you sitting here. Some habits I clearly still haven't shaken.",
              reply: "...It's cool, I'm used to it. (For once, it doesn't sound like a dig.)",
              d: { s: -6, b: 10, r: 3, g: -8 } },
            { tag: 'Check the schedule', text: "Let's skip the small talk. How many shoot days, what's our call time—let's run through the schedule.",
              reply: '...Are we filming a reunion special or running a tour debrief?',
              d: { s: 0, b: -5, r: 10, g: 3 } }
          ],
          silence: { tag: 'Fidget with shades', text: '(takes off his sunglasses, puts them back on, says nothing)',
            reply: 'Slash goes right back to picking his strings. Twenty minutes into the drive, the silence in the van feels heavy.',
            d: { s: 0, b: -2, r: 0, g: 2 } }
        },
        {
          id: 'A2', title: 'Dinner & Old Wounds · Pt. 1', depth: 'Core Conflict · 1994', timer: 30,
          scene: 'Over dinner, the monitor rolls 1994 studio outtakes. Slash sets his fork down, his expression darkening fast.',
          prompt: "With 'Sympathy for the Devil,' you brought your childhood buddy Paul into the studio behind my back, then put him straight in the band without even a heads-up. For me, that track was the exact moment we were done.",
          fact: "In 1994, GN'R covered the Stones' 'Sympathy for the Devil' for Interview with the Vampire. Axl brought in childhood friend Paul Huge for the session and later tapped him to replace rhythm guitarist Gilby Clarke—a move Slash fiercely opposed, later calling the song 'the sound of the band breaking up.'",
          options: [
            { tag: 'Admit the isolation', text: "I've known Paul since back in Indiana. Everyone in the band was off doing their own thing, and I felt like nobody had my back—I just wanted one person in the room I could trust.",
              reply: "...Didn't know you felt that cornered. Still, man—a five-second heads-up wasn't asking much.",
              d: { s: 0, b: 8, r: 4, g: -6 } },
            { tag: 'Blame creative drift', text: "It wasn't personal. I wanted to push into new territory, and you wanted to stay locked into classic hard rock. Musically, we were already pulling in two different directions.",
              reply: "Different directions we can talk out. You don't just bring in a ringer to freeze me out.",
              d: { s: 6, b: -4, r: 10, g: 4 } },
            { tag: 'Flip the script', text: "Your head was already halfway into Snakepit by then anyway. Don't pin the whole breakup on me.",
              reply: "(tugs his hat brim lower) ...Right. You're always the innocent one.",
              d: { s: 12, b: -8, r: -2, g: 10 } },
            { tag: 'Own the slight', text: "I handled that terribly. I shouldn't have gone around you and made that call on my own.",
              reply: "(looks up, surprised) ...Honestly? Didn't think I'd live to hear you say that.",
              d: { s: -8, b: 12, r: 4, g: -10 } }
          ],
          silence: { tag: 'Spin the wineglass', text: '(stares down, slowly spinning his wineglass without replying)',
            reply: 'See? Soon as we hit the real stuff, you clam right up.',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'A3', title: 'Dinner & Old Wounds · Pt. 2', depth: 'Core Conflict · Name Rights', timer: 30,
          scene: "Dessert hits the table untouched. Slash takes a sip of water—you can tell he's been sitting on this next line for years.",
          prompt: "And that '92 name contract. Tens of thousands of fans out in the stadium, and you said you wouldn't go on unless we signed. We had no choice. The way I wrote it in my book is exactly how it went down.",
          fact: "In his 2007 memoir, Slash wrote that Axl threatened to sit out a 1992 gig unless the band signed over the Guns N' Roses name. Axl's camp insists it was a necessary business move to protect the brand amid management shakeups and record-deal turmoil. The name itself married L.A. Guns and Hollywood Rose (Tracii Guns + Axl Rose).",
          options: [
            { tag: 'Explain the chaos', text: "I wasn't trying to hold anyone hostage. Management was a revolving door, the label deal was a mess, and half the time you guys weren't even sober. I needed to know that if someone walked, the name wouldn't die.",
              reply: "'Half the time not sober'... yeah, I can't argue with that. Still stings hearing it thrown in my face, though.",
              d: { s: 6, b: -2, r: 10, g: 4 } },
            { tag: 'Claim the name', text: "Tracii and I put that name together—nobody cared about it more than me. The paperwork says what it says; there's nothing left to argue.",
              reply: "(a humorless twitch of a smile) Sure. At the end of the day, everything belongs to you.",
              d: { s: 12, b: -8, r: 2, g: 10 } },
            { tag: 'Validate the sting', text: "We're never gonna remember that night the same way. But walking away from that table feeling like you got pushed out of the band you bled for—I get why that wrecked you. I'd have been furious too.",
              reply: "...Thanks, man. Hearing you say that means more than winning ten lawsuits.",
              d: { s: -2, b: 10, r: 6, g: -10 } },
            { tag: 'Drop the ego', text: "That contract did real damage. Forget the legal side—between you and me, the name was never just mine. Without your guitar, Guns N' Roses isn't Guns N' Roses.",
              reply: "(lets out a long breath) ...Man, if you'd said that ten years ago.",
              d: { s: -10, b: 12, r: -6, g: -8 } }
          ],
          silence: { tag: 'Push dessert away', text: '(pushes the dessert plate aside and says nothing)',
            reply: "Slash waits a beat, sees you aren't biting, and pulls out his phone to check the time.",
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'L.A. Hotel Rooftop', depth: 'Private Talk', timer: 20,
          scene: {
            soft: '1:00 a.m., hotel rooftop. After hashing out the past at dinner, Slash actually tucks the hair out of his eyes for once and looks out at the city lights.',
            hard: '1:00 a.m., hotel rooftop. Dinner ended on a sour note. Slash stands at the far end of the railing with his arms crossed, hat brim pulled low.'
          },
          prompt: {
            soft: "All these years, it's not like I never thought about reaching out. You know how I'm wired—asking me to pick up the phone first, I probably never would've dialed. So you showing up today... does it mean you're ready to let the past go?",
            hard: "Be straight with me. Nineteen years without a word, and suddenly you agree to do this show. Are you actually here to bury the hatchet, or just going through the motions?"
          },
          fact: "In real life, the two barely spoke for nearly 19 years after 1996. In 2015, Axl asked his manager for Slash's number—the manager supposedly replied, 'If this is a joke, I'll kill you.' Slash later admitted he was too stubborn to ever make that first call and was grateful Axl broke the ice.",
          options: [
            { tag: 'Make the call', text: "Quit guessing. If you're too stubborn to dial first, I'll do it. Give me the number you're using now.",
              reply: '(nearly chokes on his water) ...You serious? You barely even pick up for the producers.',
              d: { s: 4, b: 12, r: 2, g: -12 } },
            { tag: 'Point to songs', text: "I don't do sappy speeches. Just know that if I agreed to sit across from you tonight, it means I never forgot the music we wrote together.",
              reply: "...Yeah. Funny, back in the van I was thinking about that 'November Rain' solo—still feels damn good to play.",
              d: { s: 6, b: 8, r: 0, g: -6 } },
            { tag: 'Keep your pride', text: "I'm not here begging anyone for forgiveness. I just figured looking each other in the eye beats spending another decade guessing from afar.",
              reply: "Alright, yeah—that sounds like you. Guess tonight wasn't a total waste after all.",
              d: { s: 10, b: -4, r: 6, g: 6 } },
            { tag: 'Talk terms first', text: "We'll see what happens down the road. If we ever work together again, let's be upfront: splits, rehearsals, final say—all of it goes on paper first.",
              reply: '(sighs) Unbelievable. Five minutes of peace and you’re already drafting contracts.',
              d: { s: 2, b: -4, r: 14, g: 3 } }
          ],
          silence: { tag: 'Watch the skyline', text: '(leans on the railing, watching the city lights in silence)',
            reply: "Slash doesn't rush you. After a long minute, he quietly hums a few bars of an old riff.",
            d: { s: 0, b: 3, r: 0, g: -3 } }
        }
      ],
      oneWay: "You held out an olive branch, and Slash wasn't ready to take it. In real life, though, it was Axl who finally made that call in 2015.",
      oneWayThem: 'Slash wanted back in, and you chose peace at a distance. Honestly, most old friendships end up missing each other like that.'
    }
  },
  history: {
    reunion: "In real life, they went nearly 19 years without speaking until Axl finally dialed that number in 2015. You pulled it off in three minutes.",
    farewell: "In real life, they eventually reunited. Still, parting on good terms is its own kind of peace—not every friendship belongs back on the same stage.",
    nitl: "Axl said basically the same thing in 2009. Seven years later, they headlined Coachella together. So—who knows?",
    split: "Congrats—you just speed-ran Guns N' Roses from 1996 to 2015."
  }
};
