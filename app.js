(function () {
'use strict';

/* ================= helpers ================= */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const ICONS = {
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  play: '<polygon points="5 3 19 12 5 21 5 3"/>',
  pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  stop: '<rect x="6" y="6" width="12" height="12"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  up: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  left: '<polyline points="15 18 9 12 15 6"/>',
  right: '<polyline points="9 18 15 12 9 6"/>',
  menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  trophy: '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3"/><path d="M7 5H4v2a3 3 0 0 0 3 3"/>',
  bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  bag: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>'
};
function ic(n, fill) { return '<svg class="ic' + (fill ? ' fill' : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>'; }

/* ================= i18n ================= */
const T = {
  nl: {
    brand_sub: 'Game launcher', nav_catalog: 'Store', nav_library: 'Bibliotheek', nav_downloads: 'Downloads', nav_profile: 'Profiel', nav_settings: 'Instellingen',
    search_ph: 'Zoek games, makers of tags  ( / )', filter_lib_ph: 'Filter je bibliotheek', add_game: 'Game toevoegen',
    featured: 'Aanbevolen', details: 'Details', popular: 'Populair', new_added: 'Nieuw toegevoegd', multiplayer: 'Multiplayer', all_games: 'Alle games',
    all: 'Alle', tag: 'Tag', all_tags: 'Alle tags', sort: 'Sorteer', s_pop: 'Populariteit', s_name: 'Naam', s_new: 'Nieuwste', s_size: 'Grootte',
    s_play: 'Speeltijd', s_last: 'Laatst gespeeld', s_added: 'Toegevoegd',
    results: '{n} resultaten', no_results: 'Geen games gevonden.', back: 'Terug',
    download: 'Downloaden', play: 'Spelen', stop: 'Stoppen', playing_now: 'Speelt nu', installed: 'Geïnstalleerd',
    st_queued: 'In wachtrij', st_downloading: 'Downloaden', st_paused: 'Gepauzeerd', st_done: 'Klaar',
    in_library: 'In bibliotheek', add_library: 'Aan bibliotheek toevoegen', remove_library: 'Uit bibliotheek halen',
    wish_add: 'Verlanglijst', wish_remove: 'Op verlanglijst', favorite: 'Favoriet', uninstall: 'Verwijderen van schijf',
    collections: 'Collecties', new_collection: 'Nieuwe collectie', collection_name: 'Naam van de collectie', delete_collection: 'Collectie verwijderen',
    tab_info: 'Info', tab_ach: 'Prestaties', tab_review: 'Review en notities', tab_settings: 'Instellingen',
    playtime: 'Speeltijd', last_played: 'Laatst gespeeld', never: 'Nooit', size: 'Grootte', license: 'Licentie', developer: 'Maker', platforms: 'Platformen', ram: 'Geheugen', genre: 'Genre', tags: 'Tags',
    requirements: 'Gegevens', about: 'Over deze game', rating: 'Jouw beoordeling', review: 'Review', review_ph: 'Wat vind je van deze game?', notes: 'Notities', notes_ph: 'Privé notities',
    custom_title: 'Eigen titel', launch_opts: 'Startopties', launch_ph: 'bv. --fullscreen', danger_zone: 'Beheer',
    ach_unlocked: 'Prestatie behaald', ach_first: 'Eerste stappen', ach_first_d: 'Speel de game voor het eerst.',
    ach_h1: 'Op dreef', ach_h1_d: 'Speel 1 uur.', ach_h10: 'Toegewijd', ach_h10_d: 'Speel 10 uur.', ach_h50: 'Veteraan', ach_h50_d: 'Speel 50 uur.',
    ach_fav: 'Hartendief', ach_fav_d: 'Markeer de game als favoriet.', ach_rev: 'Criticus', ach_rev_d: 'Schrijf een review.',
    lib_all: 'Alles', lib_installed: 'Geïnstalleerd', lib_fav: 'Favorieten', lib_wish: 'Verlanglijst', lib_empty: 'Je bibliotheek is leeg. Voeg een game uit de store toe.',
    lib_none: 'Geen games met deze filter.', go_catalog: 'Naar de store', filter_ph: 'Zoek in bibliotheek',
    dl_queue: 'Wachtrij', dl_done: 'Voltooid', pause: 'Pauze', resume: 'Hervatten', cancel_dl: 'Annuleren', prioritize: 'Eerst', remove_list: 'Uit lijst', eta: 'nog',
    total_speed: 'Snelheid', limit: 'Limiet', unlimited: 'Geen', dl_empty: 'Geen downloads hier.', open_game: 'Open game', finished: 'Klaar op',
    profile_name: 'Naam', bio: 'Over jou', bio_ph: 'Een korte beschrijving', avatar: 'Avatar',
    s_hours: 'Totale speeltijd', s_games: 'Games in bibliotheek', s_inst: 'Geïnstalleerd', s_ach: 'Prestaties', s_dls: 'Downloads klaar',
    most_played: 'Meest gespeeld', recent: 'Recent gespeeld', nothing_yet: 'Nog niets.', friends: 'Vrienden', friends_note: 'Voorbeeldvrienden, alleen lokaal opgeslagen.',
    add_friend: 'Vriend toevoegen', friend_ph: 'Naam', online: 'Online', offline: 'Offline', playing_x: 'Speelt {g}',
    set_general: 'Algemeen', language: 'Taal', toasts: 'Meldingen in beeld', time_mode: 'Speeltijd', time_fast: 'Versneld (1 sec = 1 min)', time_real: 'Echte tijd',
    set_downloads: 'Downloads', speed_limit: 'Snelheidslimiet (MB/s, 0 = geen)', set_appearance: 'Uiterlijk', theme: 'Thema', th_dark: 'Donker', th_light: 'Licht', th_oled: 'OLED zwart',
    accent: 'Accentkleur', custom_css: 'Eigen CSS', css_hint: 'Pas het uiterlijk aan met je eigen CSS.', apply: 'Toepassen', css_applied: 'CSS toegepast.',
    set_data: 'Gegevens', export: 'Exporteer back-up', import: 'Importeer back-up', reset: 'Alles resetten', reset_q: 'Alle gegevens wissen? Dit kan niet ongedaan worden.',
    import_ok: 'Back-up geladen.', import_err: 'Dit bestand kan niet gelezen worden.', export_note: 'Als je browser het downloaden blokkeert, kopieer dan de tekst hieronder.',
    demo_note: 'Dit is een demo. Spelen van de voorbeeldgames wordt gesimuleerd. Webgames draaien echt. Alles blijft lokaal in je browser.',
    cancel: 'Annuleren', confirm: 'Bevestigen', save: 'Opslaan', add: 'Toevoegen', title: 'Titel', exe_path: 'Pad naar het programma', custom_added: 'Game toegevoegd.',
    started: 'Gestart: {g}', download_started: 'Download gestart: {g}', download_ready: 'Klaar om te spelen: {g}', idle: 'Geen actieve downloads',
    confirm_uninstall: '{g} van schijf verwijderen? Je speeltijd blijft bewaard.', confirm_remove: '{g} uit je bibliotheek halen?', confirm_delete_custom: '{g} verwijderen?',
    not_found: 'Game niet gevonden.', waiting: 'Wacht in de rij', queue_n: '{n} in wachtrij',
    nav_web: 'Webgames', web_search_ph: 'Zoek in geladen webgames', web_more: 'Meer laden', web_loading: 'Laden...', web_err_title: 'Feed niet geladen',
    web_err_text: 'De feed kon niet geladen worden. Mogelijke oorzaken: de browser blokkeert het verzoek (CORS), er is geen verbinding of de URL klopt niet. In de Claude preview zijn externe verbindingen geblokkeerd. Open de bestanden lokaal of op je eigen hosting. Stuurt de feed geen CORS headers, gebruik dan een eigen proxy en pas de feed-URL aan in Instellingen.',
    web_retry: 'Opnieuw proberen', web_played: 'Gespeeld', web_loaded: '{n} games geladen', web_back: 'Terug naar webgames', web_howto: 'Besturing', web_none: 'Geen webgames gevonden.',
    web_source: 'Bron: GameMonetize feed. De games draaien in een venster van de aanbieder.', web_session: 'Sessie', web_continue: 'Verder spelen', lib_web: 'Webgames', web_all: 'Alle webgames', web_add: 'Aan bibliotheek', web_in_lib: 'In bibliotheek', web_search_more: 'Meer webgames laden',
    nav_friends: 'Vrienden', fr_hint: 'Zoek andere spelers op gebruikersnaam en stuur een vriendschapsverzoek.', fr_login_first: 'Log in met Google om vrienden te zoeken.', fr_choose_name: 'Kies je gebruikersnaam', fr_name_rules: 'Alleen kleine letters, cijfers en _ , 3 tot 20 tekens. Anderen vinden je met deze naam.', fr_name_ph: 'bijvoorbeeld frank_be', fr_name_save: 'Opslaan', fr_name_taken: 'Deze naam is al bezet.', fr_name_bad: 'Deze naam mag niet. Gebruik 3 tot 20 kleine letters, cijfers of _ .',
    fr_you: 'Jij', fr_change_name: 'Naam wijzigen', fr_search_ph: 'Zoek op gebruikersnaam', fr_search: 'Zoeken', fr_none: 'Niemand gevonden.', fr_short: 'Typ minstens 2 tekens.', fr_add: 'Verzoek sturen', fr_sent: 'Verzoek verstuurd', fr_accept: 'Accepteren', fr_decline: 'Weigeren', fr_cancel: 'Annuleren', fr_remove: 'Verwijderen', fr_is_friend: 'Vrienden',
    fr_incoming: 'Verzoeken voor jou', fr_outgoing: 'Verstuurde verzoeken', fr_list: 'Je vrienden', fr_empty: 'Nog geen vrienden. Zoek hierboven iemand op.', fr_err: 'Er ging iets mis: {e}', fr_loading: 'Laden...', fr_connect_err: 'Vrienden zijn niet beschikbaar: {e}', fr_retry: 'Opnieuw proberen', fr_reconnect: 'Je bent niet verbonden met de vrienden-server. Log opnieuw in met Google.', fr_added: 'Verzoek verstuurd naar @{u}.', fr_now_friends: 'Je bent nu bevriend met @{u}.', fr_saved_name: 'Gebruikersnaam opgeslagen.', fr_open: 'Open vrienden',
    fr_setup_title: 'Vrienden-server instellen', fr_setup_text: 'Voor vrienden is een Supabase-project nodig. Voer supabase-vrienden.sql uit in de SQL Editor, zet Google aan bij Authentication en vul hieronder de Project URL en de anon key in. Of zet ze in app.js bij SUPABASE_URL en SUPABASE_KEY.', fr_url: 'Project URL', fr_key: 'Anon key', fr_cfg_saved: 'Opgeslagen.',
    nav_quests: 'Quests', quests_hint: 'Elke 15 minuten komen er nieuwe quests. Voltooi ze voor XP en nieuwe niveaus.', quest_new_in: 'Nieuwe quests over', level: 'Niveau', xp_to: 'Nog {n} XP tot niveau {l}',
    q_webmin: 'Speel {n} minuten webgames', q_webgames: 'Speel {n} verschillende webgames', q_lib: 'Voeg {n} game(s) toe aan je bibliotheek', q_boost: 'Speel {n} minuten de boost-game', q_coins: 'Verdien {n} munten',
    q_done: 'Klaar', quests_new_toast: 'Nieuwe quests!', level_up: 'Niveau omhoog! Je bent nu niveau {l}. Bonus: +{c} munten.', quest_done_toast: 'Quest voltooid: {q} (+{n} XP)', quests_none: 'Open de store en speel een webgame.',
    boost_title: 'Boost van de dag', boost_desc: 'Speel deze game voor dubbele munten. Maximaal {cap} bonusmunten per dag. De boost-game wisselt elke dag.', boost_bonus: 'Bonus vandaag: {n} / {cap}', boost_play: 'Speel nu', boost_loading: 'De boost-game wordt gekozen...', boost_active: '⚡ Boost x2',
    acct_title: 'Account', acct_signin: 'Inloggen met Google', acct_signout: 'Uitloggen', acct_as: 'Ingelogd als {e}', acct_guest: 'Je bent gast. Je gegevens staan alleen in deze browser.',
    acct_client: 'Google Client ID', acct_hint: 'Maak in Google Cloud Console een OAuth Client ID van het type Web. Voeg het adres van deze site toe bij Authorized JavaScript origins en plak het ID hier. Inloggen werkt alleen op een echt adres (https of localhost).',
    acct_note: 'Dit is een lokaal account. Je gegevens blijven in deze browser en worden niet tussen apparaten gesynchroniseerd.', acct_need_id: 'Vul eerst een Google Client ID in.', acct_saved: 'Client ID opgeslagen.',
    acct_err: 'Google kon niet geladen worden.', acct_welcome: 'Welkom, {n}!', acct_bad: 'Inloggen mislukt.', acct_edit: 'Client ID wijzigen',
    lib_added: 'Toegevoegd aan bibliotheek: {g}', nav_shop: 'Shop', shop_hint: 'Geef je munten uit aan avatars en omrandingen voor je profiel. Munten verdien je met webgames.',
    shop_avatars: 'Avatars', shop_frames: 'Omrandingen', shop_anims: 'Animaties', shop_rot: 'Elke 8 uur komen er 10 nieuwe items. In totaal zijn er {n}.', shop_new_in: 'Nieuwe items over', shop_owned: 'Jouw items', fx_preview: 'Voorbeeld', fx_hint: 'Een animatie speelt elke keer als je je profiel opent. Tik om over te slaan.', fx_welcome: 'Welkom terug, {n}', buy: 'Kopen', equip: 'Gebruiken', equipped: 'Actief', need_coins: 'Nog {n} munten nodig', bought: 'Gekocht: {n}',
    frame: 'Omranding', go_shop: 'Naar de shop', shop_preview: 'Zo ziet je profiel eruit', fr_none: 'Geen',
    web_save_note: 'Voortgang wordt door de game zelf in je browser bewaard. Open Orbit daarom altijd vanaf hetzelfde adres en wis je browsergegevens niet, anders begint de game opnieuw. Niet elke game bewaart voortgang.',
    coins: 'Munten', coins_today: 'Vandaag verdiend: {n} / {cap}', coins_rule: 'Je krijgt 1 munt per minuut actief spelen van een webgame, tot {cap} per dag. Het tabblad moet zichtbaar zijn. Munten zijn lokaal en hebben geen echte waarde.',
    coins_log: 'Verdiend', coins_none: 'Nog geen munten verdiend.', coins_cap_hit: 'Daglimiet bereikt. Morgen kun je weer munten verdienen.',
    set_web: 'Webgames', feed_url: 'Feed-URL', feed_hint: 'Standaard is dit de GameMonetize feed. Een andere feed werkt als hij dezelfde velden heeft (id, title, description, instructions, url, category, tags, thumb, width, height). Gebruik {num} en {page} in de URL.'
  },
  en: {
    brand_sub: 'Game launcher', nav_catalog: 'Store', nav_library: 'Library', nav_downloads: 'Downloads', nav_profile: 'Profile', nav_settings: 'Settings',
    search_ph: 'Search games, makers or tags  ( / )', filter_lib_ph: 'Filter your library', add_game: 'Add game',
    featured: 'Featured', details: 'Details', popular: 'Popular', new_added: 'Recently added', multiplayer: 'Multiplayer', all_games: 'All games',
    all: 'All', tag: 'Tag', all_tags: 'All tags', sort: 'Sort', s_pop: 'Popularity', s_name: 'Name', s_new: 'Newest', s_size: 'Size',
    s_play: 'Playtime', s_last: 'Last played', s_added: 'Added',
    results: '{n} results', no_results: 'No games found.', back: 'Back',
    download: 'Download', play: 'Play', stop: 'Stop', playing_now: 'Playing', installed: 'Installed',
    st_queued: 'Queued', st_downloading: 'Downloading', st_paused: 'Paused', st_done: 'Done',
    in_library: 'In library', add_library: 'Add to library', remove_library: 'Remove from library',
    wish_add: 'Wishlist', wish_remove: 'On wishlist', favorite: 'Favorite', uninstall: 'Remove from disk',
    collections: 'Collections', new_collection: 'New collection', collection_name: 'Collection name', delete_collection: 'Delete collection',
    tab_info: 'Info', tab_ach: 'Achievements', tab_review: 'Review and notes', tab_settings: 'Settings',
    playtime: 'Playtime', last_played: 'Last played', never: 'Never', size: 'Size', license: 'License', developer: 'Developer', platforms: 'Platforms', ram: 'Memory', genre: 'Genre', tags: 'Tags',
    requirements: 'Details', about: 'About this game', rating: 'Your rating', review: 'Review', review_ph: 'What do you think of this game?', notes: 'Notes', notes_ph: 'Private notes',
    custom_title: 'Custom title', launch_opts: 'Launch options', launch_ph: 'e.g. --fullscreen', danger_zone: 'Manage',
    ach_unlocked: 'Achievement unlocked', ach_first: 'First steps', ach_first_d: 'Play the game for the first time.',
    ach_h1: 'In the flow', ach_h1_d: 'Play for 1 hour.', ach_h10: 'Dedicated', ach_h10_d: 'Play for 10 hours.', ach_h50: 'Veteran', ach_h50_d: 'Play for 50 hours.',
    ach_fav: 'Heartthrob', ach_fav_d: 'Mark the game as favorite.', ach_rev: 'Critic', ach_rev_d: 'Write a review.',
    lib_all: 'All', lib_installed: 'Installed', lib_fav: 'Favorites', lib_wish: 'Wishlist', lib_empty: 'Your library is empty. Add a game from the store.',
    lib_none: 'No games match this filter.', go_catalog: 'Go to the store', filter_ph: 'Search library',
    dl_queue: 'Queue', dl_done: 'Completed', pause: 'Pause', resume: 'Resume', cancel_dl: 'Cancel', prioritize: 'First', remove_list: 'Remove', eta: 'left',
    total_speed: 'Speed', limit: 'Limit', unlimited: 'None', dl_empty: 'No downloads here.', open_game: 'Open game', finished: 'Done on',
    profile_name: 'Name', bio: 'About you', bio_ph: 'A short description', avatar: 'Avatar',
    s_hours: 'Total playtime', s_games: 'Games in library', s_inst: 'Installed', s_ach: 'Achievements', s_dls: 'Downloads done',
    most_played: 'Most played', recent: 'Recently played', nothing_yet: 'Nothing yet.', friends: 'Friends', friends_note: 'Sample friends, stored locally only.',
    add_friend: 'Add friend', friend_ph: 'Name', online: 'Online', offline: 'Offline', playing_x: 'Playing {g}',
    set_general: 'General', language: 'Language', toasts: 'Show notifications', time_mode: 'Playtime', time_fast: 'Fast (1 sec = 1 min)', time_real: 'Real time',
    set_downloads: 'Downloads', speed_limit: 'Speed limit (MB/s, 0 = none)', set_appearance: 'Appearance', theme: 'Theme', th_dark: 'Dark', th_light: 'Light', th_oled: 'OLED black',
    accent: 'Accent color', custom_css: 'Custom CSS', css_hint: 'Change the look with your own CSS.', apply: 'Apply', css_applied: 'CSS applied.',
    set_data: 'Data', export: 'Export backup', import: 'Import backup', reset: 'Reset everything', reset_q: 'Erase all data? This cannot be undone.',
    import_ok: 'Backup loaded.', import_err: 'This file cannot be read.', export_note: 'If your browser blocks the download, copy the text below.',
    demo_note: 'This is a demo. Playing the sample games is simulated. Web games run for real. Everything stays local in your browser.',
    cancel: 'Cancel', confirm: 'Confirm', save: 'Save', add: 'Add', title: 'Title', exe_path: 'Path to the program', custom_added: 'Game added.',
    started: 'Started: {g}', download_started: 'Download started: {g}', download_ready: 'Ready to play: {g}', idle: 'No active downloads',
    confirm_uninstall: 'Remove {g} from disk? Your playtime is kept.', confirm_remove: 'Remove {g} from your library?', confirm_delete_custom: 'Delete {g}?',
    not_found: 'Game not found.', waiting: 'Waiting in queue', queue_n: '{n} in queue',
    nav_web: 'Web games', web_search_ph: 'Search loaded web games', web_more: 'Load more', web_loading: 'Loading...', web_err_title: 'Feed not loaded',
    web_err_text: 'The feed could not be loaded. Possible causes: the browser blocks the request (CORS), there is no connection or the URL is wrong. External connections are blocked in the Claude preview. Open the files locally or on your own hosting. If the feed sends no CORS headers, use your own proxy and change the feed URL in Settings.',
    web_retry: 'Try again', web_played: 'Played', web_loaded: '{n} games loaded', web_back: 'Back to web games', web_howto: 'Controls', web_none: 'No web games found.',
    web_source: 'Source: GameMonetize feed. The games run in a window from the provider.', web_session: 'Session', web_continue: 'Continue', lib_web: 'Web games', web_all: 'All web games', web_add: 'Add to library', web_in_lib: 'In library', web_search_more: 'Load more web games',
    nav_friends: 'Friends', fr_hint: 'Find other players by username and send a friend request.', fr_login_first: 'Sign in with Google to find friends.', fr_choose_name: 'Choose your username', fr_name_rules: 'Lowercase letters, numbers and _ only, 3 to 20 characters. Others find you with this name.', fr_name_ph: 'for example frank_be', fr_name_save: 'Save', fr_name_taken: 'This name is already taken.', fr_name_bad: 'This name is not allowed. Use 3 to 20 lowercase letters, numbers or _ .',
    fr_you: 'You', fr_change_name: 'Change name', fr_search_ph: 'Search by username', fr_search: 'Search', fr_none: 'Nobody found.', fr_short: 'Type at least 2 characters.', fr_add: 'Send request', fr_sent: 'Request sent', fr_accept: 'Accept', fr_decline: 'Decline', fr_cancel: 'Cancel', fr_remove: 'Remove', fr_is_friend: 'Friends',
    fr_incoming: 'Requests for you', fr_outgoing: 'Sent requests', fr_list: 'Your friends', fr_empty: 'No friends yet. Search for someone above.', fr_err: 'Something went wrong: {e}', fr_loading: 'Loading...', fr_connect_err: 'Friends are not available: {e}', fr_retry: 'Try again', fr_reconnect: 'You are not connected to the friends server. Sign in with Google again.', fr_added: 'Request sent to @{u}.', fr_now_friends: 'You are now friends with @{u}.', fr_saved_name: 'Username saved.', fr_open: 'Open friends',
    fr_setup_title: 'Set up the friends server', fr_setup_text: 'Friends need a Supabase project. Run supabase-vrienden.sql in the SQL Editor, enable Google under Authentication and enter the Project URL and anon key below. Or set them in app.js at SUPABASE_URL and SUPABASE_KEY.', fr_url: 'Project URL', fr_key: 'Anon key', fr_cfg_saved: 'Saved.',
    nav_quests: 'Quests', quests_hint: 'New quests appear every 15 minutes. Complete them for XP and new levels.', quest_new_in: 'New quests in', level: 'Level', xp_to: '{n} XP to level {l}',
    q_webmin: 'Play web games for {n} minutes', q_webgames: 'Play {n} different web games', q_lib: 'Add {n} game(s) to your library', q_boost: 'Play the boost game for {n} minutes', q_coins: 'Earn {n} coins',
    q_done: 'Done', quests_new_toast: 'New quests!', level_up: 'Level up! You are now level {l}. Bonus: +{c} coins.', quest_done_toast: 'Quest complete: {q} (+{n} XP)', quests_none: 'Open the store and play a web game.',
    boost_title: 'Boost of the day', boost_desc: 'Play this game for double coins. Up to {cap} bonus coins per day. The boost game changes every day.', boost_bonus: 'Bonus today: {n} / {cap}', boost_play: 'Play now', boost_loading: 'Picking the boost game...', boost_active: '⚡ Boost x2',
    acct_title: 'Account', acct_signin: 'Sign in with Google', acct_signout: 'Sign out', acct_as: 'Signed in as {e}', acct_guest: 'You are a guest. Your data is only in this browser.',
    acct_client: 'Google Client ID', acct_hint: 'Create an OAuth Client ID of type Web in Google Cloud Console. Add the address of this site to Authorized JavaScript origins and paste the ID here. Sign-in only works on a real address (https or localhost).',
    acct_note: 'This is a local account. Your data stays in this browser and is not synced between devices.', acct_need_id: 'Enter a Google Client ID first.', acct_saved: 'Client ID saved.',
    acct_err: 'Google could not be loaded.', acct_welcome: 'Welcome, {n}!', acct_bad: 'Sign-in failed.', acct_edit: 'Change Client ID',
    lib_added: 'Added to library: {g}', nav_shop: 'Shop', shop_hint: 'Spend your coins on avatars and frames for your profile. You earn coins with web games.',
    shop_avatars: 'Avatars', shop_frames: 'Frames', shop_anims: 'Animations', shop_rot: 'Every 8 hours there are 10 new items. {n} in total.', shop_new_in: 'New items in', shop_owned: 'Your items', fx_preview: 'Preview', fx_hint: 'An animation plays every time you open your profile. Tap to skip.', fx_welcome: 'Welcome back, {n}', buy: 'Buy', equip: 'Use', equipped: 'Active', need_coins: '{n} more coins needed', bought: 'Bought: {n}',
    frame: 'Frame', go_shop: 'Go to the shop', shop_preview: 'This is how your profile looks', fr_none: 'None',
    web_save_note: 'Progress is saved by the game itself in your browser. Always open Orbit from the same address and do not clear your browser data, or the game starts over. Not every game saves progress.',
    coins: 'Coins', coins_today: 'Earned today: {n} / {cap}', coins_rule: 'You get 1 coin per minute of active play in a web game, up to {cap} per day. The tab must be visible. Coins are local and have no real value.',
    coins_log: 'Earned', coins_none: 'No coins earned yet.', coins_cap_hit: 'Daily limit reached. You can earn coins again tomorrow.',
    set_web: 'Web games', feed_url: 'Feed URL', feed_hint: 'By default this is the GameMonetize feed. Another feed works if it has the same fields (id, title, description, instructions, url, category, tags, thumb, width, height). Use {num} and {page} in the URL.'
  }
};
const GENRES = {
  nl: { racing: 'Racen', strategy: 'Strategie', shooter: 'Shooter', simulation: 'Simulatie', sandbox: 'Sandbox', roguelike: 'Roguelike', platformer: 'Platformer', tower: 'Tower defense', rpg: 'Rollenspel', survival: 'Survival' },
  en: { racing: 'Racing', strategy: 'Strategy', shooter: 'Shooter', simulation: 'Simulation', sandbox: 'Sandbox', roguelike: 'Roguelike', platformer: 'Platformer', tower: 'Tower defense', rpg: 'RPG', survival: 'Survival' }
};

/* ================= catalog (sample data) ================= */
const CATALOG = [];
const ACH = [
  { k: 'first', icon: '🎯', test: s => s.play > 0 },
  { k: 'h1', icon: '⏱️', test: s => s.play >= 60 },
  { k: 'h10', icon: '🔥', test: s => s.play >= 600 },
  { k: 'h50', icon: '👑', test: s => s.play >= 3000 },
  { k: 'fav', icon: '💖', test: s => s.fav },
  { k: 'rev', icon: '✍️', test: s => (s.review || '').trim().length > 0 }
];
const AVATARS = ['🦊', '🐼', '🐙', '🦉', '🐸', '🐧', '🦄', '🐲', '🤖', '👾', '🚀', '🎮'];
const ACCENTS = ['#6c8cff', '#a77bff', '#ff6b8a', '#ff9f43', '#3ecf8e', '#26c6da'];

/* ================= state ================= */
const SUPABASE_URL = 'https://ncatdmkrvavabenimrtj.supabase.co', SUPABASE_KEY = 'sb_publishable_XK8vTOq6RXw2LlBxW10qHw_g_FzyvoS';
const GOOGLE_CLIENT_ID = '74504415791-1cvo7kukpdf9t894ufedejq7ig9nbf3u.apps.googleusercontent.com';
const KEY = 'orbit-launcher-v1', CFG_KEY = 'orbit-config-v1', SES_KEY = 'orbit-session-v1';
const memStore = {};
function ldJson(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return memStore[k] || null; } }
function svJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { memStore[k] = v; } }
let cfg = ldJson(CFG_KEY) || {};
let session = ldJson(SES_KEY);
const storeKey = () => KEY + (session && session.sub ? ':' + session.sub : '');
const clientId = () => GOOGLE_CLIENT_ID;
const sbUrl = () => (SUPABASE_URL || cfg.sbUrl || '').replace(/\/+$/, ''), sbKey = () => SUPABASE_KEY || cfg.sbKey || '';
function defaults() {
  return {
    lang: 'nl', theme: 'dark', accent: '#6c8cff', customCss: '', toasts: true, timeMode: 'fast', speedLimit: 0, viewMode: 'grid',
    profile: { name: 'Speler', avatar: '🦊', bio: '', frame: 'none' },
    friends: [],
    collections: [], custom: [], games: {}, downloads: [],
    owned: { avatars: [], frames: [], anims: [] }, xp: 0, level: 1, quest: null, boost: null, coins: 0, coinSec: 0, coinDay: '', coinToday: 0, coinLog: [], web: {},
    feedUrl: 'https://gamemonetize.com/feed.php?format=0&num={num}&page={page}'
  };
}
function load() {
  const k = storeKey(); try { const r = localStorage.getItem(k); if (r) return Object.assign(defaults(), JSON.parse(r)); } catch (e) { if (memStore[k]) return Object.assign(defaults(), memStore[k]); }
  return defaults();
}
let state = load();
state.downloads = [];
if (!state.owned) state.owned = { avatars: [], frames: [], anims: [] };
if (!state.owned.anims) state.owned.anims = [];
Object.keys(state.games).forEach(k => { if (state.games[k].lib) state.games[k].installed = true; });
function save() { syncSoon(); const s = JSON.stringify(state), k = storeKey(); try { localStorage.setItem(k, s); } catch (e) { memStore[k] = JSON.parse(s); } }
const run = { playing: null, web: null };
const COIN_CAP = 120;
const webMap = {};
const webSt = { items: [], page: 0, loading: false, error: '', end: false, q: '', cat: '', played: false };
const ymd = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const decode = s => { const x = document.createElement('textarea'); x.innerHTML = String(s == null ? '' : s); return x.value; };
const hueOf = id => { let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 360; return h; };
const getWeb = id => webMap[id] || state.web[id] || (state.boost && state.boost.game && state.boost.game.id === id ? state.boost.game : null);
const ui = { q: '', genre: '', tag: '', sort: 'pop', shopTab: 'avatars', libFilter: 'all', libColl: '', libSort: 'name', libQ: '', dlTab: 'queue', gameTab: 'info', sideQ: '' };
const newFr = () => ({ me: null, list: [], profs: {}, results: null, q: '', loading: false, err: '', inc: 0, nameErr: '' });
let fr = newFr(), loginNonce = '', syncT = 0, lastSig = '', frTick = 0;

function t(k, v) {
  let s = (T[state.lang] && T[state.lang][k]) || T.en[k] || k;
  if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]);
  return s;
}
const gl = k => (GENRES[state.lang] || GENRES.en)[k] || k;
function allGames() { return CATALOG.concat(state.custom); }
function getGame(id) { return allGames().find(g => g.id === id); }
function gs(id) {
  if (!state.games[id]) state.games[id] = { lib: false, wish: false, installed: false, fav: false, play: 0, last: 0, added: 0, colls: [], notes: '', rating: 0, review: '', launch: '', title: '', ach: {} };
  return state.games[id];
}
const gtitle = g => gs(g.id).title || g.title;
const scale = () => state.timeMode === 'real' ? 1 / 60 : 1;

