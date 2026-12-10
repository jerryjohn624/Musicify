/* ==========================================
   MUSICIFY — SONG DATA (titles, audio, synced lyrics)
   Lyrics/timestamps below are unchanged from your original.
========================================== */
const songs = [
  {
    title: "Na Para Bang",
    artist: "Mariah Deborah",
    image: "images/na-para-bang.jpg",
    audio: "audio/na-para-bang.mp3",
    lyrics: [
      // VERSE 1
      { time: 0, text: "Intro ♫"},
      { time: 10.8, text: "'Pag ba ako'ng naunang" },
      { time: 13, text: "Maglahad ng palad at" },
      { time: 16, text: "Lumapit nang marahan" },
      { time: 18.8, text: "Magtataka ka ba?" },
      { time: 21.2, text: "'Di man ako halata" },
      { time: 24, text: "Nagtitimping mag-isa" },
      { time: 26.8, text: "Dinadaan na lang sa tula" },
      { time: 29.2, text: "Tanong sa tadhana" },
      { time: 33, text: "Oo, walang malisya" },
      { time: 36.4, text: "Para sa 'yo" },
      { time: 38.4, text: "Sa akin, meron" },
      { time: 41, text: "Kaya pasensya na" },
      { time: 45, text: "Kung pwede lang namang maibalik" },
      { time: 47.5, text: "Sa dati ang lahat pero hindi" },
      { time: 50.8, text: "'Yung walang ilangan, pwede kang batukan" },
      { time: 53.5, text: "Na para bang, para bang kaibigan" },
      { time: 56, text: "Baka nga wala namang mali" },
      { time: 58, text: "Kung mag-iba man ang aking tingin" },
      { time: 61, text: "Nagpapakiramdaman, sana'y mapanindigan" },
      { time: 68, text: "Ah, ah, ah" },
      { time: 75, text: "Na para bang, para bang" },
      { time: 76.5, text: "Ba't ba ako'y alipin ng" },
      { time: 79, text: "Kung ano man ang sasabihin nila?" },
      { time: 82, text: "Nagkakaintindihan" },
      { time: 84, text: "Naman tayong dalawa" },
      { time: 87, text: "'Di mawari kung pa'no nga ba 'to?" },
      { time: 89.7, text: "Magpapatuloy ba o hihinto?" },
      { time: 92, text: "Eh, baka naman kasi lahat ay" },
      { time: 95, text: "Biglang magbago" },
      { time: 99, text: "Oo, walang malisya (Malisya)" },
      { time: 102.5, text: "Para sa 'yo" },
      { time: 104, text: "Sa akin, meron na" },
      { time: 108, text: "Kung pwede lang namang maibalik" },
      { time: 110.5, text: "Sa dati ang lahat pero hindi" },
      { time: 113.7, text: "'Yung walang ilangan, pwede kang batukan" },
      { time: 117, text: "Na para bang, para bang kaibigan" },
      { time: 119, text: "Baka nga wala namang mali" },
      { time: 121, text: "Kung mag-iba man ang aking tingin" },
      { time: 123.8, text: "Nagpapakiramdaman, sana'y mapanindigan" },
      { time: 130.8 , text: "Ah, ah, ah" },
      { time: 138, text: "Na para bang, para bang" },
      { time: 141.5, text: "Ah, ah, ah" },
      { time: 148, text: "Na para bang, para bang" },
      { time: 150.2, text: "Sabi sa sarili ko, \"Wala lang 'to\"" },
      { time: 152.8, text: "Pero ba't sa 'yo na'ng aking Sabado?" },
      { time: 155, text: "Ang sabi sa sarili ko, \"Wala lang 'to\"" },
      { time: 157.8, text: "\"Wala lang 'to, wala lang 'to\"" },
      { time: 160, text: "Sabi sa sarili ko, \"Wala lang 'to\"" },
      { time: 163, text: "Pero ba't sa 'yo na'ng aking Sabado?" },
      { time: 165.3, text: "Ang sabi sa sarili ko, \"Wala lang 'to\"" },
      { time: 168, text: "\"Wala lang 'to, wala lang 'to\"" },
      { time: 173.5, text: "Walang malisya" },
      { time: 176.8, text: "Para sa 'yo" },
      { time: 178.5, text: "Sa akin, meron" },
      { time: 180.8, text: "Kaya pasensya na" },
      { time: 184.8, text: "Kung pwede lang namang maibalik" },
      { time: 187, text: "Sa dati ang lahat pero hindi" },
      { time: 190, text: "'Yung walang ilangan, pwede kang batukan" },
      { time: 193, text: "Na para bang, para bang kaibigan" },
      { time: 195.5 , text: "Baka nga wala namang mali" },
      { time: 198, text: "Kung mag-iba man ang aking tingin" },
      { time: 200.5, text: "Nagpapakiramdaman, sana'y mapanindigan" },
      { time: 205.5, text: "Sabi sa sarili ko, \"Wala lang 'to\" (Ah)" },
      { time: 208, text: "Pero ba't sa 'yo na'ng aking Sabado? (Ah)" },
      { time: 210.5, text: "Sabi sa sarili ko, \"Wala lang 'to\" (Ah)" },
      { time: 213, text: "\"Wala lang 'to, wala lang 'to\" (Na para bang, para bang)" },
      { time: 216, text: "Sabi sa sarili ko, \"Wala lang 'to\" (Ah)" },
      { time: 218.5, text: "Pero ba't sa 'yo na'ng aking Sabado? (Ah)" },
      { time: 220.8, text: "Ang sabi sa sarili ko, \"Wala lang 'to\" (Ah)" },
      { time: 225, text: "Na para bang, para bang" },
      { time: 227, text: "Outro ♫"}
    ]
  },

  {
    title: "I Choose",
    artist: "Alessia Cara",
    image: "images/i-choose.jpg",
    audio: "audio/i-choose.mp3",
    lyrics: [
      // VERSE 1
      { time: 0, text: "Intro ♫"},
      { time: 10.8, text: "All of my life, I thought I was right" },
      { time: 15.9, text: "Looking for something new" },
      { time: 21, text: "Stuck in my ways like old-fashioned days" },
      { time: 26, text: "But all the roads led me to you" },

      // PRE-CHORUS 1
      { time: 31.2, text: "The house that you live in don't make it a home" },
      { time: 37, text: "But feeling lonely don't mean you're alone" },
      { time: 42, text: "People in life, they will come, and they'll leave" },
      { time: 47, text: "But if I had a choice, I know where I would be" },

      // CHORUS 1
      { time: 55.8, text: "Through the lows and the highs" },
      { time: 58, text: "I will stay by your side" },
      { time: 61, text: "There's no need for goodbyes" },
      { time: 63.4, text: "Now, I'm seeing the light" },
      { time: 66, text: "When the sky turns to grey" },
      { time: 69, text: "And there's nothing to say" },
      { time: 71.9, text: "At the end of the day" },
      { time: 75, text: "I choose you" },

      // VERSE 2
      { time: 78.5, text: "Now, I found the strength to make a change" },
      { time: 84, text: "And look at the magic I found" },
      { time: 89, text: "No matter the name or where you came from" },
      { time: 94, text: "Cause no one has much figured out" },

      // PRE-CHORUS 2
      { time: 99, text: "The house that you live in don't make it a home" },
      { time: 104.8, text: "But feeling lonely don't mean you're alone" },
      { time: 110, text: "I finally found where I feel I belong" },
      { time: 115, text: "And I know you'll be there with wide open arms" },

      // CHORUS 2
      { time: 124, text: "Through the lows and the highs" },
      { time: 126, text: "I will stay by your side" },
      { time: 129, text: "There's no need for goodbyes" },
      { time: 131, text: "Now, I'm seeing the light" },
      { time: 134, text: "When the sky turns to grey" },
      { time: 136, text: "And there's nothing to say" },
      { time: 140, text: "At the end of the day" },
      { time: 143, text: "I choose you" },
      { time: 152.8, text: "I choose you"},

      // BRIDGE
      { time: 165.8, text: "Through the lows and the highs" },
      { time: 168, text: "I will stay by your side" },
      { time: 170.8, text: "There's no need for goodbyes" },
      { time: 172.8, text: "Now, I'm seeing the light" },

      // FINAL CHORUS
      { time: 176, text: "Through the lows and the highs" },
      { time: 178, text: "I will stay by your side" },
      { time: 180.8, text: "There's no need for goodbyes" },
      { time: 183, text: "Now, I'm seeing the light" },
      { time: 186, text: "When the sky turns to grey" },
      { time: 189, text: "And there's nothing to say" },
      { time: 192, text: "At the end of the day" },
      { time: 195, text: "I choose you" },
      { time: 200, text: "Oh, I choose you" },
      { time: 210.5, text: "I choose you" },
      { time: 214, text: "Outro ♫"},

    ]
  },

  {
    title: "If I Ain't Got You",
    artist: "Alicia Keys",
    image: "images/if-aint-got-you.jpg",
    audio: "audio/if-aint-got-you.mp3",
    lyrics: [

      // INTRO
      { time: 0, text: "Intro ♫"},
      { time: 8.4, text: "Mm-mm" },
      { time: 14, text: "Mm-mm-mm, oh" },
      { time: 18.8, text: "Mm-mm-mm" },

      // VERSE 1
      { time: 24, text: "Some people live for the fortune" },
      { time: 29.8, text: "Some people live just for the fame" },
      { time: 36, text: "Some people live for the power, yeah" },
      { time: 42, text: "Some people live just to play the game" },

      // PRE-CHORUS 1
      { time: 47, text: "Some people think that the physical things" },
      { time: 53, text: "Define what's within" },
      { time: 58.8, text: "And I've been there before, that life's a bore" },
      { time: 65, text: "So full of the superficial" },

      // CHORUS 1
      { time: 70, text: "Some people want it all" },
      { time: 73, text: "But I don't want nothing at all" },
      { time: 76, text: "If it ain't you, baby" },
      { time: 79.7, text: "If I ain't got you, baby" },
      { time: 81.8, text: "Some people want diamond rings" },
      { time: 85, text: "Some just want everything" },
      { time: 88, text: "But everything means nothing" },
      { time: 91.5, text: "If I ain't got you, yeah" },

      // VERSE 2
      { time: 96.8, text: "Some people search for a fountain" },
      { time: 102, text: "Promises forever young" },
      { time: 109, text: "Some people need three dozen roses" },
      { time: 115, text: "And that's the only way to prove you love them" },

      // PRE-CHORUS 2
      { time: 120.2, text: "Hand me the world on a silver platter" },
      { time: 126, text: "And what good would it be?" },
      { time: 132, text: "With no one to share" },
      { time: 135, text: "With no one who truly cares for me?" },

      // CHORUS 2
      { time: 143, text: "Some people want it all" },
      { time: 146, text: "But I don't want nothing at all" },
      { time: 149.7, text: "If it ain't you, baby" },
      { time: 152.8, text: "If I ain't got you, baby" },
      { time: 155, text: "Some people want diamond rings" },
      { time: 158, text: "Some just want everything" },
      { time: 161, text: "But everything means nothing" },
      { time: 164, text: "If I ain't got you, you, you" },

      // CHORUS 3
      { time: 167.7, text: "Some people want it all" },
      { time: 170, text: "But I don't want nothing at all" },
      { time: 174, text: "If it ain't you, baby" },
      { time: 177, text: "If I ain't got you, baby" },
      { time: 179.8, text: "Some people want diamond rings" },
      { time: 183, text: "Some just want everything" },
      { time: 185.8, text: "But everything means nothing" },
      { time: 189, text: "If I ain't got you, yeah" },

      // OUTRO
      { time: 198, text: "If I ain't got you with me, baby" },
      { time: 201, text: "Oh, whoo-ooh" },
      { time: 203.7, text: "Said nothing in this whole wide world don't mean a thing" },
      { time: 210, text: "If I ain't got you with me, baby" },
      { time: 218, text: "Outro ♫"},
    ]
  },

  {
    title: "Love on Top",
    artist: "Beyoncé",
    image: "images/love-on-top.jpg",
    audio: "audio/love-on-top.mp3",
    lyrics: [
      // INTRO
      { time: 0, text: "Intro ♫"},
      { time: 2, text: "Pa-pa-pa-da, pa-pa-pa-da" },
      { time: 5, text: "Pa-pa-pa-da, pa-pa-pa-da" },
      { time: 7, text: "Pa-pa-pa-da, pa-pa-pa" },
      { time: 9, text: "Pa-pa-pa" },
      { time: 11, text: "Bring the beat in" },

      // VERSE 1
      { time: 21, text: "Honey, honey" },
      { time: 23, text: "I can see the stars all the way from here" },
      { time: 29, text: "Can't you see the glow on the windowpane?" },
      { time: 34, text: "I can feel the sun whenever you're near" },
      { time: 39, text: "Every time you touch me, I just melt away" },

      // PRE-CHORUS 1
      { time: 42.8, text: "Now, everybody asks me why I'm smiling out from ear to ear" },
      { time: 49.8, text: "But I know, oh-whoa" },
      { time: 53, text: "Nothing's perfect, but it's worth it" },
      { time: 55, text: "After fighting through my tears" },
      { time: 59.8, text: "And finally, you put me first" },

      // CHORUS 1
      { time: 62, text: "Baby, it's you (oh)" },
      { time: 64, text: "You're the one I love (I love)" },
      { time: 66.8, text: "You're the one I need (I need)" },
      { time: 69, text: "You're the only one I see" },
      { time: 72, text: "Come on, baby, it's you (it's you)" },
      { time: 73.8, text: "You're the one that gives your all" },
      { time: 76.8, text: "You're the one I can always call" },
      { time: 78.8, text: "When I need, you make everything stop" },
      { time: 81, text: "Finally, you put my love on top" },

      // HOOK 1
      { time: 83.8, text: "Ooh, come on, baby" },
      { time: 86.8, text: "You put my love on top, top, top, top, top" },
      { time: 92.8, text: "You put my love on top" },
      { time: 95, text: "Ooh-ooh, come on, baby" },
      { time: 97.7, text: "You put my love on top, top, top, top, top" },
      { time: 101.7, text: "Put my love on top, my love on top" },

        // CHORUS 2
      { time: 103.3, text: "Baby, it's you (love)" },
      { time: 105, text: "You're the one I love (I love)" },
      { time: 107, text: "You're the one I need (I need)" },
      { time: 110, text: "You're the only thing I see" },
      { time: 112, text: "Come on, baby, it's you (it's you)" },
      { time: 114.8, text: "You're the one that gives your all" },
      { time: 117, text: "You're the one I can always call" },
      { time: 120, text: "When I need you, make everything stop" },
      { time: 122, text: "Finally, you put my love on top" },

      // HOOK 2
      { time: 124.8, text: "Baby" },
      { time: 126, text: "You're the one that I love (Love)" },
      { time: 128, text: "Baby, you're all I need (Need)" },
      { time: 130, text: "You're the only one I see" },
      { time: 133, text: "Come on, baby, it's you" },
      { time: 135, text: "You're the one that gives your all (Your all)" },

      // FINAL CHORUS
      { time: 138, text: "You're the one I always call (Always calls)" },
      { time: 141, text: "When I need you, everything stops" },
      { time: 143, text: "Finally, you put my love on top" },
      { time: 145, text: "Baby, 'cause you're the one that I love" },
      { time: 148, text: "Baby, you're the one that I need" },
      { time: 151, text: "You're the only one I see" },
      { time: 153, text: "Oh, baby, baby, it's you" },
      { time: 156, text: "You're the one that gives your all" },
      { time: 158, text: "You're the one that always calls (Calls)" },

      // FINAL CHORUS CONTINUED
      { time: 161, text: "When I need you, everything stops" },
      { time: 163, text: "Finally, you put my love on top" },
      { time: 166, text: "Baby, 'cause you're the one that I love (I love)" },
      { time: 169, text: "Baby, you're the one that I need (Need)" },
      { time: 171, text: "You're the only one I see (See)" },
      { time: 173.9, text: "Baby, baby, it's you" },
      { time: 176, text: "You're the one that gives your all (Ooh)" },
      { time: 179, text: "You're the one that always calls (Calls)" },

      // Outro
      { time: 181, text: "When I need you, everything stops" },
      { time: 184, text: "Finally, you put my love on top" },
      { time: 186, text: "Outro ♫"},
    ]

  },

  {
    title: "Lucky",
    artist: "Jason Mraz ft. Colbie Caillat",
    image: "images/Lucky.jpg",
    audio: "audio/lucky.mp3",
    lyrics: [
      // VERSE 1
      { time: 0, text: "Intro ♫"},
      { time: 18, text: "Do you hear me? I'm talkin' to you" },
      { time: 22, text: "Across the water, across the deep blue ocean" },
      { time: 27, text: "Under the open sky, oh my" },
      { time: 31, text: "Baby, I'm trying" },
      { time: 32.9, text: "Boy, I hear you in my dreams" },
      { time: 36.8, text: "I feel your whisper across the sea" },
      { time: 39.9, text: "I keep you with me in my heart" },
      { time: 44, text: "You make it easier when life gets hard" },

      // CHORUS 1
      { time: 49, text: "Lucky I'm in love with my best friend" },
      { time: 53, text: "Lucky to have been where I have been" },
      { time: 56, text: "Lucky to be coming home again" },
      { time: 63, text: "Ooh, ooh-ooh, ooh-ooh" },

      // BRIDGE
      { time: 71, text: "They don't know how long it takes" },
      { time: 75, text: "Waiting for a love like this" },
      { time: 78, text: "Every time we say goodbye" },
      { time: 82, text: "I wish we had one more kiss" },
      { time: 85, text: "I'll wait for you, I promise you, I will, I'm" },

      // CHORUS 2
      { time: 93, text: "Lucky I'm in love with my best friend" },
      { time: 97, text: "Lucky to have been where I have been" },
      { time: 101, text: "Lucky to be coming home again" },
      { time: 108, text: "Lucky we're in love in every way" },
      { time: 112, text: "Lucky to have stayed where we have stayed" },
      { time: 115.8, text: "Lucky to be coming home someday" },

      // VERSE 2
      { time: 121.8, text: "And so, I'm sailing through the sea" },
      { time: 125, text: "To an island where we'll meet" },
      { time: 129, text: "You'll hear the music fill the air" },
      { time: 133, text: "I'll put a flower in your hair" },
      { time: 137, text: "Though the breezes, through the trees" },
      { time: 140, text: "Move so pretty, you're all I see" },
      { time: 144, text: "As the world keeps spinning 'round" },
      { time: 147.8, text: "You hold me right here, right now" },

      // FINAL CHORUS
      { time: 152, text: "Lucky I'm in love with my best friend" },
      { time: 156, text: "Lucky to have been where I have been" },
      { time: 160, text: "Lucky to be coming home again" },
      { time: 167, text: "Lucky we're in love in every way" },
      { time: 171, text: "Lucky to have stayed where we have stayed" },
      { time: 175, text: "Lucky to be coming home someday" },

      // OUTRO
      { time: 181, text: "Ooh, ooh-ooh, ooh-ooh" },
      { time: 189, text: "Ooh, ooh-ooh, ooh-ooh" },
      { time: 194, text: "Ooh, ooh, ooh" },
      { time: 198.7, text: "Outro ♫"},
    ]


  },

  {
    title: "Best Part",
    artist: "Daniel Caesar ft. H.E.R.",
    image: "images/best-part.jpg",
    audio: "audio/best-part.mp3",
    lyrics: [
      // INTRO
      { time: 0, text: "Intro ♫"},
      { time: 6, text: "Oh, hey" },

      // VERSE 1
      { time: 14, text: "You don't know, babe" },
      { time: 17, text: "When you hold me" },
      { time: 20, text: "And kiss me slowly, it's the sweetest thing" },
      { time: 27, text: "And it don't change" },
      { time: 29.8, text: "If I had it my way" },
      { time: 33, text: "You would know that you are" },

      // PRE-CHORUS 1
      { time: 39, text: "You're the coffee that I need in the morning" },
      { time: 42, text: "You're my sunshine in the rain when it's pouring" },
      { time: 45, text: "Won't you give yourself to me?" },
      { time: 47, text: "Give it all, oh" },

      // CHORUS 1
      { time: 50, text: "I just wanna see" },
      { time: 52, text: "I just wanna see how beautiful you are" },
      { time: 58, text: "You know that I see it, I know you're a star" },
      { time: 65, text: "Where you go, I'll follow, no matter how far" },
      { time: 71, text: "If life is a movie, know you're the best part, oh-ooh" },
      { time: 81.5, text: "You're the best part, oh-ooh" },
      { time: 89, text: "Best part" },

      // VERSE 2
      { time: 91, text: "It's this sunrise" },
      { time: 94, text: "And those brown eyes, yes" },
      { time: 97, text: "You're the one that I desire" },
      { time: 103, text: "When we wake up" },
      { time: 107, text: "And then we make love (make love)" },
      { time: 110, text: "It makes me feel so nice" },

      // PRE-CHORUS 2
      { time: 115.5, text: "You're my water when I'm stuck in the desert" },
      { time: 119, text: "You're the Tylenol I take when my head hurts" },
      { time: 123, text: "You're the sunshine on my life" },

      // CHORUS 2
      { time: 129, text: "I just wanna see how beautiful you are" },
      { time: 135, text: "You know that I see it, I know you're a star" },
      { time: 142, text: "Where you go, I'll follow, no matter how far" },
      { time: 148, text: "If life is a movie, then you're the best part, oh" },
      { time: 157.8, text: "You're the best part, ooh" },
      { time: 165.8, text: "(You're the best part) best part" },

      // OUTRO
      { time: 167, text: "If you love me, won't you say something?" },
      { time: 170, text: "If you love me, won't you?" },
      { time: 171.5, text: "Won't you?" },
      { time: 173, text: "If you love me, won't you say something? (Say something)" },
      { time: 176, text: "If you love me, won't you?" },
      { time: 177.7, text: "Love me, won't you?" },
      { time: 179, text: "If you love me, won't you say something?" },
      { time: 183, text: "If you love me, won't you? Ah" },
      { time: 186, text: "If you love me, won't you say something? (Say something)" },
      { time: 189, text: "If you love me, won't you?" },
      { time: 191, text: "Love me, won't you?" },
      { time: 192.7, text: "If you love me, won't you say something? (Please say something)" },
      { time: 195, text: "If you love me, won't you? Ah" },
      { time: 199, text: "If you love me, won't you say something? (Say something)" },
      { time: 202, text: "If you love me, won't you?" },
      { time: 204, text: "Love me, won't you?" },
      { time: 206, text: "Outro ♫"},
    ]

  },

  {
    title: "Old Love",
    artist: "yuji ft. putri dahlia",
    image: "images/old-love.jpg",
    audio: "audio/old-love.mp3",
    lyrics: [
      // VERSE 1
      { time: 0, text: "Intro ♫"},
      { time: 19, text: "When you were here, the stars disappear" },
      { time: 24, text: "Nothing can outshine the dress that you wear" },
      { time: 29, text: "We should be dancing 'cause girl you look stunning" },
      { time: 34, text: "Let's spend the night together 'til reach the morning" },
      { time: 39, text: "Up and above, never enough" },
      { time: 45, text: "I wanna hold your hand and show what is love" },
      { time: 50, text: "When you are smiling and when you are laughing" },
      { time: 55, text: "We should keep dancing to treasure the feelings" },

      // CHORUS 1
      { time: 60, text: "Like it's the old love (it's the old love)" },
      { time: 65, text: "This is the way that we both wanna feel" },
      { time: 70, text: "Under the moonlight we made our first kiss" },
      { time: 75, text: "'Cause this is the moment that you made me feel" },
      { time: 80, text: "Like it's the old love (it's the old love)" },
      { time: 85, text: "Come on and hold me, I want you right here" },
      { time: 90, text: "Stay close to me, so you don't feel the fear" },
      { time: 95, text: "I'll never let go 'cause I'm just right here" },

      // VERSE 2
      { time: 100, text: "When I'm with you, it's like déjà vu" },
      { time: 105, text: "I realize that dreams really come true" },
      { time: 110, text: "We keep on talking for the moment we live in" },
      { time: 115.7, text: "Let's keep drinking 'til the moon disappear" },
      { time: 120, text: "You are the one, the one that I want" },
      { time: 126, text: "The one that will stay by my side 'til I'm gone" },
      { time: 131, text: "The love of my life and I'll sacrifice" },
      { time: 136, text: "Just for the moment we last long forever" },

      // CHORUS 2
      { time: 141, text: "Like it's the old love (it's the old love)" },
      { time: 146, text: "This is the way that we both wanna feel" },
      { time: 151, text: "Under the moonlight we made our first kiss" },
      { time: 156, text: "'Cause this is the moment that you made me feel" },
      { time: 161, text: "Like it's the old love" },
      { time: 164, text: "Come on and hold me, I want you right here" },
      { time: 171, text: "Stay close to me, so you don't feel the fear" },
      { time: 176, text: "I'll never let go 'cause I'm just right here" },

      // FINAL CHORUS
      { time: 181.7, text: "Like it's the old love" },
      { time: 201.9, text: "It's the old love" },
      { time: 207, text: "This is the way that we both wanna feel" },
      { time: 212, text: "Under the moonlight we made our first kiss" },
      { time: 217, text: "'Cause this is the moment that you made me feel" },
      { time: 222, text: "Like it's the old love" },
      { time: 226, text: "Outro ♫"},
    ]
  },

  {
    title: "Risk It All",
    artist: "Bruno Mars",
    image: "images/risk-it-all.jpg",
    audio: "audio/risk-it-all.mp3",
    lyrics: [
      // VERSE 1
      { time: 0, text: "Intro ♫"},
      { time: 27, text: "For just the chance to win your heart" },
      { time: 32, text: "You could set the bar beyond the stars" },
      { time: 38.5, text: "I'll do anything, anything you ask me to" },

      // PRE-CHORUS 1
      { time: 48.7, text: "Say you want the moon" },
      { time: 51, text: "Watch me learn to fly" },
      { time: 54, text: "Ain't no mountain you could point to" },
      { time: 57.5, text: "I wouldn't climb" },
      { time: 59.8, text: "It's crazy, but it's true" },
      { time: 62, text: "There's nothing I won't do" },
      { time: 65, text: "I'd risk it all for you" },

      // VERSE 2
      { time: 71.9, text: "To hold your hand and call you mine" },
      { time: 77, text: "I'm tryin' to be your man 'til the end of time" },
      { time: 82, text: "Oh, I'll do anything, anything you ask me to" },

      // CHORUS 1
      { time: 93, text: "I would run through a fire" },
      { time: 96, text: "Just to be by your side" },
      { time: 99, text: "If your heart's on the line" },
      { time: 102, text: "You could take mine" },
      { time: 104, text: "It's crazy, but it's true" },
      { time: 107, text: "There's nothing I won't do" },
      { time: 110, text: "I'd risk it all for you" },

      // VERSE 3
      { time: 116, text: "I would swim across the sea just to show you" },
      { time: 122, text: "Sacrifice my life just to hold you" },
      { time: 127, text: "I could go on and on" },
      { time: 130, text: "To prove that you belong here in my arms" },
      { time: 137.8, text: "Intrumental ♫"},

      // PRE-CHORUS 2
      { time: 159.8, text: "Say you want the moon" },
      { time: 162.9, text: "Watch me learn to fly" },
      { time: 165, text: "Ain't no mountain you could point to" },
      { time: 169, text: "I wouldn't climb" },
      { time: 171, text: "It's crazy, but it's true" },
      { time: 174, text: "There's nothing I won't do" },
      { time: 177, text: "I'd risk it all for you" },

      // FINAL CHORUS
      { time: 182.2, text: "It's crazy, but it's true" },
      { time: 185.2, text: "There's nothing I won't do" },
      { time: 188, text: "I'd risk it all for you" },
      { time: 195, text: "Outro ♫"},
    ]
  },

  {
    title: "Ruin the Friendship",
    artist: "Taylor Swift",
    image: "images/ruin the friendship.jpg",
    audio: "audio/ruin-the-friendship.mp3",
    lyrics: [
      // VERSE 1
      { time: 0, text: "Intro ♫"},
      { time: 14, text: "Glistening grass from September rain" },
      { time: 17, text: "Gray overpass full of neon names" },
      { time: 19, text: "You drive, 85" },
      { time: 26, text: "Gallatin Road and the lakeside beach" },
      { time: 29, text: "Watching the game from your brother's Jeep" },
      { time: 31, text: "Your smile, miles wide" },

      // CHORUS 1
      { time: 36.8, text: "And it was not an invitation" },
      { time: 43, text: "Should've kissed you anyway" },
      { time: 45, text: "Should've kissed you anyway" },
      { time: 49, text: "And it was not convenient, no" },
      { time: 54, text: "But your girlfriend was away" },
      { time: 57, text: "Should've kissed you anyway" },

      // VERSE 2
      { time: 61.9, text: "Shiny wood floors underneath my feet" },
      { time: 65, text: "Disco ball makes everything look cheap" },
      { time: 67.8, text: "Have fun, it's prom" },
      { time: 74, text: "Wilted corsage dangles from my wrist" },
      { time: 77, text: "Over his shoulder I catch a glimpse" },
      { time: 79, text: "And see... You looking at me" },

      // CHORUS 2
      { time: 85, text: "And it was not an invitation" },
      { time: 91, text: "But as the 50 Cent song played" },
      { time: 94, text: "Should've kissed you anyway" },
      { time: 97, text: "And it was not convenient, no" },
      { time: 103, text: "Would've been the best mistake" },
      { time: 106, text: "Should've kissed you anyway" },

      // BRIDGE
      { time: 110, text: "Don't make it awkward in second period" },
      { time: 113, text: "Might piss your ex off, lately we've been good" },
      { time: 116, text: "Staying friends is safe" },
      { time: 118, text: "Doesn't mean you should" },
      { time: 122, text: "Don't make it awkward in second period" },
      { time: 125, text: "Might piss your ex off, lately we've been good" },
      { time: 128, text: "Staying friends is safe" },
      { time: 130, text: "Doesn't mean you should" },

      // VERSE 3
      { time: 134, text: "When I left school I lost track of you" },
      { time: 136.8, text: "Abigail called me with the bad news" },
      { time: 140, text: "Goodbye" },
      { time: 142, text: "And we'll never know why" },

      // CHORUS 3
      { time: 145, text: "It was not an invitation" },
      { time: 150.8, text: "But I flew home anyway" },
      { time: 154, text: "With so much left to say" },
      { time: 156.8, text: "It was not convenient, no" },
      { time: 163, text: "But I whispered at the grave" },
      { time: 165, text: "\"Should've kissed you anyway\"" },
      { time: 168.8, text: "And it was not an invitation" },
      { time: 174.9, text: "Should've kissed you anyway" },
      { time: 177.7, text: "Should've kissed you anyway" },
      { time: 180.9, text: "And it was not" },

      // VERSE 4
      { time: 182, text: "My advice is always ruin the friendship" },
      { time: 187, text: "Better that than regret it" },
      { time: 190, text: "For all time" },
      { time: 192, text: "Should've kissed you anyway" },
      { time: 194, text: "And my advice is always answer the question" },
      { time: 199, text: "Better that than to ask it" },
      { time: 202, text: "All your life" },

      // OUTRO
      { time: 204, text: "Should've kissed you anyway" },
      { time: 210, text: "Should've kissed you anyway" },
      { time: 213, text: "Outro ♫"},
    ]
  },

  {
    title: "Here With Me",
    artist: "d4vd",
    image: "images/here-with-me.jpg",
    audio: "audio/here-with-me.mp3",
    lyrics: [
      // VERSE 1
      { time: 0, text: "Intro ♫"},
      { time: 30, text: "Watch the sunrise along the coast" },
      { time: 34, text: "As we're both getting old" },
      { time: 40, text: "I can't describe what I'm feeling" },
      { time: 45, text: "And all I know is we're going home" },
      { time: 49.5, text: "So please don't let me go" },
      { time: 54, text: "Don't let me go, oh" },
      { time: 58, text: "And if it's right" },

      // CHORUS 1
      { time: 60.9, text: "I don't care how long it takes" },
      { time: 67.9, text: "As long as I'm with you, I've got a smile on my face" },
      { time: 75, text: "Save your tears, it'll be okay" },
      { time: 83.5, text: "All I know is you're here with me" },
      { time: 94, text: "Oh, oh, oh, oh-oh" },

      // VERSE 2
      { time: 106 , text: "Watch the sunrise as we're getting old, oh-oh" },
      { time: 117, text: "I can't describe, oh-oh" },
      { time: 122, text: "I wish I could live through every memory again" },
      { time: 130.5, text: "Just one more time before we float off in the wind" },
      { time: 137, text: "And all the time we spent waiting for the light to take us in" },
      { time: 145, text: "Have been the greatest moments of my life" },

      // CHORUS 2
      { time: 152, text: "I don't care how long it takes" },
      { time: 159, text: "As long as I'm with you, I've got a smile on my face" },
      { time: 166, text: "Save your tears, it'll be okay" },
      { time: 179, text: "You're here with me" },
      { time: 184.9, text: "Oh, oh, oh, oh-oh" },
      { time: 193.4, text: "I can't describe, oh, oh" },
      { time: 198, text: "Outro ♫"},
    ]
  }
];


