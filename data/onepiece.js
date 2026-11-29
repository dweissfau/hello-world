// One Piece — anime only, through Egghead and the start of Elbaf.
(function (g) {
  const O = (id, q, t, opt) => g.L('op', 'o-' + id, q, t, opt);

  O('crew', 'Name a member of the Straw Hat Pirates', {
    10: 'Monkey D. Luffy|Luffy; Roronoa Zoro|Zoro|Zolo; Nami; Sanji|Vinsmoke Sanji',
    30: 'Usopp|Sogeking|God Usopp; Tony Tony Chopper|Chopper; Nico Robin|Robin; Franky|Cutty Flam; Brook|Soul King',
    60: 'Jinbe|Jimbei|Jinbei',
    85: 'Nefertari Vivi|Vivi',
    100: 'Karoo|Carue',
  });

  O('logia', 'Name a Logia Devil Fruit user', {
    10: 'Portgas D. Ace|Ace; Crocodile|Sir Crocodile',
    30: 'Smoker; Enel|Eneru; Kuzan|Aokiji; Sakazuki|Akainu; Borsalino|Kizaru; Sabo; Marshall D. Teach|Blackbeard|Teach',
    60: 'Caesar Clown|Caesar; Monet',
    85: 'Caribou; Aramaki|Ryokugyu|Green Bull',
  });

  O('zoan', 'Name a Zoan Devil Fruit user', {
    10: 'Tony Tony Chopper|Chopper; Kaido|Kaidou; Rob Lucci|Lucci; Monkey D. Luffy|Luffy',
    30: 'Marco; Kaku; King|Alber; Queen; Yamato; Kozuki Momonosuke|Momonosuke|Momo',
    60: "Jabra; Sengoku; X Drake|Drake; Jack; Ulti; Pell; Dalton; Kurozumi Orochi|Orochi",
    85: "Page One; Sasaki; Who's Who|Whos Who; Black Maria; Chaka; Miss Merry Christmas|Drophy; Boa Sandersonia|Sandersonia; Boa Marigold|Marigold; Pekoms; Catarina Devon|Devon; Morgans; Onigumo",
    100: 'Lassoo; Pierre; Funkfreed; Bunbuku; Smiley; Minotaurus; Stussy; Holdem; Speed',
  });

  O('paramecia', 'Name a Paramecia Devil Fruit user', {
    10: 'Trafalgar Law|Law|Trafalgar D. Water Law; Buggy; Nico Robin|Robin; Edward Newgate|Whitebeard|Newgate; Donquixote Doflamingo|Doflamingo|Doffy',
    30: 'Brook; Charlotte Linlin|Big Mom|Linlin; Eustass Kid|Kid|Eustass Kidd; Boa Hancock|Hancock; Charlotte Katakuri|Katakuri; Bartholomew Kuma|Kuma; Jewelry Bonney|Bonney',
    60: 'Bon Clay|Mr. 2|Bentham|Bon Kurei; Bartolomeo; Emporio Ivankov|Ivankov|Iva; Perona; Gecko Moria|Moria|Moriah; Magellan; Foxy; Wapol; Alvida; Galdino|Mr. 3; Sugar; Charlotte Cracker|Cracker; Charlotte Pudding|Pudding; Kinemon|Kin\'emon; Basil Hawkins|Hawkins; Capone Bege|Bege; Tama|Otama; Issho|Fujitora; Vegapunk|Dr. Vegapunk',
    85: 'Daz Bones|Mr. 1|Daz Bonez; Mr. 5|Gem; Miss Valentine|Mikita; Miss Doublefinger|Zala|Paula; Vander Decken IX|Vander Decken; Viola|Violet; Senor Pink; Diamante; Pica; Trebol; Baby 5; Kalifa; Blueno; Tsuru; Shiki; Charlotte Smoothie|Smoothie; Charlotte Perospero|Perospero; Charlotte Brulee|Brulee; Kanjuro|Kurozumi Kanjuro; Scratchmen Apoo|Apoo; Van Augur; Shiryu|Shiliew; Jesus Burgess|Burgess; Absalom; Jozu; Leo; Belo Betty',
    100: 'Buffalo; Charlotte Oven|Oven; Shinobu; Kurozumi Semimaru|Semimaru; Kurozumi Higurashi|Higurashi; Doc Q; Blamenco; Mansherry; Giolla|Jora; Machvise; Gladius; Morley; Kelly Funk; Charlotte Daifuku|Daifuku; Charlotte Mont-d\'Or|Mont-d\'Or|Mont dOr; Charlotte Galette|Galette; Hina; Jango',
  });

  O('admiral', 'Name a Marine admiral or fleet admiral (past or present)', {
    10: 'Sakazuki|Akainu; Kuzan|Aokiji; Borsalino|Kizaru',
    30: 'Sengoku; Issho|Fujitora',
    60: 'Aramaki|Ryokugyu|Green Bull',
    85: 'Kong',
    100: 'Zephyr|Z|Black Arm Zephyr',
  });

  O('marine', 'Name a Marine (any rank, past or present)', {
    10: 'Monkey D. Garp|Garp; Smoker; Koby|Coby; Sakazuki|Akainu; Kuzan|Aokiji; Borsalino|Kizaru',
    30: 'Tashigi; Helmeppo; Sengoku; Issho|Fujitora; Aramaki|Ryokugyu|Green Bull',
    60: 'Morgan|Axe-Hand Morgan|Captain Morgan; Hina; Vergo; Tsuru; Sentomaru; X Drake|Drake; Bell-mere|Bellemere|Bell-mère',
    85: 'Momonga; Onigumo; Fullbody; Jango; Nezumi; T-Bone|T Bone; Prince Grus|Grus; Kujaku; Kong; Donquixote Rosinante|Rosinante|Corazon',
    100: 'Doberman; Strawberry; Yamakaji; Bastille; Maynard; Bogard; Hibari; Ripper; Dalmatian; Lacroix; Ronse; John Giant; Comil; Stainless; Shu; Very Good; Sharinguru; Gion|Momousagi; Tokikake|Chaton; Isuka; Jonathan; Zephyr|Z',
  });

  O('warlord', 'Name one of the Seven Warlords of the Sea (current or former)', {
    10: 'Dracule Mihawk|Mihawk; Crocodile|Sir Crocodile; Donquixote Doflamingo|Doflamingo|Doffy; Boa Hancock|Hancock',
    30: 'Bartholomew Kuma|Kuma; Jinbe|Jimbei|Jinbei; Gecko Moria|Moria|Moriah; Trafalgar Law|Law; Marshall D. Teach|Blackbeard|Teach',
    60: 'Buggy',
    85: 'Edward Weevil|Weevil',
  });

  O('yonko', 'Name anyone who has held the title of Emperor of the Sea (Yonko)', {
    10: 'Shanks|Red-Haired Shanks; Kaido|Kaidou; Charlotte Linlin|Big Mom|Linlin; Edward Newgate|Whitebeard|Newgate',
    30: 'Marshall D. Teach|Blackbeard|Teach; Monkey D. Luffy|Luffy',
    60: 'Buggy',
  });

  O('worstgen', 'Name a member of the Worst Generation', {
    10: 'Monkey D. Luffy|Luffy; Roronoa Zoro|Zoro; Trafalgar Law|Law; Eustass Kid|Kid|Eustass Kidd',
    30: 'Killer; Jewelry Bonney|Bonney; Basil Hawkins|Hawkins; X Drake|Drake',
    60: 'Scratchmen Apoo|Apoo; Capone Bege|Bege; Marshall D. Teach|Blackbeard|Teach',
    85: 'Urouge',
  });

  O('wb', 'Name a member of the Whitebeard Pirates (current or former)', {
    10: 'Edward Newgate|Whitebeard|Newgate; Portgas D. Ace|Ace; Marco',
    30: 'Jozu; Vista; Marshall D. Teach|Blackbeard|Teach',
    60: 'Thatch; Izo|Izou; Kozuki Oden|Oden',
    85: 'Haruta; Namur; Atmos; Inuarashi|Dogstorm; Nekomamushi|Cat Viper',
    100: 'Blamenco; Rakuyo; Fossa; Curiel; Kingdew; Blenheim; Speed Jiru; Kozuki Toki|Toki',
  });

  O('roger', 'Name a member of the Roger Pirates', {
    10: 'Gol D. Roger|Roger|Gold Roger; Silvers Rayleigh|Rayleigh; Shanks; Buggy',
    30: 'Kozuki Oden|Oden; Crocus',
    60: 'Scopper Gaban|Gaban; Inuarashi|Dogstorm; Nekomamushi|Cat Viper',
    85: 'Kozuki Toki|Toki; Douglas Bullet|Bullet',
    100: 'Seagull Guns Nozdon|Nozdon; Sunbell; Donquino; Mr. Momora|Momora',
  });

  O('beasts', 'Name a member of the Beasts Pirates', {
    10: 'Kaido|Kaidou; King|Alber; Queen',
    30: 'Jack; Ulti; Page One; X Drake|Drake',
    60: "Black Maria; Sasaki; Who's Who|Whos Who; Scratchmen Apoo|Apoo; Basil Hawkins|Hawkins",
    85: 'Holdem; Speed; Babanuki; Sheepshead; Bao Huang; Hatcha',
    100: 'Dobon; Ginrummy; Solitaire; Daifugo; Hamlet; Briscola; Fuga; Juki; Goki; Kunyun; Jaki; Inbi; Rokki; Nangi; Zanki; Mizerka; Poker',
  });

  O('bigmom', 'Name a member of the Big Mom Pirates or the Charlotte family', {
    10: 'Charlotte Linlin|Big Mom|Linlin; Charlotte Katakuri|Katakuri; Charlotte Pudding|Pudding',
    30: 'Charlotte Cracker|Cracker; Charlotte Smoothie|Smoothie; Charlotte Perospero|Perospero; Charlotte Brulee|Brulee',
    60: 'Charlotte Oven|Oven; Charlotte Daifuku|Daifuku; Pekoms; Tamago|Baron Tamago; Charlotte Chiffon|Chiffon; Charlotte Lola|Lola; Charlotte Flampe|Flampe; Zeus; Prometheus',
    85: "Bobbin; Charlotte Opera|Opera; Charlotte Mont-d'Or|Mont-d'Or|Mont dOr; Charlotte Galette|Galette; Charlotte Amande|Amande; Charlotte Snack|Snack; Charlotte Praline|Praline; Streusen; Napoleon",
    100: 'Charlotte Compote|Compote; Charlotte Anana|Anana; Charlotte Dolce|Dolce; Charlotte Dragee|Dragee; Nitro; Rabiyan; Randolph; Diesel; Kingbaum; Charlotte Bavarois|Bavarois; Charlotte Nusstorte|Nusstorte; Charlotte Moscato|Moscato',
  });

  O('baroque', 'Name a member of Baroque Works (real name or codename)', {
    10: 'Crocodile|Mr. 0|Sir Crocodile; Nico Robin|Robin|Miss All Sunday; Bon Clay|Mr. 2|Bentham|Bon Kurei',
    30: 'Galdino|Mr. 3; Nefertari Vivi|Vivi|Miss Wednesday; Daz Bones|Mr. 1',
    60: 'Miss Goldenweek|Marianne; Mr. 5|Gem; Miss Valentine|Mikita; Miss Doublefinger|Zala|Paula; Mr. 4|Babe; Miss Merry Christmas|Drophy; Igaram|Mr. 8',
    85: 'Miss Monday; Mr. 9; Mr. 13|Unluckies; Miss Friday',
    100: "Mr. 7; Miss Father's Day|Miss Fathers Day; Lassoo; Mr. 11",
  });

  O('cp', 'Name a member of CP9 or CP0 (pets and bosses count)', {
    10: 'Rob Lucci|Lucci; Kaku',
    30: 'Kalifa; Blueno; Jabra; Spandam',
    60: 'Kumadori; Fukurou|Fukuro; Stussy',
    85: 'Nero; Guernica; Funkfreed; Hattori',
    100: 'Spandine; Joseph; Gismonda; Maha; Wanze',
  });

  O('donquixote', 'Name a member of the Donquixote Pirates (current or former)', {
    10: 'Donquixote Doflamingo|Doflamingo|Doffy',
    30: 'Trafalgar Law|Law; Donquixote Rosinante|Rosinante|Corazon; Vergo; Trebol; Diamante; Pica; Sugar; Baby 5',
    60: 'Buffalo; Senor Pink; Gladius; Dellinger; Lao G; Monet; Viola|Violet; Bellamy',
    85: 'Machvise; Giolla|Jora',
  });

  O('blackbeard', 'Name a member of the Blackbeard Pirates', {
    10: 'Marshall D. Teach|Blackbeard|Teach',
    30: 'Jesus Burgess|Burgess; Van Augur; Laffitte|Lafitte; Doc Q; Shiryu|Shiliew',
    60: 'Catarina Devon|Devon; Avalo Pizarro|Pizarro; Vasco Shot; San Juan Wolf; Kuzan|Aokiji',
    100: 'Stronger',
  });

  O('redhair', 'Name a member of the Red Hair Pirates', {
    10: 'Shanks|Red-Haired Shanks; Benn Beckman|Ben Beckman|Beckman; Yasopp',
    30: 'Lucky Roux|Lucky Roo',
    60: 'Rockstar',
    85: 'Limejuice; Bonk Punch; Monster; Building Snake; Hongo; Howling Gab|Gab; Uta',
  });

  O('revo', 'Name a member of the Revolutionary Army', {
    10: 'Monkey D. Dragon|Dragon; Sabo',
    30: 'Emporio Ivankov|Ivankov|Iva; Koala; Bartholomew Kuma|Kuma',
    60: 'Inazuma; Hack; Nico Robin|Robin',
    85: 'Belo Betty|Betty; Morley; Karasu; Lindbergh',
    100: 'Bunny Joe; Terry Gilteo; Ahiru; Gambo; Ushiano',
  });

  O('fishman', 'Name a fish-man or merfolk character', {
    10: 'Arlong; Jinbe|Jimbei|Jinbei; Hatchan|Hachi',
    30: 'Shirahoshi; Hody Jones|Hody; Fisher Tiger; Camie|Keimi',
    60: 'Neptune|King Neptune; Otohime; Vander Decken IX|Vander Decken; Kuroobi; Chew; Tom',
    85: 'Fukaboshi; Dellinger; Madam Shyarly|Shyarly; Wadatsumi; Hyouzou|Hyozo; Aladdin|Aladine; Kokoro; Den',
    100: 'Ryuboshi; Manboshi; Namur; Dosun; Zeo; Daruma; Ikaros Much; Hammond; Macro; Charlotte Praline|Praline; Ishilly',
  });

  O('mink', 'Name a member of the Mink Tribe', {
    10: 'Carrot; Bepo',
    30: 'Pedro; Inuarashi|Dogstorm; Nekomamushi|Cat Viper',
    60: 'Wanda; Pekoms',
    85: 'Shishilian|Sicilian; Tristan',
    100: 'Roddy; Blackback; Milky; Miyagi; Zepo; Concelot; Giovanni; Yomo; Monjii; Bariete',
  });

  O('conq', "Name a character confirmed to use Conqueror's Haki", {
    10: 'Monkey D. Luffy|Luffy; Shanks; Roronoa Zoro|Zoro',
    30: 'Edward Newgate|Whitebeard|Newgate; Gol D. Roger|Roger|Gold Roger; Silvers Rayleigh|Rayleigh; Kaido|Kaidou; Charlotte Linlin|Big Mom|Linlin; Portgas D. Ace|Ace; Boa Hancock|Hancock; Donquixote Doflamingo|Doflamingo|Doffy; Charlotte Katakuri|Katakuri',
    60: 'Eustass Kid|Kid|Eustass Kidd; Yamato; Kozuki Oden|Oden; Sengoku; Monkey D. Garp|Garp',
    85: 'Chinjao|Don Chinjao',
    100: 'Naguri',
  });

  O('sword', 'Name a swordsman or sword-user', {
    10: 'Roronoa Zoro|Zoro; Dracule Mihawk|Mihawk',
    30: 'Brook; Trafalgar Law|Law; Shanks; Tashigi',
    60: "Kuina; Ryuma; Kinemon|Kin'emon; Kozuki Oden|Oden; Silvers Rayleigh|Rayleigh; Vista; Cavendish; Kyros; Issho|Fujitora; Shiryu|Shiliew; Kaku; Killer; King|Alber; Hatchan|Hachi",
    85: 'Koushirou|Koshiro; Rebecca; Hyouzou|Hyozo; Cabaji; Helmeppo; T-Bone|T Bone; Ohm; Diamante; Denjiro; Kawamatsu; Kikunojo|Kiku|Okiku; Ashura Doji|Shutenmaru; Dorry; Brogy|Broggy; Inuarashi|Dogstorm; Charlotte Cracker|Cracker; Kozuki Momonosuke|Momonosuke',
    100: 'Shimotsuki Ushimaru|Ushimaru; Gyukimaru|Onimaru; Kamazo; S-Hawk|S Hawk; Momonga; Onigumo; Charlotte Amande|Amande; Charlotte Smoothie|Smoothie; Shimotsuki Yasuie|Yasuie; Ethanbaron V. Nusjuro|Nusjuro; Kanjuro; Gin',
  });

  O('blades', 'Name a named sword (any owner)', {
    10: 'Wado Ichimonji|Wado',
    30: 'Sandai Kitetsu|Kitetsu III|Third Kitetsu; Enma; Shusui; Yoru',
    60: 'Yubashiri; Shigure; Kikoku; Soul Solid',
    85: 'Ame no Habakiri|Habakiri; Nidai Kitetsu|Kitetsu II; Gryphon; Murakumogiri; Durandal; Raiu; Napoleon; Funkfreed',
    100: 'Shodai Kitetsu|Kitetsu I; Ace; Terry Sword; Kashu; Shodai Onimaru',
  });

  O('island', 'Name an island or location the Straw Hats have visited', {
    10: 'Alabasta|Arabasta; Skypiea; Wano|Wano Country|Wano Kuni; Dressrosa; Water 7|Water Seven; Enies Lobby',
    30: 'Thriller Bark; Sabaody Archipelago|Sabaody; Fish-Man Island|Fishman Island; Punk Hazard; Whole Cake Island; Zou; Egghead|Egghead Island; Loguetown; Drum Island|Drum Kingdom; Little Garden; Baratie; Arlong Park; Elbaf|Elbaph; Onigashima',
    60: 'Whiskey Peak|Whisky Peak; Jaya; Syrup Village; Orange Town; Shells Town; Reverse Mountain; Cocoyasi Village|Cocoyashi Village; Foosha Village|Windmill Village; Marineford; Impel Down; Amazon Lily',
    85: 'Long Ring Long Land; G-8|Navarone; Mock Town; Green Bit; Cacao Island|Cacao; Kuraigana; Weatheria; Rusukaina; Kamabakka Kingdom|Kamabakka|Momoiro Island; Dawn Island|Goa Kingdom; Twin Cape|Twin Capes; Upper Yard; Kuri; Flower Capital; Udon',
    100: 'Warship Island; Torino Kingdom|Torino; Karakuri Island; Tequila Wolf; Boin Archipelago; Namakura Island; Ruluka Island|Ruluka; Spa Island; Lovely Land; Gecko Islands; Conomi Islands; Cactus Island; Angel Island; Ryugu Palace; Labophase|Fabriophase; Ebisu Town',
  });

  O('scabbards', 'Name one of the Nine Red Scabbards (Akazaya Nine)', {
    10: "Kinemon|Kin'emon",
    30: 'Kanjuro|Kurozumi Kanjuro; Raizo; Kikunojo|Kiku|Okiku; Inuarashi|Dogstorm; Nekomamushi|Cat Viper',
    60: 'Kawamatsu; Denjiro|Kyoshiro; Ashura Doji|Shutenmaru',
  });

  O('giant', 'Name a giant', {
    10: 'Dorry; Brogy|Broggy',
    30: 'Hajrudin; Jaguar D. Saul|Saul; Loki',
    60: 'Oimo; Kashii|Kashi; Oars|Oz; Little Oars Jr.|Oars Jr.|Little Oz Jr.; San Juan Wolf',
    85: 'Jarul; John Giant; Road; Gerd; Morley',
    100: 'Jorul; Lacroix; Ronse; Stansen; Goldberg; Raideen; Blyue',
  });

  O('nobles', "Name one of the Five Elders, a Celestial Dragon, or a God's Knight", {
    10: 'Donquixote Doflamingo|Doflamingo|Doffy',
    30: 'Saint Charlos|Charlos|Charloss; Jaygarcia Saturn|Saturn|Saint Saturn; Figarland Garling|Garling; Imu|Im',
    60: 'Shalria|Shalulia; Rosward|Roswald; Donquixote Mjosgard|Mjosgard|Myosgard; Donquixote Homing|Homing; Donquixote Rosinante|Rosinante|Corazon; Marcus Mars|Mars; Topman Warcury|Warcury; Ethanbaron V. Nusjuro|Nusjuro; Shepherd Ju Peter|Ju Peter; Figarland Shamrock|Shamrock',
    85: 'Gunko',
    100: 'Jalmack',
  });

  O('royal', 'Name a king, queen, prince, princess or other ruler', {
    10: 'Nefertari Vivi|Vivi',
    30: 'Nefertari Cobra|Cobra; Wapol; Rebecca; Shirahoshi; Kozuki Momonosuke|Momonosuke; Kozuki Oden|Oden; Kurozumi Orochi|Orochi; Boa Hancock|Hancock; Donquixote Doflamingo|Doflamingo|Doffy',
    60: 'Riku Doldo III|Riku|King Riku; Dalton; Neptune|King Neptune; Otohime; Kozuki Hiyori|Hiyori|Komurasaki; Sanji|Vinsmoke Sanji; Vinsmoke Judge|Judge; Vinsmoke Reiju|Reiju; Viola|Violet; Loki',
    85: 'Elizabello II|Elizabello; Sterry|Stelly; Kozuki Sukiyaki|Sukiyaki; Fukaboshi; Vinsmoke Ichiji|Ichiji; Vinsmoke Niji|Niji; Vinsmoke Yonji|Yonji; Charlotte Linlin|Big Mom|Linlin; Harald',
    100: 'Scarlett; Nefertari Titi|Titi; Seki; Thalassa Lucas; Ham Burger; Beer VI; Mororon; Ryuboshi; Manboshi; Mansherry; Gancho',
  });

  O('impel', 'Name an Impel Down guard, staff member or prisoner', {
    10: 'Magellan',
    30: 'Hannyabal; Shiryu|Shiliew; Emporio Ivankov|Ivankov|Iva; Bon Clay|Mr. 2|Bentham; Crocodile|Sir Crocodile; Jinbe|Jimbei|Jinbei; Portgas D. Ace|Ace; Buggy',
    60: 'Sadi|Sadi-chan; Galdino|Mr. 3; Daz Bones|Mr. 1; Inazuma; Donquixote Doflamingo|Doflamingo|Doffy',
    85: 'Saldeath; Domino; Minotaurus; Catarina Devon|Devon; Avalo Pizarro|Pizarro; Vasco Shot; San Juan Wolf; Shiki',
    100: 'Minorhinoceros; Minokoala; Minozebra; Minochihuahua; Sphinx; Basilisk; Byrnndi World|World; Olive',
  });

  O('fruit', 'Name a Devil Fruit by its name (Japanese or English)', {
    10: 'Gomu Gomu|Gum-Gum|Gum Gum; Mera Mera|Flame-Flame|Flame Flame|Flare-Flare; Ope Ope|Op-Op|Op Op',
    30: 'Bara Bara|Chop-Chop|Chop Chop; Hana Hana|Flower-Flower|Flower Flower; Yomi Yomi|Revive-Revive|Revive Revive; Hito Hito|Human-Human|Human Human; Gura Gura|Tremor-Tremor|Quake-Quake|Tremor Tremor; Yami Yami|Dark-Dark|Dark Dark',
    60: 'Suna Suna|Sand-Sand|Sand Sand; Moku Moku|Smoke-Smoke|Smoke Smoke; Goro Goro|Rumble-Rumble|Rumble Rumble; Hie Hie|Ice-Ice|Chilly-Chilly|Ice Ice; Pika Pika|Glint-Glint|Light-Light; Magu Magu|Magma-Magma|Mag-Mag; Ito Ito|String-String|String String; Mochi Mochi; Soru Soru|Soul-Soul|Soul Soul; Nikyu Nikyu|Paw-Paw|Paw Paw; Mero Mero|Love-Love|Love Love; Kage Kage|Shadow-Shadow|Shadow Shadow; Bari Bari|Barrier-Barrier|Barrier Barrier; Uo Uo|Fish-Fish|Fish Fish; Tori Tori|Bird-Bird|Bird Bird',
    85: 'Sube Sube|Slip-Slip|Smooth-Smooth; Bomu Bomu|Bomb-Bomb|Bomb Bomb; Doru Doru|Wax-Wax|Wax Wax; Mane Mane|Clone-Clone|Clone Clone; Supa Supa|Dice-Dice|Dice Dice; Noro Noro|Slow-Slow|Slow Slow; Doa Doa|Door-Door|Door Door; Awa Awa|Bubble-Bubble|Bubble Bubble; Horo Horo|Hollow-Hollow|Hollow Hollow; Suke Suke|Clear-Clear|Clear Clear; Doku Doku|Venom-Venom|Venom Venom; Horu Horu|Horm-Horm; Choki Choki|Snip-Snip|Snip Snip; Gasu Gasu|Gas-Gas|Gas Gas; Yuki Yuki|Snow-Snow|Snow Snow; Hobi Hobi|Hobby-Hobby|Hobby Hobby; Nagi Nagi|Calm-Calm|Calm Calm; Jiki Jiki|Magnet-Magnet|Magnet Magnet; Toki Toki|Time-Time|Time Time; Zushi Zushi|Press-Press; Inu Inu|Dog-Dog|Dog Dog; Neko Neko|Cat-Cat|Cat Cat; Ushi Ushi|Ox-Ox|Cow-Cow; Zou Zou|Elephant-Elephant|Zo Zo; Ryu Ryu|Dragon-Dragon|Dragon Dragon; Hebi Hebi|Snake-Snake|Snake Snake; Baku Baku|Munch-Munch|Munch Munch; Wara Wara|Straw-Straw|Straw Straw; Oto Oto|Tone-Tone|Sound-Sound; Shiro Shiro|Castle-Castle|Castle Castle; Toshi Toshi|Age-Age|Age Age; Bisu Bisu|Biscuit-Biscuit|Bis-Bis; Pero Pero|Lick-Lick|Lick Lick; Mira Mira|Mirror-Mirror|Mirror Mirror; Memo Memo|Memory-Memory; Nomi Nomi|Brain-Brain|Brain Brain; Mori Mori|Woods-Woods|Forest-Forest; Kibi Kibi|Millet-Millet; Kumo Kumo|Spider-Spider|Spider Spider',
    100: 'Kilo Kilo|Kilo-Kilo; Toge Toge|Spike-Spike|Spike Spike; Ori Ori|Cage-Cage|Bind-Bind; Bane Bane|Boing-Boing|Spring-Spring; Shari Shari|Wheel-Wheel; Sabi Sabi|Rust-Rust|Rust Rust; Beri Beri|Berry-Berry; Ton Ton|Ton-Ton; Mogu Mogu|Mole-Mole|Mole Mole; Fude Fude|Brush-Brush; Maki Maki|Scroll-Scroll; Juku Juku|Ripe-Ripe; Oshi Oshi|Push-Push; Giro Giro|Glare-Glare; Ishi Ishi|Stone-Stone|Stone Stone; Beta Beta|Stick-Stick|Stick Stick; Hira Hira|Flag-Flag|Ripple-Ripple; Buki Buki|Arms-Arms|Arms Arms; Guru Guru|Spin-Spin|Spin Spin; Sui Sui|Swim-Swim|Swim Swim; Ato Ato|Art-Art; Nui Nui|Stitch-Stitch; Pamu Pamu|Pop-Pop; Tama Tama|Egg-Egg|Egg Egg; Mato Mato|Mark-Mark; Shibo Shibo|Wring-Wring; Kuku Kuku|Cook-Cook; Netsu Netsu|Heat-Heat; Wapu Wapu|Warp-Warp; Riki Riki|Strong-Strong; Shiku Shiku|Sick-Sick; Kame Kame|Turtle-Turtle; Sara Sara|Salamander',
  }, { fruit: true });

  O('fleet', 'Name a member of the Straw Hat Grand Fleet', {
    10: 'Cavendish; Bartolomeo',
    30: 'Sai',
    60: 'Ideo; Leo; Hajrudin; Orlumbus',
    85: 'Boo; Chinjao|Don Chinjao; Blue Gilly; Suleiman; Gambia; Baby 5',
    100: 'Abdullah; Jeet; Kelly Funk; Bobby Funk; Farul; Stansen; Road; Gerd; Goldberg; Bian; Cub; Kabu; Rampo',
  });

  O('eastblue', 'Name an East Blue saga villain (captains and their crews)', {
    10: 'Buggy; Arlong; Kuro|Captain Kuro|Klahadore; Don Krieg|Krieg',
    30: 'Morgan|Axe-Hand Morgan|Captain Morgan; Alvida; Jango; Gin; Hatchan|Hachi',
    60: 'Mohji; Cabaji; Pearl; Kuroobi; Chew; Helmeppo; Higuma',
    85: 'Sham; Buchi; Richie; Nezumi',
    100: 'Lord of the Coast; Pisaro; Kaneshiro; Take; Daddy Masterson; Eric; Nelson Royale',
  });

  O('skypiea', 'Name a character from the Skypiea saga (Jaya and the flashback count)', {
    10: 'Enel|Eneru',
    30: 'Wyper|Wiper; Gan Fall|Ganfor; Conis; Mont Blanc Noland|Noland|Norland; Kalgara|Calgara; Bellamy; Mont Blanc Cricket|Cricket|Montblanc Cricket',
    60: 'Pagaya; Aisa; Ohm; Satori; Gedatsu; Shura; Pierre; Masira; Shoujou|Shojo',
    85: 'Kamakiri; Braham; Laki|Raki; Nola; Yama; Sarquiss; Mousse',
    100: 'Genbo; Su|Suu; McKinley; Amazon; Holy; Fuza; Seto; Hotori; Kotori',
  });

  O('water7', 'Name a character introduced in the Water 7 or Enies Lobby arcs', {
    10: 'Franky|Cutty Flam; Rob Lucci|Lucci; Iceburg|Iceberg',
    30: 'Kaku; Kalifa; Paulie|Pauly; Spandam; Blueno; Tom; Kokoro',
    60: 'Jabra; Kumadori; Fukurou|Fukuro; Chimney; Lulu|Peepley Lulu; Tilestone; Zambai',
    85: 'Oimo; Kashii|Kashi; Yokozuna; T-Bone|T Bone; Wanze; Nero; Mozu; Kiwi; Gonbe; Hattori; Funkfreed',
    100: 'Sodom; Gomorrah; Baskerville; Michael; Hoichael; Spandine; Jerry',
  });

  O('billion', 'Name a character with a bounty of at least 1 billion berries', {
    10: 'Monkey D. Luffy|Luffy; Kaido|Kaidou; Charlotte Linlin|Big Mom|Linlin; Shanks; Marshall D. Teach|Blackbeard|Teach',
    30: 'Edward Newgate|Whitebeard|Newgate; Gol D. Roger|Roger|Gold Roger; Trafalgar Law|Law; Eustass Kid|Kid|Eustass Kidd; Buggy; Dracule Mihawk|Mihawk; Crocodile|Sir Crocodile; Roronoa Zoro|Zoro; Sanji|Vinsmoke Sanji; Jinbe|Jimbei|Jinbei; Charlotte Katakuri|Katakuri',
    60: 'King|Alber; Queen; Jack; Marco; Charlotte Smoothie|Smoothie; Charlotte Cracker|Cracker; Benn Beckman|Ben Beckman|Beckman; Yasopp; Boa Hancock|Hancock; Rocks D. Xebec|Xebec|Rocks',
    85: 'Lucky Roux|Lucky Roo; Limejuice; Loki',
  });

  O('pets', 'Name an animal companion, pet or named creature', {
    10: 'Karoo|Carue; Laboon',
    30: 'Surume|Kraken; Momoo|Mohmoo; Richie|Richie the Lion',
    60: 'Chouchou|Shushu; Hattori; Zeus; Megalo; Salome; Komachiyo; Smiley',
    85: 'Pierre; Lassoo; Funkfreed; Yokozuna; Nola; Hihimaru; Onimaru|Gyukimaru; Kumacy|Kumashi; Eyelashes|Matsuge; Kung-Fu Dugong|Kung Fu Dugongs|Dugong; Bananagator|Bananawani',
    100: 'Hiking Bear; Farul; Stronger; Gonbe; Su|Suu; Hasami; Robson; Lord of the Coast; Fuza; Holy; Bakkun; Scotch; Island Whale|Zunesha|Zunisha',
  });

  O('heartkid', 'Name a member of the Heart Pirates or the Kid Pirates', {
    10: 'Trafalgar Law|Law; Eustass Kid|Kid|Eustass Kidd; Bepo; Killer',
    30: 'Penguin; Shachi',
    60: 'Jean Bart; Heat; Wire',
    85: 'Ikkaku',
    100: 'Uni; Clione; Hakugan; House; Quincy; Bubblegum',
  });

  O('films', 'Name a One Piece movie', {
    10: 'One Piece Film: Red|Film Red|Red; One Piece: Stampede|Stampede; One Piece Film: Strong World|Strong World; One Piece Film: Z|Film Z|Z; One Piece Film: Gold|Film Gold|Gold',
    60: 'Dead End Adventure|Dead End; Baron Omatsuri and the Secret Island|Baron Omatsuri|Omatsuri; Episode of Alabasta|The Desert Princess and the Pirates|Desert Princess and the Pirates',
    85: "Clockwork Island Adventure|Clockwork Island; Chopper's Kingdom on the Island of Strange Animals|Choppers Kingdom; The Cursed Holy Sword|Cursed Holy Sword; Giant Mechanical Soldier of Karakuri Castle|Karakuri Castle|Mecha Soldier; Episode of Chopper Plus|Episode of Chopper|Bloom in Winter Miracle Sakura",
    100: 'One Piece: The Movie|The Movie|The Great Gold Pirate; Straw Hat Chase|3D Straw Hat Chase|Mugiwara Chase',
  });

  O('arcs', 'Name a One Piece story arc (anime filler arcs count)', {
    10: 'Wano|Wano Country|Land of Wano; Alabasta|Arabasta; Marineford|Paramount War|Summit War; Dressrosa; Enies Lobby',
    30: 'Whole Cake Island; Skypiea|Sky Island; Water 7|Water Seven; Thriller Bark; Arlong Park; Sabaody Archipelago|Sabaody; Impel Down; Fish-Man Island|Fishman Island; Punk Hazard; Egghead|Egghead Island; Elbaf|Elbaph',
    60: 'Zou; Baratie; Syrup Village; Romance Dawn; Loguetown; Little Garden; Drum Island|Drum Kingdom; Jaya; Long Ring Long Land|Davy Back Fight; Amazon Lily; Reverie|Levely; G-8|G8|Navarone',
    85: "Orange Town; Whiskey Peak|Whisky Peak; Reverse Mountain; Post-War; Return to Sabaody; Warship Island; Ocean's Dream|Oceans Dream; Ice Hunter; Z's Ambition|Zs Ambition; Silver Mine",
    100: "Post-Enies Lobby; Foxy's Return|Foxys Return; Spa Island; Caesar Retrieval; Marine Rookie; Cidre Guild; Uta's Past|Utas Past; Little East Blue; Ruluka Island|Rainbow Mist; Goat Island; Post-Alabasta",
  });

  O('egghead', 'Name a character who appears in the Egghead arc', {
    10: 'Vegapunk|Dr. Vegapunk|Stella; Jewelry Bonney|Bonney; Bartholomew Kuma|Kuma; Borsalino|Kizaru',
    30: 'Shaka; Lilith; Atlas; York; Stussy; Jaygarcia Saturn|Saturn|Saint Saturn; Sentomaru; Rob Lucci|Lucci',
    60: 'Edison; Pythagoras; Kaku; S-Snake|S Snake; S-Hawk|S Hawk; S-Bear|S Bear; S-Shark|S Shark; Dorry; Brogy|Broggy',
    85: 'Caribou; Marcus Mars|Mars; Topman Warcury|Warcury; Ethanbaron V. Nusjuro|Nusjuro; Shepherd Ju Peter|Ju Peter',
    100: 'Bluegrass; Doll; Pomsky; Hibari; Kujaku',
  });

  O('beaten', 'Name a villain Luffy has beaten in a fight', {
    10: 'Arlong; Crocodile|Sir Crocodile; Enel|Eneru; Rob Lucci|Lucci; Donquixote Doflamingo|Doflamingo|Doffy; Kaido|Kaidou; Charlotte Katakuri|Katakuri; Buggy',
    30: 'Kuro|Captain Kuro|Klahadore; Don Krieg|Krieg; Morgan|Axe-Hand Morgan|Captain Morgan; Gecko Moria|Moria|Moriah; Hody Jones|Hody',
    60: 'Foxy; Blueno; Caesar Clown|Caesar; Charlotte Cracker|Cracker; Wapol; Bellamy; Alvida',
    85: 'Chinjao|Don Chinjao; Higuma; Hyouzou|Hyozo',
  });

  O('wano', 'Name a character from the Wano arc who is from Wano', {
    10: "Kozuki Oden|Oden; Kozuki Momonosuke|Momonosuke|Momo; Yamato; Kinemon|Kin'emon",
    30: 'Tama|Otama; Kozuki Hiyori|Hiyori|Komurasaki; Kurozumi Orochi|Orochi; Kanjuro|Kurozumi Kanjuro; Raizo; Kikunojo|Kiku|Okiku; Denjiro|Kyoshiro',
    60: 'Kawamatsu; Ashura Doji|Shutenmaru; Shimotsuki Yasuie|Yasuie|Tonoyasu; Toko|Otoko; Kozuki Toki|Toki; Hyogoro|Hyougoro; Shinobu; Kozuki Sukiyaki|Sukiyaki|Tenguyama Hitetsu|Hitetsu; Izo|Izou',
    85: 'Tsuru|Otsuru; Fukurokuju; Kamazo; Urashima; Gyukimaru|Onimaru; Kurozumi Higurashi|Higurashi; Kurozumi Semimaru|Semimaru; Daikoku; Hotei; Shimotsuki Ushimaru|Ushimaru',
    100: 'Omasa; Tsunagoro; Yatappe; Cho; Kisegawa; Minatomo; Hanzo; Bingo; Bongo; Bungo; Komachiyo; Hihimaru',
  });
  // Broad prompts built by pooling the lists above. An answer keeps the
  // lowest point value it has anywhere, since that is where it is best known.
  function pool(id, q, ids, keep) {
    const best = new Map(); // display name -> { pts, aliases }
    g.TRIVIA.filter((p) => ids.includes(p.id.slice(2)) && p.cat === 'op').forEach((p) => {
      for (const k of Object.keys(p.a)) p.a[k].forEach((raw) => {
        const al = raw.split('|');
        const e = best.get(al[0]) || { pts: 999, al: new Set() };
        e.pts = Math.min(e.pts, Number(k));
        al.forEach((x) => e.al.add(x));
        best.set(al[0], e);
      });
    });
    const t = {};
    best.forEach((e, name) => { (t[e.pts] = t[e.pts] || []).push([name].concat([...e.al].filter((x) => x !== name)).join('|')); });
    g.TRIVIA.push({ cat: 'op', id: 'o-' + id, q, a: t, keep: !!keep }); // keep = exempt from the size cap
  }
  const CREWS = ['crew', 'wb', 'roger', 'beasts', 'bigmom', 'baroque', 'donquixote', 'blackbeard', 'redhair', 'heartkid', 'fleet', 'eastblue', 'worstgen', 'warlord', 'yonko'];
  const PEOPLE = CREWS.concat(['logia', 'zoan', 'paramecia', 'admiral', 'marine', 'cp', 'revo', 'fishman', 'mink', 'conq', 'sword', 'scabbards', 'giant', 'nobles', 'royal', 'impel', 'skypiea', 'water7', 'billion', 'egghead', 'beaten', 'wano']);
  pool('anychar', 'Name any One Piece character', PEOPLE);
  pool('anyfruituser', 'Name any Devil Fruit user', ['logia', 'zoan', 'paramecia']);
  pool('anypirate', 'Name any pirate', CREWS);
  pool('anygov', 'Name anyone who works for the World Government or the Marines', ['admiral', 'marine', 'cp', 'nobles', 'impel']);
  pool('anyvillain', 'Name a villain Luffy or the Straw Hats have fought', ['beaten', 'eastblue', 'baroque', 'cp', 'donquixote', 'beasts', 'bigmom', 'blackbeard']);
  pool('strong', 'Name a Warlord, Emperor, admiral or member of the Worst Generation', ['warlord', 'yonko', 'admiral', 'worstgen']);
  pool('saga1', 'Name a character from the East Blue, Alabasta or Skypiea sagas', ['eastblue', 'baroque', 'skypiea']);
  pool('newworld', 'Name a character from Dressrosa, Whole Cake Island, Wano or Egghead', ['donquixote', 'fleet', 'bigmom', 'beasts', 'wano', 'egghead', 'scabbards'], true);
  pool('nonhuman', 'Name a fish-man, mink, giant or animal character', ['fishman', 'mink', 'giant', 'pets']);
  pool('place', 'Name a One Piece island, location or story arc', ['island', 'arcs']);

  // Too few possible answers to be fun on their own.
  const DROP = ['o-admiral', 'o-yonko', 'o-scabbards', 'o-warlord', 'o-worstgen', 'o-crew', 'o-blackbeard', 'o-redhair', 'o-logia'];
  for (let i = g.TRIVIA.length - 1; i >= 0; i--) if (DROP.includes(g.TRIVIA[i].id)) g.TRIVIA.splice(i, 1);
})(globalThis);