function fmtMin(m) {
  m = Math.floor(m || 0);
  const h = Math.floor(m / 60), r = m % 60;
  return h ? h + (state.lang === 'nl' ? ' u ' : ' h ') + r + ' min' : r + ' min';
}
const fmtSize = mb => mb >= 1024 ? (mb / 1024).toFixed(1) + ' GB' : Math.round(mb) + ' MB';
const fmtDate = ts => ts ? new Date(ts).toLocaleDateString(state.lang === 'nl' ? 'nl-BE' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : t('never');
function fmtEta(sec) { if (!isFinite(sec) || sec < 0) return '-'; sec = Math.round(sec); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); }
function fmtClock(m) { const s = Math.floor(m * 60); return String(Math.floor(s / 3600)).padStart(2, '0') + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }

/* ================= theme ================= */
function lum(hex) { const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return 0; const n = parseInt(m[1], 16); return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; }
function applyTheme() {
  const r = document.documentElement;
  r.dataset.theme = state.theme; r.lang = state.lang;
  r.style.setProperty('--accent', state.accent);
  r.style.setProperty('--accent-fg', lum(state.accent) > 0.6 ? '#111' : '#fff');
  $('#custom-css').textContent = state.customCss || '';
}
function applyStatic() {
  $('#brandSub').textContent = t('brand_sub');
  $('#topSearch').placeholder = t('search_ph');
  $('#sideFilter').placeholder = t('filter_lib_ph');
  $('#searchIc').innerHTML = ic('search');
  $('.menu-btn').innerHTML = ic('menu');
  $('#btnBack').innerHTML = ic('left');
  $('#btnFwd').innerHTML = ic('right');
  $('#btnLogin').innerHTML = '<svg class="ic" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span>' + esc(t('acct_signin')) + '</span>';
}

/* ================= router ================= */
let hist = ['/'], hpos = 0, route = '/';
function parseRoute() { const p = route.split('/').filter(Boolean); return { name: p[0] || 'catalog', arg: p[1] }; }
function go(path, noPush) {
  if (path === '/web') path = '/';
  if (!noPush) { hist = hist.slice(0, hpos + 1); hist.push(path); hpos = hist.length - 1; }
  route = path; document.body.classList.remove('side-open');
  const wm = /^\/web\/(.+)$/.exec(path);
  if (run.web && (!wm || wm[1] !== run.web.id)) stopWeb(true);
  if (wm && (!run.web || run.web.id !== wm[1])) startWeb(wm[1]);
  render(); $('#view').scrollTop = 0;
  if (path === '/friends' && sbAuthed()) frLoad(true);
}

/* ================= toasts / modal ================= */
function toast(msg, force) {
  if (!state.toasts && !force) return;
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg;
  $('#toasts').appendChild(d); setTimeout(() => d.remove(), 3800);
}
function modal(html) { $('#modal-root').innerHTML = '<div class="overlay" data-a="modal-bg"><div class="modal" role="dialog">' + html + '</div></div>'; const i = $('#modal-root input'); if (i) i.focus(); }
function closeModal() { $('#modal-root').innerHTML = ''; }
let pendingYes = null;
function confirmBox(msg, yes) {
  pendingYes = yes;
  modal('<h2>' + esc(t('confirm')) + '</h2><p>' + esc(msg) + '</p><div class="row end"><button class="btn" data-a="modal-close">' + esc(t('cancel')) + '</button><button class="btn danger" data-a="modal-yes">' + esc(t('confirm')) + '</button></div>');
}

/* ================= game logic ================= */
function checkAch(id) {
  const g = getGame(id); if (!g) return;
  const s = gs(id);
  ACH.forEach(a => { if (!s.ach[a.k] && a.test(s)) { s.ach[a.k] = Date.now(); toast(a.icon + ' ' + t('ach_unlocked') + ': ' + t('ach_' + a.k) + ' (' + gtitle(g) + ')'); } });
}
function addToLib(id) {
  const g = getGame(id); if (!g) return;
  const s = gs(id); s.lib = true; s.installed = true; s.wish = false; if (!s.added) s.added = Date.now();
  save(); toast(t('lib_added', { g: gtitle(g) })); questAdd('lib', 1); render();
}
function play(id) {
  const g = getGame(id), s = gs(id); if (!g || !s.installed) return;
  if (run.playing) stop(true);
  if (run.web) stopWeb(true);
  run.playing = { id, elapsed: 0 }; s.last = Date.now(); s.lib = true;
  checkAch(id); save(); toast(t('started', { g: gtitle(g) })); render();
}
function stop(silent) {
  const p = run.playing; if (!p) return;
  const s = gs(p.id); s.last = Date.now(); run.playing = null;
  checkAch(p.id); save(); if (!silent) render();
}
function setPath(obj, path, val) {
  const k = path.split('.'); let o = obj;
  for (let i = 0; i < k.length - 1; i++) { if (o[k[i]] == null || typeof o[k[i]] !== 'object') o[k[i]] = {}; o = o[k[i]]; }
  o[k[k.length - 1]] = val;
}

