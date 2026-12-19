export type CoverSongCategory = {
  name: string;
  songs: string[];
};

export const coverSongCategories: CoverSongCategory[] = [
  {
    name: "Classic rock & Jersey favorites",
    songs: [
      "Piano Man - Billy Joel",
      "The Stranger - Billy Joel",
      "Livin' on a Prayer - Bon Jovi",
      "More Than a Feeling - Boston",
      "Peace of Mind - Boston",
      "Bobby Jean - Bruce Springsteen",
      "Born to Run - Bruce Springsteen",
      "Dancing in the Dark - Bruce Springsteen",
      "Hungry Heart - Bruce Springsteen",
      "Radio Nowhere - Bruce Springsteen",
      "Rosalita - Bruce Springsteen",
      "Spirit in the Night - Bruce Springsteen",
      "Thunder Road - Bruce Springsteen",
      "Talk to Me - Bruce Springsteen / Southside Johnny",
      "Travelin' Band - Creedence Clearwater Revival",
      "The Boys of Summer - Don Henley",
      "Go Your Own Way - Fleetwood Mac",
      "Don't Stop Believin' - Journey",
      "Sweet Home Alabama - Lynyrd Skynyrd",
      "Sweet Caroline - Neil Diamond",
      "Fat Bottomed Girls - Queen",
      "Jessie's Girl - Rick Springfield",
      "Jumpin' Jack Flash - The Rolling Stones",
      "The Weight - The Band",
      "Your Love - The Outfield",
      "American Girl - Tom Petty",
      "End of the Line - Traveling Wilburys",
      "Brown Eyed Girl - Van Morrison",
      "Werewolves of London - Warren Zevon",
    ],
  },
  {
    name: "Alternative, indie & pop-punk",
    songs: [
      "Sk8er Boi - Avril Lavigne",
      "One Week - Barenaked Ladies",
      "All the Small Things - Blink-182",
      "I Miss You - Blink-182",
      "Hook - Blues Traveler",
      "Run-Around - Blues Traveler",
      "1985 - Bowling for Soup",
      "Talk Too Much - COIN",
      "Stacy's Mom - Fountains of Wayne",
      "Tongue Tied - Grouplove",
      "Drive - Incubus",
      "Are You Gonna Be My Girl - Jet",
      "The Middle - Jimmy Eat World",
      "Sex on Fire - Kings of Leon",
      "Use Somebody - Kings of Leon",
      "My Own Worst Enemy - Lit",
      "3AM - Matchbox Twenty",
      "Everybody Talks - Neon Trees",
      "Animal - Neon Trees",
      "Hard Times - Paramore",
      "Dani California - Red Hot Chili Peppers",
      "My Type - Saint Motel",
      "Dirty Little Secret - The All-American Rejects",
      "Boys Don't Cry - The Cure",
      "Mr. Brightside - The Killers",
      "A-Punk - Vampire Weekend",
      "Check Yes Juliet - We the Kings",
      "Ocean Avenue - Yellowcard",
    ],
  },
  {
    name: "Soul, funk & dance favorites",
    songs: [
      "Crazy in Love - Beyoncé feat. Jay-Z",
      "Georgia - Boz Scaggs",
      "Lido Shuffle - Boz Scaggs",
      "Uptown Funk - Bruno Mars",
      "Shout - The Isley Brothers",
      "Dancing in the Moonlight - King Harvest",
      "About Damn Time - Lizzo",
      "Mambo No. 5 - Lou Bega",
      "Valerie - Mark Ronson feat. Amy Winehouse",
      "Ain't No Mountain High Enough - Marvin Gaye",
      "I Need Never Get Old - Nathaniel Rateliff & the Night Sweats",
      "You Can Call Me Al - Paul Simon",
      "Sussudio - Phil Collins",
      "Easy Lover - Philip Bailey & Phil Collins",
      "Miss You - The Rolling Stones",
      "Life During Wartime - Talking Heads",
      "Take Me to the River - Talking Heads",
      "Love Shack - The B-52's",
      "Build Me Up Buttercup - The Foundations",
    ],
  },
  {
    name: "Pop & party hits",
    songs: [
      "Run Away with Me - Carly Rae Jepsen",
      "Call Me Maybe - Carly Rae Jepsen",
      "Adventure of a Lifetime - Coldplay",
      "Cake by the Ocean - DNCE",
      "Levitating - Dua Lipa",
      "Burnin' Up - Jonas Brothers",
      "Year 3000 - Jonas Brothers",
      "Walking on Sunshine - Katrina and the Waves",
      "Since U Been Gone - Kelly Clarkson",
      "Unwritten - Natasha Bedingfield",
      "Dance with Me Tonight - Olly Murs",
      "Fireball - Pitbull",
      "Timber - Pitbull",
      "Love Story - Taylor Swift",
      "You Belong with Me - Taylor Swift",
      "Shut Up and Dance - WALK THE MOON",
    ],
  },
];

export function getFeaturedSongs(): string[] {
  const featuredSongs: string[] = [];
  const featuredArtists = new Set<string>();

  for (const [index, category] of coverSongCategories.entries()) {
    // Keep the homepage rock-forward while representing every style.
    const count = index < 2 ? 2 : 1;

    for (let pick = 0; pick < count; pick++) {
      const remainingSongs = category.songs.filter(song => !featuredSongs.includes(song));
      if (remainingSongs.length === 0) break;

      const songsByNewArtists = remainingSongs.filter(song => !featuredArtists.has(song.split(" - ")[1]));
      const choices = songsByNewArtists.length > 0 ? songsByNewArtists : remainingSongs;
      const song = choices[Math.floor(Math.random() * choices.length)];

      featuredSongs.push(song);
      featuredArtists.add(song.split(" - ")[1]);
    }
  }

  return featuredSongs;
}
