// Movies.
(function (g) {
  const M = (id, q, t, opt) => g.L('movies', 'm-' + id, q, t, opt);

  M('nolan', 'Name a movie directed by Christopher Nolan', {
    10: 'The Dark Knight; Inception; Interstellar; Oppenheimer',
    30: 'Dunkirk; Tenet; Batman Begins; The Dark Knight Rises',
    60: 'Memento; The Prestige; The Odyssey',
    85: 'Insomnia',
    100: 'Following',
  });

  M('tarantino', 'Name a movie directed by Quentin Tarantino', {
    10: 'Pulp Fiction; Django Unchained|Django; Kill Bill: Volume 1|Kill Bill|Kill Bill Vol 1',
    30: 'Inglourious Basterds|Inglorious Bastards|Inglorious Basterds; Reservoir Dogs; Once Upon a Time in Hollywood|Once Upon a Time... in Hollywood',
    60: 'The Hateful Eight|Hateful 8; Jackie Brown; Kill Bill: Volume 2|Kill Bill Vol 2|Kill Bill 2',
    85: 'Death Proof',
  });

  M('scorsese', 'Name a movie directed by Martin Scorsese', {
    10: 'Goodfellas; The Wolf of Wall Street|Wolf of Wall Street; The Departed',
    30: 'Taxi Driver; Shutter Island; Raging Bull; Casino; The Irishman; Killers of the Flower Moon',
    60: 'Gangs of New York; Mean Streets; The Aviator; Hugo; Cape Fear; The King of Comedy',
    85: "Silence; After Hours; The Age of Innocence; Bringing Out the Dead; The Color of Money; Alice Doesn't Live Here Anymore|Alice Doesnt Live Here Anymore; New York, New York|New York New York; The Last Temptation of Christ",
    100: "Kundun; Boxcar Bertha; Who's That Knocking at My Door|Whos That Knocking at My Door",
  });

  M('spielberg', 'Name a movie directed by Steven Spielberg', {
    10: 'Jaws; Jurassic Park; E.T. the Extra-Terrestrial|E.T.|ET; Raiders of the Lost Ark|Indiana Jones and the Raiders of the Lost Ark; Saving Private Ryan',
    30: "Schindler's List|Schindlers List; Close Encounters of the Third Kind|Close Encounters; Catch Me If You Can; Indiana Jones and the Temple of Doom|Temple of Doom; Indiana Jones and the Last Crusade|Last Crusade",
    60: 'Indiana Jones and the Kingdom of the Crystal Skull|Kingdom of the Crystal Skull|Crystal Skull; Minority Report; War of the Worlds; Ready Player One; The Lost World: Jurassic Park|The Lost World|Jurassic Park 2; Hook; A.I. Artificial Intelligence|A.I.|AI; The Terminal; Lincoln; The Fabelmans; West Side Story',
    85: 'Munich; War Horse; Bridge of Spies; The Post; The BFG|BFG; The Adventures of Tintin|Tintin; Empire of the Sun; The Color Purple; Amistad; Disclosure Day',
    100: 'Always; 1941; The Sugarland Express|Sugarland Express; Duel',
  });

  M('villeneuve', 'Name a movie directed by Denis Villeneuve', {
    10: 'Dune|Dune: Part One|Dune Part 1; Dune: Part Two|Dune 2|Dune Part 2',
    30: 'Arrival; Blade Runner 2049; Sicario; Prisoners',
    60: 'Dune: Part Three|Dune 3|Dune Part 3|Dune Messiah',
    85: 'Enemy; Incendies',
    100: 'Polytechnique; Maelstrom|Maelström; August 32nd on Earth',
  });

  M('fincher', 'Name a movie directed by David Fincher', {
    10: 'Fight Club; Se7en|Seven',
    30: 'Gone Girl; The Social Network|Social Network; Zodiac',
    60: 'The Curious Case of Benjamin Button|Benjamin Button; The Girl with the Dragon Tattoo|Girl with the Dragon Tattoo',
    85: 'The Game; Panic Room; Alien 3; Mank; The Killer',
  });

  M('cameron', 'Name a movie directed by James Cameron', {
    10: 'Titanic; Avatar',
    30: 'The Terminator|Terminator; Terminator 2: Judgment Day|Terminator 2|T2; Avatar: The Way of Water|Avatar 2|The Way of Water; Aliens',
    60: 'Avatar: Fire and Ash|Avatar 3|Fire and Ash; True Lies; The Abyss',
    100: 'Piranha II: The Spawning|Piranha 2|Piranha II',
  });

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

  M('dicaprio', 'Name a movie starring Leonardo DiCaprio', {
    10: 'Titanic; Inception; The Wolf of Wall Street|Wolf of Wall Street',
    30: 'The Revenant|Revenant; The Departed; Django Unchained|Django; Shutter Island; Catch Me If You Can; The Great Gatsby|Great Gatsby; Once Upon a Time in Hollywood',
    60: "Killers of the Flower Moon; Don't Look Up|Dont Look Up; Blood Diamond; Romeo + Juliet|Romeo and Juliet; Gangs of New York; The Aviator; One Battle After Another; What's Eating Gilbert Grape|Whats Eating Gilbert Grape",
    85: 'The Beach; Body of Lies; Revolutionary Road; J. Edgar|J Edgar; The Man in the Iron Mask|Man in the Iron Mask; The Basketball Diaries|Basketball Diaries',
    100: "This Boy's Life|This Boys Life; The Quick and the Dead|Quick and the Dead; Marvin's Room|Marvins Room; Total Eclipse; Celebrity; Critters 3",
  });

  M('cruise', 'Name a movie starring Tom Cruise', {
    10: 'Top Gun; Mission: Impossible|Mission Impossible; Top Gun: Maverick|Maverick',
    30: 'Jerry Maguire; Risky Business; A Few Good Men|Few Good Men; Rain Man; Edge of Tomorrow|Live Die Repeat; Mission: Impossible – Fallout|Fallout; Mission: Impossible – Ghost Protocol|Ghost Protocol; Minority Report',
    60: 'The Last Samurai|Last Samurai; Collateral; War of the Worlds; Jack Reacher; Cocktail; Days of Thunder; Interview with the Vampire; Tropic Thunder; Mission: Impossible 2|Mission Impossible 2|MI2; Mission: Impossible III|Mission Impossible 3|MI3; Mission: Impossible – Rogue Nation|Rogue Nation; Mission: Impossible – Dead Reckoning Part One|Dead Reckoning; Mission: Impossible – The Final Reckoning|The Final Reckoning|Final Reckoning; The Firm; Vanilla Sky',
    85: 'Oblivion; The Mummy|Mummy; American Made; Knight and Day; Valkyrie; Eyes Wide Shut; Magnolia; Born on the Fourth of July; The Color of Money|Color of Money; The Outsiders|Outsiders; Jack Reacher: Never Go Back|Never Go Back; Rock of Ages; Far and Away',
    100: 'Legend; All the Right Moves; Taps; Losin\' It|Losin It|Losing It; Lions for Lambs; Endless Love',
  });

  M('denzel', 'Name a movie starring Denzel Washington', {
    10: 'Training Day; Remember the Titans; Gladiator II|Gladiator 2',
    30: 'The Equalizer|Equalizer; Man on Fire; American Gangster; Malcolm X; Glory; Flight; The Book of Eli|Book of Eli; Inside Man',
    60: 'The Equalizer 2|Equalizer 2; The Equalizer 3|Equalizer 3; He Got Game; John Q|John Q.; Philadelphia; Crimson Tide; The Hurricane|Hurricane; Unstoppable; Deja Vu|Déjà Vu; Fences; The Magnificent Seven|Magnificent Seven; Safe House; The Taking of Pelham 123|Taking of Pelham 123; Highest 2 Lowest',
    85: "The Bone Collector|Bone Collector; The Pelican Brief|Pelican Brief; Out of Time; 2 Guns; The Little Things|Little Things; The Tragedy of Macbeth|Tragedy of Macbeth|Macbeth; Fallen; The Siege|Siege; Courage Under Fire; The Manchurian Candidate|Manchurian Candidate; The Great Debaters|Great Debaters; Antwone Fisher; Roman J. Israel, Esq.|Roman J Israel Esq|Roman J. Israel; Mo' Better Blues|Mo Better Blues; The Preacher's Wife|The Preachers Wife",
    100: "Devil in a Blue Dress; Ricochet; Virtuosity; Cry Freedom; A Soldier's Story|A Soldiers Story; Mississippi Masala; Carbon Copy; Heart Condition; The Mighty Quinn|Mighty Quinn",
  });

  M('sandler', 'Name a movie starring Adam Sandler', {
    10: 'Happy Gilmore; Billy Madison; The Waterboy|Waterboy; Grown Ups; Big Daddy',
    30: 'The Wedding Singer|Wedding Singer; 50 First Dates|Fifty First Dates; Uncut Gems; Click; The Longest Yard|Longest Yard; Happy Gilmore 2; Hotel Transylvania; Mr. Deeds|Mr Deeds; Anger Management; Hustle; Murder Mystery',
    60: "Little Nicky; Punch-Drunk Love|Punch Drunk Love; You Don't Mess with the Zohan|You Dont Mess with the Zohan|Zohan; I Now Pronounce You Chuck & Larry|Chuck and Larry|I Now Pronounce You Chuck and Larry; Grown Ups 2; Just Go with It; Jack and Jill; Pixels; Blended; Bedtime Stories; Funny People; Hubie Halloween; Eight Crazy Nights|8 Crazy Nights; That's My Boy|Thats My Boy; Spanglish",
    85: 'Reign Over Me; The Ridiculous 6|Ridiculous 6|Ridiculous Six; The Do-Over|The Do Over; Sandy Wexler; The Week Of|Week Of; Murder Mystery 2; The Meyerowitz Stories|Meyerowitz Stories; Bulletproof; Airheads; Leo; Spaceman; The Cobbler|Cobbler; Jay Kelly; Hotel Transylvania 2; Hotel Transylvania 3',
    100: "Going Overboard; Men, Women & Children|Men Women and Children; Mixed Nuts; You Are So Not Invited to My Bat Mitzvah|You Are So Not Invited to My Bat Mitzvah!",
  });

  M('hanks', 'Name a movie starring Tom Hanks', {
    10: 'Forrest Gump; Toy Story; Saving Private Ryan; Cast Away|Castaway',
    30: 'The Green Mile|Green Mile; Big; Apollo 13; Catch Me If You Can; The Da Vinci Code|Da Vinci Code; Philadelphia; Captain Phillips; Sully; The Polar Express|Polar Express; Toy Story 2; Toy Story 3; Toy Story 4',
    60: "A League of Their Own|League of Their Own; Sleepless in Seattle; You've Got Mail|Youve Got Mail; The Terminal|Terminal; Road to Perdition; Bridge of Spies; Elvis; A Man Called Otto|Man Called Otto; Angels & Demons|Angels and Demons; The Post|Post; Splash; Turner & Hooch|Turner and Hooch; Greyhound; A Beautiful Day in the Neighborhood|Beautiful Day in the Neighborhood; Saving Mr. Banks|Saving Mr Banks",
    85: "The 'Burbs|The Burbs|Burbs; The Money Pit|Money Pit; Bachelor Party; Charlie Wilson's War|Charlie Wilsons War; Cloud Atlas; Inferno; News of the World; Finch; Larry Crowne; The Ladykillers|Ladykillers; Dragnet; Joe Versus the Volcano; That Thing You Do!|That Thing You Do; Here; Asteroid City; Pinocchio; The Circle|Circle; Extremely Loud & Incredibly Close|Extremely Loud and Incredibly Close",
    100: "Punchline; Nothing in Common; Volunteers; The Man with One Red Shoe|Man with One Red Shoe; He Knows You're Alone|He Knows Youre Alone; A Hologram for the King|Hologram for the King; The Bonfire of the Vanities|Bonfire of the Vanities; Every Time We Say Goodbye",
  });

  M('pitt', 'Name a movie starring Brad Pitt', {
    10: 'Fight Club; Se7en|Seven; Once Upon a Time in Hollywood',
    30: "Ocean's Eleven|Oceans Eleven|Oceans 11; Inglourious Basterds|Inglorious Bastards|Inglorious Basterds; Troy; Mr. & Mrs. Smith|Mr and Mrs Smith; World War Z; Moneyball; F1|F1: The Movie; Bullet Train",
    60: "The Curious Case of Benjamin Button|Benjamin Button; Snatch; 12 Monkeys|Twelve Monkeys; Interview with the Vampire; Legends of the Fall; Ocean's Twelve|Oceans Twelve|Oceans 12; Ocean's Thirteen|Oceans Thirteen|Oceans 13; Fury; Babel; Ad Astra; 12 Years a Slave; The Big Short|Big Short; Thelma & Louise|Thelma and Louise; Meet Joe Black",
    85: 'The Tree of Life|Tree of Life; Burn After Reading; Killing Them Softly; The Assassination of Jesse James by the Coward Robert Ford|The Assassination of Jesse James|Jesse James; Seven Years in Tibet; Sleepers; A River Runs Through It|River Runs Through It; Spy Game; The Mexican|Mexican; Allied; War Machine; Babylon; Wolfs; True Romance; Megamind; Kalifornia; The Devil\'s Own|The Devils Own',
    100: 'Cool World; Johnny Suede; By the Sea; The Counselor|Counselor; Cutting Class; Sinbad: Legend of the Seven Seas|Sinbad; Happy Feet Two|Happy Feet 2',
  });

  M('keanu', 'Name a movie starring Keanu Reeves', {
    10: 'The Matrix|Matrix; John Wick',
    30: "Speed; Bill & Ted's Excellent Adventure|Bill and Teds Excellent Adventure|Bill and Ted; Point Break; John Wick: Chapter 2|John Wick 2; John Wick: Chapter 3 – Parabellum|John Wick 3|Parabellum; John Wick: Chapter 4|John Wick 4; The Matrix Reloaded|Matrix Reloaded; The Matrix Revolutions|Matrix Revolutions; Constantine",
    60: "The Devil's Advocate|The Devils Advocate|Devils Advocate; The Matrix Resurrections|Matrix Resurrections; Bill & Ted's Bogus Journey|Bill and Teds Bogus Journey|Bogus Journey; The Replacements|Replacements; The Lake House|Lake House; 47 Ronin; Toy Story 4; Bram Stoker's Dracula|Dracula; Bill & Ted Face the Music|Bill and Ted Face the Music|Face the Music; Sonic the Hedgehog 3|Sonic 3; Ballerina",
    85: "A Scanner Darkly|Scanner Darkly; The Day the Earth Stood Still|Day the Earth Stood Still; Street Kings; Hardball; Sweet November; Johnny Mnemonic; My Own Private Idaho; Parenthood; Knock Knock; Something's Gotta Give|Somethings Gotta Give; A Walk in the Clouds|Walk in the Clouds; Chain Reaction; The Gift|Gift; Much Ado About Nothing; Man of Tai Chi; Good Fortune; Always Be My Maybe; River's Edge|Rivers Edge",
    100: "Replicas; Siberia; Destination Wedding; Feeling Minnesota; Little Buddha; Youngblood; Thumbsucker; Generation Um...|Generation Um; Exposed; The Watcher|Watcher; Henry's Crime|Henrys Crime; The Whole Truth|Whole Truth; The Bad Batch|Bad Batch",
  });

  M('carrey', 'Name a movie starring Jim Carrey', {
    10: 'Ace Ventura: Pet Detective|Ace Ventura; The Mask|Mask; Dumb and Dumber|Dumb & Dumber; Liar Liar',
    30: 'The Truman Show|Truman Show; Bruce Almighty; How the Grinch Stole Christmas|The Grinch|Grinch; Sonic the Hedgehog|Sonic; Eternal Sunshine of the Spotless Mind|Eternal Sunshine; Ace Ventura: When Nature Calls|When Nature Calls|Ace Ventura 2',
    60: "Yes Man; The Cable Guy|Cable Guy; Me, Myself & Irene|Me Myself and Irene; Batman Forever; Dumb and Dumber To|Dumb and Dumber 2; Sonic the Hedgehog 2|Sonic 2; Sonic the Hedgehog 3|Sonic 3; Man on the Moon; Fun with Dick and Jane; Lemony Snicket's A Series of Unfortunate Events|A Series of Unfortunate Events|Series of Unfortunate Events; A Christmas Carol|Christmas Carol; Horton Hears a Who!|Horton Hears a Who; Mr. Popper's Penguins|Mr Poppers Penguins",
    85: 'The Number 23|Number 23; The Majestic|Majestic; I Love You Phillip Morris; Kick-Ass 2|Kick Ass 2; The Incredible Burt Wonderstone|Burt Wonderstone; Earth Girls Are Easy; Once Bitten; Peggy Sue Got Married',
    100: 'Dark Crimes; The Bad Batch|Bad Batch; Simon Birch; Finders Keepers; Copper Mountain; The Dead Pool|Dead Pool',
  });

  M('rock', 'Name a movie starring Dwayne "The Rock" Johnson', {
    10: 'Moana; Jumanji: Welcome to the Jungle|Jumanji|Welcome to the Jungle; Fast Five|Fast 5',
    30: 'Jumanji: The Next Level|The Next Level; San Andreas; Rampage; Skyscraper; Black Adam; Central Intelligence; Hobbs & Shaw|Hobbs and Shaw|Fast & Furious Presents: Hobbs & Shaw; Furious 7|Fast and Furious 7; The Scorpion King|Scorpion King; Moana 2; The Smashing Machine|Smashing Machine',
    60: 'Fast & Furious 6|Fast and Furious 6|Furious 6; The Fate of the Furious|Fate of the Furious|Fast 8|F8; Jungle Cruise; Red Notice; Baywatch; The Game Plan|Game Plan; Tooth Fairy; Walking Tall; Pain & Gain|Pain and Gain; The Mummy Returns|Mummy Returns; Red One; Hercules; G.I. Joe: Retaliation|GI Joe Retaliation; Journey 2: The Mysterious Island|Journey 2',
    85: 'The Rundown|Rundown; Gridiron Gang; Race to Witch Mountain; Faster; Snitch; The Other Guys|Other Guys; Get Smart; Be Cool; Doom; DC League of Super-Pets|DC League of Super Pets|Super Pets; Fighting with My Family; Planet 51',
    100: 'Southland Tales; Empire State; Reno 911!: Miami|Reno 911 Miami; You Again; Why Did I Get Married Too?|Why Did I Get Married Too',
  });

  M('deniro', 'Name a movie starring Robert De Niro', {
    10: 'Taxi Driver; Goodfellas; The Godfather Part II|Godfather Part 2|The Godfather 2|Godfather 2; Raging Bull',
    30: 'Heat; Casino; Meet the Parents; The Irishman; Cape Fear; The Deer Hunter|Deer Hunter; The Intern|Intern; Joker; Killers of the Flower Moon; A Bronx Tale|Bronx Tale; The Untouchables|Untouchables',
    60: "Meet the Fockers; Little Fockers; Analyze This; Silver Linings Playbook; Mean Streets; The King of Comedy|King of Comedy; Once Upon a Time in America; Midnight Run; Ronin; Jackie Brown; Dirty Grandpa; Awakenings; The Score|Score; Limitless; Sleepers; Men of Honor; Righteous Kill; The Family|Family",
    85: "This Boy's Life|This Boys Life; Brazil; The Mission|Mission; Angel Heart; Backdraft; Cop Land|Copland; Wag the Dog; Analyze That; Stardust; American Hustle; Joy; The Big Wedding|Big Wedding; Last Vegas; Grudge Match; Amsterdam; About My Father; The Alto Knights|Alto Knights; 15 Minutes; Hide and Seek; The War with Grandpa|War with Grandpa; Shark Tale; The Adventures of Rocky and Bullwinkle|Rocky and Bullwinkle",
    100: "Bang the Drum Slowly; New York, New York|New York New York; 1900|Novecento; Falling in Love; Jacknife; Stanley & Iris|Stanley and Iris; Night and the City; Mad Dog and Glory; The Fan|Fan; Flawless; Showtime; City by the Sea; Godsend; Everybody's Fine|Everybodys Fine; Stone; Machete; Being Flynn; The Comedian|Comedian; Greetings; Hi, Mom!|Hi Mom; True Confessions; The Last Tycoon|Last Tycoon",
  });

  M('gosling', 'Name a movie starring Ryan Gosling', {
    10: 'La La Land; Barbie; The Notebook|Notebook',
    30: 'Drive; Blade Runner 2049; Crazy, Stupid, Love|Crazy Stupid Love; The Nice Guys|Nice Guys; The Fall Guy|Fall Guy; The Big Short|Big Short; Project Hail Mary',
    60: 'First Man; The Place Beyond the Pines|Place Beyond the Pines; Remember the Titans; The Gray Man|Gray Man; Half Nelson; Blue Valentine; Gangster Squad; The Ides of March|Ides of March',
    85: 'Lars and the Real Girl; Only God Forgives; Fracture; Murder by Numbers; Song to Song',
    100: 'The Believer|Believer; Stay; All Good Things; The United States of Leland|United States of Leland; The Slaughter Rule|Slaughter Rule',
  });

  M('starwars', 'Name a theatrical Star Wars movie', {
    10: 'A New Hope|Star Wars|Episode IV|Episode 4|Star Wars: A New Hope; The Empire Strikes Back|Empire Strikes Back|Episode V|Episode 5; Return of the Jedi|Episode VI|Episode 6',
    30: 'The Phantom Menace|Phantom Menace|Episode I|Episode 1; Revenge of the Sith|Episode III|Episode 3; The Force Awakens|Force Awakens|Episode VII|Episode 7; Rogue One|Rogue One: A Star Wars Story',
    60: 'Attack of the Clones|Episode II|Episode 2; The Last Jedi|Last Jedi|Episode VIII|Episode 8; The Rise of Skywalker|Rise of Skywalker|Episode IX|Episode 9; Solo|Solo: A Star Wars Story',
    85: 'The Mandalorian and Grogu|Mandalorian and Grogu|Mandalorian & Grogu',
    100: 'The Clone Wars|Star Wars: The Clone Wars|Clone Wars',
  });

  M('bond', 'Name a James Bond movie', {
    10: 'Skyfall; Casino Royale; Goldfinger; GoldenEye|Golden Eye',
    30: 'No Time to Die; Spectre; Dr. No|Dr No; Quantum of Solace; Die Another Day; From Russia with Love; The Spy Who Loved Me|Spy Who Loved Me; Live and Let Die; Thunderball',
    60: 'Tomorrow Never Dies; The World Is Not Enough|World Is Not Enough; Moonraker; Diamonds Are Forever; You Only Live Twice; Licence to Kill|License to Kill; A View to a Kill|View to a Kill; Octopussy; The Man with the Golden Gun|Man with the Golden Gun',
    85: "On Her Majesty's Secret Service|On Her Majestys Secret Service; For Your Eyes Only; The Living Daylights|Living Daylights",
    100: 'Never Say Never Again',
  });

  M('potter', 'Name a Harry Potter or Fantastic Beasts movie', {
    10: "Harry Potter and the Sorcerer's Stone|Sorcerers Stone|Sorcerer's Stone|Philosopher's Stone|Philosophers Stone|Harry Potter and the Philosopher's Stone; Harry Potter and the Prisoner of Azkaban|Prisoner of Azkaban; Harry Potter and the Goblet of Fire|Goblet of Fire",
    30: 'Harry Potter and the Chamber of Secrets|Chamber of Secrets; Harry Potter and the Order of the Phoenix|Order of the Phoenix; Harry Potter and the Half-Blood Prince|Half-Blood Prince|Half Blood Prince; Harry Potter and the Deathly Hallows – Part 2|Deathly Hallows Part 2|Deathly Hallows 2; Harry Potter and the Deathly Hallows – Part 1|Deathly Hallows Part 1|Deathly Hallows|Deathly Hallows 1',
    60: 'Fantastic Beasts and Where to Find Them|Fantastic Beasts',
    85: 'Fantastic Beasts: The Crimes of Grindelwald|Crimes of Grindelwald|The Crimes of Grindelwald',
    100: 'Fantastic Beasts: The Secrets of Dumbledore|Secrets of Dumbledore|The Secrets of Dumbledore',
  });

  M('batman', 'Name an actor who has played Batman in a movie (voice roles count)', {
    10: 'Christian Bale; Robert Pattinson; Ben Affleck; Michael Keaton',
    30: 'George Clooney; Val Kilmer',
    60: 'Adam West; Will Arnett; Kevin Conroy',
    100: 'Lewis Wilson; Robert Lowery; Keanu Reeves',
  }, { ln: true });

  M('joker', 'Name an actor who has played the Joker in a movie (voice roles count)', {
    10: 'Heath Ledger; Joaquin Phoenix',
    30: 'Jack Nicholson; Jared Leto',
    60: 'Mark Hamill; Cesar Romero',
    85: 'Barry Keoghan',
    100: 'Zach Galifianakis',
  }, { ln: true });

  M('spidey', 'Name a Spider-Man movie (live-action or animated)', {
    10: 'Spider-Man; Spider-Man: No Way Home|No Way Home; Spider-Man: Into the Spider-Verse|Into the Spider-Verse|Into the Spiderverse; Spider-Man 2',
    30: 'Spider-Man: Homecoming|Homecoming; Spider-Man: Across the Spider-Verse|Across the Spider-Verse|Across the Spiderverse; The Amazing Spider-Man|Amazing Spider-Man; Spider-Man 3; Spider-Man: Far From Home|Far From Home',
    60: 'The Amazing Spider-Man 2|Amazing Spider-Man 2; Spider-Man: Brand New Day|Brand New Day',
    100: 'Spider-Man: Beyond the Spider-Verse|Beyond the Spider-Verse|Beyond the Spiderverse',
  });

  M('lotr', 'Name a member of the Fellowship of the Ring', {
    10: 'Frodo Baggins|Frodo; Gandalf|Gandalf the Grey; Aragorn|Strider; Legolas',
    30: 'Samwise Gamgee|Sam|Samwise; Gimli; Boromir',
    60: 'Meriadoc Brandybuck|Merry|Meriadoc; Peregrin Took|Pippin|Peregrin',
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

  M('jurassic', 'Name a movie in the Jurassic Park / Jurassic World series', {
    10: 'Jurassic Park; Jurassic World',
    30: 'The Lost World: Jurassic Park|The Lost World|Lost World|Jurassic Park 2; Jurassic Park III|Jurassic Park 3',
    60: 'Jurassic World: Fallen Kingdom|Fallen Kingdom; Jurassic World Dominion|Dominion|Jurassic World: Dominion; Jurassic World Rebirth|Rebirth|Jurassic World: Rebirth',
  });

  M('rocky', 'Name a movie in the Rocky / Creed series', {
    10: 'Rocky; Creed; Rocky IV|Rocky 4',
    30: 'Rocky II|Rocky 2; Rocky III|Rocky 3; Creed II|Creed 2; Creed III|Creed 3',
    60: 'Rocky Balboa|Rocky 6|Rocky VI',
    85: 'Rocky V|Rocky 5',
  });

  M('twobil', 'Name a movie that grossed at least $2 billion worldwide', {
    10: 'Avatar; Avengers: Endgame|Endgame',
    30: 'Titanic; Avatar: The Way of Water|Avatar 2|The Way of Water',
    60: 'Star Wars: The Force Awakens|The Force Awakens|Force Awakens; Avengers: Infinity War|Infinity War',
    100: 'Ne Zha 2|Nezha 2',
  });

  M('wes', 'Name a movie directed by Wes Anderson', {
    10: 'The Grand Budapest Hotel|Grand Budapest Hotel; Fantastic Mr. Fox|Fantastic Mr Fox',
    30: 'The Royal Tenenbaums|Royal Tenenbaums; Moonrise Kingdom; Isle of Dogs; Rushmore',
    60: 'The French Dispatch|French Dispatch; Asteroid City; The Life Aquatic with Steve Zissou|The Life Aquatic|Life Aquatic; The Darjeeling Limited|Darjeeling Limited',
    85: 'Bottle Rocket; The Phoenician Scheme|Phoenician Scheme',
  });

  M('coen', 'Name a movie directed by the Coen brothers', {
    10: 'The Big Lebowski|Big Lebowski; Fargo; No Country for Old Men',
    30: 'O Brother, Where Art Thou?|O Brother Where Art Thou; True Grit; Raising Arizona; Burn After Reading',
    60: "Inside Llewyn Davis; Miller's Crossing|Millers Crossing; Barton Fink; A Serious Man|Serious Man; Hail, Caesar!|Hail Caesar; Blood Simple; The Ballad of Buster Scruggs|Ballad of Buster Scruggs",
    85: "The Man Who Wasn't There|The Man Who Wasnt There; The Hudsucker Proxy|Hudsucker Proxy; Intolerable Cruelty; The Ladykillers|Ladykillers",
  });

  M('ridley', 'Name a movie directed by Ridley Scott', {
    10: 'Gladiator; Alien; The Martian|Martian',
    30: 'Blade Runner; Black Hawk Down; Gladiator II|Gladiator 2; Prometheus; American Gangster; Napoleon',
    60: 'Thelma & Louise|Thelma and Louise; Hannibal; Kingdom of Heaven; House of Gucci; Alien: Covenant|Covenant; Robin Hood; Exodus: Gods and Kings|Exodus; The Last Duel|Last Duel',
    85: 'Body of Lies; Matchstick Men; G.I. Jane|GI Jane; Legend; The Counselor|Counselor; All the Money in the World; A Good Year|Good Year; Black Rain',
    100: 'The Duellists|Duellists; Someone to Watch Over Me; White Squall; 1492: Conquest of Paradise|1492',
  });

  M('alienpred', 'Name a movie in the Alien or Predator franchises', {
    10: 'Alien; Aliens; Predator',
    30: 'Alien: Romulus|Romulus; Prey; Prometheus; Alien vs. Predator|Alien vs Predator|AVP',
    60: 'Alien 3; Alien: Covenant|Covenant; Predator 2; Predators; Predator: Badlands|Badlands',
    85: 'Alien Resurrection|Alien: Resurrection; The Predator (2018)|Predator 2018|The Predator 2018; Aliens vs. Predator: Requiem|AVP Requiem|Aliens vs Predator Requiem|AVPR',
    100: 'Predator: Killer of Killers|Killer of Killers',
  });

  M('samjack', 'Name a movie featuring Samuel L. Jackson (not counting Marvel movies)', {
    10: 'Pulp Fiction; Django Unchained|Django; Snakes on a Plane',
    30: 'Jackie Brown; A Time to Kill|Time to Kill; Die Hard with a Vengeance|Die Hard 3; Coach Carter; The Hateful Eight|Hateful 8; Jurassic Park; Unbreakable; Kingsman: The Secret Service|Kingsman; The Incredibles|Incredibles; Shaft; Star Wars: The Phantom Menace|The Phantom Menace|Phantom Menace; Star Wars: Revenge of the Sith|Revenge of the Sith; Star Wars: Attack of the Clones|Attack of the Clones',
    60: "Glass; The Negotiator|Negotiator; Deep Blue Sea; Goodfellas; Coming to America; Do the Right Thing; The Hitman's Bodyguard|Hitmans Bodyguard; Incredibles 2; Kong: Skull Island|Skull Island; xXx|Triple X; Jumper; The Other Guys|Other Guys; Black Snake Moan; Lakeview Terrace; Kill Bill: Volume 2|Kill Bill Vol 2; Inglourious Basterds|Inglorious Basterds; Jungle Fever; SWAT|S.W.A.T.; Changing Lanes; 1408; Patriot Games; True Romance",
    85: "Eve's Bayou|Eves Bayou; Hard Eight; The Long Kiss Goodnight|Long Kiss Goodnight; Rules of Engagement; Sphere; The Red Violin|Red Violin; Freedomland; Cleaner; Soul Men; The Spirit|Spirit; Big Game; RoboCop; Oldboy; Miss Peregrine's Home for Peculiar Children|Miss Peregrine; The Legend of Tarzan|Legend of Tarzan; Chi-Raq|Chi Raq; The Banker|Banker; Spiral|Spiral: From the Book of Saw; The Protege|The Protégé; Argylle; Turbo; Formula 51|The 51st State; The Man|Man; Basic; Twisted; Resurrecting the Champ; Home of the Brave; Mo' Better Blues|Mo Better Blues; Menace II Society; Juice; Fresh; Losing Isaiah; The Great White Hype|Great White Hype; One Eight Seven|187; School Daze; Sea of Love; The Hitman's Wife's Bodyguard|Hitmans Wifes Bodyguard; The Kitchen|Kitchen; Damaged; The Piano Lesson|Piano Lesson; The Garfield Movie|Garfield Movie",
    100: 'Amos & Andrew|Amos and Andrew; Loaded Weapon 1|National Lampoon\'s Loaded Weapon 1; The Caveman\'s Valentine|The Cavemans Valentine|Cavemans Valentine; Kiss of Death; Trees Lounge; In My Country; Meeting Evil; The Samaritan|Samaritan; Reasonable Doubt; Kite; Cell; Blazing Samurai|Paws of Fury; Barely Lethal; Arena; Mother and Child; Unthinkable',
  });
})(globalThis);