function ensureWebRec(w) {
  state.web[w.id] = Object.assign({ play: 0, last: 0, lib: false, added: 0 }, state.web[w.id] || {}, { id: w.id, title: w.title, thumb: w.thumb, url: w.url, category: w.category, width: w.width, height: w.height });
  return state.web[w.id];
}
function startWeb(id) {
  const w = getWeb(id); if (!w) return;
  if (run.playing) stop(true);
  run.web = { id, elapsed: 0, coins: 0, capShown: false };
  ensureWebRec(w).last = Date.now();
  save(); questGame(id);
}
const webInLib = id => !!(state.web[id] && state.web[id].lib);
function webMatches(w, q) { return (w.title + ' ' + (w.tags || '') + ' ' + w.category).toLowerCase().indexOf(q) >= 0; }
function webLibItems() {
  const q = ui.libQ.trim().toLowerCase();
  const so = { name: (x, y) => x.title.localeCompare(y.title), play: (x, y) => y.play - x.play, last: (x, y) => y.last - x.last, added: (x, y) => y.added - x.added };
  return Object.keys(state.web).map(k => state.web[k]).filter(r => r.lib && (!q || r.title.toLowerCase().indexOf(q) >= 0)).sort(so[ui.libSort] || so.name);
}
function stopWeb(silent) {
  if (!run.web) return;
  const w = getWeb(run.web.id);
  if (run.web.coins > 0) { state.coinLog.unshift({ ts: Date.now(), src: w ? w.title : '', n: run.web.coins }); state.coinLog = state.coinLog.slice(0, 40); }
  run.web = null; save(); if (!silent) render();
}
function awardCoin() {
  const today = ymd();
  if (state.coinDay !== today) { state.coinDay = today; state.coinToday = 0; }
  if (state.coinToday >= COIN_CAP) { if (run.web && !run.web.capShown) { run.web.capShown = true; toast(t('coins_cap_hit')); } return; }
  state.coins++; state.coinToday++; if (run.web) run.web.coins++;
  questAdd('coins', 1);
  if (run.web && isBoost(run.web.id) && state.boost.bonus < BOOST_CAP) { state.boost.bonus++; state.coins++; run.web.coins++; questAdd('coins', 1); }
}
function mapFeed(x) {
  return { id: 'w' + String(x.id).replace(/[^a-zA-Z0-9_-]/g, ''), title: decode(x.title).trim(), desc: decode(x.description), instr: decode(x.instructions), url: String(x.url), category: decode(x.category || 'Other') || 'Other', tags: decode(x.tags), thumb: /^https:\/\//.test(String(x.thumb || '')) ? String(x.thumb) : '', width: +x.width > 0 ? +x.width : 1280, height: +x.height > 0 ? +x.height : 720 };
}
function loadWeb() {
  if (webSt.loading || webSt.end) return;
  webSt.loading = true; webSt.error = ''; { const r0 = parseRoute(); if (r0.name === 'catalog' || r0.name === 'shop' || (r0.name === 'web' && !r0.arg)) render(); }
  const url = state.feedUrl.split('{num}').join(48).split('{page}').join(webSt.page + 1);
  fetch(url).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(a => {
    if (!Array.isArray(a)) throw new Error('Unexpected format');
    a.filter(x => x && x.id && x.title && /^https:\/\//.test(String(x.url))).map(mapFeed).forEach(i => { if (!webMap[i.id]) { webMap[i.id] = i; webSt.items.push(i); } });
    webSt.page++; if (a.length < 48) webSt.end = true;
  }).catch(e => { webSt.error = String((e && e.message) || e); }).then(() => { webSt.loading = false; const r = parseRoute(); if (r.name === 'catalog' || r.name === 'shop' || (r.name === 'web' && !r.arg)) render(); });
}

/* ================= quests, level, boost ================= */
const SLOT_MS = 15 * 60 * 1000, LEVEL_COINS = 10, BOOST_CAP = 60;
const slotNow = () => Math.floor(Date.now() / SLOT_MS);
const xpNeed = l => 100 + 50 * (l - 1);
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }
function hashStr(str) { let h = 7; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; }
const qText = q => t('q_' + q.type, { n: q.goal });
const qFmt = (q, v) => (q.type === 'webmin' || q.type === 'boost') ? (Math.floor(v * 10) / 10).toFixed(1) : String(Math.floor(v));
function boostGame() { const b = state.boost; return b && b.day === ymd() && b.game ? b : null; }
const isBoost = id => { const b = boostGame(); return !!b && b.game.id === id; };
function pickBoost() {
  if (boostGame() || !webSt.items.length) return;
  const today = ymd(), w = webSt.items[hashStr(today) % webSt.items.length];
  state.boost = { day: today, bonus: 0, game: { id: w.id, title: w.title, thumb: w.thumb, url: w.url, category: w.category, width: w.width, height: w.height, desc: '', instr: '' } };
  save();
}
function genQuests(sl) {
  const r = rng(sl * 7919 + 13), types = ['webmin', 'webgames', 'lib', 'coins'];
  if (boostGame()) types.push('boost');
  for (let i = types.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), x = types[i]; types[i] = types[j]; types[j] = x; }
  return types.slice(0, 3).map(k => {
    let goal, xp;
    if (k === 'webmin') { goal = 2 + Math.floor(r() * 5); xp = 10 + goal * 5; }
    else if (k === 'webgames') { goal = 2 + Math.floor(r() * 2); xp = 15 + goal * 10; }
    else if (k === 'lib') { goal = 1 + Math.floor(r() * 2); xp = 15 + goal * 10; }
    else if (k === 'boost') { goal = 2 + Math.floor(r() * 3); xp = 15 + goal * 6; }
    else { goal = 2 + Math.floor(r() * 4); xp = 10 + goal * 6; }
    return { id: k, type: k, goal, xp };
  });
}
function ensureQuests() {
  const sl = slotNow();
  if (state.quest && state.quest.slot === sl && state.quest.list) return false;
  state.quest = { slot: sl, prog: {}, done: {}, games: [], list: genQuests(sl) };
  save(); return true;
}
function gainXp(n) {
  state.xp += n;
  while (state.xp >= xpNeed(state.level)) {
    state.xp -= xpNeed(state.level); state.level++; state.coins += LEVEL_COINS;
    state.coinLog.unshift({ ts: Date.now(), src: t('level') + ' ' + state.level, n: LEVEL_COINS }); state.coinLog = state.coinLog.slice(0, 40);
    toast('⬆️ ' + t('level_up', { l: state.level, c: LEVEL_COINS }), true);
  }
}
function questAdd(type, amt) {
  const q = state.quest; if (!q || !q.list) return;
  q.list.forEach(x => {
    if (x.type !== type || q.done[x.id]) return;
    q.prog[x.id] = (q.prog[x.id] || 0) + amt;
    if (q.prog[x.id] >= x.goal) {
      q.prog[x.id] = x.goal; q.done[x.id] = 1;
      toast('✅ ' + t('quest_done_toast', { q: qText(x), n: x.xp }), true); gainXp(x.xp); save();
      if (parseRoute().name === 'quests') render();
      renderTop();
    }
  });
}
function questGame(id) { const q = state.quest; if (!q || q.games.indexOf(id) >= 0) return; q.games.push(id); questAdd('webgames', 1); }
function viewQuests() {
  ensureQuests();
  const q = state.quest, L = state.level, need = xpNeed(L);
  let h = '<div class="page" style="max-width:820px"><div class="page-head"><div><h1>' + t('nav_quests') + '</h1><div class="muted small">' + esc(t('quests_hint')) + '</div></div><div class="coin-big small-coin">' + t('quest_new_in') + ' <span id="questTimer"></span></div></div>' +
    '<div class="panel"><div class="row" style="justify-content:space-between"><b>' + t('level') + ' ' + L + '</b><span class="muted small">' + t('xp_to', { n: need - state.xp, l: L + 1 }) + '</span></div><div class="bar" style="margin-top:8px"><i style="width:' + (state.xp / need * 100) + '%"></i></div></div>';
  q.list.forEach(x => {
    const v = Math.min(x.goal, q.prog[x.id] || 0), done = !!q.done[x.id];
    h += '<div class="panel quest' + (done ? ' done' : '') + '"><div class="row" style="justify-content:space-between"><b>' + esc(qText(x)) + '</b><span class="badge' + (done ? ' ok' : '') + '">' + (done ? t('q_done') : '+' + x.xp + ' XP') + '</span></div>' +
      '<div class="bar" style="margin:8px 0"><i data-qbar="' + x.id + '" style="width:' + (v / x.goal * 100) + '%"></i></div><div class="muted small" data-qprog="' + x.id + '">' + qFmt(x, v) + ' / ' + x.goal + '</div></div>';
  });
  return h + '<div class="row"><button class="btn primary" data-a="nav" data-href="/">' + t('go_catalog') + '</button></div></div>';
}
function boostPanel() {
  const b = boostGame();
  let h = '<div class="panel boost"><h3>⚡ ' + t('boost_title') + '</h3>';
  if (!b) return h + (webSt.error ? '<p class="muted small">' + esc(webSt.error) + '</p><button class="btn sm" data-a="web-load">' + t('web_retry') + '</button>' : '<div class="muted">' + t('boost_loading') + '</div>') + '</div>';
  const w = b.game, img = w.thumb ? '<img src="' + esc(w.thumb) + '" alt="">' : '<span class="cov-emoji">🕹️</span>';
  return h + '<div class="row"><div class="cover wimg boost-cover" style="--h:' + hueOf(w.id) + '">' + img + '</div><div style="flex:1;min-width:200px"><b>' + esc(w.title) + '</b><div class="muted small">' + esc(w.category) + '</div><p class="small">' + esc(t('boost_desc', { cap: BOOST_CAP })) + '</p>' +
    '<div class="bar"><i style="width:' + Math.min(100, b.bonus / BOOST_CAP * 100) + '%"></i></div><div class="muted small">' + t('boost_bonus', { n: b.bonus, cap: BOOST_CAP }) + '</div></div>' +
    '<button class="btn primary big" data-a="nav" data-href="/web/' + esc(w.id) + '">' + ic('play') + ' ' + t('boost_play') + '</button></div></div>';
}