/* ==========================================
   SONG METADATA (added): stable ids, moods, artist profiles
   Edit the `artistProfiles` links below to point at the
   artists' real Facebook / Instagram / Spotify pages.
========================================== */
const songMoods = {
  "Na Para Bang": "love",
  "I Choose": "love",
  "If I Ain't Got You": "love",
  "Love on Top": "pop",
  "Lucky": "acoustic",
  "Best Part": "chill",
  "Old Love": "chill",
  "Risk It All": "love",
  "Ruin the Friendship": "pop",
  "Here With Me": "chill"
};

function slugify(text) {
  return String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

songs.forEach((song, index) => {
  song.idx = index;
  song.id = slugify(song.title);
  song.mood = songMoods[song.title] || "pop";
  song.primaryArtist = song.artist.split(/\s+ft\.?\s+/i)[0];
});

const artistBios = {
  "Mariah Deborah": "Mariah Deborah is a Filipino singer known for heartfelt OPM releases and intimate, emotionally direct performances.",
  "Alessia Cara": "Alessia Cara is a Canadian singer-songwriter whose pop and soul-influenced music often explores identity, confidence, and growing up.",
  "Alicia Keys": "Alicia Keys is an American singer, songwriter, and pianist celebrated for soulful vocals and piano-led R&B and pop.",
  "Beyoncé": "Beyoncé is an American singer, songwriter, and performer known for her powerful vocals, ambitious visual projects, and influence on contemporary pop and R&B.",
  "Jason Mraz ft. Colbie Caillat": "Jason Mraz is an American singer-songwriter known for melodic pop and acoustic songwriting. Colbie Caillat is an American pop singer-songwriter recognized for warm, acoustic-driven songs.",
  "Daniel Caesar ft. H.E.R.": "Daniel Caesar is a Canadian singer-songwriter known for contemporary R&B and soulful songwriting. H.E.R. is an American singer, songwriter, and multi-instrumentalist whose music blends R&B, soul, and pop.",
  "yuji ft. putri dahlia": "Yuji is an Indonesian singer-songwriter whose mellow pop releases pair with the soft vocal style of Putri Dahlia.",
  "Bruno Mars": "Bruno Mars is an American singer, songwriter, and producer known for blending pop, funk, soul, and R&B with energetic performances.",
  "Taylor Swift": "Taylor Swift is an American singer-songwriter whose work spans country, pop, and indie-folk, with story-driven songwriting.",
  "d4vd": "d4vd is an American singer-songwriter known for atmospheric alternative pop and emotionally candid lyrics."
};

/* Optional per-artist overrides. Any link left out falls back to a
   search link for the artist's primary name (see common.js).
   Example:
   "Taylor Swift": { facebook: "https://www.facebook.com/TaylorSwift",
                     instagram: "https://www.instagram.com/taylorswift/",
                     spotify: "https://open.spotify.com/artist/..." }  */
const artistProfiles = {};
