// Movies. Broad prompts come from the generated movie database
// (data/movies-db.js); the hand-written lists below cover a few topics it can't.
(function (g) {
  const M = (id, q, t, opt) => g.L('movies', 'm-' + id, q, t, opt);
  const DB = g.MOVIE_DB;
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // Extra spellings for titles people type differently.
  const ALIAS = {
    'Se7en': 'Seven', 'WALL·E': 'WALL-E|Wall E|WallE', 'E.T. the Extra-Terrestrial': 'E.T.|ET',
    'Star Wars: Episode IV - A New Hope': 'Star Wars', 'Star Wars': 'A New Hope',
    'Birdman or (The Unexpected Virtue of Ignorance)': 'Birdman', 'Léon: The Professional': 'Leon|The Professional',
    'Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb': 'Dr. Strangelove|Dr Strangelove',
    'The Lord of the Rings: The Fellowship of the Ring': 'Lord of the Rings|LOTR',
    "Harry Potter and the Sorcerer's Stone": "Harry Potter|Sorcerer's Stone|Philosopher's Stone",
    'Borat: Cultural Learnings of America for Make Benefit Glorious Nation of Kazakhstan': 'Borat',
    'Mission: Impossible': 'Mission Impossible', 'Monsters, Inc.': 'Monsters Inc', 'Thunderbolts*': 'Thunderbolts',
    'F1': 'F1 The Movie', 'Spider-Man': 'Spiderman', 'Fast & Furious Presents: Hobbs & Shaw': 'Hobbs and Shaw',
  };

  // Popularity (thousands of IMDb votes) decides the tier. The gem is a
  // movie that is known but rarely the first one anyone thinks of.
  function tiers(list, seed) {
    const a = { 10: [], 30: [], 60: [], 85: [], 100: [] };
    const seen = new Set();
    const gems = [];
    list.forEach((i, n) => {
      const m = DB.m[i];
      const key = g.ENGINE ? g.ENGINE.norm(m[0]) : m[0];
      if (seen.has(key)) return;
      seen.add(key);
      const v = m[2];
      const k = n < 2 || v >= 500 ? 10 : v >= 150 ? 30 : v >= 40 ? 60 : 85;
      const str = ALIAS[m[0]] ? m[0] + '|' + ALIAS[m[0]] : m[0];
      if (k === 85 && v >= 12) gems.push(str);
      a[k].push(str);
    });
    if (gems.length) {
      let h = 0;
      for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
      const gem = gems[h % gems.length];
      a[85] = a[85].filter((x) => x !== gem);
      a[100] = [gem];
    }
    return a;
  }
  const all = DB.m.map((_, i) => i); // already sorted most popular first
  const D = (id, q, pick) => g.Lazy('movies', 'm-' + id, q, () => tiers(typeof pick === 'function' ? all.filter((i) => pick(DB.m[i])) : pick, id));

  D('any', 'Name any movie', () => true);
  [[1960, 1979, 'the 1960s or 1970s'], [1980, 1989, 'the 1980s'], [1990, 1999, 'the 1990s'], [2000, 2009, 'the 2000s'], [2010, 2019, 'the 2010s'], [2020, 2026, 'the 2020s']]
    .forEach(([a, b, label]) => D('dec' + a, `Name a movie released in ${label}`, (m) => m[1] >= a && m[1] <= b));
  for (let y = 1980; y <= 2025; y++) D('y' + y, `Name a movie released in ${y}`, (m) => m[1] === y);

  const GQ = {
    Action: 'an action movie', Adventure: 'an adventure movie', Comedy: 'a comedy', Drama: 'a drama',
    Horror: 'a horror movie', 'Science Fiction': 'a science fiction movie', Animation: 'an animated movie',
    War: 'a war movie', Crime: 'a crime movie', Romance: 'a romance movie', Musical: 'a musical',
    Western: 'a western', Fantasy: 'a fantasy movie', Thriller: 'a thriller', Family: 'a family movie',
    Sports: 'a sports movie', Superhero: 'a superhero movie', Mystery: 'a mystery movie',
    Biography: 'a biopic (a movie about a real person)', Documentary: 'a documentary',
  };
  DB.genres.forEach((name, bit) => D('g-' + slug(name), `Name ${GQ[name]}`, (m) => m[3] & (1 << bit)));

  // Two-genre and genre-by-era mixes.
  const bit = (n) => 1 << DB.genres.indexOf(n);
  [['Action', 'Comedy', 'an action comedy'], ['Romance', 'Comedy', 'a romantic comedy'], ['Horror', 'Comedy', 'a horror comedy'],
    ['Science Fiction', 'Action', 'a sci-fi action movie'], ['Crime', 'Drama', 'a crime drama'], ['Animation', 'Family', 'an animated family movie']]
    .forEach(([x, y, label]) => D('mix-' + slug(x + ' ' + y), `Name ${label}`, (m) => (m[3] & bit(x)) && (m[3] & bit(y))));
  [['Comedy', 'a comedy'], ['Horror', 'a horror movie'], ['Action', 'an action movie']].forEach(([gn, label]) => {
    [[1980, 1989, '1980s'], [1990, 1999, '1990s'], [2000, 2009, '2000s'], [2010, 2026, '2010s or 2020s']].forEach(([a, b, era]) =>
      D('era-' + slug(gn) + a, `Name ${label} from the ${era}`, (m) => (m[3] & bit(gn)) && m[1] >= a && m[1] <= b));
  });

  // Title games.
  const COLORS = /\b(red|blue|green|black|white|yellow|pink|purple|orange|gold|golden|silver|grey|gray|brown|scarlet|crimson)\b/i;
  D('t-oneword', 'Name a movie with a one-word title', (m) => /^[A-Za-z0-9\u00C0-\u017F]+$/.test(m[0]));
  D('t-number', 'Name a movie with a number in its title', (m) => /\d|\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|hundred|thousand|million)\b/i.test(m[0]));
  D('t-color', 'Name a movie with a color in its title', (m) => COLORS.test(m[0]));
  D('t-the', 'Name a movie whose title starts with "The"', (m) => /^The /.test(m[0]));
  D('t-sequel', 'Name a numbered sequel (a movie with 2 or higher, or a "Part", in its title)', (m) => /(\s([2-9]|1\d)\b(?!\d)|\b(II|III|IV|VI|VII|VIII)\b|\bPart\b)/.test(m[0]) && !/^\d/.test(m[0]));
  D('t-name', 'Name a movie with a man\'s or woman\'s first name in its title', (m) => /\b(John|Jack|Harry|Billy|Bill|Tom|Tommy|Jim|Jimmy|Joe|Johnny|Max|Sam|Ben|Charlie|Frank|George|Henry|James|Michael|Mike|Peter|Paul|David|Bob|Bobby|Ray|Eddie|Fred|Freddy|Jason|Rocky|Annie|Mary|Alice|Anna|Carrie|Emma|Jane|Julia|Juliet|Lucy|Rosemary|Sally|Susan|Thelma|Louise|Amy|Erin|Rose|Mrs|Mr|Ted|Dave|Larry|Marley|Ferris|Forrest|Napoleon|Austin|Bruce|Chuck|Nemo|Hugo|Arthur|Barry|Jerry|Juno|Carol|Oliver|Molly|Stuart|Dora|Wonka|Willy|Bonnie|Clyde|Lolita|Rudy|Ali|Selena|Elvis|Lincoln|Kate|Leopold|Ronnie|Roger|Benny|Joon|Derek|Zack|Miri|Benjamin|Erin|Donnie|Jackie|Tommy|Maggie)\b/.test(m[0]));

  Object.keys(DB.people).forEach((name) => D('p-' + slug(name), `Name a movie with ${name} in it`, DB.people[name]));
  Object.keys(DB.directors).forEach((name) => D('d-' + slug(name), `Name a movie directed by ${name}`, DB.directors[name]));

  M('mcu', 'Name a Marvel Cinematic Universe movie', {
    10: 'Avengers: Endgame|Endgame; Iron Man; The Avengers|Avengers; Black Panther; Avengers: Infinity War|Infinity War; Spider-Man: No Way Home|No Way Home',
    30: 'Guardians of the Galaxy; Thor: Ragnarok|Ragnarok; Captain America: Civil War|Civil War; Captain America: The Winter Soldier|Winter Soldier; Spider-Man: Homecoming|Homecoming; Deadpool & Wolverine|Deadpool and Wolverine; Doctor Strange; Avengers: Age of Ultron|Age of Ultron; Iron Man 2; Iron Man 3; Thor; Captain America: The First Avenger|The First Avenger; Ant-Man',
    60: 'Guardians of the Galaxy Vol. 2|Guardians of the Galaxy 2|Guardians 2; Guardians of the Galaxy Vol. 3|Guardians of the Galaxy 3|Guardians 3; Spider-Man: Far From Home|Far From Home; Captain Marvel; Black Widow; Shang-Chi and the Legend of the Ten Rings|Shang-Chi|Shang Chi; Black Panther: Wakanda Forever|Wakanda Forever; Doctor Strange in the Multiverse of Madness|Multiverse of Madness|Doctor Strange 2; Thor: Love and Thunder|Love and Thunder; Thor: The Dark World|The Dark World|Thor 2; Ant-Man and the Wasp; The Fantastic Four: First Steps|Fantastic Four First Steps|First Steps; Thunderbolts|Thunderbolts*',
    85: 'The Incredible Hulk|Incredible Hulk; Eternals; Ant-Man and the Wasp: Quantumania|Quantumania; The Marvels; Captain America: Brave New World|Brave New World',
    100: 'Spider-Man: Brand New Day|Brand New Day; Avengers: Doomsday|Doomsday',
  });
  M('bestpic', 'Name a Best Picture Oscar winner released in 1990 or later', {
    10: 'Titanic; Forrest Gump; Oppenheimer; Gladiator; Parasite; The Lord of the Rings: The Return of the King|Return of the King|Lord of the Rings Return of the King',
    30: "The Silence of the Lambs|Silence of the Lambs; Schindler's List|Schindlers List; The Departed; Braveheart; No Country for Old Men; Everything Everywhere All at Once|EEAAO; Slumdog Millionaire; 12 Years a Slave|Twelve Years a Slave; Moonlight; Green Book",
    60: "A Beautiful Mind; American Beauty; Million Dollar Baby; The King's Speech|The Kings Speech; Argo; Spotlight; Birdman; The Shape of Water|Shape of Water; The Hurt Locker|Hurt Locker; Anora; CODA; Nomadland; One Battle After Another",
    85: 'Dances with Wolves; Unforgiven; Shakespeare in Love; Chicago; Crash; The Artist; The English Patient|English Patient',
  });
  M('pixar', 'Name a Pixar movie', {
    10: 'Toy Story; Finding Nemo; The Incredibles|Incredibles; Up; Inside Out; Monsters, Inc.|Monsters Inc; Cars',
    30: 'Ratatouille; WALL-E|Wall E|WallE; Coco; Toy Story 2; Toy Story 3; Finding Dory; Inside Out 2; Incredibles 2|The Incredibles 2',
    60: "A Bug's Life|A Bugs Life|Bugs Life; Brave; Monsters University; Soul; Luca; Toy Story 4; Cars 2; Cars 3; Turning Red",
    85: 'Onward; The Good Dinosaur|Good Dinosaur; Lightyear; Elemental; Elio; Toy Story 5',
    100: 'Hoppers',
  });
  M('disney', 'Name a Walt Disney Animation Studios feature (not Pixar)', {
    10: 'The Lion King|Lion King; Frozen; Aladdin; Moana; Beauty and the Beast; The Little Mermaid|Little Mermaid; Zootopia',
    30: 'Snow White and the Seven Dwarfs|Snow White; Cinderella; Tangled; Mulan; Encanto; Frozen II|Frozen 2; Bambi; Peter Pan; The Jungle Book|Jungle Book; Tarzan; Hercules; Lilo & Stitch|Lilo and Stitch; Pinocchio; Dumbo; Sleeping Beauty; Big Hero 6; Wreck-It Ralph|Wreck It Ralph; Moana 2; Zootopia 2',
    60: "Pocahontas; The Hunchback of Notre Dame|Hunchback of Notre Dame; Alice in Wonderland; Lady and the Tramp; One Hundred and One Dalmatians|101 Dalmatians; The Princess and the Frog|Princess and the Frog; The Emperor's New Groove|Emperors New Groove; Fantasia; Robin Hood; The Aristocats|Aristocats; The Fox and the Hound|Fox and the Hound; Raya and the Last Dragon|Raya; Ralph Breaks the Internet; Winnie the Pooh|The Many Adventures of Winnie the Pooh; The Sword in the Stone|Sword in the Stone; Wish",
    85: 'Atlantis: The Lost Empire|Atlantis; Treasure Planet; Brother Bear; Bolt; Chicken Little; Meet the Robinsons; The Rescuers|Rescuers; The Rescuers Down Under|Rescuers Down Under; Oliver & Company|Oliver and Company; The Great Mouse Detective|Great Mouse Detective; The Black Cauldron|Black Cauldron; Fantasia 2000; Dinosaur; Home on the Range; Strange World',
    100: 'Saludos Amigos; The Three Caballeros|Three Caballeros; Make Mine Music; Fun and Fancy Free; Melody Time; The Adventures of Ichabod and Mr. Toad|Ichabod and Mr. Toad',
  });
  M('ghibli', 'Name a Studio Ghibli film', {
    10: 'Spirited Away; My Neighbor Totoro|Totoro',
    30: "Howl's Moving Castle|Howls Moving Castle; Princess Mononoke|Mononoke; Kiki's Delivery Service|Kikis Delivery Service; Ponyo",
    60: 'Castle in the Sky|Laputa; The Wind Rises|Wind Rises; The Boy and the Heron|Boy and the Heron; Grave of the Fireflies; Nausicaa of the Valley of the Wind|Nausicaa|Nausicaä',
    85: 'Porco Rosso; Whisper of the Heart; The Secret World of Arrietty|Arrietty; The Tale of the Princess Kaguya|Princess Kaguya|Tale of Princess Kaguya; The Cat Returns|Cat Returns',
    100: 'From Up on Poppy Hill; When Marnie Was There; Pom Poko; Only Yesterday; Tales from Earthsea; Ocean Waves; My Neighbors the Yamadas; Earwig and the Witch',
  });
  M('bond', 'Name a James Bond movie', {
    10: 'Skyfall; Casino Royale; Goldfinger; GoldenEye|Golden Eye',
    30: 'No Time to Die; Spectre; Dr. No|Dr No; Quantum of Solace; Die Another Day; From Russia with Love; The Spy Who Loved Me|Spy Who Loved Me; Live and Let Die; Thunderball',
    60: 'Tomorrow Never Dies; The World Is Not Enough|World Is Not Enough; Moonraker; Diamonds Are Forever; You Only Live Twice; Licence to Kill|License to Kill; A View to a Kill|View to a Kill; Octopussy; The Man with the Golden Gun|Man with the Golden Gun',
    85: "On Her Majesty's Secret Service|On Her Majestys Secret Service; For Your Eyes Only; The Living Daylights|Living Daylights",
    100: 'Never Say Never Again',
  });
  M('horror', 'Name a horror movie villain or monster', {
    10: 'Freddy Krueger|Freddy; Jason Voorhees|Jason; Michael Myers; Ghostface',
    30: 'Chucky; Pennywise|It; Leatherface; Jigsaw|John Kramer; Hannibal Lecter|Hannibal; Dracula|Count Dracula',
    60: "Pinhead; Candyman; Art the Clown|Art; Norman Bates; Annabelle; Samara|Samara Morgan; Jack Torrance; Xenomorph|The Alien|Alien; M3GAN|Megan; Count Orlok|Nosferatu|Orlok; Frankenstein's Monster|Frankenstein|Frankensteins Monster",
    85: 'The Babadook|Babadook; Valak|The Nun; Carrie|Carrie White; Damien|Damien Thorn; Leprechaun|The Leprechaun; The Creeper|Creeper; Billy the Puppet|Billy; Longlegs; Esther; The Grabber|Grabber; Pearl; Pazuzu; The Predator|Predator; Bughuul|Bagul; The Thing|Thing',
    100: 'The Tall Man|Tall Man; Victor Crowley; Sam; Pumpkinhead; Angela Baker; Harry Warden; Cropsy; Rawhead Rex; Djinn|The Wishmaster|Wishmaster; Sadako; Kayako; Mister Babadook',
  });
  M('sportsmovie', 'Name a football or basketball movie', {
    10: 'Remember the Titans; The Blind Side|Blind Side; Space Jam; The Waterboy|Waterboy; The Longest Yard|Longest Yard',
    30: "Friday Night Lights; Rudy; Any Given Sunday; Jerry Maguire; Coach Carter; Hoosiers; White Men Can't Jump|White Men Cant Jump; He Got Game; Like Mike; Hustle; Air; Space Jam: A New Legacy|Space Jam 2|A New Legacy",
    60: 'Varsity Blues; Invincible; We Are Marshall; Draft Day; Little Giants; The Replacements|Replacements; Radio; Concussion; Love & Basketball|Love and Basketball; Above the Rim; Blue Chips; Glory Road; Semi-Pro|Semi Pro; Uncle Drew; The Way Back|Way Back; Air Bud; Uncut Gems; Hoop Dreams; The Express|Express; Gridiron Gang; American Underdog',
    85: "Teen Wolf; The Basketball Diaries|Basketball Diaries; Finding Forrester; The Program|Program; Brian's Song|Brians Song; North Dallas Forty; Necessary Roughness; Greater; The Game Plan|Game Plan; Leatherheads; Johnny Be Good; All the Right Moves; Wildcats; Celtic Pride; Eddie; The 6th Man|The Sixth Man|Sixth Man; Sunset Park; Juwanna Mann; Rebound; Thunderstruck; The Fish That Saved Pittsburgh|Fish That Saved Pittsburgh; Fast Break; High Flying Bird; 80 for Brady; The Underdoggs|Underdoggs; When the Game Stands Tall; Woodlawn; My All American; Safety; Big Fan",
    100: "Heaven Can Wait; The Best of Times|Best of Times; Lucas; Everybody's All-American|Everybodys All-American|Everybodys All American; Knute Rockne, All American|Knute Rockne All American; Horse Feathers; The Freshman|Freshman; One on One; Inside Moves; The Cookout|Cookout; Crossover; The Winning Season|Winning Season; Facing the Giants; Home Team; Amazing Grace and Chuck",
  });
})(globalThis);