/* ================= account (Google) ================= */
function parseJwt(tok) {
  const b = tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(decodeURIComponent(atob(b).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')));
}
function loadGsi(cb) {
  if (window.google && window.google.accounts && window.google.accounts.id) { cb(); return; }
  const sc = document.createElement('script'); sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true;
  sc.onload = cb; sc.onerror = () => toast(t('acct_err'), true); document.head.appendChild(sc);
}
function openLogin() {
  if (!clientId()) {
    modal('<h2>' + esc(t('acct_signin')) + '</h2><p class="muted small">' + esc(t('acct_hint')) + '</p><label class="field"><span>' + esc(t('acct_client')) + '</span><input id="gcid" type="text" placeholder="123456-abc.apps.googleusercontent.com"></label><div class="row end"><button class="btn" data-a="modal-close">' + esc(t('cancel')) + '</button><button class="btn primary" data-a="acct-save-id">' + esc(t('save')) + '</button></div>');
    return;
  }
  modal('<h2>' + esc(t('acct_signin')) + '</h2><p class="muted small">' + esc(t('acct_note')) + '</p><div id="gBtn" style="min-height:44px;margin:12px 0"></div><div class="row end"><button class="btn" data-a="modal-close">' + esc(t('cancel')) + '</button></div>');
  loadGsi(async () => {
    try {
      const opt = { client_id: clientId(), callback: onCred }; loginNonce = '';
      if (sbOn() && window.crypto && window.crypto.subtle) {
        const hx = u8 => Array.from(u8, b => b.toString(16).padStart(2, '0')).join(''), a = new Uint8Array(16); window.crypto.getRandomValues(a); loginNonce = hx(a);
        opt.nonce = hx(new Uint8Array(await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(loginNonce))));
      }
      window.google.accounts.id.initialize(opt);
      window.google.accounts.id.renderButton($('#gBtn'), { theme: 'outline', size: 'large', shape: 'pill', text: 'signin_with' });
    } catch (e) { toast(t('acct_err'), true); }
  });
}
function onCred(resp) {
  let pl; try { pl = parseJwt(resp.credential); } catch (e) { toast(t('acct_bad'), true); return; }
  if (!pl || !pl.sub || (pl.aud && pl.aud !== clientId())) { toast(t('acct_bad'), true); return; }
  stopWeb(true); stop(true); save();
  const prev = state; let had = null; try { had = localStorage.getItem(KEY + ':' + pl.sub); } catch (e) { had = memStore[KEY + ':' + pl.sub] || null; }
  session = { sub: String(pl.sub), name: pl.name || pl.given_name || '', email: pl.email || '' }; svJson(SES_KEY, session);
  if (had) state = load();
  else { state = JSON.parse(JSON.stringify(prev)); if (pl.given_name || pl.name) state.profile.name = String(pl.given_name || pl.name).slice(0, 30); save(); }
  fr = newFr(); closeModal(); applyTheme(); applyStatic(); go('/'); toast(t('acct_welcome', { n: pl.given_name || pl.name || '' }), true);
  if (sbOn()) sbLogin(resp.credential);
}
function signOut() {
  stopWeb(true); stop(true); save();
  try { if (window.google && window.google.accounts) window.google.accounts.id.disableAutoSelect(); } catch (e) { /* ignore */ }
  session = null; fr = newFr(); lastSig = ''; try { localStorage.removeItem(SES_KEY); } catch (e) { delete memStore[SES_KEY]; }
  state = load(); applyTheme(); applyStatic(); go('/');
}
function acctPanel() {
  return '<div class="panel"><h3>' + t('acct_title') + '</h3><div class="set-row"><span>' + esc(session ? t('acct_as', { e: session.email || session.name }) : t('acct_guest')) + '</span>' +
    (session ? '<button class="btn" data-a="signout">' + t('acct_signout') + '</button>' : '<button class="btn primary" data-a="login">' + t('acct_signin') + '</button>') + '</div>' +
    '<p class="muted small" style="margin:12px 0 0">' + esc(t('acct_note')) + '</p></div>';
}

/* ================= friends (Supabase) ================= */
const sbOn = () => !!(sbUrl() && sbKey());
const sbAuthed = () => !!(session && session.sb && session.sb.at);
function setSb(j) { session.sb = { at: j.access_token, rt: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000, uid: (j.user && j.user.id) || (session.sb && session.sb.uid) }; svJson(SES_KEY, session); }
async function sbRefresh() {
  const r = await fetch(sbUrl() + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: sbKey(), 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: session.sb.rt }) });
  if (!r.ok) { session.sb = null; svJson(SES_KEY, session); throw new Error(t('fr_reconnect')); }
  setSb(await r.json());
}
async function sbReq(path, o) {
  o = o || {};
  if (sbAuthed() && session.sb.exp - Date.now() < 60000) await sbRefresh();
  const h = { apikey: sbKey(), 'Content-Type': 'application/json' }; if (sbAuthed()) h.Authorization = 'Bearer ' + session.sb.at;
  if (o.prefer) h.Prefer = o.prefer;
  const r = await fetch(sbUrl() + path, { method: o.method || 'GET', headers: h, body: o.body ? JSON.stringify(o.body) : undefined });
  let j = null; try { j = await r.json(); } catch (e) { /* empty body */ }
  if (!r.ok) { const e = new Error((j && (j.message || j.msg || j.error_description)) || 'HTTP ' + r.status); e.status = r.status; e.code = j && j.code; throw e; }
  return j;
}
async function sbLogin(cred) {
  if (!session) return;
  try {
    const body = { provider: 'google', id_token: cred }; if (loginNonce) body.nonce = loginNonce;
    const r = await fetch(sbUrl() + '/auth/v1/token?grant_type=id_token', { method: 'POST', headers: { apikey: sbKey(), 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.msg || j.message || j.error_description || 'HTTP ' + r.status);
    setSb(j); await frLoad();
  } catch (e) { fr.err = e.message; toast(t('fr_connect_err', { e: e.message }), true); if (parseRoute().name === 'friends') render(); }
}
function renderFriends() { if (parseRoute().name === 'friends') { const v = $('#view'), top = v.scrollTop, a = document.activeElement, id = a && a.id, val = a && a.value; render(); v.scrollTop = top; if (id && $('#' + id)) { const el = $('#' + id); el.value = val; el.focus(); } } }
async function frLoad(silent) {
  if (!sbAuthed()) return;
  if (!silent) { fr.loading = true; fr.err = ''; renderFriends(); }
  try {
    const uid = session.sb.uid;
    if (!fr.me) { const rows = await sbReq('/rest/v1/profiles?select=*&id=eq.' + uid); fr.me = rows && rows[0] || null; }
    if (fr.me) {
      fr.list = await sbReq('/rest/v1/friendships?select=id,requester,addressee,status&or=(requester.eq.' + uid + ',addressee.eq.' + uid + ')');
      const ids = Array.from(new Set(fr.list.map(f => f.requester === uid ? f.addressee : f.requester))); fr.profs = {};
      if (ids.length) (await sbReq('/rest/v1/profiles?select=id,username,display_name,avatar,frame,level&id=in.(' + ids.join(',') + ')')).forEach(p => { fr.profs[p.id] = p; });
      const old = fr.inc; fr.inc = fr.list.filter(f => f.status === 'pending' && f.addressee === uid).length;
      if (silent && fr.inc > old) toast('👋 ' + t('fr_incoming') + ': ' + fr.inc, true);
      lastSig = [fr.me.display_name, fr.me.avatar, fr.me.frame, fr.me.level].join('|'); syncSoon();
    }
    fr.err = '';
  } catch (e) { fr.err = e.message; }
  fr.loading = false; if (!silent || parseRoute().name === 'friends') renderFriends(); renderNav();
}
function syncSoon() {
  if (!sbAuthed() || !fr || !fr.me) return;
  const sg = [state.profile.name, state.profile.avatar, state.profile.frame, state.level].join('|'); if (sg === lastSig) return;
  clearTimeout(syncT);
  syncT = setTimeout(async () => { try { await sbReq('/rest/v1/profiles?id=eq.' + session.sb.uid, { method: 'PATCH', prefer: 'return=minimal', body: { display_name: state.profile.name, avatar: state.profile.avatar, frame: state.profile.frame || 'none', level: state.level } }); lastSig = sg; } catch (e) { /* retry on next save */ } }, 2500);
}
const cleanName = v => String(v || '').trim().toLowerCase();
async function frSaveName() {
  const v = cleanName($('#frName').value); fr.nameErr = '';
  if (!/^[a-z0-9_]{3,20}$/.test(v)) { fr.nameErr = t('fr_name_bad'); renderFriends(); return; }
  try {
    const rows = await sbReq('/rest/v1/profiles?on_conflict=id', { method: 'POST', prefer: 'resolution=merge-duplicates,return=representation', body: { id: session.sb.uid, username: v, display_name: state.profile.name, avatar: state.profile.avatar, frame: state.profile.frame || 'none', level: state.level } });
    fr.me = rows && rows[0] || { id: session.sb.uid, username: v }; fr.editName = false; toast(t('fr_saved_name'), true); await frLoad(true);
  } catch (e) { fr.nameErr = (e.status === 409 || e.code === '23505') ? t('fr_name_taken') : t('fr_err', { e: e.message }); renderFriends(); }
}
async function frSearch() {
  const q = ($('#frQ').value || '').toLowerCase().replace(/[^a-z0-9_]/g, ''); fr.q = q;
  if (q.length < 2) { fr.results = 'short'; renderFriends(); return; }
  try { fr.results = await sbReq('/rest/v1/profiles?select=id,username,display_name,avatar,frame,level&username=like.' + encodeURIComponent(q.replace(/_/g, '\\_')) + '*&id=neq.' + session.sb.uid + '&order=username&limit=20'); }
  catch (e) { fr.results = []; fr.err = e.message; }
  renderFriends();
}
async function frDo(fn) { try { await fn(); await frLoad(true); if (fr.results && fr.results !== 'short') renderFriends(); } catch (e) { toast(t('fr_err', { e: e.message }), true); } }
const relOf = id => { const uid = session.sb.uid, f = fr.list.find(x => x.requester === id || x.addressee === id); if (!f) return null; return { f, kind: f.status === 'accepted' ? 'friend' : f.requester === uid ? 'out' : 'in' }; };
function personRow(p, btns) {
  return '<div class="frow">' + avatarHtml(p.avatar || '🦊', p.frame, 44) + '<div style="flex:1;min-width:0"><b>' + esc(p.display_name || p.username) + '</b><div class="muted small">@' + esc(p.username) + ' · ' + t('level') + ' ' + (p.level || 1) + '</div></div><div class="row">' + btns + '</div></div>';
}
function frSetupPanel() {
  return '<div class="panel"><h3>' + t('fr_setup_title') + '</h3><p class="muted small">' + esc(t('fr_setup_text')) + '</p><label class="field"><span>' + t('fr_url') + '</span><input id="sbUrl" type="text" value="' + esc(sbUrl()) + '" placeholder="https://xxxx.supabase.co"></label><label class="field"><span>' + t('fr_key') + '</span><input id="sbKey" type="text" value="' + esc(sbKey()) + '"></label><div class="row end"><button class="btn primary" data-a="fr-cfg">' + t('save') + '</button></div></div>';
}
function viewFriends() {
  let h = '<div class="page" style="max-width:860px"><div class="page-head"><div><h1>' + t('nav_friends') + '</h1><div class="muted small">' + esc(t('fr_hint')) + '</div></div></div>';
  if (!sbOn()) return h + frSetupPanel() + '</div>';
  if (!session) return h + '<div class="panel"><p>' + esc(t('fr_login_first')) + '</p><button class="btn primary" data-a="login">' + t('acct_signin') + '</button></div></div>';
  if (!sbAuthed()) return h + '<div class="panel"><p>' + esc(t('fr_reconnect')) + '</p>' + (fr.err ? '<p class="muted small">' + esc(fr.err) + '</p>' : '') + '<button class="btn primary" data-a="login">' + t('acct_signin') + '</button></div></div>';
  if (fr.loading && !fr.me) return h + '<div class="empty">' + t('fr_loading') + '</div></div>';
  if (fr.err && !fr.me) return h + '<div class="panel"><p>' + esc(t('fr_err', { e: fr.err })) + '</p><button class="btn" data-a="fr-refresh">' + t('fr_retry') + '</button></div></div>';
  if (!fr.me || fr.editName) {
    return h + '<div class="panel"><h3>' + t('fr_choose_name') + '</h3><p class="muted small">' + esc(t('fr_name_rules')) + '</p><div class="row"><input id="frName" type="text" maxlength="20" autocomplete="off" value="' + esc(fr.me ? fr.me.username : cleanName(state.profile.name).replace(/[^a-z0-9_]/g, '_')) + '" placeholder="' + esc(t('fr_name_ph')) + '" style="flex:1"><button class="btn primary" data-a="fr-name-save">' + t('fr_name_save') + '</button>' + (fr.me ? '<button class="btn" data-a="fr-name-cancel">' + t('cancel') + '</button>' : '') + '</div>' + (fr.nameErr ? '<p class="small" style="color:#ff7a7a">' + esc(fr.nameErr) + '</p>' : '') + '</div></div>';
  }
  const uid = session.sb.uid, mine = { avatar: state.profile.avatar, frame: state.profile.frame, display_name: state.profile.name, username: fr.me.username, level: state.level };
  h += '<div class="panel">' + personRow(mine, '<button class="btn sm" data-a="fr-name-edit">' + t('fr_change_name') + '</button>') + '</div>';
  h += '<div class="panel"><div class="row"><input id="frQ" type="search" autocomplete="off" value="' + esc(fr.q) + '" placeholder="' + esc(t('fr_search_ph')) + '" style="flex:1"><button class="btn primary" data-a="fr-search">' + ic('search') + ' ' + t('fr_search') + '</button></div>';
  if (fr.results === 'short') h += '<p class="muted small">' + t('fr_short') + '</p>';
  else if (Array.isArray(fr.results)) h += fr.results.length ? fr.results.map(p => { const rl = relOf(p.id); return personRow(p, !rl ? '<button class="btn primary sm" data-a="fr-add" data-id="' + p.id + '">' + ic('plus') + ' ' + t('fr_add') + '</button>' : rl.kind === 'friend' ? '<span class="badge ok">' + t('fr_is_friend') + '</span>' : rl.kind === 'out' ? '<span class="badge">' + t('fr_sent') + '</span>' : '<button class="btn primary sm" data-a="fr-accept" data-fid="' + rl.f.id + '" data-u="' + esc(p.username) + '">' + t('fr_accept') + '</button>'); }).join('') : '<p class="muted small">' + t('fr_none') + '</p>';
  h += '</div>';
  const inc = fr.list.filter(f => f.status === 'pending' && f.addressee === uid), out = fr.list.filter(f => f.status === 'pending' && f.requester === uid), fl = fr.list.filter(f => f.status === 'accepted');
  const P = f => fr.profs[f.requester === uid ? f.addressee : f.requester] || { username: '?', level: 1 };
  if (inc.length) h += '<div class="panel"><h3>' + t('fr_incoming') + ' (' + inc.length + ')</h3>' + inc.map(f => personRow(P(f), '<button class="btn primary sm" data-a="fr-accept" data-fid="' + f.id + '" data-u="' + esc(P(f).username) + '">' + t('fr_accept') + '</button><button class="btn sm" data-a="fr-del" data-fid="' + f.id + '">' + t('fr_decline') + '</button>')).join('') + '</div>';
  if (out.length) h += '<div class="panel"><h3>' + t('fr_outgoing') + '</h3>' + out.map(f => personRow(P(f), '<button class="btn sm" data-a="fr-del" data-fid="' + f.id + '">' + t('fr_cancel') + '</button>')).join('') + '</div>';
  h += '<div class="panel"><h3>' + t('fr_list') + ' (' + fl.length + ')</h3>' + (fl.length ? fl.map(f => personRow(P(f), '<button class="btn sm" data-a="fr-del" data-fid="' + f.id + '">' + t('fr_remove') + '</button>')).join('') : '<p class="muted small">' + t('fr_empty') + '</p>') + '</div>';
  return h + '</div>';
}

/* ================= shop ================= */
const AV100 = ['🎃','🦋','🐉','🦖','🦈','🐺','🦅','⚡','👻','🧙','🥷','🛸','🔮','👑','🌋','💎','🐯','🦁','🐻','🐨','🐰','🐹','🐭','🐮','🐷','🐵','🐔','🐤','🦆','🦇','🐝','🐞','🦂','🐢','🐍','🦎','🐊','🐳','🐬','🦭','🦀','🦞','🦐','🦑','🐡','🐠','🦩','🦚','🦜','🦔','🦦','🦥','🐘','🦏','🦒','🦓','🦘','🐫','🐎','🦌','🐗','🐅','🐆','🦬','🦣','🦤','🦃','🌵','🌴','🍄','🌸','🌻','🌈','🔥','🌙','⭐','🌟','💫','🍀','🍉','🍕','🍔','🍩','🍦','🎧','🎸','🎺','🥁','🎲','🎯','🎨','🏆','🏅','🧿','🪐','🧊','🪄','🎭','🛡','🗿'];
const AV_OLD = { '🎃': 30, '🦋': 35, '🐉': 40, '🦖': 40, '🦈': 50, '🐺': 50, '🦅': 50, '⚡': 60, '👻': 60, '🧙': 70, '🥷': 70, '🛸': 80, '🔮': 90, '👑': 100, '🌋': 100, '💎': 120 };
const FR_OLD = [['silver', 30, 'Zilver', 'Silver'], ['gold', 50, 'Goud', 'Gold'], ['pixel', 60, 'Pixel', 'Pixel'], ['neon', 80, 'Neon', 'Neon'], ['ice', 90, 'IJs', 'Ice'], ['rainbow', 120, 'Regenboog', 'Rainbow'], ['fire', 180, 'Vuur', 'Fire'], ['galaxy', 250, 'Sterrenstelsel', 'Galaxy']];
const HUE_NL = ['Rood', 'Oranje', 'Geel', 'Limoen', 'Groen', 'Turquoise', 'Cyaan', 'Blauw', 'Indigo', 'Paars', 'Roze', 'Magenta'];
const HUE_EN = ['Red', 'Orange', 'Yellow', 'Lime', 'Green', 'Teal', 'Cyan', 'Blue', 'Indigo', 'Purple', 'Pink', 'Magenta'];
const FT_NL = ['Effen', 'Verloop', 'Draaiend', 'Gestreept', 'Gloed', 'Dubbel', 'Puls', 'Stippen'], FT_EN = ['Solid', 'Gradient', 'Spinning', 'Striped', 'Glow', 'Double', 'Pulse', 'Dots'];
function frameSpec(i) { const h1 = (i * 37 + 11) % 360, h2 = (h1 + 40 + (i % 5) * 50) % 360; return { a: 'hsl(' + h1 + ',90%,58%)', b: 'hsl(' + h2 + ',90%,62%)', ty: i % 8, h1 }; }
const FX_ENG = [['lion', 13, { nl: 'Leeuw', en: 'Lion' }, 200], ['sea', 13, { nl: 'Zee', en: 'Ocean' }, 150], ['galaxy', 13, { nl: 'Galaxy', en: 'Galaxy' }, 250], ['fireworks', 13, { nl: 'Vuurwerk', en: 'Fireworks' }, 100], ['aurora', 12, { nl: 'Noorderlicht', en: 'Aurora' }, 220], ['storm', 12, { nl: 'Onweer', en: 'Storm' }, 180], ['snow', 12, { nl: 'Sneeuwval', en: 'Snowfall' }, 120], ['synth', 12, { nl: 'Synthwave', en: 'Synthwave' }, 230]];
const FXI = {};
const SHOP = {
  avatars: AV100.map(e => ({ id: e, price: AV_OLD[e] || 30 + ((AV100.indexOf(e) * 37) % 25) * 5 })),
  frames: FR_OLD.map(f => ({ id: f[0], price: f[1], name: { nl: f[2], en: f[3] } })),
  anims: []
};
for (let i = 0; SHOP.frames.length < 100; i++) { const sp = frameSpec(i); SHOP.frames.push({ id: 'g' + i, price: 40 + ((i * 29) % 23) * 10, name: { nl: HUE_NL[Math.floor(sp.h1 / 30)] + ' ' + FT_NL[sp.ty] + ' ' + (i + 1), en: HUE_EN[Math.floor(sp.h1 / 30)] + ' ' + FT_EN[sp.ty] + ' ' + (i + 1) } }); }
FX_ENG.forEach((e, ei) => { for (let k = 0; k < e[1]; k++) { const id = k ? e[0] + '-' + (k + 1) : e[0]; FXI[id] = { eng: e[0], sd: k, hue: k ? Math.round((k * 137.508 + ei * 40) % 360) : 0 }; SHOP.anims.push({ id, price: k ? 100 + ((k * 53 + ei * 31) % 25) * 12 : e[3], name: { nl: e[2].nl + (k ? ' ' + (k + 1) : ''), en: e[2].en + (k ? ' ' + (k + 1) : '') } }); } });
const NONE = { frames: { id: 'none', price: 0, name: { nl: 'Geen omranding', en: 'No frame' } }, anims: { id: 'none', price: 0, name: { nl: 'Geen animatie', en: 'No animation' } } };
const ROT_MS = 8 * 3600 * 1000, ROT_N = 10;
const shopSlot = () => Math.floor(Date.now() / ROT_MS);
const rotCache = {};
function rotation(k) {
  const sl = shopSlot(), key = k + sl; if (rotCache[key]) return rotCache[key];
  const arr = SHOP[k].slice(), r = rng(sl * 131 + ['avatars', 'frames', 'anims'].indexOf(k) * 17 + 7);
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), x = arr[i]; arr[i] = arr[j]; arr[j] = x; }
  Object.keys(rotCache).forEach(x => { if (x.indexOf(k) === 0 && x !== key) delete rotCache[x]; });
  return rotCache[key] = arr.slice(0, ROT_N);
}
let lastShopSlot = shopSlot();
const itemById = (k, id) => SHOP[k].find(x => x.id === id) || (id === 'none' && NONE[k]) || null;
const ownsAvatar = e => AVATARS.indexOf(e) >= 0 || state.owned.avatars.indexOf(e) >= 0;
const ownsFrame = id => id === 'none' || state.owned.frames.indexOf(id) >= 0;
const ownedAvatars = () => AVATARS.concat(state.owned.avatars);
const owns = (k, id) => k === 'avatars' ? ownsAvatar(id) : k === 'frames' ? ownsFrame(id) : (id === 'none' || state.owned.anims.indexOf(id) >= 0);
const isEq = (k, id) => k === 'avatars' ? state.profile.avatar === id : (state.profile[k === 'frames' ? 'frame' : 'anim'] || 'none') === id;
const itemName = (k, it) => k === 'avatars' ? it.id : it.name[state.lang];
function avatarHtml(e, frame, sz) {
  frame = frame || 'none'; const m = /^g(\d+)$/.exec(frame);
  if (m) { const sp = frameSpec(+m[1]); return '<span class="avf f-gen f-t' + sp.ty + '" style="--sz:' + sz + 'px;--a:' + sp.a + ';--b:' + sp.b + '"><span class="avf-in">' + e + '</span></span>'; }
  return '<span class="avf f-' + esc(frame) + '" style="--sz:' + sz + 'px"><span class="avf-in">' + e + '</span></span>';
}
function spend(n, src) { state.coins -= n; state.coinLog.unshift({ ts: Date.now(), src, n: -n }); state.coinLog = state.coinLog.slice(0, 40); }
function fmtHms(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 3600) + ':' + String(Math.floor(sec / 60) % 60).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0'); }
const shopEta = () => ((shopSlot() + 1) * ROT_MS - Date.now()) / 1000;
function shopCard(k, it) {
  const p = state.profile, own = owns(k, it.id), eq = isEq(k, it.id);
  const prev = k === 'avatars' ? avatarHtml(it.id, p.frame, 72) : k === 'frames' ? avatarHtml(p.avatar, it.id, 72) : (it.id === 'none' ? '<div class="fx-tile none"></div>' : '<canvas class="fx-tile" data-fxtile="' + esc(it.id) + '" width="220" height="130"></canvas>');
  let btn;
  if (eq) btn = '<button class="btn" disabled>' + ic('check') + ' ' + t('equipped') + '</button>';
  else if (own) btn = '<button class="btn primary" data-a="shop-equip" data-k="' + k + '" data-id="' + esc(it.id) + '">' + t('equip') + '</button>';
  else if (state.coins >= it.price) btn = '<button class="btn primary" data-a="shop-buy" data-k="' + k + '" data-id="' + esc(it.id) + '">' + t('buy') + ' · 🪙 ' + it.price + '</button>';
  else btn = '<button class="btn" disabled>' + esc(t('need_coins', { n: it.price - state.coins })) + '</button>';
  const pv = k === 'anims' && it.id !== 'none' ? '<button class="btn sm" data-a="fx-preview" data-id="' + esc(it.id) + '">' + ic('play') + ' ' + t('fx_preview') + '</button>' : '';
  return '<div class="shop-card">' + prev + '<div class="shop-name">' + (k === 'avatars' ? '🪙 ' + it.price : esc(it.name[state.lang])) + '</div>' + (k !== 'avatars' && it.price ? '<div class="muted small">🪙 ' + it.price + '</div>' : '') + pv + btn + '</div>';
}
function viewShop() {
  const tab = ui.shopTab, p = state.profile, rot = rotation(tab), ids = rot.map(x => x.id);
  const inv = SHOP[tab].filter(x => ids.indexOf(x.id) < 0 && owns(tab, x.id));
  if (tab !== 'avatars') inv.unshift(NONE[tab]);
  const tb = (k, key) => '<button class="tab' + (tab === k ? ' on' : '') + '" data-a="shop-tab" data-v="' + k + '">' + t(key) + '</button>';
  if (tab === 'anims') setTimeout(drawTiles, 0);
  return '<div class="page"><div class="page-head"><div><h1>' + t('nav_shop') + '</h1><div class="muted small">' + esc(t('shop_hint')) + '</div></div><div class="coin-big">🪙 ' + state.coins + '</div></div>' +
    boostPanel() + '<div class="panel row">' + avatarHtml(p.avatar, p.frame, 64) + '<div><b>' + esc(p.name) + '</b><div class="muted small">' + t('shop_preview') + '</div></div></div>' +
    '<div class="tabs">' + tb('avatars', 'shop_avatars') + tb('frames', 'shop_frames') + tb('anims', 'shop_anims') + '</div>' +
    '<p class="muted small">' + esc(t('shop_rot', { n: SHOP[tab].length })) + ' <b>' + t('shop_new_in') + ' <span id="shopTimer">' + fmtHms(shopEta()) + '</span></b>' + (tab === 'anims' ? ' · ' + esc(t('fx_hint')) : '') + '</p>' +
    '<div class="shop-grid">' + rot.map(it => shopCard(tab, it)).join('') + '</div>' +
    (inv.length ? '<h3 style="margin:26px 0 10px">' + t('shop_owned') + '</h3><div class="shop-grid">' + inv.map(it => shopCard(tab, it)).join('') + '</div>' : '') + '</div>';
}

/* ================= profile entrance animations (canvas) ================= */
const FXD = 4.6, sprCache = {};
function spr(col) {
  if (sprCache[col]) return sprCache[col];
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(' + col + ',1)'); g.addColorStop(0.25, 'rgba(' + col + ',.55)'); g.addColorStop(1, 'rgba(' + col + ',0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); sprCache[col] = c; return c;
}
function glow(ctx, col, x, y, r, a) { if (a <= 0.003 || r <= 0) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(spr(col), x - r, y - r, r * 2, r * 2); }
const c01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const ease = x => { x = c01(x); return x * x * (3 - 2 * x); };
const FX = {};

/* ---- galaxy ---- */
FX.galaxy = {
  init(sd) {
    const r = rng(11 + (sd || 0) * 977), st = [], bg = [], sh = [];
    for (let i = 0; i < 2600; i++) { const rr = Math.pow(r(), 1.5), arm = i % 2, sc = (r() - 0.5) * (0.25 + rr * 0.4); st.push({ r: rr, a: arm * Math.PI + rr * 5.4 + sc * 2.4, s: 0.6 + r() * 1.7, b: rr < 0.18 ? '255,226,170' : rr < 0.55 ? '200,205,255' : '120,160,255' }); }
    for (let i = 0; i < 230; i++) bg.push({ x: r(), y: r(), s: 0.5 + r() * 1.4, p: r() * 6.28, f: 1 + r() * 3 });
    for (let i = 0; i < 4; i++) sh.push({ t0: 1.5 + i * 0.85 + r() * 0.3, y: r() * 0.45, x: 0.35 + r() * 0.6 });
    return { st, bg, sh };
  },
  draw(ctx, w, h, t, d) {
    const cx = w / 2, cy = h * 0.46, R = Math.min(w, h) * 0.52;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.75); g.addColorStop(0, '#1b1040'); g.addColorStop(0.45, '#080818'); g.addColorStop(1, '#010208');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    d.bg.forEach(s => { ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(t * s.f + s.p)); ctx.fillStyle = '#fff'; ctx.fillRect(s.x * w, s.y * h, s.s, s.s); });
    const zoom = 0.2 + 0.8 * ease(t / 1.8), rot = t * 0.22 + (1 - ease(t / 1.8)) * 2.4, tl = -0.5;
    [['110,60,255', 0.2, 0.0, 0.9], ['255,60,170', 2.1, 1.0, 0.7], ['50,150,255', 4.2, 2.0, 1.0]].forEach(n => {
      const ang = n[1] + t * 0.12; glow(ctx, n[0], cx + Math.cos(ang) * R * 0.35 * zoom, cy + Math.sin(ang) * R * 0.22 * zoom, R * 1.15 * n[3] * zoom, 0.28 * ease(t / 1.2));
    });
    const ca = Math.cos(tl), sa = Math.sin(tl);
    for (let i = 0; i < d.st.length; i++) {
      const s = d.st[i], ang = s.a + rot * (0.5 / (0.25 + s.r)) * 0.6;
      const x0 = Math.cos(ang) * s.r * R * zoom, y0 = Math.sin(ang) * s.r * R * zoom * 0.48;
      const px = cx + x0 * ca - y0 * sa, py = cy + x0 * sa + y0 * ca, sz = s.s * (2.2 + zoom * 2.2);
      ctx.globalAlpha = 0.55 + 0.4 * (1 - s.r); ctx.drawImage(spr(s.b), px - sz, py - sz, sz * 2, sz * 2);
    }
    glow(ctx, '255,225,170', cx, cy, R * 0.42 * zoom, 0.95); glow(ctx, '255,255,255', cx, cy, R * 0.16 * zoom, 0.9);
    if (t < 1.1) {
      const p = t / 1.1; ctx.lineWidth = 1.5; ctx.strokeStyle = '#cfe0ff';
      for (let i = 0; i < 150; i++) { const a = i * 2.399, r0 = p * p * Math.max(w, h) * 0.7 * (0.3 + (i % 7) / 7), r1 = r0 + p * 160 * (0.4 + (i % 5) / 5); ctx.globalAlpha = (1 - p) * 0.8; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.stroke(); }
    }
    d.sh.forEach(s => {
      const p = (t - s.t0) / 0.55; if (p < 0 || p > 1) return;
      const hx = s.x * w - p * w * 0.4, hy = s.y * h + p * h * 0.22, tx = hx + w * 0.12, ty = hy - h * 0.066;
      const lg = ctx.createLinearGradient(hx, hy, tx, ty); lg.addColorStop(0, 'rgba(255,255,255,1)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = 1 - Math.abs(p - 0.5) * 1.2; ctx.strokeStyle = lg; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke(); glow(ctx, '220,235,255', hx, hy, 9, 1);
    });
  }
};

