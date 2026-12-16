/* Simon & Garfunkel - Paul Simon x Art Garfunkel
 * Script Note: Fictionalized dialogue adapted from public reporting, not a verbatim transcript.
 * Setting: 1983 - New York (after the Hearts and Bones vocal-erasure fallout)
 * Fact-check date: 2026-12-16
 */
window.RR_BANDS_EN = window.RR_BANDS_EN || {};
window.RR_BANDS_EN.sg = {
  id: 'sg',
  name: 'Simon & Garfunkel',
  cn: '',
  setting: '1983 · New York',
  sleeveColor: '#4a6a4a',
  labelColor: '#e8b44a',
  hook: 'Wiped his childhood friend\'s harmonies straight off the master tape',
  timeline: [
    ['1953', 'Eleven-year-old Paul and Art bond during an elementary school rehearsal of Alice in Wonderland in Queens, New York'],
    ['1970', 'Bridge over Troubled Water sweeps the Grammys, yet the duo splits amid friction over the Catch-22 film shoot'],
    ['1981', 'Free reunion concert in New York\'s Central Park draws half a million people'],
    ['1983', 'Planned reunion LP becomes Paul\'s solo album Hearts and Bones, with Art\'s vocals completely erased']
  ],
  premise: 'Winter 1983. Hearts and Bones, originally slated as a reunion record, was released as a Paul Simon solo album after Art\'s harmonies were stripped from the masters. Producers put these two Queens friends since age eleven into the same car.',
  finalCards: [
    { key: 'reunite', name: 'One More Song', en: 'ONE MORE HARMONY' },
    { key: 'apart', name: 'Solo Path', en: 'SOLO PATH' },
    { key: 'never', name: 'Sound of Silence', en: 'SOUND OF SILENCE' }
  ],
  characters: {
    psimon: { name: 'Paul Simon', role: 'Guitar / Songwriter', avatar: 'psimon' },
    garfunkel: { name: 'Art Garfunkel', role: 'Lead Vocals / Harmony', avatar: 'garfunkel' }
  },
  sides: {
    /* ============ Playing as Paul Simon vs. Art Garfunkel ============ */
    psimon: {
      me: 'psimon',
      opp: 'garfunkel',
      blurb: 'Prickly, obsessive, writing every word and chord—used to locking his most private wounds inside a song.',
      difficulty: 4,
      guardStart: 60,
      softAt: 52,
      moods: [
        { max: 42, text: 'Art lets out a quiet laugh; the warmth returns to his voice' },
        { max: 64, text: 'Art stares out at the snow, a trace of melancholy on his face' },
        { max: 999, text: 'Art\'s jaw tightens—the erased vocals still cut deep' }
      ],
      stations: [
        {
          id: 'A1', title: 'In the Reunion Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside a town car on a winter night in New York. Art climbs in under his trademark halo of blond curls, brushes the snow off his coat, and glances over at you.',
          prompt: 'Paul, I hear you\'ve been listening to South African rhythm records lately. What\'s the matter—are New York folk guitars too small for your grand designs now?',
          fact: 'After Hearts and Bones flopped commercially in 1983, Paul Simon immersed himself in South African music, culminating in his landmark 1986 album Graceland, while Art always gravitated toward classic lyrical harmonies.',
          options: [
            { tag: 'Talk shop warmly', text: '"I\'m just chasing a different pulse—it wakes up the ear. How about you, Artie? How\'s the voice holding up?"',
              reply: '...Holding up fine. Long walks every day, keeping the breath steady.',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Call him static', text: '"Beats standing still and singing the same twenty-year-old setlist, doesn\'t it? Music has to move forward, Art."',
              reply: 'Moving forward doesn\'t mean leaving your old partner on the shoulder of the road.',
              d: { s: 12, b: -8, r: 2, g: 9 } },
            { tag: 'Deflect with humor', text: '"Hey, I just took a bruise on the last record—needed to clear my head. Besides, that hair of yours looks warm in this snow."',
              reply: '(Chuckles) At least it beats that knit cap you\'re wearing.',
              d: { s: 4, b: 8, r: 0, g: -6 } },
            { tag: 'Cut to 1983', text: '"We can talk new records later. If we\'re sitting in this car together, let\'s settle 1983 first."',
              reply: 'Fine. I\'ve been waiting half a year to hear you say that.',
              d: { s: 2, b: -2, r: 10, g: 3 } }
          ],
          silence: { tag: 'Watch frosted glass', text: '(Leans against the window watching frost gather on the glass, saying nothing)',
            reply: 'Art sighs. "Same as ever—the second things get uncomfortable, you retreat into your shell."',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Part I', depth: 'Core Conflict · 1970 Split', timer: 30,
          scene: 'A small Manhattan bistro. Beside the table sits a 1970 pressing of Bridge over Troubled Water—the record that swept the Grammys right before they broke up.',
          prompt: 'Every time we fight, you act like my doing Catch-22 in 1970 killed the duo. Paul, I didn\'t cut your scenes out of the script! I just wanted to act in a good film—did you really have to hold a grudge for fifteen years and write The Only Living Boy in New York about me?',
          fact: 'In 1970, director Mike Nichols cast both in Catch-22, but Paul\'s part was cut while Art spent months filming in Mexico and Rome. Left alone in New York, Paul wrote The Only Living Boy in New York, and the duo soon split.',
          options: [
            { tag: 'Admit the loneliness', text: '"That song wasn\'t an attack. While you were down in Mexico, I was holed up in New York finishing an album alone. My oldest friend suddenly had another world—I panicked."',
              reply: '(Stirs his coffee, voice softening) ...I was caught up in the thrill of it. I never stopped to think how hollow New York felt for you.',
              d: { s: -4, b: 12, r: 4, g: -11 } },
            { tag: 'Argue the workload', text: '"Getting cut wasn\'t your fault, sure. But every word and chord sat on my shoulders while you flew off to play movie star, then flew back to sing harmonies and split the applause."',
              reply: 'You think I just stood there and opened my mouth? Does Bridge over Troubled Water win Record of the Year without my voice?',
              d: { s: 14, b: -10, r: 2, g: 12 } },
            { tag: 'See the drift', text: '"Honestly, even without that movie, we wanted different lives after \'70. Catch-22 just moved the breakup up by a year."',
              reply: '...Maybe so. It just ended too abruptly.',
              d: { s: 2, b: 4, r: 12, g: -3 } },
            { tag: 'Praise his acting', text: '"You were damn good in Carnal Knowledge, by the way. Back then I was small-minded—I couldn\'t stand seeing you step outside our music."',
              reply: '(Smiles faintly) Hearing you compliment my acting? The sun must be rising in the west.',
              d: { s: -6, b: 11, r: 2, g: -9 } }
          ],
          silence: { tag: 'Tear the bread', text: '(Keeps his eyes down, tearing a dinner roll into tiny pieces without speaking)',
            reply: 'Art shakes his head. "Alright. Still don\'t want to talk about that summer."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Part II', depth: 'Core Conflict · Erased Vocals', timer: 30,
          scene: 'The main plates are cleared. The air turns cold as Art fixes his eyes on you and brings up the fresh wound of Hearts and Bones in 1983.',
          prompt: 'In \'70, I can understand why you felt hurt. But this year—Hearts and Bones? It was supposed to be our post-Central Park reunion LP. I went into the studio, laid down my harmonies, and without a word you erased my tracks off the master tape and turned it into a solo record. That was brutal, Paul.',
          fact: 'Following the triumphant 1981 Central Park reunion, the pair entered the studio for a new album and Art recorded several vocals. Feeling the songs—inspired by his relationship with Carrie Fisher—were too personal, Paul converted Hearts and Bones (1983) into a solo LP and wiped Art\'s tracks.',
          options: [
            { tag: 'Own the hurt', text: '"Those songs were about Carrie and me—too raw, too exposed to hear anyone else sing. Still, wiping your tracks behind your back was cruel. I handled that terribly, Artie."',
              reply: '(Takes a sip of water, brow slowly easing) ...If you\'d told me they were too private, I would\'ve stepped aside. What hurt was getting erased without even a goodbye.',
              d: { s: -6, b: 12, r: 6, g: -11 } },
            { tag: 'Defend authorship', text: '"Every syllable on that record came out of my gut. Putting Simon & Garfunkel on the sleeve would\'ve turned it into nostalgia product. Taking my own work back was my right."',
              reply: 'Your right? Then what were my months in that studio—unpaid scratch vocals?',
              d: { s: 14, b: -10, r: 2, g: 12 } },
            { tag: 'Blame studio friction', text: '"We were fighting over arrangements every single day in there. The sessions stalled for nearly a year. If I hadn\'t made the call, the album would\'ve died on the shelf."',
              reply: 'So your idea of finishing a record is deleting me completely from the tape.',
              d: { s: 6, b: -6, r: 10, g: 7 } },
            { tag: 'Admit the mistake', text: '"Erasing those tapes was the worst move I\'ve ever made. And look at the charts—maybe the universe knew it sounded wrong without your voice."',
              reply: '(Offers a wry smile) ...There are some fine songs on that record. They just sound awfully lonely.',
              d: { s: -8, b: 12, r: 0, g: -10 } }
          ],
          silence: { tag: 'Twirl the glass', text: '(Turns his wine glass slowly between his fingers, offering no defense)',
            reply: 'Art exhales softly. "Not even one word of explanation?"',
            d: { s: 0, b: -4, r: 0, g: 5 } }
        },
        {
          id: 'B1', title: 'Central Park Bench', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After dinner they walk beside Central Park\'s Great Lawn. Two years ago half a million people packed this grass; tonight there are only streetlamps and light snow. Art sits on a bench, his tone much gentler.',
            hard: 'A sharp wind cuts across Central Park. Dinner ended sourly; Art pulls his scarf tight under a streetlamp, standing a couple of paces back as he looks over the empty lawn.'
          },
          prompt: {
            soft: 'Paul, back when we were eleven rehearsing in Queens, who could\'ve imagined we\'d sing to half a million people here—or tear each other up in a studio like this? Forget the guitars and master tapes for a second. Do you still think of me as that kid you grew up with?',
            hard: 'Fifty years from now, nobody\'s going to care about our fights—they\'ll just remember Central Park. Be honest with me: after what happened this year, can we still just be friends?'
          },
          fact: 'Meeting at age 11 in Queens, Simon & Garfunkel broke up and reunited across decades—touring together as late as 2003–2010—making them pop history\'s quintessential love-hate duo.',
          options: [
            { tag: 'Queens kids forever', text: '"You don\'t just cut off someone you\'ve known since eleven. I\'m stubborn as hell in the studio, Artie, but when life hits hard, you\'re still the first person I think of."',
              reply: '(Smiles and pats the empty spot beside him) Come on, sit down for a minute. Tell me what you remember from back then.',
              d: { s: -2, b: 12, r: 4, g: -12 } },
            { tag: 'Friends off the clock', text: '"Put us in a studio and we drive each other crazy, but away from the tape machine, walking with you still feels easy. Less collaborating, more dinners."',
              reply: 'Sounds smart. At least nobody\'s vocals get wiped over pasta.',
              d: { s: 2, b: 10, r: 10, g: -9 } },
            { tag: 'Walk separate roads', text: '"Of course we\'re still friends. But I have to follow my own music now—I can\'t keep living inside people\'s expectations of the duo."',
              reply: 'I understand. Go write the songs you need to write, Paul.',
              d: { s: 4, b: 4, r: 12, g: -3 } },
            { tag: 'Keep some distance', text: '"To be honest, we\'ve left too many scars on each other. Keeping some distance is the only way to protect what was good."',
              reply: '(Nods quietly, turning up his collar) ...Take care of yourself, Paul.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Sit beside him', text: '(Walks to the far end of the bench and sits beside him, looking out over the empty lawn)',
            reply: 'Art softly hums two bars of April Come She Will, and the winter night settles into quiet.',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You tried to pull your childhood friend back in, but the wound from those erased master tapes still needs time for Art to heal.',
      oneWayThem: 'Art is still willing to stand beside you and sing harmony, yet you\'ve chosen to chase your next musical chapter alone.'
    },

    /* ============ Playing as Art Garfunkel vs. Paul Simon ============ */
    garfunkel: {
      me: 'garfunkel',
      opp: 'psimon',
      blurb: 'Poetic, tender, fiercely protective of those golden harmonies—carrying years of quiet hurt over being sidelined.',
      difficulty: 4,
      guardStart: 60,
      softAt: 52,
      moods: [
        { max: 42, text: 'Paul\'s gaze softens, the corner of his mouth lifting into a rare smile' },
        { max: 64, text: 'Paul looks down to straighten his cuff, guarded and composed' },
        { max: 999, text: 'Paul folds his arms tight, clearly refusing to be lectured' }
      ],
      stations: [
        {
          id: 'A1', title: 'In the Reunion Car', depth: 'Icebreaker · Surface', timer: 15,
          scene: 'Inside a town car on a winter night in New York. Paul sits in the corner in a brown corduroy jacket and gives you a polite nod as you step in.',
          prompt: 'Artie, it\'s snowing out there. Still doing those marathon walks across whole cities? I hear you\'ve practically walked across Europe by now.',
          fact: 'Art Garfunkel is an avid long-distance walker who spent years walking across both the United States and Europe in stages while writing poetry.',
          options: [
            { tag: 'Share gently', text: '"Walking clears all the static out of my head—it\'s good medicine. How\'s the new writing going, Paul?"',
              reply: '...Moving along. Playing around with some rhythms I\'ve never touched before.',
              d: { s: -4, b: 10, r: 2, g: -8 } },
            { tag: 'Jab back sharply', text: '"Had to find something to do, didn\'t I? Seeing as the album we were supposed to make suddenly didn\'t need my voice."',
              reply: 'Two minutes in the car and you\'re already coming out swinging?',
              d: { s: 12, b: -8, r: 0, g: 10 } },
            { tag: 'Make a joke', text: '"My legs are in great shape at least. Next time you hit writer\'s block, come walk twelve miles with me for inspiration."',
              reply: '(Cracks a smile) Twelve miles? By mile three I\'d be hailing a cab back to Manhattan.',
              d: { s: 4, b: 8, r: 0, g: -6 } },
            { tag: 'Get to business', text: '"We can talk walking later. Since we\'re finally in the same room, let\'s lay this year\'s record out on the table."',
              reply: 'Alright. I knew we couldn\'t dance around it forever.',
              d: { s: 2, b: -2, r: 10, g: 3 } }
          ],
          silence: { tag: 'Nod with grace', text: '(Gives a quiet nod and brushes snowflakes off his sleeve without adding a word)',
            reply: 'Paul looks away, and a heavy silence fills the car.',
            d: { s: 0, b: -2, r: 0, g: 3 } }
        },
        {
          id: 'A2', title: 'Dinner Reckoning · Part I', depth: 'Core Conflict · Erased Vocals', timer: 30,
          scene: 'Halfway through dinner at the bistro, Paul sets down his water glass and brings up erasing your vocals from Hearts and Bones.',
          prompt: 'Art, I know you resent me taking your voice off Hearts and Bones. But those songs came out of the ugliest heartbreak of my life, and in the booth you kept wanting to polish them into something sweet and grand. I couldn\'t put a duo\'s trademark on my own diary.',
          fact: 'During the sessions, sharp clashes over musical direction and emotional privacy led Paul to unilaterally turn the project into a solo album and wipe Art\'s vocal tracks.',
          options: [
            { tag: 'Understand his intent', text: '"If they were that personal, Paul, all you had to do was tell me—I\'m not unreasonable. What broke my heart wasn\'t your solo record; it was you wiping my tracks without even asking."',
              reply: '...I was coming off a divorce, completely spun out, and I handled it like a coward. I\'m sorry, Artie.',
              d: { s: -4, b: 12, r: 6, g: -11 } },
            { tag: 'Call out betrayal', text: '"You hide behind artistic privacy, yet we spent months working those arrangements out together. Deleting me overnight isn\'t privacy—it\'s treating your partner like nothing."',
              reply: 'I sweated out every word and melody on that record. Taking responsibility for how it sounds isn\'t disrespect.',
              d: { s: 14, b: -10, r: 0, g: 12 } },
            { tag: 'Note diverging ears', text: '"I reach for clarity, something almost hymn-like; you want grit and restraint. Maybe our ears really have drifted to opposite shores."',
              reply: '...You\'re right. Though funny enough, that exact tension is what used to make the songs soar.',
              d: { s: 2, b: 8, r: 10, g: -7 } },
            { tag: 'Set clear terms', text: '"From now on, if we ever step into a studio as a duo, we settle who has final cut up front. Never let me spend months singing just to get erased."',
              reply: 'Deal. If there\'s ever a next time, we put the rules in ink first.',
              d: { s: 2, b: -2, r: 12, g: 2 } }
          ],
          silence: { tag: 'Sip soup quietly', text: '(Stares into his bowl and slowly spoons his soup, swallowing the hurt)',
            reply: 'Paul watches you, his voice dropping. "I know that cut you deep."',
            d: { s: 0, b: 2, r: 0, g: -2 } }
        },
        {
          id: 'A3', title: 'Dinner Reckoning · Part II', depth: 'Core Conflict · Credit & Craft', timer: 30,
          scene: 'The entrees are cleared. Paul leans forward across the table, finally voicing the resentment he has carried for over a decade.',
          prompt: 'Art, every time we play a place like Central Park and you step up to sing Bridge over Troubled Water, half a million people rise to their feet for you. Meanwhile, I\'m the one up until three in the morning bleeding over every lyric. Standing in that spotlight, did you ever think the split felt lopsided?',
          fact: 'Bridge over Troubled Water was written by Paul Simon yet sung solo by Art Garfunkel into immortality, fueling a lifelong tension between the songwriter\'s shadow and the singer\'s spotlight.',
          options: [
            { tag: 'Honor his genius', text: '"Paul, every night I finish that song, I know better than anyone that most of the roar belongs to you. You\'re the finest songwriter I\'ve ever known—without your pen, I\'m just a guy singing in the shower."',
              reply: '(His fingers freeze on the table, then visibly relax) ...Thank you. Truth is, if I\'d sung it myself, I could never have given it that pure, spine-tingling lift you have.',
              d: { s: -6, b: 12, r: 4, g: -12 } },
            { tag: 'Defend the singer', text: '"Writing is hard—and carrying notes off a page into half a million hearts is just as hard! If anyone could sing it, why did you hand Bridge over Troubled Water to me in 1970?"',
              reply: 'I\'m not knocking your voice! I\'m just tired of the world remembering only the guy standing in the light.',
              d: { s: 12, b: -8, r: 4, g: 10 } },
            { tag: 'Celebrate the blend', text: '"Neither of us ever rode the other\'s coattails. You\'re the mind and the spine; I\'m the voice and the wings. Apart we\'re fine—together we were lightning."',
              reply: '...When you put it like that, maybe the scales aren\'t so crooked after all.',
              d: { s: 2, b: 8, r: 10, g: -7 } },
            { tag: 'Call out his ego', text: '"You care way too much what people say about you. The whole world knows you\'re a master writer—why are you still fighting me over five seconds of applause?"',
              reply: 'Right. So in your book, it\'s all just my petty ego.',
              d: { s: 10, b: -8, r: 2, g: 9 } }
          ],
          silence: { tag: 'Sigh softly', text: '(Lets out a quiet sigh and folds his hands patiently on the tablecloth)',
            reply: 'Paul shakes his head. "Guess that\'s one ledger we\'ll never balance."',
            d: { s: 0, b: -3, r: 0, g: 4 } }
        },
        {
          id: 'B1', title: 'Central Park Bench', depth: 'Private Talk', timer: 20,
          scene: {
            soft: 'After dinner they stroll past Central Park\'s Great Lawn. The snow has stopped; leaning against a wooden bench, Paul seems stripped of his daytime edge.',
            hard: 'The night wind in Central Park bites hard. Dinner left things brittle; Paul stands under a streetlamp with his hands buried in his coat pockets, turning to face you.'
          },
          prompt: {
            soft: 'Artie, remember thirty years ago in that Queens basement with a cheap two-track tape deck? Everything was so simple then. Whether we ever cut another record or not, you\'re not still furious with me, are you?',
            hard: 'After the mess this year turned into, I know you\'ve got plenty of anger stored up. Tell me straight: if we cross paths on a New York street, do we stop and talk, or walk right past?'
          },
          fact: 'Despite their bitter 1983 fallout, the pair reunited for the 1990 Rock and Roll Hall of Fame, 1993 concerts, and major 2003–2010 tours—unable to sever a bond forged at age 11.',
          options: [
            { tag: 'Already softened', text: '"How could I ever walk past you? Since we were eleven, you\'ve been woven into my whole life. I\'m not angry anymore—let\'s grab coffee and walk sometime."',
              reply: '(Breaks into a grin) You\'re on—as long as we keep the walk under three miles.',
              d: { s: -2, b: 12, r: 2, g: -12 } },
            { tag: 'Cherish the harmony', text: '"The anger\'s gone. Just every time I pass Central Park, I remember standing shoulder to shoulder at one microphone. God, that was beautiful."',
              reply: '...Yeah. Half a million people going dead silent to hear us sing—nobody ever forgets a night like that.',
              d: { s: 2, b: 12, r: 0, g: -11 } },
            { tag: 'Keep breathing room', text: '"Of course I\'ll stop and talk. Let\'s just stay out of the studio for a few years so work doesn\'t poison our friendship."',
              reply: 'Agreed. A little breathing room is good for both of us.',
              d: { s: 2, b: 6, r: 12, g: -5 } },
            { tag: 'Need time to heal', text: '"Erasing those tracks isn\'t something I can brush off overnight, Paul. Let\'s live our own lives for a while."',
              reply: '(Nods calmly) Fair enough. Take the time you need. Be well, Art.',
              d: { s: 10, b: -8, r: 4, g: 10 } }
          ],
          silence: { tag: 'Touch his shoulder', text: '(Rests a gentle hand on his shoulder and looks out over Central Park in the dark)',
            reply: 'Paul gives a small nod. "Thanks for coming out tonight, Artie."',
            d: { s: 0, b: 6, r: 0, g: -5 } }
        }
      ],
      oneWay: 'You let go of the hurt over those erased vocals, yet Paul is already rushing headlong into his solo new world.',
      oneWayThem: 'In a rare turn, Paul looks back wanting to write another duet—while you decide to finish your own long walk alone.'
    }
  },
  history: {
    reunion: 'From the winter freeze of the 1983 tape erasure back into harmony—you brought these two New York kids home early.',
    farewell: 'Letting go of the pressure to share a studio, returning simply to two old friends from Queens may be the kindest ending.',
    nitl: 'Just like that cold winter of 1983: some harmonies take years before they dare to ring out again.',
    split: 'The Sound of Silence turned into prophecy—you replayed the longest quiet between them.'
  }
};
