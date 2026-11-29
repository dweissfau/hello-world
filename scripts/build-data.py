#!/usr/bin/env python3
"""Rebuilds data/movies-db.js and data/jets-db.js from public datasets.

Usage: python3 scripts/build-data.py <dir with downloaded files>
Needs in that dir:
  wiki.json   github.com/prust/wikipedia-movie-data  (movies.json)
  tmdb.csv    github.com/rashida048/Datasets         (movie_dataset.csv)
  stats.csv   github.com/danielgrijalva/movie-stats  (movies.csv)
  roster_YYYY.csv for 2015..2026  github.com/nflverse/nflverse-data (rosters release)
"""
import ast, collections, csv, json, os, re, sys, unicodedata

src = sys.argv[1]
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')

def norm(s):
    s = unicodedata.normalize('NFD', s)
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn').lower().replace('&', ' and ')
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    s = re.sub(r'^\s*the\s+', '', s)
    return re.sub(r'\s+', '', s)

# ------------------------------------------------------------------ movies
GENRES = ['Action', 'Adventure', 'Comedy', 'Drama', 'Horror', 'Science Fiction', 'Animation', 'War', 'Crime',
          'Romance', 'Musical', 'Western', 'Fantasy', 'Thriller', 'Family', 'Sports', 'Superhero', 'Mystery',
          'Biography', 'Documentary']
LETTER = dict(zip('AVCDHSNWROMEFTYPUIBX', GENRES))
ALIAS = {'Sci-Fi': 'Science Fiction', 'Animated': 'Animation', 'Sport': 'Sports', 'Romantic': 'Romance',
         'Music': 'Musical', 'Biographical': 'Biography', 'Suspense': 'Thriller', 'Historical': 'Drama',
         'History': 'Drama', 'Spy': 'Thriller', 'Slasher': 'Horror', 'Supernatural': 'Horror',
         'Noir': 'Crime', 'Disaster': 'Action', 'Martial Arts': 'Action', 'Teen': 'Comedy', 'Satire': 'Comedy',
         'Political': 'Drama', 'Dance': 'Musical', 'Legal': 'Drama'}

def gmask(names):
    m = 0
    for n in names:
        n = ALIAS.get(n, n)
        if n in GENRES:
            m |= 1 << GENRES.index(n)
    return m

movies = {}  # key -> dict

def find(title, year):
    k = norm(title)
    for dy in (0, -1, 1):
        if (k, year + dy) in movies:
            return movies[(k, year + dy)]
    return None

def add(title, year, votes, mask, cast=(), director=''):
    if not norm(title) or not year:
        return
    m = find(title, year)
    if not m:
        m = movies[(norm(title), year)] = {'t': title, 'y': year, 'v': 0, 'g': 0, 'cast': set(), 'dir': set()}
    m['v'] = max(m['v'], int(votes))
    m['g'] |= mask
    m['cast'] |= {c.strip() for c in list(cast)[:10] if c and c.strip()}
    if director:
        m['dir'].add(director.strip())

for r in csv.DictReader(open(os.path.join(src, 'stats.csv'), encoding='utf-8')):
    try:
        add(r['name'], int(r['year']), float(r['votes'] or 0), gmask([r['genre']]), [r['star']], r['director'])
    except ValueError:
        pass

tmdb_cast = {}
for r in csv.DictReader(open(os.path.join(src, 'tmdb.csv'), encoding='utf-8')):
    y = (r['release_date'] or '')[:4]
    vc = int(float(r['vote_count'] or 0))
    if not y.isdigit() or vc < 20:
        continue
    g = r['genres'].replace('Science Fiction', 'Science_Fiction').replace('TV Movie', '').split()
    # The votes data set starts in 1980, so older films lean on this count alone.
    add(r['title'], int(y), vc * (300 if int(y) < 1980 else 80), gmask([x.replace('_', ' ') for x in g]), (), r['director'])
    find(r['title'], int(y)).setdefault('tc', r['cast'] or '')

for r in json.load(open(os.path.join(src, 'wiki.json'), encoding='utf-8')):
    if r['year'] < 1960:
        continue
    add(r['title'], r['year'], 5000, gmask(r.get('genres', [])), r.get('cast', []))