/* ---- ocean ---- */
function drawFish(ctx, x, y, s, dir, wag, c1, c2, shark) {
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
  const g = ctx.createLinearGradient(0, -14, 0, 14); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(30, 0); ctx.bezierCurveTo(18, -15, -6, -14, -18, -2); ctx.lineTo(-34, -12 + wag); ctx.lineTo(-29, wag * 0.5); ctx.lineTo(-34, 12 + wag); ctx.lineTo(-18, 2); ctx.bezierCurveTo(-6, 14, 18, 15, 30, 0); ctx.fill();
  if (shark) { ctx.beginPath(); ctx.moveTo(8, -13); ctx.lineTo(-10, -14); ctx.lineTo(-3, -34); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(6, 8); ctx.lineTo(-6, 12); ctx.lineTo(-12, 26); ctx.closePath(); ctx.fill(); }
  else { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(21, -3, 1.8, 0, 7); ctx.fill(); }
  ctx.restore();
}
FX.sea = {
  init(sd) {
    const r = rng(5 + (sd || 0) * 977), fish = [], bub = [];
    for (let s = 0; s < 3; s++) { const dir = s % 2 ? -1 : 1, ly = 0.3 + s * 0.2, hue = [['#ffd36b', '#ff8a3d'], ['#7fe3ff', '#2a8bd6'], ['#ff9fc0', '#c84a86']][s]; for (let i = 0; i < 9; i++) fish.push({ dir, ly: ly + (r() - 0.5) * 0.12, x0: r(), sp: 0.12 + r() * 0.03 + s * 0.02, sz: 0.55 + r() * 0.35, ph: r() * 6.28, c: hue, off: (r() - 0.5) * 0.12 }); }
    for (let i = 0; i < 80; i++) bub.push({ x: r(), sp: 40 + r() * 90, sz: 1.5 + r() * 5, ph: r() * 6.28, t0: r() * 2.4 });
    const rays = []; for (let i = 0; i < 7; i++) rays.push({ x: r(), w: 0.05 + r() * 0.08, sk: 0.18 + r() * 0.12, ph: r() * 6.28, sp: 0.4 + r() * 0.5 });
    return { fish, bub, rays };
  },
  draw(ctx, w, h, t, d) {
    const sky = ctx.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#061a33'); sky.addColorStop(1, '#2a6f93'); ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    const lvl = ease(t / 1.7), surf = h * (1.04 - 1.22 * lvl);
    const wy = x => surf + Math.sin(x * 0.011 + t * 3.2) * 16 + Math.sin(x * 0.023 - t * 2.1) * 8 + Math.sin(x * 0.005 + t) * 12;
    const wg = ctx.createLinearGradient(0, Math.max(0, surf), 0, h); wg.addColorStop(0, '#32c3dd'); wg.addColorStop(0.35, '#0b79ad'); wg.addColorStop(1, '#021a3b');
    ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(0, h + 4); for (let x = 0; x <= w + 8; x += 8) ctx.lineTo(x, wy(x)); ctx.lineTo(w, h + 4); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.moveTo(0, h + 4); for (let x = 0; x <= w + 8; x += 8) ctx.lineTo(x, wy(x)); ctx.lineTo(w, h + 4); ctx.closePath(); ctx.clip();
    ctx.globalCompositeOperation = 'lighter';
    d.rays.forEach(r => { const x0 = r.x * w + Math.sin(t * r.sp + r.ph) * 60, top = Math.max(0, surf), len = h - top; const g = ctx.createLinearGradient(0, top, 0, h); g.addColorStop(0, 'rgba(190,245,255,.32)'); g.addColorStop(1, 'rgba(190,245,255,0)'); ctx.globalAlpha = (0.5 + 0.5 * Math.sin(t * 1.3 + r.ph)) * 0.75; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, top); ctx.lineTo(x0 + r.w * w, top); ctx.lineTo(x0 + r.w * w + r.sk * len, h); ctx.lineTo(x0 + r.sk * len - r.w * w * 0.6, h); ctx.closePath(); ctx.fill(); });
    for (let i = 0; i < 46; i++) { const px = ((i * 97) % 100) / 100 * w + Math.sin(t * 0.8 + i) * 20, py = Math.max(0, surf) + (((i * 53) % 100) / 100) * (h - Math.max(0, surf)) * 0.55; glow(ctx, '200,245,255', px, py, 10 + (i % 5) * 4, 0.14 + 0.1 * Math.sin(t * 2 + i)); }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    const sw = ease((t - 0.9) / 3.6); if (sw > 0 && sw < 1) { drawFish(ctx, -0.25 * w + sw * 1.5 * w, h * 0.5 + Math.sin(t * 0.9) * 14, Math.min(w, h) / 85, 1, Math.sin(t * 3) * 7, 'rgba(8,38,78,.92)', 'rgba(3,18,48,.95)', true); }
    d.fish.forEach(f => { const x = f.dir > 0 ? ((f.x0 + t * f.sp) % 1.3 - 0.15) * w : (1.15 - ((f.x0 + t * f.sp) % 1.3)) * w; const y = (f.ly + Math.sin(t * 1.3 + f.ph) * 0.02 + f.off) * h; if (y < surf + 10) return; ctx.globalAlpha = ease((t - 0.8) / 0.6); drawFish(ctx, x, y, f.sz * Math.min(w, h) / 420, f.dir, Math.sin(t * 9 + f.ph) * 4, f.c[0], f.c[1]); });
    ctx.globalAlpha = 1; ctx.lineWidth = 1.4;
    d.bub.forEach(b => { const tt = t - b.t0; if (tt < 0.9) return; const y = h + 10 - (tt - 0.9) * b.sp * 2.4, x = b.x * w + Math.sin(tt * 2 + b.ph) * 10; if (y < surf || y > h) return; ctx.globalAlpha = 0.7; ctx.strokeStyle = 'rgba(220,250,255,.75)'; ctx.beginPath(); ctx.arc(x, y, b.sz, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(x - b.sz * 0.35, y - b.sz * 0.35, b.sz * 0.25, 0, 7); ctx.fill(); });
    ctx.restore(); ctx.globalAlpha = 1;
    if (surf > -20 && surf < h) { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 0; x <= w + 8; x += 8) { const y = wy(x); x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(160,240,255,.5)'; ctx.lineWidth = 8; ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; }
  }
};

/* ---- fireworks ---- */
FX.fireworks = {
  init(sd) {
    const r = rng(23 + (sd || 0) * 977), cols = [['255,90,70', '255,200,120'], ['90,200,255', '200,240,255'], ['255,230,90', '255,255,200'], ['190,110,255', '255,170,255'], ['110,255,170', '220,255,230'], ['255,140,210', '255,220,240']];
    const bursts = []; for (let i = 0; i < 8; i++) { const n = 110 + Math.floor(r() * 40), ps = []; for (let j = 0; j < n; j++) { const a = j / n * 6.2832 + r() * 0.1, kind = i % 3; ps.push({ a, v: kind === 1 ? 300 : 120 + r() * 260, r: r() }); } bursts.push({ t0: 0.8 + i * 0.5, x: 0.14 + r() * 0.72, y: 0.16 + r() * 0.34, c: cols[i % cols.length], kind: i % 3, ps }); }
    const bld = []; let x = -10; while (x < 1100) { const bw = 30 + r() * 50, bh = 50 + r() * 130; bld.push({ x, bw, bh, win: Array.from({ length: 14 }, () => [r(), r(), r() > 0.55]) }); x += bw + r() * 6; }
    return { bursts, bld };
  },
  draw(ctx, w, h, t, d) {
    const sc = Math.min(w, h) / 700, sky = ctx.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#02030d'); sky.addColorStop(0.65, '#150d33'); sky.addColorStop(1, '#3a1a4a'); ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    d.bursts.forEach(b => { const tau = t - b.t0, bx = b.x * w, by = b.y * h;
      if (tau > -0.6 && tau < 0) { const p = ease((tau + 0.6) / 0.6), x = bx + Math.sin(tau * 9) * 4, y = h * 0.92 + (by - h * 0.92) * p; for (let k = 0; k < 8; k++) glow(ctx, '255,210,150', x, y + k * 9, 5 - k * 0.4, 0.9 - k * 0.1); glow(ctx, '255,240,200', x, y, 12, 1); return; }
      if (tau < 0) return;
      const life = b.kind === 2 ? 2.8 : 2.1; if (tau > life) return;
      glow(ctx, b.c[1], bx, by, 420 * sc * Math.exp(-tau * 7), 0.5 * Math.exp(-tau * 6));
      const k = b.kind === 2 ? 1.5 : 2.2, grav = (b.kind === 2 ? 150 : 70) * sc;
      b.ps.forEach(p => { for (let j = 0; j < (b.kind === 2 ? 5 : 4); j++) { const tt = tau - j * 0.035; if (tt < 0) continue; const dist = p.v * sc * (1 - Math.exp(-k * tt)) / k * 2.2, x = bx + Math.cos(p.a) * dist, y = by + Math.sin(p.a) * dist + grav * tt * tt; const f = Math.pow(c01(1 - tt / life), 1.4) * (0.7 + 0.3 * Math.sin(tt * 40 + p.r * 20)); glow(ctx, j ? b.c[0] : b.c[1], x, y, (j ? 4 - j * 0.6 : 7) * (0.6 + sc), f * (j ? 0.55 : 1)); } });
    });
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    const base = h - 4, k = w / 1000; ctx.fillStyle = '#05060f';
    d.bld.forEach(b => { const x = b.x * k * 1.05, bw = b.bw * k * 1.05, bh = b.bh * (h / 700); ctx.fillRect(x, base - bh, bw, bh + 4); ctx.fillStyle = 'rgba(255,205,120,.65)'; b.win.forEach(wn => { if (wn[2]) ctx.fillRect(x + 4 + wn[0] * (bw - 10), base - bh + 6 + wn[1] * (bh - 14), 3, 4); }); ctx.fillStyle = '#05060f'; });
  }
};

/* ---- lion ---- */
FX.lion = {
  init(sd) {
    const r = rng(7 + (sd || 0) * 977), man = [], emb = [];
    for (let i = 0; i < 230; i++) man.push({ a: i / 230 * 6.2832 + (r() - 0.5) * 0.04, r0: 58 + r() * 20, L: 46 + r() * 44, c: (r() - 0.5) * 0.7, ph: r() * 6.28, k: r() });
    for (let i = 0; i < 110; i++) emb.push({ x: r(), sp: 60 + r() * 160, off: r(), sz: 2 + r() * 6, ph: r() * 6.28 });
    return { man, emb };
  },
  draw(ctx, w, h, t, d) {
    const roar = ease((t - 1.0) / 0.35) * (1 - ease((t - 3.5) / 0.6)), appear = ease(t / 0.9);
    const cx = w / 2, cy = h * 0.5, S = Math.min(w, h) / 400 * (0.7 + 0.3 * appear + 0.12 * roar);
    ctx.save();
    if (roar > 0.05) ctx.translate(Math.sin(t * 83) * 3 * roar, Math.cos(t * 71) * 3 * roar);
    const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.75); bg.addColorStop(0, '#9a3d06'); bg.addColorStop(0.5, '#3a1202'); bg.addColorStop(1, '#0c0301'); ctx.fillStyle = bg; ctx.fillRect(-10, -10, w + 20, h + 20);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 22; i++) { const a = i / 22 * 6.2832 + t * 0.3, a2 = a + 0.1, R = Math.max(w, h); ctx.globalAlpha = (0.05 + 0.06 * roar) * (0.6 + 0.4 * Math.sin(t * 3 + i)); ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.lineTo(cx + Math.cos(a2) * R, cy + Math.sin(a2) * R); ctx.fill(); }
    glow(ctx, '255,140,30', cx, cy, 330 * S * (0.9 + 0.2 * roar), 0.55 * appear);
    d.emb.forEach(e => { const tt = t * e.sp + e.off * h * 1.4, y = h + 20 - (tt % (h * 1.4)), x = e.x * w + Math.sin(t * 2 + e.ph) * 25; glow(ctx, e.sz > 5 ? '255,170,50' : '255,110,30', x, y, e.sz * 3.2, (0.5 + 0.5 * Math.sin(t * 9 + e.ph)) * (1 - y / h * 0.3)); });
    ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = appear;
    if (roar > 0.05) ctx.translate(Math.sin(t * 83) * 3 * roar, Math.cos(t * 71) * 3 * roar);
    ctx.translate(cx, cy + 6 * S - 14 * roar * S); ctx.scale(S, S); ctx.rotate(-0.05 * roar);
    const man = (pass) => d.man.forEach(m => {
      const sh = pass === 0 ? 1.18 : pass === 1 ? 0.92 : 0.66, L = m.L * sh * (1 + 0.14 * roar) * (m.a > 0.4 && m.a < 2.7 ? 0.78 : 1);
      const wave = Math.sin(t * 2.4 + m.ph) * 5 * (1 + roar), a = m.a + wave * 0.004, ca = Math.cos(a), sa = Math.sin(a);
      const x0 = ca * m.r0, y0 = sa * m.r0 * 1.08, x1 = ca * (m.r0 + L) + Math.sin(t * 2 + m.ph) * 4, y1 = sa * (m.r0 + L) * 1.08 + Math.cos(t * 1.7 + m.ph) * 3;
      const mx = (x0 + x1) / 2 - sa * m.c * L * 0.6, my = (y0 + y1) / 2 + ca * m.c * L * 0.6;
      ctx.lineCap = 'round'; ctx.lineWidth = pass === 0 ? 8 : pass === 1 ? 6 : 3.6;
      ctx.strokeStyle = pass === 0 ? 'rgb(' + (92 + m.k * 20 | 0) + ',38,8)' : pass === 1 ? 'rgb(' + (170 + m.k * 30 | 0) + ',' + (78 + m.k * 20 | 0) + ',10)' : 'rgb(255,' + (160 + m.k * 60 | 0) + ',' + (40 + m.k * 50 | 0) + ')';
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke();
    });
    man(0); man(1);
    [-1, 1].forEach(s => { ctx.fillStyle = '#9a5a1e'; ctx.beginPath(); ctx.arc(s * 56, -58, 23, 0, 7); ctx.fill(); ctx.fillStyle = '#5a2412'; ctx.beginPath(); ctx.arc(s * 56, -57, 13, 0, 7); ctx.fill(); });
    man(2);
    const fg = ctx.createRadialGradient(0, -14, 8, 0, 6, 82); fg.addColorStop(0, '#f2c473'); fg.addColorStop(0.6, '#c98a3c'); fg.addColorStop(1, '#7d4814'); ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(0, 6, 64, 70, 0, 0, 7); ctx.fill();
    const jaw = roar * 40, lipY = 38, lowY = lipY + jaw;
    if (jaw > 1) {
      const mg = ctx.createLinearGradient(0, lipY, 0, lowY); mg.addColorStop(0, '#2a0405'); mg.addColorStop(1, '#a01515'); ctx.fillStyle = mg; ctx.beginPath(); ctx.ellipse(0, lipY + jaw / 2, 27 + jaw * 0.22, jaw / 2 + 2, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#d4606c'; ctx.beginPath(); ctx.ellipse(0, lowY - 4, 15, 4 + jaw * 0.1, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#f6efe0'; [-1, 1].forEach(s => { ctx.beginPath(); ctx.moveTo(s * 12, lowY + 1); ctx.lineTo(s * 17, lowY + 1); ctx.lineTo(s * 14.5, lowY - 11); ctx.fill(); });
    }
    const cg = ctx.createLinearGradient(0, lowY - 4, 0, lowY + 24); cg.addColorStop(0, '#e6bd7c'); cg.addColorStop(1, '#a8702e'); ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(0, lowY + 10, 25, 14, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#f5d9a0'; [-1, 1].forEach(s => { ctx.beginPath(); ctx.ellipse(s * 14, 27, 22, 12, 0, 0, 7); ctx.fill(); });
    if (jaw > 1) { ctx.fillStyle = '#fbf6ea'; [-1, 1].forEach(s => { ctx.beginPath(); ctx.moveTo(s * 11, lipY - 1); ctx.lineTo(s * 19, lipY - 1); ctx.lineTo(s * 15, lipY + 14 + jaw * 0.18); ctx.fill(); }); }
    ctx.strokeStyle = 'rgba(90,40,10,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(0, lipY); ctx.stroke();
    ctx.fillStyle = '#f0c985'; ctx.beginPath(); ctx.moveTo(-9, -30); ctx.lineTo(9, -30); ctx.lineTo(13, 10); ctx.lineTo(-13, 10); ctx.fill();
    ctx.fillStyle = '#3a1c10'; ctx.beginPath(); ctx.moveTo(-15, 10); ctx.quadraticCurveTo(0, 6, 15, 10); ctx.quadraticCurveTo(10, 26, 0, 27); ctx.quadraticCurveTo(-10, 26, -15, 10); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.ellipse(-4, 12, 5, 2, 0, 0, 7); ctx.fill();
    [-1, 1].forEach(s => {
      ctx.save(); ctx.translate(s * 27, -15); ctx.rotate(s * (-0.35 - 0.2 * roar));
      ctx.fillStyle = '#2a1206'; ctx.beginPath(); ctx.ellipse(0, 0, 14, 8 - roar * 2.5, 0, 0, 7); ctx.fill();
      const eg = ctx.createRadialGradient(0, 0, 1, 0, 0, 12); eg.addColorStop(0, '#fff3a0'); eg.addColorStop(0.6, '#ffb000'); eg.addColorStop(1, '#c86a00'); ctx.fillStyle = eg; ctx.beginPath(); ctx.ellipse(0, 0, 11, 6 - roar * 2, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(0, 0, 2.4, 5.2 - roar * 1.6, 0, 0, 7); ctx.fill(); ctx.restore();
      ctx.strokeStyle = 'rgba(58,24,6,.9)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(s * 44, -34 + roar * 4); ctx.lineTo(s * 12, -22 - roar * 3); ctx.stroke();
    });
    ctx.restore(); ctx.save();
    if (roar > 0.05) ctx.translate(Math.sin(t * 83) * 3 * roar, Math.cos(t * 71) * 3 * roar);
    ctx.globalCompositeOperation = 'lighter';
    const ex = cx, ey = cy + (6 - 14 * roar) * S;
    glow(ctx, '255,190,60', ex - 27 * S, ey - 15 * S, 30 * S, 0.5 * roar * appear); glow(ctx, '255,190,60', ex + 27 * S, ey - 15 * S, 30 * S, 0.5 * roar * appear);
    for (let i = 0; i < 5; i++) { const tt = t - (1.3 + i * 0.32); if (tt < 0 || tt > 1.5) continue; const rr = tt * Math.min(w, h) * 0.55 + 40; ctx.globalAlpha = (1 - tt / 1.5) * 0.7; ctx.strokeStyle = 'rgb(255,170,60)'; ctx.lineWidth = 6 * (1 - tt / 1.5) + 1; ctx.beginPath(); ctx.arc(ex, ey + 40 * S, rr, 0, 7); ctx.stroke(); }
    ctx.restore();
  }
};

/* ---- aurora ---- */
FX.aurora = {
  init(sd) {
    const r = rng(31 + sd * 977), bg = [], m = [];
    for (let i = 0; i < 200; i++) bg.push({ x: r(), y: r() * 0.7, s: 0.5 + r() * 1.4, p: r() * 6.28, f: 1 + r() * 3 });
    for (let i = 0; i < 60; i++) m.push(r());
    return { bg, m, ph: [r() * 6, r() * 6, r() * 6, r() * 6] };
  },
  draw(ctx, w, h, t, d) {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#01030c'); g.addColorStop(0.6, '#07162e'); g.addColorStop(1, '#0d2c3c'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    d.bg.forEach(s => { ctx.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(t * s.f + s.p)); ctx.fillStyle = '#fff'; ctx.fillRect(s.x * w, s.y * h, s.s, s.s); });
    const fade = ease(t / 1.3), len = h * 0.46, cols = [[80, 255, 170], [90, 200, 255], [170, 90, 255], [80, 255, 210]];
    for (let L = 0; L < 4; L++) {
      const c = cols[L], lg = ctx.createLinearGradient(0, 0, 0, len); lg.addColorStop(0, 'rgba(' + c + ',0)'); lg.addColorStop(0.3, 'rgba(' + c + ',.9)'); lg.addColorStop(0.65, 'rgba(' + c + ',.35)'); lg.addColorStop(1, 'rgba(' + c + ',0)'); ctx.fillStyle = lg;
      for (let x = 0; x < w; x += 3) {
        const wv = Math.sin(x * 0.006 + t * 0.7 * (1 + L * 0.2) + d.ph[L]) * 0.5 + Math.sin(x * 0.013 - t * 0.9 + L) * 0.3, top = h * (0.04 + L * 0.07 + wv * 0.12);
        ctx.globalAlpha = c01(fade * (0.32 + 0.22 * Math.sin(x * 0.02 + t * 1.5 + L * 2)));
        ctx.save(); ctx.translate(0, top); ctx.fillRect(x, 0, 3, len); ctx.restore();
      }
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = '#02070e'; ctx.beginPath(); ctx.moveTo(0, h);
    for (let i = 0; i < d.m.length; i++) { const x = i / (d.m.length - 1) * w; ctx.lineTo(x, h * (0.84 - d.m[i] * 0.12 - Math.sin(i * 0.3) * 0.03)); } ctx.lineTo(w, h); ctx.fill();
  }
};

/* ---- storm ---- */
FX.storm = {
  init(sd) {
    const r = rng(41 + sd * 977), rain = [], bolts = [];
    for (let i = 0; i < 280; i++) rain.push({ x: r(), sp: 700 + r() * 600, off: r(), len: 10 + r() * 18 });
    [0.9, 1.9, 2.6, 3.4].forEach(t0 => { const pts = [[0.15 + r() * 0.7, 0]]; for (let i = 1; i <= 14; i++) pts.push([pts[i - 1][0] + (r() - 0.5) * 0.09, i / 14 * (0.55 + r() * 0.2)]); bolts.push({ t0, pts }); });
    return { rain, bolts };
  },
  draw(ctx, w, h, t, d) {
    let fl = 0; d.bolts.forEach(b => { const tt = t - b.t0; if (tt > 0) fl = Math.max(fl, Math.exp(-tt * 7) + (tt > 0.14 ? 0.6 * Math.exp(-(tt - 0.14) * 9) : 0)); });
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#04050a'); g.addColorStop(1, '#161e30'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 16; i++) glow(ctx, '95,110,140', ((i * 0.13 + t * 0.012) % 1.2 - 0.1) * w, h * (0.08 + (i % 4) * 0.07), h * 0.34, 0.3 + fl * 0.5);
    d.bolts.forEach(b => { const tt = t - b.t0; if (tt < 0 || tt > 0.4) return; const a = (tt < 0.14 ? 1 : tt < 0.2 ? 0 : 0.7) * (1 - tt / 0.5); if (a <= 0) return;
      ctx.beginPath(); b.pts.forEach((p, i) => i ? ctx.lineTo(p[0] * w, p[1] * h) : ctx.moveTo(p[0] * w, p[1] * h)); ctx.globalAlpha = a * 0.4; ctx.strokeStyle = '#7aa8ff'; ctx.lineWidth = 14; ctx.stroke(); ctx.globalAlpha = a; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
      const mid = b.pts[6]; ctx.beginPath(); ctx.moveTo(mid[0] * w, mid[1] * h); ctx.lineTo(mid[0] * w + w * 0.08, mid[1] * h + h * 0.18); ctx.lineTo(mid[0] * w + w * 0.05, mid[1] * h + h * 0.3); ctx.lineWidth = 2; ctx.stroke(); });
    ctx.globalAlpha = 1; ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(180,200,235,.38)';
    d.rain.forEach(p => { const y = (t * p.sp + p.off * h * 1.3) % (h * 1.3) - 20, x = p.x * w - y * 0.12; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + p.len); ctx.stroke(); });
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = '#05070d'; ctx.fillRect(0, h * 0.93, w, h * 0.07);
    ctx.fillStyle = 'rgba(255,255,255,' + fl * 0.35 + ')'; ctx.fillRect(0, 0, w, h);
  }
};

/* ---- snow ---- */
FX.snow = {
  init(sd) {
    const r = rng(51 + sd * 977), fl = [], tr = [], st = [];
    for (let i = 0; i < 420; i++) fl.push({ x: r(), sp: 30 + r() * 90, off: r(), sz: 1.5 + r() * 4.5, ph: r() * 6.28 });
    for (let i = 0; i < 22; i++) tr.push({ x: r(), s: 0.7 + r() * 0.9 });
    for (let i = 0; i < 120; i++) st.push({ x: r(), y: r() * 0.55, s: 0.5 + r() * 1.2, p: r() * 6.28 });
    return { fl, tr, st };
  },
  draw(ctx, w, h, t, d) {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#040a1c'); g.addColorStop(0.6, '#133058'); g.addColorStop(1, '#2d4f7e'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    d.st.forEach(s => { ctx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 1.5 + s.p)); ctx.fillStyle = '#fff'; ctx.fillRect(s.x * w, s.y * h, s.s, s.s); });
    const mx = w * 0.76, my = h * 0.2, mr = Math.min(w, h) * 0.07 * (0.6 + 0.4 * ease(t / 1.5));
    glow(ctx, '210,230,255', mx, my, mr * 6, 0.6); ctx.globalAlpha = 1; ctx.fillStyle = '#f4f8ff'; ctx.beginPath(); ctx.arc(mx, my, mr, 0, 7); ctx.fill();
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    const gy = h * 0.88; d.tr.forEach(tr => { const x = tr.x * w, s = tr.s * Math.min(w, h) / 500; ctx.fillStyle = '#071427'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x, gy - (90 + k * -28) * s - 60 * s + k * 0); ctx.lineTo(x - (34 + k * 12) * s, gy - (30 - k * 30) * s - 30 * s + 18 * s); ctx.lineTo(x + (34 + k * 12) * s, gy - (30 - k * 30) * s - 30 * s + 18 * s); ctx.fill(); } ctx.fillRect(x - 4 * s, gy - 8 * s, 8 * s, 16 * s); });
    const sg = ctx.createLinearGradient(0, gy, 0, h); sg.addColorStop(0, '#e8f1ff'); sg.addColorStop(1, '#9db8dc'); ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, gy); for (let x = 0; x <= w; x += 20) ctx.lineTo(x, gy + Math.sin(x * 0.01) * 7); ctx.lineTo(w, h); ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
    d.fl.forEach(f => { const y = (t * f.sp + f.off * (h + 40)) % (h + 40) - 20, x = f.x * w + Math.sin(t * 0.8 + f.ph) * 22; glow(ctx, '255,255,255', x, y, f.sz * 2.2, 0.55 + f.sz * 0.08); });
  }
};

