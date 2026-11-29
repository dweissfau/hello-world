// New York Knicks, 2022-23 through 2025-26 seasons (season = year it started).
(function (g) {
  const R = g.rows(`
Jalen Brunson|G|2022-2025|1|AS NOVA F40
Julius Randle|B|2022-2023|1|AS UK TA F40
RJ Barrett|W|2022-2023|1|TA INTL F40
Mitchell Robinson=Mitch Robinson|B|2022-2025|1|
Immanuel Quickley=IQ|G|2022-2023|1|UK TA F40
Josh Hart|W|2022-2025|1|NOVA TR
Quentin Grimes|G|2022-2023|2|TA
Obi Toppin|B|2022|2|TA
Isaiah Hartenstein=iHart|B|2022-2023|2|
Miles McBride=Deuce McBride=Deuce|G|2022-2025|2|
Evan Fournier|W|2022-2023|3|TA INTL
Derrick Rose=D-Rose|G|2022|3|
Cam Reddish|W|2022|4|TA
Jericho Sims|B|2022-2024|3|TA
Svi Mykhailiuk=Sviatoslav Mykhailiuk|W|2022|5|TA INTL
Ryan Arcidiacono=Arch|G|2022-2023|4|NOVA TA
DaQuan Jeffries|W|2022-2023|5|
Trevor Keels|G|2022|5|RK
Duane Washington Jr.=Duane Washington|G|2022-2023|5|
Donte DiVincenzo=Big Ragu|G|2023|1|NOVA TA F40
OG Anunoby=O.G. Anunoby|W|2023-2025|1|TR INTL F40
Precious Achiuwa|B|2023-2024|2|TR INTL
Bojan Bogdanovic=Bojan Bogdanović|W|2023|3|TR TA INTL
Alec Burks|G|2023|3|TR
Malachi Flynn|G|2023|5|TR TA
Taj Gibson|B|2023|3|
Jacob Toppin|B|2023-2024|4|UK RK
Charlie Brown Jr.=Charlie Brown|W|2023|5|
Shake Milton|G|2023|4|
Mamadi Diakite|B|2023|5|INTL
Dmytro Skapintsev|B|2023|5|INTL RK
Karl-Anthony Towns=KAT|B|2024-2025|1|AS UK TR F40
Mikal Bridges|W|2024-2025|1|NOVA TR F40
Cameron Payne=Cam Payne|G|2024|3|
Landry Shamet|G|2024-2025|2|
Tyler Kolek|G|2024-2025|3|RK
Pacome Dadiet=Pacôme Dadiet|W|2024-2025|3|RK INTL
Ariel Hukporti|B|2024-2025|3|RK INTL
Kevin McCullar Jr.=Kevin McCullar|W|2024-2025|5|RK
Delon Wright|G|2024|4|TR
P.J. Tucker|B|2024|3|
Matt Ryan|W|2024|5|
MarJon Beauchamp|W|2024|5|
Anton Watson|B|2024|5|
Jordan Clarkson|G|2025|2|
Guerschon Yabusele=The Dancing Bear|B|2025|2|TA INTL
Mohamed Diawara|B|2025|3|RK INTL
Trey Jemison=Trey Jemison III|B|2025|5|
Tosan Evbuomwan|W|2025|5|INTL
Jose Alvarado=José Alvarado=Grand Theft Alvarado|G|2025|2|TR
Jeremy Sochan|B|2025|3|
`);
  const P = (pos) => (r) => r.pos === pos;
  const tag = (t) => (r) => r.tags.has(t);

  g.Tb('knicks', 'k-any', 'Name anyone who played for the Knicks from 2022-23 to 2025-26', R, () => true);
  g.Tb('knicks', 'k-guard', 'Name a Knicks guard from 2022-23 to 2025-26', R, P('G'));
  g.Tb('knicks', 'k-wing', 'Name a Knicks wing (small forward or swingman) from 2022-23 to 2025-26', R, P('W'));
  g.Tb('knicks', 'k-big', 'Name a Knicks big man (power forward or center) from 2022-23 to 2025-26', R, P('B'));
  g.Tb('knicks', 'k-s22', 'Name a player on the 2022-23 Knicks (the first Brunson year)', R, (r) => r.years.has(2022));
  g.Tb('knicks', 'k-s23', 'Name a player on the 2023-24 Knicks (the 50-win Nova Knicks year)', R, (r) => r.years.has(2023));
  g.Tb('knicks', 'k-s24', 'Name a player on the 2024-25 Knicks (the Eastern Conference Finals team)', R, (r) => r.years.has(2024));
  g.Tb('knicks', 'k-s25', 'Name a player on the 2025-26 Knicks, the NBA champions', R, (r) => r.years.has(2025));
  g.Tb('knicks', 'k-thibs', 'Name a player who played for Tom Thibodeau on the Knicks between 2022 and 2025', R, (r) => r.years.has(2022) || r.years.has(2023) || r.years.has(2024));
  g.Tb('knicks', 'k-allstar', 'Name a player who made an All-Star team as a Knick from 2023 to 2026', R, tag('AS'));
  g.Tb('knicks', 'k-nova', 'Name a Villanova product who played for the Knicks from 2022-23 to 2025-26', R, tag('NOVA'));
  g.Tb('knicks', 'k-uk', 'Name a Kentucky product who played for the Knicks from 2022-23 to 2025-26', R, tag('UK'));
  g.Tb('knicks', 'k-tradein', 'Name a player the Knicks traded for between 2022-23 and 2025-26', R, tag('TR'));
  g.Tb('knicks', 'k-tradeaway', 'Name a player the Knicks traded away between 2022-23 and 2025-26', R, tag('TA'));
  g.Tb('knicks', 'k-intl', 'Name a Knick from 2022-23 to 2025-26 who was born outside the United States', R, tag('INTL'));
  g.Tb('knicks', 'k-rookie', 'Name a player who made his NBA debut with the Knicks from 2022-23 to 2025-26', R, tag('RK'));
  g.Tb('knicks', 'k-40', 'Name a Knick who scored 40 or more in a game from 2022-23 to 2025-26', R, tag('F40'));
  g.Tb('knicks', 'k-two', 'Name a player who was on the Knicks for only one of the seasons from 2022-23 to 2025-26', R, (r) => r.years.size === 1);
  g.Tb('knicks', 'k-long', 'Name a player who was on the Knicks for at least three seasons from 2022-23 to 2025-26', R, (r) => r.years.size >= 3);

  g.L('knicks', 'k-playoffteam', 'Name a team the Knicks faced in a playoff series from 2023 to 2026', {
    10: 'Indiana Pacers|Pacers|Indiana; Boston Celtics|Celtics|Boston',
    30: 'Philadelphia 76ers|76ers|Sixers|Philadelphia|Philly; Cleveland Cavaliers|Cavaliers|Cavs|Cleveland; San Antonio Spurs|Spurs|San Antonio',
    60: 'Miami Heat|Heat|Miami; Detroit Pistons|Pistons|Detroit',
    85: 'Atlanta Hawks|Hawks|Atlanta',
  });

  g.L('knicks', 'k-playoffopp', 'Name an opposing player the Knicks faced in a playoff series from 2023 to 2026', {
    10: 'Tyrese Haliburton; Jayson Tatum; Joel Embiid; Donovan Mitchell; Victor Wembanyama|Wemby',
    30: 'Jaylen Brown; Jimmy Butler; Cade Cunningham; Tyrese Maxey; Pascal Siakam; Bam Adebayo',
    60: "Myles Turner; Derrick White; Jrue Holiday; Evan Mobley; Darius Garland; De'Aaron Fox|Deaaron Fox; Kristaps Porzingis|Kristaps Porziņģis; Al Horford; Jarrett Allen; Andrew Nembhard; Obi Toppin",
    85: 'T.J. McConnell; Aaron Nesmith; Payton Pritchard; Tobias Harris; Kelly Oubre Jr.|Kelly Oubre; Kyle Lowry; Caleb Martin; Jalen Duren; Ausar Thompson; Stephon Castle; Jalen Johnson; Bennedict Mathurin; Paul George; Dyson Daniels',
    100: 'Gabe Vincent; Max Strus; Buddy Hield; Nicolas Batum; Ben Sheppard; Malik Beasley; Dennis Schroder|Dennis Schröder; Luke Kornet; Isaac Okoro; Dylan Harper; Devin Vassell; Onyeka Okongwu; Cedi Osman',
  }, { ln: true });

  g.L('knicks', 'k-staff', 'Name a Knicks coach, front-office executive, owner or broadcaster from 2022 to 2026', {
    10: 'Tom Thibodeau|Thibs; Mike Brown',
    30: 'Mike Breen; Walt Frazier|Clyde Frazier|Walt Clyde Frazier|Clyde; Leon Rose; James Dolan',
    60: 'Rick Brunson; William Wesley|World Wide Wes|Worldwide Wes; Johnnie Bryant; Alan Hahn; Wally Szczerbiak',
    85: 'Rebecca Haarlow; Scott Perry; Gersson Rosas; Bill Pidto; Kenny Albert; Monica McNutt; Andy Greer; Maurice Cheeks|Mo Cheeks',
    100: 'Darren Erman; Tyler Murray; Brock Aller; Daisuke Yoshimoto; Ed Cohen',
  }, { ln: true });

  g.L('knicks', 'k-tradepartner', 'Name a team the Knicks made a trade with between 2022-23 and 2025-26', {
    10: 'Minnesota Timberwolves|Timberwolves|Wolves|Minnesota; Brooklyn Nets|Nets|Brooklyn; Toronto Raptors|Raptors|Toronto',
    30: 'Portland Trail Blazers|Trail Blazers|Blazers|Portland; Detroit Pistons|Pistons|Detroit; Indiana Pacers|Pacers|Indiana',
    60: 'Charlotte Hornets|Hornets|Charlotte; New Orleans Pelicans|Pelicans|New Orleans; Chicago Bulls|Bulls|Chicago',
    85: 'Milwaukee Bucks|Bucks|Milwaukee; Oklahoma City Thunder|Thunder|OKC|Oklahoma City',
  });

  g.L('knicks', 'k-beat', 'Name an NBA team the Knicks beat at least once from 2022-23 to 2025-26', {
    10: 'Brooklyn Nets|Nets|Brooklyn; Philadelphia 76ers|76ers|Sixers|Philadelphia|Philly; Boston Celtics|Celtics|Boston; Indiana Pacers|Pacers|Indiana; Miami Heat|Heat|Miami',
    30: 'Cleveland Cavaliers|Cavaliers|Cavs|Cleveland; Detroit Pistons|Pistons|Detroit; Chicago Bulls|Bulls|Chicago; Atlanta Hawks|Hawks|Atlanta; Toronto Raptors|Raptors|Toronto; Milwaukee Bucks|Bucks|Milwaukee; Los Angeles Lakers|Lakers|LA Lakers; Golden State Warriors|Warriors|Golden State; San Antonio Spurs|Spurs|San Antonio',
    60: 'Washington Wizards|Wizards|Washington; Charlotte Hornets|Hornets|Charlotte; Orlando Magic|Magic|Orlando; Dallas Mavericks|Mavericks|Mavs|Dallas; Denver Nuggets|Nuggets|Denver; Phoenix Suns|Suns|Phoenix; Los Angeles Clippers|Clippers|LA Clippers; Minnesota Timberwolves|Timberwolves|Wolves|Minnesota; Houston Rockets|Rockets|Houston',
    85: 'Memphis Grizzlies|Grizzlies|Memphis; New Orleans Pelicans|Pelicans|New Orleans; Sacramento Kings|Kings|Sacramento; Portland Trail Blazers|Trail Blazers|Blazers|Portland; Utah Jazz|Jazz|Utah; Oklahoma City Thunder|Thunder|OKC|Oklahoma City',
  });

  // Too few possible answers to be fun.
  const DROP = ['k-allstar', 'k-nova', 'k-uk', 'k-rookie', 'k-40', 'k-playoffteam', 'k-long'];
  for (let i = g.TRIVIA.length - 1; i >= 0; i--) if (DROP.includes(g.TRIVIA[i].id)) g.TRIVIA.splice(i, 1);
})(globalThis);