# Recent releases the datasets miss or have no popularity for.
# title|year|genre letters|votes (thousands)|cast and director names
RECENT = """
Dune|2021|SVD|900|Timothée Chalamet;Zendaya;Rebecca Ferguson;Oscar Isaac;Josh Brolin;Jason Momoa;Denis Villeneuve
Spider-Man: No Way Home|2021|AUS|950|Tom Holland;Zendaya;Benedict Cumberbatch;Willem Dafoe;Tobey Maguire;Andrew Garfield
No Time to Die|2021|AT|480|Daniel Craig;Rami Malek;Ana de Armas
Shang-Chi and the Legend of the Ten Rings|2021|AUF|450|Simu Liu;Awkwafina
Black Widow|2021|AU|450|Scarlett Johansson;Florence Pugh
Eternals|2021|AU|400|Angelina Jolie;Kumail Nanjiani
Free Guy|2021|ACS|450|Ryan Reynolds;Jodie Comer
Encanto|2021|NYM|300|
Luca|2021|NY|220|
The Suicide Squad|2021|AUC|420|Margot Robbie;Idris Elba;John Cena
Don't Look Up|2021|CD|620|Leonardo DiCaprio;Jennifer Lawrence;Meryl Streep;Jonah Hill;Timothée Chalamet
The Matrix Resurrections|2021|AS|300|Keanu Reeves;Carrie-Anne Moss
Godzilla vs. Kong|2021|AS|250|
F9|2021|A|160|Vin Diesel;John Cena
A Quiet Place Part II|2021|HT|300|Emily Blunt
Cruella|2021|CR|280|Emma Stone
Licorice Pizza|2021|CDO|160|Paul Thomas Anderson
House of Gucci|2021|DR|170|Lady Gaga;Adam Driver;Al Pacino;Ridley Scott
The Last Duel|2021|D|200|Matt Damon;Adam Driver;Ben Affleck;Ridley Scott
King Richard|2021|DPB|140|Will Smith
CODA|2021|D|180|
West Side Story|2021|MO|100|Steven Spielberg
Nobody|2021|AT|330|Bob Odenkirk
The Batman|2022|AUR|880|Robert Pattinson;Zoë Kravitz;Paul Dano;Colin Farrell
Top Gun: Maverick|2022|AD|780|Tom Cruise;Miles Teller;Jennifer Connelly
Everything Everywhere All at Once|2022|ASC|600|Michelle Yeoh;Ke Huy Quan;Jamie Lee Curtis
Avatar: The Way of Water|2022|SVA|550|Sam Worthington;Zoe Saldaña;Sigourney Weaver;Kate Winslet;James Cameron
Black Panther: Wakanda Forever|2022|AU|330|Angela Bassett;Letitia Wright
Doctor Strange in the Multiverse of Madness|2022|AUF|520|Benedict Cumberbatch;Elizabeth Olsen
Thor: Love and Thunder|2022|AUC|430|Chris Hemsworth;Natalie Portman;Christian Bale
Elvis|2022|BM|260|Austin Butler;Tom Hanks
Nope|2022|HS|300|Daniel Kaluuya;Keke Palmer;Jordan Peele
The Menu|2022|TH|460|Ralph Fiennes;Anya Taylor-Joy
Glass Onion|2022|CI|500|Daniel Craig;Edward Norton
Bullet Train|2022|AC|470|Brad Pitt
The Whale|2022|D|240|Brendan Fraser
The Banshees of Inisherin|2022|CD|270|Colin Farrell;Brendan Gleeson
Smile|2022|H|200|
Barbarian|2022|H|230|
Black Adam|2022|AU|280|Dwayne Johnson
Jurassic World Dominion|2022|AS|220|Chris Pratt
Minions: The Rise of Gru|2022|NYC|100|Steve Carell
Puss in Boots: The Last Wish|2022|NY|220|Antonio Banderas
Turning Red|2022|NY|170|
The Fabelmans|2022|D|140|Steven Spielberg
Babylon|2022|DC|200|Brad Pitt;Margot Robbie
Prey|2022|AHS|260|
The Northman|2022|AD|280|Alexander Skarsgård
Hustle|2022|DP|170|Adam Sandler
Sonic the Hedgehog 2|2022|AYC|90|Jim Carrey
Scream|2022|H|170|
Oppenheimer|2023|DB|950|Cillian Murphy;Robert Downey Jr.;Emily Blunt;Matt Damon;Florence Pugh;Christopher Nolan
Barbie|2023|CF|650|Margot Robbie;Ryan Gosling;America Ferrera;Will Ferrell
Spider-Man: Across the Spider-Verse|2023|NU|480|
Guardians of the Galaxy Vol. 3|2023|AUS|470|Chris Pratt;Zoe Saldaña;Bradley Cooper;Vin Diesel
John Wick: Chapter 4|2023|AT|430|Keanu Reeves
Killers of the Flower Moon|2023|RD|300|Leonardo DiCaprio;Robert De Niro;Lily Gladstone;Martin Scorsese
The Super Mario Bros. Movie|2023|NY|280|Chris Pratt;Jack Black
Mission: Impossible – Dead Reckoning Part One|2023|AT|300|Tom Cruise
Poor Things|2023|CS|380|Emma Stone;Mark Ruffalo;Willem Dafoe
The Holdovers|2023|CD|240|Paul Giamatti
Past Lives|2023|DO|200|
Anatomy of a Fall|2023|DT|200|
Napoleon|2023|DW|180|Joaquin Phoenix;Ridley Scott
Wonka|2023|MFY|230|Timothée Chalamet
Air|2023|DPB|200|Matt Damon;Ben Affleck;Viola Davis
Creed III|2023|DP|130|Michael B. Jordan
Talk to Me|2023|H|200|
M3GAN|2023|HS|170|
The Marvels|2023|AU|160|Brie Larson
The Flash|2023|AU|240|Ezra Miller;Michael Keaton
Ant-Man and the Wasp: Quantumania|2023|AU|260|Paul Rudd
Fast X|2023|A|130|Vin Diesel;Jason Momoa
Indiana Jones and the Dial of Destiny|2023|AV|220|Harrison Ford
Elemental|2023|NY|120|
The Hunger Games: The Ballad of Songbirds & Snakes|2023|AS|170|
Saltburn|2023|DT|260|Barry Keoghan
The Killer|2023|RT|220|Michael Fassbender;David Fincher
Godzilla Minus One|2023|AS|180|
The Boy and the Heron|2023|NF|130|Hayao Miyazaki
Five Nights at Freddy's|2023|H|130|
Dune: Part Two|2024|SVD|700|Timothée Chalamet;Zendaya;Austin Butler;Florence Pugh;Denis Villeneuve
Deadpool & Wolverine|2024|AUC|550|Ryan Reynolds;Hugh Jackman
Inside Out 2|2024|NY|260|Amy Poehler
Wicked|2024|MF|250|Cynthia Erivo;Ariana Grande
Gladiator II|2024|AD|270|Paul Mescal;Denzel Washington;Pedro Pascal;Ridley Scott
The Substance|2024|HS|380|Demi Moore;Margaret Qualley
Anora|2024|CD|260|Mikey Madison
Challengers|2024|DPO|220|Zendaya
Furiosa: A Mad Max Saga|2024|AS|300|Anya Taylor-Joy;Chris Hemsworth
Civil War|2024|AT|260|Kirsten Dunst
The Fall Guy|2024|AC|250|Ryan Gosling;Emily Blunt
Alien: Romulus|2024|HS|280|
Longlegs|2024|HT|200|Nicolas Cage
Nosferatu|2024|HF|250|Bill Skarsgård;Willem Dafoe
Conclave|2024|DT|250|Ralph Fiennes
The Brutalist|2024|D|130|Adrien Brody
A Complete Unknown|2024|BM|160|Timothée Chalamet
Beetlejuice Beetlejuice|2024|CFH|200|Michael Keaton;Winona Ryder;Tim Burton
Joker: Folie à Deux|2024|RMD|200|Joaquin Phoenix;Lady Gaga
Moana 2|2024|NYM|100|Dwayne Johnson
The Wild Robot|2024|NYS|220|
Twisters|2024|AT|200|Glen Powell
Kingdom of the Planet of the Apes|2024|AS|200|
Godzilla x Kong: The New Empire|2024|AS|130|
Bad Boys: Ride or Die|2024|AC|110|Will Smith;Martin Lawrence
Kung Fu Panda 4|2024|NY|100|Jack Black
Despicable Me 4|2024|NYC|80|Steve Carell
Sonic the Hedgehog 3|2024|AYC|130|Jim Carrey;Keanu Reeves
Mufasa: The Lion King|2024|NYM|80|
Smile 2|2024|H|130|
Terrifier 3|2024|H|90|
A Quiet Place: Day One|2024|HS|150|
Road House|2024|A|170|Jake Gyllenhaal
Hit Man|2024|CR|150|Glen Powell
Venom: The Last Dance|2024|AU|130|Tom Hardy
Sinners|2025|HD|500|Michael B. Jordan;Ryan Coogler
One Battle After Another|2025|ADT|350|Leonardo DiCaprio;Sean Penn;Benicio del Toro;Paul Thomas Anderson
Superman|2025|AU|380|David Corenswet
The Fantastic Four: First Steps|2025|AU|260|Pedro Pascal
Thunderbolts*|2025|AU|280|Florence Pugh
Captain America: Brave New World|2025|AU|170|Anthony Mackie;Harrison Ford
Mission: Impossible – The Final Reckoning|2025|AT|220|Tom Cruise
F1|2025|ADP|330|Brad Pitt
Weapons|2025|H|320|Josh Brolin;Julia Garner
A Minecraft Movie|2025|YC|150|Jack Black;Jason Momoa
Lilo & Stitch|2025|YC|90|
How to Train Your Dragon|2025|YF|130|
Jurassic World Rebirth|2025|AS|150|Scarlett Johansson
KPop Demon Hunters|2025|NM|300|
Zootopia 2|2025|NY|150|
Avatar: Fire and Ash|2025|SVA|250|Sam Worthington;Zoe Saldaña;James Cameron
Wicked: For Good|2025|MF|130|Cynthia Erivo;Ariana Grande
Happy Gilmore 2|2025|CP|130|Adam Sandler
The Naked Gun|2025|C|150|Liam Neeson
Mickey 17|2025|SC|220|Robert Pattinson
28 Years Later|2025|H|220|
Final Destination Bloodlines|2025|H|170|
Ballerina|2025|AT|150|Ana de Armas;Keanu Reeves
Frankenstein|2025|HD|250|Oscar Isaac;Jacob Elordi;Guillermo del Toro
Marty Supreme|2025|DP|200|Timothée Chalamet
The Smashing Machine|2025|DPB|90|Dwayne Johnson
Highest 2 Lowest|2025|RT|80|Denzel Washington;Spike Lee
Tron: Ares|2025|AS|100|Jared Leto
Predator: Badlands|2025|AS|150|
The Running Man|2025|AS|120|Glen Powell
Now You See Me: Now You Don't|2025|RT|90|Jesse Eisenberg
Elio|2025|NY|60|
Karate Kid: Legends|2025|AY|70|Jackie Chan
Bugonia|2025|CS|150|Emma Stone
Hamnet|2025|D|120|Paul Mescal
Project Hail Mary|2026|S|350|Ryan Gosling
The Odyssey|2026|AVD|400|Matt Damon;Tom Holland;Zendaya;Anne Hathaway;Christopher Nolan
Toy Story 5|2026|NY|120|Tom Hanks
The Super Mario Galaxy Movie|2026|NY|150|Chris Pratt;Jack Black
Spider-Man: Brand New Day|2026|AU|300|Tom Holland
Avengers: Doomsday|2026|AU|300|Robert Downey Jr.;Chris Hemsworth
The Mandalorian and Grogu|2026|AS|150|Pedro Pascal
Michael|2026|BM|150|
Supergirl|2026|AU|120|
Hoppers|2026|NY|70|
Scream 7|2026|H|90|
Disclosure Day|2026|ST|150|Emily Blunt;Steven Spielberg
The Devil Wears Prada 2|2026|CD|120|Meryl Streep;Anne Hathaway;Emily Blunt
Dune: Part Three|2026|SVD|250|Timothée Chalamet;Zendaya;Denis Villeneuve
Wuthering Heights|2026|DO|120|Margot Robbie;Jacob Elordi
"""
for line in RECENT.strip().split('\n'):
    t, y, g, v, people = line.split('|')
    add(t, int(y), int(v) * 1000, gmask([LETTER[c] for c in g]), people.split(';'))