/* ---- synthwave ---- */
FX.synth = {
  init(sd) {
    const r = rng(61 + sd * 977), m = [], st = [];
    for (let i = 0; i < 30; i++) m.push(r());
    for (let i = 0; i < 90; i++) st.push({ x: r(), y: r() * 0.55, s: 0.6 + r() * 1.3, p: r() * 6.28 });
    return { m, st };
  },
  draw(ctx, w, h, t, d) {
    const hy = h * 0.62, ap = ease(t / 1.1), g = ctx.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, '#0b0120'); g.addColorStop(0.55, '#4a0e6e'); g.addColorStop(1, '#ff3d81'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    d.st.forEach(s => { ctx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(t * 2 + s.p)); ctx.fillStyle = '#fff'; ctx.fillRect(s.x * w, s.y * h, s.s, s.s); }); ctx.globalAlpha = 1;
    const sr = Math.min(w, h) * 0.24 * (0.6 + 0.4 * ap), sx = w / 2, sy = hy - sr * 0.15 - (1 - ap) * h * 0.2;
    ctx.save(); ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 7); ctx.clip();
    const sg = ctx.createLinearGradient(0, sy - sr, 0, sy + sr); sg.addColorStop(0, '#ffe45e'); sg.addColorStop(0.55, '#ff6a88'); sg.addColorStop(1, '#c026d3'); ctx.fillStyle = sg; ctx.fillRect(sx - sr, sy - sr, sr * 2, sr * 2);
    ctx.fillStyle = '#4a0e6e'; for (let i = 0; i < 7; i++) { const yy = sy + sr * (0.0 + i * 0.16 + ((t * 0.12) % 0.16)), th = sr * (0.015 + i * 0.012); ctx.fillRect(sx - sr, yy, sr * 2, th); } ctx.restore();
    ctx.globalCompositeOperation = 'lighter'; glow(ctx, '255,90,160', sx, sy, sr * 2.2, 0.35 * ap); ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#12002a'; ctx.beginPath(); ctx.moveTo(0, hy); d.m.forEach((v, i) => ctx.lineTo(i / (d.m.length - 1) * w, hy - v * h * 0.12 * (Math.abs(i / (d.m.length - 1) - 0.5) * 2 + 0.25))); ctx.lineTo(w, hy); ctx.fill();
    ctx.fillStyle = '#120028'; ctx.fillRect(0, hy, w, h - hy);
    ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = '#ff3df0'; ctx.shadowColor = '#ff3df0'; ctx.shadowBlur = 8; ctx.lineWidth = 1.6;
    for (let i = 0; i < 16; i++) { const p = ((i + (t * 0.9) % 1) / 16), y = hy + (h - hy) * p * p; ctx.globalAlpha = 0.25 + p * 0.75; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.globalAlpha = 0.8; for (let k = -14; k <= 14; k++) { ctx.beginPath(); ctx.moveTo(w / 2 + k * w * 0.012, hy); ctx.lineTo(w / 2 + k * w * 0.16, h); ctx.stroke(); }
    ctx.shadowBlur = 0; ctx.globalAlpha = ap; ctx.strokeStyle = '#3df5ff'; ctx.lineWidth = 2; ctx.beginPath(); d.m.forEach((v, i) => { const x = i / (d.m.length - 1) * w, y = hy - v * h * 0.12 * (Math.abs(i / (d.m.length - 1) - 0.5) * 2 + 0.25); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
  }
};

const fxCache = {};
function drawFx(id, ctx, w, h, t) {
  const v = FXI[id]; if (!v) return; const e = FX[v.eng]; if (!fxCache[id]) fxCache[id] = e.init(v.sd);
  ctx.save(); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; e.draw(ctx, w, h, t, fxCache[id]); ctx.restore();
}
const FX_STILL = { galaxy: 2.8, sea: 2.8, fireworks: 2.0, lion: 2.3, aurora: 3, storm: 1.0, snow: 3, synth: 2.5 };
function drawTiles() {
  $$('canvas[data-fxtile]').forEach(c => { const id = c.dataset.fxtile, x = c.getContext('2d'), v = FXI[id]; if (v && v.hue) c.style.filter = 'hue-rotate(' + v.hue + 'deg)'; try { drawFx(id, x, c.width, c.height, FX_STILL[v ? v.eng : id] || 2); } catch (e) { /* ignore */ } });
}
let fxTimer = 0, fxRaf = 0;
function stopFx() { const o = $('#fx'); cancelAnimationFrame(fxRaf); if (!o) return; o.classList.add('out'); setTimeout(() => { if (o.parentNode) o.remove(); }, 450); }
function playFx(id) {
  if (!id || id === 'none' || !FXI[id]) return;
  try { if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) { /* ignore */ }
  const old = $('#fx'); if (old) old.remove(); cancelAnimationFrame(fxRaf);
  const o = document.createElement('div'); o.id = 'fx'; o.setAttribute('role', 'presentation');
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5), w = window.innerWidth, h = window.innerHeight, c = document.createElement('canvas'); c.width = w * dpr; c.height = h * dpr;
  const ctx = c.getContext('2d'); if (FXI[id].hue) c.style.filter = 'hue-rotate(' + FXI[id].hue + 'deg)'; o.appendChild(c);
  const who = document.createElement('div'); who.className = 'fx-who'; who.innerHTML = avatarHtml(state.profile.avatar, state.profile.frame, 96) + '<b>' + esc(t('fx_welcome', { n: state.profile.name })) + '</b>'; o.appendChild(who);
  o.addEventListener('click', stopFx); document.body.appendChild(o);
  const t0 = performance.now();
  (function frame(now) {
    const tt = (now - t0) / 1000;
    if (tt >= FXD || !o.isConnected) { stopFx(); return; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    drawFx(id, ctx, w, h, tt);
    if (tt > FXD - 0.5) o.style.opacity = String((FXD - tt) / 0.5);
    fxRaf = requestAnimationFrame(frame);
  })(t0);
}

/* ================= views ================= */
function cover(g, cls) { return '<div class="cover ' + (cls || '') + '" style="--h:' + g.hue + '"><span class="cov-emoji">' + g.emoji + '</span></div>'; }
const genresLabel = g => g.genres.length ? g.genres.map(gl).join(' · ') : (g.tags[0] || '');
function card(g) {
  const s = gs(g.id);
  return '<a class="card" href="#" data-a="nav" data-href="/game/' + g.id + '">' + cover(g) +
    '<div class="card-body"><div class="card-title">' + esc(gtitle(g)) + '</div><div class="card-meta">' + esc(genresLabel(g)) + '</div></div>' +
    (s.lib ? '<span class="badge ok">' + t('in_library') + '</span>' : '') +
    (s.fav ? '<span class="fav-mark">' + ic('heart', 1) + '</span>' : '') + '</a>';
}
function primaryBtn(g, big) {
  const s = gs(g.id), b = big ? ' big' : '';
  if (run.playing && run.playing.id === g.id) return '<button class="btn danger' + b + '" data-a="stop">' + ic('stop') + ' ' + t('stop') + '</button>';
  if (s.installed) return '<button class="btn primary' + b + '" data-a="play" data-id="' + g.id + '">' + ic('play') + ' ' + t('play') + '</button>';
  if (g.custom) return '';
  return '<button class="btn primary' + b + '" data-a="addlib" data-id="' + g.id + '">' + ic('plus') + ' ' + t('add_library') + '</button>';
}
function row(title, arr) { return '<section class="row-sec"><h2>' + esc(title) + '</h2><div class="hrow">' + arr.map(card).join('') + '</div></section>'; }

function storeItems() {
  let a = webSt.played ? Object.keys(state.web).map(k => state.web[k]).sort((x, y) => y.last - x.last) : webSt.items;
  const q = ui.q.trim().toLowerCase();
  if (q) a = a.filter(w => webMatches(w, q));
  if (webSt.cat) a = a.filter(w => w.category === webSt.cat);
  return a;
}
function viewStore() {
  const counts = {}; webSt.items.forEach(w => { counts[w.category] = (counts[w.category] || 0) + 1; });
  const cats = Object.keys(counts).sort((x, y) => counts[y] - counts[x]).slice(0, 14);
  const list = storeItems(), pn = Object.keys(state.web).length;
  const filtered = ui.q.trim() || webSt.cat || webSt.played;
  let h = '<div class="page">';
  if (!filtered && webSt.items.length >= 4) {
    const top = webSt.items.slice(0, 4);
    h += '<section class="hero">' + top.map((w, i) => '<div class="slide' + (i === 0 ? ' on' : '') + '" style="--h:' + hueOf(w.id) + '">' + (w.thumb ? '<img class="slide-img" src="' + esc(w.thumb) + '" alt="">' : '<div class="slide-emoji">🕹️</div>') +
      '<div class="slide-body"><span class="kicker">' + t('featured') + '</span><h1>' + esc(w.title) + '</h1><p>' + esc((w.desc || w.category).slice(0, 150)) + '</p><div class="row"><button class="btn primary big" data-a="nav" data-href="/web/' + esc(w.id) + '">' + ic('play') + ' ' + t('play') + '</button><button class="btn big" data-a="web-lib" data-id="' + esc(w.id) + '">' + ic('plus') + ' ' + t('web_add') + '</button></div></div></div>').join('') +
      '<div class="dots">' + top.map((w, i) => '<button class="dot' + (i === 0 ? ' on' : '') + '" data-a="slide" data-i="' + i + '" aria-label="' + (i + 1) + '"></button>').join('') + '</div></section>';
  }
  h += '<div class="chips"><button class="chip' + (webSt.played ? ' on' : '') + '" data-a="web-played">' + t('web_played') + ' (' + pn + ')</button><button class="chip' + (!webSt.cat ? ' on' : '') + '" data-a="webc" data-v="">' + t('all') + '</button>' +
    cats.map(c => '<button class="chip' + (webSt.cat === c ? ' on' : '') + '" data-a="webc" data-v="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>';
  h += '<div class="chips"><span class="muted">' + t('results', { n: list.length }) + ' · ' + t('web_loaded', { n: webSt.items.length }) + '</span></div>';
  h += list.length ? '<div class="grid wgrid">' + list.map(webCard).join('') + '</div>' : (webSt.loading ? '' : '<div class="empty">' + t('web_none') + '</div>');
  if (webSt.error) h += '<div class="panel" style="margin-top:16px"><h3>' + t('web_err_title') + '</h3><p>' + esc(t('web_err_text')) + '</p><p class="muted small">' + esc(webSt.error) + '</p><button class="btn" data-a="web-load">' + t('web_retry') + '</button></div>';
  else if (webSt.loading) h += '<div class="empty">' + t('web_loading') + '</div>';
  else if (!webSt.end && webSt.items.length && !webSt.played) h += '<div class="row" style="justify-content:center;margin-top:18px"><button class="btn" data-a="web-load">' + t('web_more') + '</button></div>';
  return h + '<p class="muted small" style="margin-top:20px">' + t('web_source') + '</p></div>';
}

function viewGame(id) {
  const g = getGame(id);
  if (!g) return '<div class="page"><div class="empty">' + t('not_found') + '</div></div>';
  const s = gs(id), tab = ui.gameTab;
  const achN = ACH.filter(a => s.ach[a.k]).length;
  let h = '<div class="page"><div class="banner" style="--h:' + g.hue + '"><div class="banner-emoji">' + g.emoji + '</div><div class="banner-body">' +
    '<h1>' + esc(gtitle(g)) + '</h1><div>' + esc(g.dev) + (g.genres.length ? ' · ' + esc(genresLabel(g)) : '') + '</div>' +
    '<div class="tags">' + g.tags.map(x => '<span class="badge">' + esc(x) + '</span>').join('') + '</div>' +
    '<div class="row">' + primaryBtn(g, true) +
    (g.custom ? '' : '<button class="btn big' + (s.wish ? ' on' : '') + '" data-a="wish" data-id="' + id + '">' + ic('bookmark', s.wish) + ' ' + (s.wish ? t('wish_remove') : t('wish_add')) + '</button>') +
    '<button class="btn big' + (s.fav ? ' on' : '') + '" data-a="fav" data-id="' + id + '">' + ic('heart', s.fav) + ' ' + t('favorite') + '</button>' +
    '</div></div></div>';
  h += '<div class="strip"><div class="stat"><b data-pt="' + id + '">' + fmtMin(s.play) + '</b><span>' + t('playtime') + '</span></div>' +
    '<div class="stat"><b>' + fmtDate(s.last) + '</b><span>' + t('last_played') + '</span></div>' +
    '<div class="stat"><b>' + (g.custom ? '-' : fmtSize(g.sizeMB)) + '</b><span>' + t('size') + '</span></div>' +
    '<div class="stat"><b>' + achN + ' / ' + ACH.length + '</b><span>' + t('tab_ach') + '</span></div></div>';
  h += '<div class="tabs">' + [['info', 'tab_info'], ['ach', 'tab_ach'], ['review', 'tab_review'], ['settings', 'tab_settings']].map(p => '<button class="tab' + (tab === p[0] ? ' on' : '') + '" data-a="gtab" data-v="' + p[0] + '">' + t(p[1]) + '</button>').join('') + '</div>';
  if (tab === 'info') {
    h += '<div class="two"><div class="panel"><h3>' + t('about') + '</h3><p>' + esc(g.desc[state.lang] || (g.path ? g.path : '')) + '</p></div>' +
      '<div class="panel"><h3>' + t('requirements') + '</h3><dl class="kv">' +
      (g.custom ? '<dt>' + t('exe_path') + '</dt><dd>' + esc(g.path || '-') + '</dd>' :
        '<dt>' + t('developer') + '</dt><dd>' + esc(g.dev) + '</dd><dt>' + t('license') + '</dt><dd>' + esc(g.license) + '</dd><dt>' + t('platforms') + '</dt><dd>' + esc(g.plat) + '</dd><dt>' + t('ram') + '</dt><dd>' + esc(g.ram) + '</dd><dt>' + t('size') + '</dt><dd>' + fmtSize(g.sizeMB) + '</dd>') +
      '</dl></div></div>';
  } else if (tab === 'ach') {
    h += '<div class="panel">' + ACH.map(a => '<div class="ach' + (s.ach[a.k] ? ' got' : '') + '"><div class="ai">' + a.icon + '</div><div><b>' + t('ach_' + a.k) + '</b><div class="muted small">' + t('ach_' + a.k + '_d') + '</div></div><div class="muted small" style="margin-left:auto">' + (s.ach[a.k] ? fmtDate(s.ach[a.k]) : '') + '</div></div>').join('') + '</div>';
  } else if (tab === 'review') {
    h += '<div class="panel"><h3>' + t('rating') + '</h3><div class="stars">' + [1, 2, 3, 4, 5].map(n => '<button class="star' + (s.rating >= n ? ' on' : '') + '" data-a="rate" data-id="' + id + '" data-v="' + n + '" aria-label="' + n + '">★</button>').join('') + '</div></div>' +
      '<div class="panel"><h3>' + t('review') + '</h3><textarea rows="4" placeholder="' + esc(t('review_ph')) + '" data-bind="games.' + id + '.review">' + esc(s.review) + '</textarea></div>' +
      '<div class="panel"><h3>' + t('notes') + '</h3><textarea rows="4" placeholder="' + esc(t('notes_ph')) + '" data-bind="games.' + id + '.notes">' + esc(s.notes) + '</textarea></div>';
  } else {
    h += '<div class="panel"><label class="field"><span>' + t('custom_title') + '</span><input type="text" value="' + esc(s.title) + '" placeholder="' + esc(g.title) + '" data-bind="games.' + id + '.title"></label>' +
      '<label class="field"><span>' + t('launch_opts') + '</span><input type="text" value="' + esc(s.launch) + '" placeholder="' + esc(t('launch_ph')) + '" data-bind="games.' + id + '.launch"></label></div>' +
      '<div class="panel"><h3>' + t('collections') + '</h3><div class="chips">' + state.collections.map(c => '<button class="chip' + (s.colls.indexOf(c) >= 0 ? ' on' : '') + '" data-a="coll-toggle" data-id="' + id + '" data-v="' + esc(c) + '">' + esc(c) + '</button>').join('') +
      '<button class="chip" data-a="coll-new">+ ' + t('new_collection') + '</button></div></div>' +
      '<div class="panel"><h3>' + t('danger_zone') + '</h3><div class="row">' +
      (s.lib && !g.custom ? '<button class="btn" data-a="rmlib" data-id="' + id + '">' + ic('x') + ' ' + t('remove_library') + '</button>' : '') +
      (g.custom ? '<button class="btn danger" data-a="del-custom" data-id="' + id + '">' + ic('trash') + ' ' + t('uninstall') + '</button>' : '') +
      '</div></div>';
  }
  return h + '</div>';
}

function libList() {
  if (ui.libFilter === 'web') return [];
  let a = allGames().filter(g => {
    const s = gs(g.id);
    if (ui.libFilter === 'installed' && !s.installed) return false;
    if (ui.libFilter === 'fav' && !(s.fav && s.lib)) return false;
    if (ui.libFilter === 'wish') { if (!s.wish) return false; } else if (ui.libFilter !== 'fav' && ui.libFilter !== 'installed' && !s.lib) return false;
    if (ui.libColl && s.colls.indexOf(ui.libColl) < 0) return false;
    if (ui.libQ.trim() && gtitle(g).toLowerCase().indexOf(ui.libQ.trim().toLowerCase()) < 0) return false;
    return true;
  });
  const so = { name: (x, y) => gtitle(x).localeCompare(gtitle(y)), play: (x, y) => gs(y.id).play - gs(x.id).play, last: (x, y) => gs(y.id).last - gs(x.id).last, added: (x, y) => gs(y.id).added - gs(x.id).added };
  return a.sort(so[ui.libSort] || so.name);
}
function libResults() {
  const a = libList(), ws = (ui.libFilter === 'all' || ui.libFilter === 'web') && !ui.libColl ? webLibItems() : [];
  if (!a.length && !ws.length) {
    const empty = !allGames().some(g => gs(g.id).lib) && !Object.keys(state.web).some(k => state.web[k].lib);
    return '<div class="empty">' + (empty ? t('lib_empty') : t('lib_none')) + (empty ? '<div class="row"><button class="btn primary" data-a="nav" data-href="/">' + t('go_catalog') + '</button><button class="btn" data-a="add-custom">' + ic('plus') + ' ' + t('add_game') + '</button></div>' : '') + '</div>';
  }
  const webPart = ws.length ? (a.length ? '<h2 style="margin:20px 0 12px;font-size:18px">' + t('nav_web') + '</h2>' : '') + (state.viewMode === 'list' ? ws.map(r => '<div class="lrow" data-a="nav" data-href="/web/' + esc(r.id) + '"><div class="cover mini wimg" style="--h:' + hueOf(r.id) + '">' + (r.thumb ? '<img src="' + esc(r.thumb) + '" alt="" loading="lazy">' : '<span class="cov-emoji">🕹️</span>') + '</div><div><b>' + esc(r.title) + '</b><div class="muted small">' + esc(r.category) + '</div></div><div class="hide-m">' + fmtMin(r.play) + '</div><div class="hide-m">' + fmtDate(r.last) + '</div><div class="hide-m">-</div><div><span class="badge ok">' + t('web_continue') + '</span></div></div>').join('') : '<div class="grid wgrid">' + ws.map(webCard).join('') + '</div>') : '';
  if (state.viewMode === 'list') {
    return a.map(g => { const s = gs(g.id); return '<div class="lrow" data-a="nav" data-href="/game/' + g.id + '">' + cover(g, 'mini') + '<div><b>' + esc(gtitle(g)) + '</b><div class="muted small">' + esc(genresLabel(g)) + '</div></div><div class="hide-m">' + fmtMin(s.play) + '</div><div class="hide-m">' + fmtDate(s.last) + '</div><div class="hide-m">' + (g.custom ? '-' : fmtSize(g.sizeMB)) + '</div><div>' + (s.installed ? primaryBtn(g) : '<span class="badge">' + t('in_library') + '</span>') + '</div></div>'; }).join('') + webPart;
  }
  return (a.length ? '<div class="grid">' + a.map(card).join('') + '</div>' : '') + webPart;
}
function viewLibrary() {
  const cnt = { all: 0, installed: 0, fav: 0, wish: 0, web: Object.keys(state.web).filter(k => state.web[k].lib).length };
  cnt.all += cnt.web;
  allGames().forEach(g => { const s = gs(g.id); if (s.lib) cnt.all++; if (s.installed) cnt.installed++; if (s.fav && s.lib) cnt.fav++; if (s.wish) cnt.wish++; });
  let h = '<div class="page"><div class="page-head"><h1>' + t('nav_library') + '</h1><div class="row">' +
    '<button class="icon-btn" data-a="vmode" data-v="grid" title="Grid">' + ic('grid') + '</button><button class="icon-btn" data-a="vmode" data-v="list" title="List">' + ic('list') + '</button>' +
    '</div></div>';
  h += '<div class="chips">' + [['all', 'lib_all'], ['fav', 'lib_fav'], ['web', 'lib_web']].map(p => '<button class="chip' + (ui.libFilter === p[0] ? ' on' : '') + '" data-a="libf" data-v="' + p[0] + '">' + t(p[1]) + ' (' + cnt[p[0]] + ')</button>').join('') + '</div>';
  h += '<div class="chips">' + state.collections.map(c => '<button class="chip' + (ui.libColl === c ? ' on' : '') + '" data-a="libc" data-v="' + esc(c) + '">' + esc(c) + '</button>').join('') +
    '<button class="chip" data-a="coll-new">+ ' + t('new_collection') + '</button>' +
    (ui.libColl ? '<button class="chip" data-a="coll-del" data-v="' + esc(ui.libColl) + '">' + ic('trash') + ' ' + t('delete_collection') + '</button>' : '') + '</div>';
  h += '<div class="chips"><input type="search" id="libQ" placeholder="' + esc(t('filter_ph')) + '" value="' + esc(ui.libQ) + '">' +
    '<select data-ui="libSort" aria-label="' + t('sort') + '">' + [['name', 's_name'], ['play', 's_play'], ['last', 's_last'], ['added', 's_added']].map(p => '<option value="' + p[0] + '"' + (ui.libSort === p[0] ? ' selected' : '') + '>' + t(p[1]) + '</option>').join('') + '</select></div>';
  return h + '<div id="libResults">' + libResults() + '</div></div>';
}

function webCard(w) {
  const rec = state.web[w.id], inLib = !!(rec && rec.lib);
  const img = w.thumb ? '<img src="' + esc(w.thumb) + '" alt="" loading="lazy">' : '<span class="cov-emoji">🕹️</span>';
  return '<div class="card" role="link" tabindex="0" data-a="nav" data-href="/web/' + esc(w.id) + '"><div class="cover wimg" style="--h:' + hueOf(w.id) + '">' + img + '</div>' +
    '<div class="card-body"><div class="card-title">' + esc(w.title) + '</div><div class="card-meta">' + esc(w.category) + (rec && rec.play > 0 ? ' · ' + fmtMin(rec.play) : '') + '</div></div>' +
    (inLib && rec.play > 0 ? '<span class="badge ok">' + t('web_continue') + '</span>' : '') + (isBoost(w.id) ? '<span class="badge boost">⚡ x2</span>' : '') +
    '<button class="web-add' + (inLib ? ' on' : '') + '" data-a="web-lib" data-id="' + esc(w.id) + '" title="' + esc(inLib ? t('web_in_lib') : t('web_add')) + '" aria-label="' + esc(inLib ? t('web_in_lib') : t('web_add')) + '">' + ic(inLib ? 'check' : 'plus') + '</button></div>';
}
function webLibBtn(id) {
  const on = webInLib(id);
  return '<button class="btn' + (on ? ' on' : '') + '" id="webLibBtn" data-a="web-lib" data-id="' + esc(id) + '">' + ic(on ? 'check' : 'plus') + ' ' + (on ? t('web_in_lib') : t('web_add')) + '</button>';
}
function viewWebPlay(id) {
  const w = getWeb(id);
  if (!w || !/^https:\/\//.test(w.url)) return '<div class="page"><div class="empty">' + t('not_found') + '</div></div>';
  const ratio = (w.width / w.height).toFixed(3);
  return '<div class="page"><div class="page-head"><div><h1>' + esc(w.title) + '</h1><div class="muted">' + esc(w.category) + (state.web[id] && state.web[id].play > 0 ? ' · ' + t('playtime') + ' ' + fmtMin(state.web[id].play) : '') + '</div></div><div class="row">' + (isBoost(id) ? '<span class="badge ok">' + t('boost_active') + '</span>' : '') + '<span class="badge" id="webCoins"></span><span class="badge" id="webClock"></span>' + webLibBtn(id) + '<button class="btn" data-a="nav" data-href="/web">' + ic('left') + ' ' + t('web_back') + '</button></div></div>' +
    '<div class="webwrap" style="aspect-ratio:' + w.width + '/' + w.height + ';width:min(100%,calc((100vh - 240px) * ' + ratio + '))"><iframe id="webFrame" data-id="' + esc(id) + '" title="' + esc(w.title) + '" src="' + esc(w.url) + '" allow="fullscreen; autoplay; gamepad" allowfullscreen sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-pointer-lock allow-modals"></iframe></div>' +
    '<p class="muted small">' + esc(t('web_save_note')) + '</p>' +
    (w.desc || w.instr ? '<div class="panel" style="margin-top:16px">' + (w.desc ? '<p>' + esc(w.desc) + '</p>' : '') + (w.instr ? '<h3>' + t('web_howto') + '</h3><p class="muted">' + esc(w.instr) + '</p>' : '') + '</div>' : '') + '</div>';
}

function viewProfile() {
  const p = state.profile, games = allGames().filter(g => gs(g.id).lib || gs(g.id).play > 0);
  const total = games.reduce((a, g) => a + gs(g.id).play, 0) + Object.keys(state.web).reduce((a, k) => a + (state.web[k].play || 0), 0);
  const todayN = state.coinDay === ymd() ? state.coinToday : 0;
  const ach = allGames().reduce((a, g) => a + ACH.filter(x => gs(g.id).ach[x.k]).length, 0);
  const top = games.filter(g => gs(g.id).play > 0).sort((a, b) => gs(b.id).play - gs(a.id).play).slice(0, 5);
  const rec = games.filter(g => gs(g.id).last > 0).sort((a, b) => gs(b.id).last - gs(a.id).last).slice(0, 5);
  const max = top.length ? gs(top[0].id).play : 1;
  let h = '<div class="page"><div class="panel"><div class="profile-head"><div>' + avatarHtml(p.avatar, p.frame, 110) + '</div><div style="flex:1;min-width:240px">' +
    '<div class="muted small" style="margin-bottom:8px">' + esc(session ? t('acct_as', { e: session.email || session.name }) : t('acct_guest')) + '</div><label class="field"><span>' + t('profile_name') + '</span><input type="text" maxlength="30" value="' + esc(p.name) + '" data-bind="profile.name"></label>' +
    '<label class="field"><span>' + t('bio') + '</span><input type="text" maxlength="140" value="' + esc(p.bio) + '" placeholder="' + esc(t('bio_ph')) + '" data-bind="profile.bio"></label>' +
    '<div class="muted small">' + t('avatar') + '</div><div class="avatars">' + ownedAvatars().map(a => '<button class="' + (p.avatar === a ? 'on' : '') + '" data-a="avatar" data-v="' + a + '">' + a + '</button>').join('') + '</div><div class="muted small" style="margin-top:10px">' + t('frame') + '</div><div class="chips" style="margin-top:6px">' + SHOP.frames.filter(f => ownsFrame(f.id)).map(f => '<button class="chip' + ((p.frame || 'none') === f.id ? ' on' : '') + '" data-a="shop-equip" data-k="frames" data-id="' + f.id + '">' + esc(f.name[state.lang]) + '</button>').join('') + '<button class="btn sm" data-a="nav" data-href="/shop">' + ic('bag') + ' ' + t('go_shop') + '</button></div></div></div></div>';
  h += '<div class="strip"><div class="stat"><b>' + fmtMin(total) + '</b><span>' + t('s_hours') + '</span></div><div class="stat"><b>' + allGames().filter(g => gs(g.id).lib).length + '</b><span>' + t('s_games') + '</span></div>' +
    '<div class="stat"><b>' + state.level + '</b><span>' + t('level') + '</span></div><div class="stat"><b>' + ach + '</b><span>' + t('s_ach') + '</span></div>' +
    '</div>';
  h += '<div class="panel"><h3>🪙 ' + t('coins') + ': ' + state.coins + '</h3><div class="bar"><i style="width:' + Math.min(100, todayN / COIN_CAP * 100) + '%"></i></div><div class="muted small" style="margin:6px 0 10px">' + t('coins_today', { n: todayN, cap: COIN_CAP }) + '</div><p class="muted small">' + t('coins_rule', { cap: COIN_CAP }) + '</p>' +
    (state.coinLog.length ? '<h3 style="margin:12px 0 4px">' + t('coins_log') + '</h3>' + state.coinLog.slice(0, 8).map(l => '<div class="friend"><div><b>' + esc(l.src) + '</b><div class="muted small">' + fmtDate(l.ts) + '</div></div><span style="margin-left:auto">+' + l.n + ' 🪙</span></div>').join('') : '<div class="muted small">' + t('coins_none') + '</div>') + '</div>';
  h += '<div class="two"><div class="panel bars"><h3>' + t('most_played') + '</h3>' + (top.length ? top.map(g => '<div class="brow"><span>' + esc(gtitle(g)) + '</span><div class="bar"><i style="width:' + Math.max(3, gs(g.id).play / max * 100) + '%"></i></div><span class="muted small">' + fmtMin(gs(g.id).play) + '</span></div>').join('') : '<div class="muted">' + t('nothing_yet') + '</div>') + '</div>' +
    '<div class="panel"><h3>' + t('recent') + '</h3>' + (rec.length ? rec.map(g => '<div class="friend"><div class="cover mini" style="--h:' + g.hue + '"><span class="cov-emoji">' + g.emoji + '</span></div><div><a href="#" data-a="nav" data-href="/game/' + g.id + '"><b>' + esc(gtitle(g)) + '</b></a><div class="muted small">' + fmtDate(gs(g.id).last) + '</div></div></div>').join('') : '<div class="muted">' + t('nothing_yet') + '</div>') + '</div></div>';
  h += '<div class="panel"><h3>' + t('friends') + (fr.me ? ' · @' + esc(fr.me.username) : '') + '</h3><div class="row"><button class="btn primary" data-a="nav" data-href="/friends">' + ic('users') + ' ' + t('fr_open') + '</button></div></div>';
  return h + '</div>';
}

function viewSettings() {
  const sel = (path, opts, cur, extra) => '<select data-bind="' + path + '" ' + (extra || '') + '>' + opts.map(o => '<option value="' + o[0] + '"' + (cur === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select>';
  return '<div class="page" style="max-width:820px"><div class="page-head"><h1>' + t('nav_settings') + '</h1></div>' +
    '<div class="panel"><h3>' + t('set_general') + '</h3>' +
    '<div class="set-row"><span>' + t('language') + '</span>' + sel('lang', [['nl', 'Nederlands'], ['en', 'English']], state.lang, 'data-rerender="1"') + '</div>' +
    '<div class="set-row"><span>' + t('toasts') + '</span><input type="checkbox" data-bind="toasts"' + (state.toasts ? ' checked' : '') + '></div>' +
    '<div class="set-row"><span>' + t('time_mode') + '</span>' + sel('timeMode', [['fast', t('time_fast')], ['real', t('time_real')]], state.timeMode) + '</div></div>' +
    acctPanel() + '<div class="panel"><h3>' + t('set_web') + '</h3><label class="field"><span>' + t('feed_url') + '</span><input type="text" value="' + esc(state.feedUrl) + '" data-bind="feedUrl"></label><p class="muted small" style="margin:0">' + esc(t('feed_hint')) + '</p></div>' +
    '<div class="panel"><h3>' + t('set_appearance') + '</h3>' +
    '<div class="set-row"><span>' + t('theme') + '</span>' + sel('theme', [['dark', t('th_dark')], ['light', t('th_light')], ['oled', t('th_oled')]], state.theme) + '</div>' +
    '<div class="set-row"><span>' + t('accent') + '</span><div class="row"><div class="swatches">' + ACCENTS.map(c => '<button class="sw' + (state.accent === c ? ' on' : '') + '" style="background:' + c + '" data-a="accent" data-v="' + c + '" aria-label="' + c + '"></button>').join('') + '</div><input type="color" value="' + state.accent + '" data-bind="accent" data-rerender="1"></div></div>' +
    '<div class="field" style="margin-top:12px"><span>' + t('custom_css') + ' · ' + t('css_hint') + '</span><textarea id="cssBox" rows="5" spellcheck="false" placeholder=".card{border-radius:4px}">' + esc(state.customCss) + '</textarea></div><button class="btn" data-a="css-apply">' + t('apply') + '</button></div>' +
    '<div class="panel"><h3>' + t('set_data') + '</h3><div class="row"><button class="btn" data-a="export">' + t('export') + '</button><button class="btn" data-a="import">' + t('import') + '</button><button class="btn danger" data-a="reset">' + t('reset') + '</button></div><p class="muted small" style="margin-bottom:0">' + t('demo_note') + '</p></div></div>';
}

/* ================= render ================= */
let lastRoute = null;
function render() {
  pickBoost(); ensureQuests();
  { const rn = parseRoute().name; if (rn === 'profile' && lastRoute !== 'profile') setTimeout(() => playFx(state.profile.anim), 30); lastRoute = rn; }
  renderNav(); renderSide(); renderTop();
  const r = parseRoute(); let h = '';
  if (r.name === 'game') h = viewGame(r.arg);
  else if (r.name === 'library') h = viewLibrary();
  else if (r.name === 'shop') h = viewShop();
  else if (r.name === 'profile') h = viewProfile();
  else if (r.name === 'settings') h = viewSettings();
  else if (r.name === 'quests') h = viewQuests();
  else if (r.name === 'friends') h = viewFriends();
  else if (r.name === 'web' && r.arg) h = viewWebPlay(r.arg);
  else h = viewStore();
  const v = $('#view'), st = v.scrollTop;
  const fr = $('#webFrame'), keep = r.name === 'web' && r.arg && fr && fr.dataset.id === r.arg;
  if (!keep) { v.innerHTML = h; v.scrollTop = st; }
  setupHero(r.name === 'catalog' || r.name === '');
  if ((r.name === 'catalog' || r.name === 'shop' || (r.name === 'web' && !r.arg)) && !webSt.items.length && !webSt.loading && !webSt.error && !webSt.end) setTimeout(loadWeb, 0);
  renderBottom(true);
}
function renderNav() {
  const r = parseRoute().name;
  const items = [['catalog', 'compass', 'nav_catalog', '/'], ['library', 'book', 'nav_library', '/library'], ['quests', 'trophy', 'nav_quests', '/quests'], ['friends', 'users', 'nav_friends', '/friends'], ['shop', 'bag', 'nav_shop', '/shop'], ['profile', 'user', 'nav_profile', '/profile'], ['settings', 'sliders', 'nav_settings', '/settings']];
  $('#nav').innerHTML = items.map(i => '<button class="nav-item' + (r === i[0] || (r === 'web' && i[0] === 'catalog') ? ' on' : '') + '" data-a="nav" data-href="' + i[3] + '">' + ic(i[1]) + '<span>' + t(i[2]) + '</span>' + (i[0] === 'friends' && fr.inc > 0 ? '<b class="nbadge">' + fr.inc + '</b>' : '') + '</button>').join('');
}
function renderSide() {
  const cur = parseRoute(); const q = ui.sideQ.trim().toLowerCase();
  const a = allGames().filter(g => gs(g.id).lib && (!q || gtitle(g).toLowerCase().indexOf(q) >= 0)).sort((x, y) => gs(y.id).last - gs(x.id).last || gtitle(x).localeCompare(gtitle(y)));
  $('#sideLib').innerHTML = a.map(g => {
    const s = gs(g.id), playing = run.playing && run.playing.id === g.id;
    return '<button class="side-item' + (cur.name === 'game' && cur.arg === g.id ? ' on' : '') + '" data-a="nav" data-href="/game/' + g.id + '"><span class="e" style="--h:' + g.hue + '">' + g.emoji + '</span><span class="t">' + esc(gtitle(g)) + '</span>' + (playing ? '<i class="dot-play"></i>' : s.installed ? '<i class="dot-ok"></i>' : '') + '</button>';
  }).join('') + Object.keys(state.web).map(k => state.web[k]).filter(r => r.lib && (!q || r.title.toLowerCase().indexOf(q) >= 0)).sort((x, y) => y.last - x.last).map(r => {
    const playing = run.web && run.web.id === r.id;
    return '<button class="side-item' + (cur.name === 'web' && cur.arg === r.id ? ' on' : '') + '" data-a="nav" data-href="/web/' + esc(r.id) + '"><span class="e" style="--h:' + hueOf(r.id) + '">🕹️</span><span class="t">' + esc(r.title) + '</span>' + (playing ? '<i class="dot-play"></i>' : '') + '</button>';
  }).join('');
}
function renderTop() { $('#topCoins').textContent = '🪙 ' + state.coins; $('#topUser').innerHTML = avatarHtml(state.profile.avatar, state.profile.frame, 30) + '<b>' + esc(state.profile.name) + '</b><span class="lv">Lv ' + state.level + '</span>'; const bl = $('#btnLogin'); if (bl) bl.hidden = !!session; }

let bbSig = '';
function renderBottom(force) {
  const p = run.playing, sig = (p ? p.id : '') + '|' + state.lang;
  if (sig !== bbSig || force) {
    bbSig = sig;
    const pg = p && getGame(p.id);
    $('#bbPlay').innerHTML = p && pg ? '<span class="dot-play"></span><span>' + t('playing_now') + ': <b>' + esc(gtitle(pg)) + '</b></span><span id="bbClock" class="muted"></span><button class="btn sm danger" data-a="stop">' + ic('stop') + ' ' + t('stop') + '</button>' : '';
  }
  liveUpdate();
}
function liveUpdate() {
  if (run.playing) { const c = $('#bbClock'); if (c) c.textContent = fmtClock(run.playing.elapsed); $$('[data-pt="' + run.playing.id + '"]').forEach(e => { e.textContent = fmtMin(gs(run.playing.id).play); }); }
  if (run.web) { const c = $('#webClock'), k = $('#webCoins'); if (c) c.textContent = t('web_session') + ' ' + fmtClock(run.web.elapsed); if (k) k.textContent = '+' + run.web.coins + ' 🪙'; }
  const stm = $('#shopTimer'); if (stm) stm.textContent = fmtHms(shopEta());
  const qt = $('#questTimer'); if (qt) qt.textContent = fmtEta(Math.max(0, (slotNow() + 1) * SLOT_MS - Date.now()) / 1000);
  if (state.quest && state.quest.list) state.quest.list.forEach(x => { const v = Math.min(x.goal, state.quest.prog[x.id] || 0), b = $('[data-qbar="' + x.id + '"]'), pr = $('[data-qprog="' + x.id + '"]'); if (b) b.style.width = (v / x.goal * 100) + '%'; if (pr) pr.textContent = qFmt(x, v) + ' / ' + x.goal; });
  const tc = $('#topCoins'); if (tc) tc.textContent = '🪙 ' + state.coins;
}

/* hero */
let heroTimer = null, heroIdx = 0;
function showSlide(i) { const sl = $$('.slide'), dt = $$('.dot'); if (!sl.length) return; heroIdx = (i + sl.length) % sl.length; sl.forEach((s, k) => s.classList.toggle('on', k === heroIdx)); dt.forEach((s, k) => s.classList.toggle('on', k === heroIdx)); }
function setupHero(on) { clearInterval(heroTimer); heroTimer = null; heroIdx = 0; if (on && $$('.slide').length > 1) heroTimer = setInterval(() => showSlide(heroIdx + 1), 7000); }

/* ================= simulation loop ================= */
let tickN = 0;
function tick() {
  const dt = 0.5; let changed = false;
  frTick += dt; if (frTick > 45) { frTick = 0; if (sbAuthed() && fr.me) frLoad(true); }
  { const ss = shopSlot(); if (ss !== lastShopSlot) { lastShopSlot = ss; if (parseRoute().name === 'shop') changed = true; } }
  if (ensureQuests()) { toast(t('quests_new_toast')); if (parseRoute().name === 'quests') changed = true; }
  if (run.playing) { const s = gs(run.playing.id), add = scale() * dt; s.play += add; run.playing.elapsed += add; const before = Object.keys(s.ach).length; checkAch(run.playing.id); if (Object.keys(s.ach).length !== before && parseRoute().name === 'game') changed = true; }
  if (run.web && document.visibilityState === 'visible') {
    run.web.elapsed += dt / 60;
    questAdd('webmin', dt / 60); if (isBoost(run.web.id)) questAdd('boost', dt / 60);
    const rec = state.web[run.web.id]; if (rec) rec.play = (rec.play || 0) + dt / 60;
    state.coinSec += dt; if (state.coinSec >= 60) { state.coinSec -= 60; awardCoin(); }
  }
  if (changed) render(); else renderBottom(false);
  if (++tickN % 10 === 0) save();
}
setInterval(tick, 500);

/* ================= actions ================= */
const A = {
  nav(el) { go(el.dataset.href); },
  back() { if (hpos > 0) { hpos--; go(hist[hpos], true); } },
  fwd() { if (hpos < hist.length - 1) { hpos++; go(hist[hpos], true); } },
  menu() { document.body.classList.toggle('side-open'); },
  genre(el) { ui.genre = el.dataset.v; render(); },
  slide(el) { showSlide(+el.dataset.i); setupHero(true); },
  play(el) { play(el.dataset.id); },
  stop() { stop(); },
  wish(el) { const s = gs(el.dataset.id); s.wish = !s.wish; save(); render(); },
  fav(el) { const s = gs(el.dataset.id); s.fav = !s.fav; checkAch(el.dataset.id); save(); render(); },
  addlib(el) { addToLib(el.dataset.id); },
  rmlib(el) { const g = getGame(el.dataset.id); confirmBox(t('confirm_remove', { g: gtitle(g) }), () => { if (run.playing && run.playing.id === g.id) stop(true); const s = gs(g.id); s.lib = false; s.installed = false; save(); go('/library'); }); },
  'del-custom'(el) { const g = getGame(el.dataset.id); confirmBox(t('confirm_delete_custom', { g: gtitle(g) }), () => { if (run.playing && run.playing.id === g.id) stop(true); state.custom = state.custom.filter(c => c.id !== g.id); delete state.games[g.id]; save(); go('/library'); }); },
  gtab(el) { ui.gameTab = el.dataset.v; render(); },
  rate(el) { const s = gs(el.dataset.id), n = +el.dataset.v; s.rating = s.rating === n ? 0 : n; save(); render(); },
  'coll-toggle'(el) { const s = gs(el.dataset.id), c = el.dataset.v, i = s.colls.indexOf(c); if (i >= 0) s.colls.splice(i, 1); else s.colls.push(c); save(); render(); },
  'coll-new'() { modal('<h2>' + esc(t('new_collection')) + '</h2><label class="field"><span>' + esc(t('collection_name')) + '</span><input id="collName" type="text" maxlength="30"></label><div class="row end"><button class="btn" data-a="modal-close">' + esc(t('cancel')) + '</button><button class="btn primary" data-a="coll-save">' + esc(t('add')) + '</button></div>'); },
  'coll-save'() { const n = $('#collName').value.trim(); if (n && state.collections.indexOf(n) < 0) state.collections.push(n); save(); closeModal(); render(); },
  'coll-del'(el) { const c = el.dataset.v; state.collections = state.collections.filter(x => x !== c); Object.keys(state.games).forEach(k => { state.games[k].colls = state.games[k].colls.filter(x => x !== c); }); ui.libColl = ''; save(); render(); },
  vmode(el) { state.viewMode = el.dataset.v; save(); render(); },
  libf(el) { ui.libFilter = el.dataset.v; render(); },
  libc(el) { ui.libColl = ui.libColl === el.dataset.v ? '' : el.dataset.v; render(); },
  'add-custom'() { modal('<h2>' + esc(t('add_game')) + '</h2><label class="field"><span>' + esc(t('title')) + '</span><input id="cgTitle" type="text" maxlength="60"></label><label class="field"><span>' + esc(t('exe_path')) + '</span><input id="cgPath" type="text" placeholder="C:\\Games\\MyGame\\game.exe"></label><label class="field"><span>Emoji</span><input id="cgEmoji" type="text" value="🎮" maxlength="4"></label><div class="row end"><button class="btn" data-a="modal-close">' + esc(t('cancel')) + '</button><button class="btn primary" data-a="cg-save">' + esc(t('add')) + '</button></div>'); },
  'cg-save'() {
    const title = $('#cgTitle').value.trim(); if (!title) { $('#cgTitle').focus(); return; }
    const id = 'c_' + Date.now().toString(36), path = $('#cgPath').value.trim();
    state.custom.push({ id, title, dev: '', emoji: $('#cgEmoji').value.trim() || '🎮', hue: Math.floor(Math.random() * 360), genres: [], tags: ['Custom'], sizeMB: 0, license: '', added: '', pop: 0, desc: { nl: '', en: '' }, plat: '', ram: '', custom: true, path });
    const s = gs(id); s.lib = true; s.installed = true; s.added = Date.now();
    save(); closeModal(); toast(t('custom_added')); go('/game/' + id);
  },
  'modal-close'() { closeModal(); },
  'modal-bg'(el, e) { if (e.target === el) closeModal(); },
  'modal-yes'() { const f = pendingYes; pendingYes = null; closeModal(); if (f) f(); },
  'fr-cfg'() { cfg.sbUrl = $('#sbUrl').value.trim(); cfg.sbKey = $('#sbKey').value.trim(); svJson(CFG_KEY, cfg); toast(t('fr_cfg_saved'), true); if (sbAuthed()) frLoad(); render(); },
  'fr-refresh'() { frLoad(); },
  'fr-name-save'() { frSaveName(); },
  'fr-name-edit'() { fr.editName = true; fr.nameErr = ''; render(); },
  'fr-name-cancel'() { fr.editName = false; fr.nameErr = ''; render(); },
  'fr-search'() { frSearch(); },
  'fr-add'(el) { const id = el.dataset.id; frDo(async () => { await sbReq('/rest/v1/friendships', { method: 'POST', prefer: 'return=minimal', body: { requester: session.sb.uid, addressee: id } }); const p = (Array.isArray(fr.results) ? fr.results : []).find(x => x.id === id); toast(t('fr_added', { u: p ? p.username : '' }), true); }); },
  'fr-accept'(el) { const fid = el.dataset.fid, u = el.dataset.u; frDo(async () => { await sbReq('/rest/v1/friendships?id=eq.' + fid, { method: 'PATCH', prefer: 'return=minimal', body: { status: 'accepted' } }); toast(t('fr_now_friends', { u }), true); }); },
  'fr-del'(el) { const fid = el.dataset.fid; frDo(() => sbReq('/rest/v1/friendships?id=eq.' + fid, { method: 'DELETE', prefer: 'return=minimal' })); },
  login() { openLogin(); },
  signout() { signOut(); },
  'acct-save-id'() { const v = ($('#gcid').value || '').trim(); if (!v) { toast(t('acct_need_id'), true); return; } cfg.clientId = v; svJson(CFG_KEY, cfg); toast(t('acct_saved'), true); openLogin(); },
  'acct-edit'() { modal('<h2>' + esc(t('acct_client')) + '</h2><p class="muted small">' + esc(t('acct_hint')) + '</p><label class="field"><span>' + esc(t('acct_client')) + '</span><input id="gcid" type="text" value="' + esc(clientId()) + '"></label><div class="row end"><button class="btn" data-a="modal-close">' + esc(t('cancel')) + '</button><button class="btn primary" data-a="acct-save-id">' + esc(t('save')) + '</button></div>'); },
  'web-load'() { webSt.error = ''; loadWeb(); },
  'web-lib'(el) {
    const w = getWeb(el.dataset.id); if (!w) return;
    const rec = ensureWebRec(w); rec.lib = !rec.lib; if (rec.lib) { rec.added = Date.now(); questAdd('lib', 1); try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* ignore */ } }
    save(); toast(rec.lib ? t('web_in_lib') + ': ' + w.title : t('remove_library') + ': ' + w.title);
    render(); const b = $('#webLibBtn'); if (b) b.outerHTML = webLibBtn(w.id);
  },
  'web-played'() { webSt.played = !webSt.played; render(); },
  webc(el) { webSt.cat = webSt.cat === el.dataset.v ? '' : el.dataset.v; render(); },
  avatar(el) { if (ownsAvatar(el.dataset.v)) { state.profile.avatar = el.dataset.v; save(); render(); } },
  'shop-tab'(el) { ui.shopTab = el.dataset.v; render(); },
  'shop-equip'(el) { const k = el.dataset.k, id = el.dataset.id; if (!owns(k, id)) return; if (k === 'avatars') state.profile.avatar = id; else if (k === 'frames') state.profile.frame = id; else state.profile.anim = id; save(); render(); },
  'fx-preview'(el) { playFx(el.dataset.id); },
  'shop-buy'(el) {
    const k = el.dataset.k, id = el.dataset.id, it = SHOP[k].find(x => x.id === id);
    if (!it || owns(k, id) || state.coins < it.price || !rotation(k).some(x => x.id === id)) return;
    spend(it.price, 'Shop: ' + itemName(k, it));
    state.owned[k].push(id); if (k === 'avatars') state.profile.avatar = id; else if (k === 'frames') state.profile.frame = id; else state.profile.anim = id;
    save(); toast(t('bought', { n: itemName(k, it) }), true); render();
    if (k === 'anims') playFx(id);
  },
  'friend-add'() {
    const i = $('#friendName'), n = i.value.trim(); if (!n) return;
    const g = null, on = Math.random() > 0.3;
    state.friends.push({ id: 'f' + Date.now().toString(36), name: n, emoji: AVATARS[Math.floor(Math.random() * AVATARS.length)], game: on ? g : null, online: on });
    save(); render();
  },
  'friend-del'(el) { state.friends = state.friends.filter(f => f.id !== el.dataset.id); save(); render(); },
  accent(el) { state.accent = el.dataset.v; applyTheme(); save(); render(); },
  'css-apply'() { state.customCss = $('#cssBox').value; applyTheme(); save(); toast(t('css_applied'), true); },
  export() {
    const txt = JSON.stringify(state, null, 2);
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = 'orbit-backup.json'; a.click(); } catch (e) { /* fall through */ }
    modal('<h2>' + esc(t('export')) + '</h2><p class="muted small">' + esc(t('export_note')) + '</p><textarea rows="8" readonly>' + esc(txt) + '</textarea><div class="row end" style="margin-top:12px"><button class="btn" data-a="modal-close">OK</button></div>');
  },
  import() { $('#importFile').click(); },
  reset() { confirmBox(t('reset_q'), () => { run.playing = null; state = defaults(); try { localStorage.removeItem(storeKey()); } catch (e) { /* ignore */ } applyTheme(); applyStatic(); go('/'); }); }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const f = A[el.dataset.a]; if (!f) return;
  if (el.tagName === 'A') e.preventDefault();
  f(el, e);
});

document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.ui) { ui[el.dataset.ui] = el.value; render(); return; }
  if (el.dataset.bind) {
    const v = el.type === 'checkbox' ? el.checked : el.type === 'number' ? Math.max(0, Number(el.value) || 0) : el.value;
    setPath(state, el.dataset.bind, v);
    const m = /^games\.([^.]+)\./.exec(el.dataset.bind); if (m) checkAch(m[1]);
    if (el.dataset.bind === 'feedUrl') { webSt.items = []; webSt.page = 0; webSt.end = false; webSt.error = ''; Object.keys(webMap).forEach(k => { delete webMap[k]; }); }
    applyTheme(); applyStatic(); save(); renderSide(); renderTop();
    if (el.dataset.rerender || m) render();
  }
});
document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'topSearch') { ui.q = el.value; ui.genre = ''; ui.tag = ''; if (parseRoute().name !== 'catalog') go('/'); else render(); }
  else if (el.id === 'sideFilter') { ui.sideQ = el.value; renderSide(); }
  else if (el.id === 'webQ') { webSt.q = el.value; $('#webResults').innerHTML = webResults(); }
  else if (el.id === 'libQ') { ui.libQ = el.value; $('#libResults').innerHTML = libResults(); }
});
document.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (e.key === '/' && tag !== 'input' && tag !== 'textarea') { e.preventDefault(); $('#topSearch').focus(); }
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Enter' && e.target.getAttribute && e.target.getAttribute('role') === 'link') e.target.click();
  if (e.key === 'Enter' && e.target.id === 'frQ') A['fr-search']();
  if (e.key === 'Enter' && e.target.id === 'frName') A['fr-name-save']();
  if (e.key === 'Enter' && (e.target.id === 'collName')) A['coll-save']();
});
$('#importFile').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => { try { const o = JSON.parse(r.result); if (!o || typeof o !== 'object' || !o.games) throw new Error('bad'); state = Object.assign(defaults(), o); save(); applyTheme(); applyStatic(); go('/'); toast(t('import_ok'), true); } catch (err) { toast(t('import_err'), true); } };
  r.readAsText(f); e.target.value = '';
});
document.addEventListener('error', e => { const i = e.target; if (i && i.tagName === 'IMG' && i.classList.contains('slide-img')) { i.remove(); return; }
  if (i && i.tagName === 'IMG') { const s = document.createElement('span'); s.className = 'cov-emoji'; s.textContent = '🕹️'; i.replaceWith(s); } }, true);
window.addEventListener('beforeunload', () => { if (run.web) stopWeb(true); });
window.addEventListener('beforeunload', () => { if (run.playing) stop(true); save(); });

/* ================= boot ================= */
applyTheme(); applyStatic(); render();
setTimeout(() => { if (sbAuthed()) frLoad(true); }, 400);
})();