# The same film listed with and without its subtitle ("X2" / "X2: X-Men United").
by_year = collections.defaultdict(list)
for k, m in movies.items():
    by_year[m['y']].append(k)
for y, keys in by_year.items():
    full = {k: movies[k] for k in keys if ':' in movies[k]['t']}
    for k, m in full.items():
        short = (norm(m['t'].split(':')[0]), y)
        if short in movies and short != k and len(short[0]) >= 2:
            o = movies.pop(short)
            m['v'] = max(m['v'], o['v']); m['g'] |= o['g']; m['cast'] |= o['cast']; m['dir'] |= o['dir']
            m.setdefault('tc', o.get('tc', ''))
            m['short'] = o['t']

mv = sorted(movies.values(), key=lambda m: (-m['v'], m['t']))
for i, m in enumerate(mv):
    m['i'] = i

def has(m, name):
    return name in m['cast'] or name in m['dir'] or (name in m.get('tc', ''))

# People worth a prompt: enough films, ranked by total popularity.
count = collections.Counter()
weight = collections.Counter()
for m in mv:
    for c in m['cast'] | m['dir']:
        count[c] += 1
        weight[c] += m['v']
actors = [c for c, _ in weight.most_common() if count[c] >= 22 and any(c in m['cast'] for m in mv)][:110]
people = {}
for name in actors:
    idx = [m['i'] for m in mv if has(m, name)]
    if len(idx) >= 22:
        people[name] = idx
directors = {}
dcount = collections.Counter(d for m in mv for d in m['dir'])
for name, n in dcount.most_common():
    if n >= 16 and name not in people:
        directors[name] = [m['i'] for m in mv if name in m['dir']]
for name in ('Steven Spielberg', 'Martin Scorsese', 'Ridley Scott'):
    if name in people:
        directors[name] = [m['i'] for m in mv if name in m['dir']]
        del people[name]
people.pop('Kevin Spacey', None)
directors = dict(sorted(directors.items(), key=lambda kv: -sum(mv[i]['v'] for i in kv[1]))[:17])

with open(os.path.join(out, 'movies-db.js'), 'w', encoding='utf-8') as f:
    f.write('// Generated by scripts/build-data.py. Do not edit by hand.\n')
    f.write('globalThis.MOVIE_DB=' + json.dumps({
        'genres': GENRES,
        'm': [[m['t'], m['y'], max(1, round(m['v'] / 1000)), m['g']] + ([m['short']] if m.get('short') else []) for m in mv],
        'people': people, 'directors': directors,
    }, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('movies', len(mv), 'people', len(people), 'directors', list(directors))

# ------------------------------------------------------------------ jets
GROUP = {'CB': 'DB', 'SS': 'DB', 'FS': 'DB', 'S': 'DB', 'G': 'OL', 'T': 'OL', 'C': 'OL', 'DE': 'DL', 'DT': 'DL',
         'NT': 'DL', 'ILB': 'LB', 'OLB': 'LB', 'MLB': 'LB', 'K': 'ST', 'P': 'ST', 'LS': 'ST', 'FB': 'RB'}
P = {}
for y in range(2015, 2027):
    for x in csv.DictReader(open(os.path.join(src, 'roster_%d.csv' % y), encoding='utf-8')):
        if x['team'] != 'NYJ':
            continue
        p = P.setdefault(x['gsis_id'] or x['full_name'], {'years': set(), 'pos': collections.Counter(), 'nums': set()})
        p['name'] = x['full_name']
        p['years'].add(y)
        p['pos'][GROUP.get(x['position'], x['position'])] += 1
        p['college'] = x['college'] or p.get('college', '')
        if x['jersey_number']:
            p['nums'].add(int(x['jersey_number']))
        dn = x['draft_number']
        ry = int(x['rookie_year']) if (x['rookie_year'] or '').isdigit() else 0
        p['draft'] = (2 if dn.isdigit() and int(dn) <= 32 else 1) if x['draft_club'] == 'NYJ' and ry >= 2015 else 0
        p['undrafted'] = 1 if not dn.isdigit() else 0
rows = [[p['name'], p['pos'].most_common(1)[0][0], sorted(p['years']), sorted(p['nums']), p['college'], p['draft'], p['undrafted']]
        for p in sorted(P.values(), key=lambda p: p['name'])]
with open(os.path.join(out, 'jets-db.js'), 'w', encoding='utf-8') as f:
    f.write('// Generated by scripts/build-data.py from nflverse rosters. Do not edit by hand.\n')
    f.write('// [name, position group, seasons, jersey numbers, college, drafted by Jets (1, or 2 for round one), undrafted]\n')
    f.write('globalThis.JETS_DB=' + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('jets', len(rows))
