# Perla – tema a blocchi (Gutenberg) per studi dentistici

Questo ramo (`perla-gutenberg`) contiene due cose, pensate per WordPress.org:

- **Perla**, il tema a blocchi: tutto è fatto con i blocchi standard di WordPress, senza Divi.
- **Perla Starter**, un piccolo plugin che con un clic crea tutto il sito: le pagine con blocchi veri, il menu, tre articoli, e imposta la Home come pagina iniziale.

La versione per **Divi 5** (quella da vendere su Etsy) resta sul ramo `claude/vibrant-feynman-ymcauf`. I due rami sono indipendenti.

![Home page](docs/previews/home-desktop.jpg)

Altre anteprime in [`docs/previews`](docs/previews): le pagine interne, il telefono, lo slider prima / dopo, la schermata del plugin, la finestra "scegli un pattern".

## Come funziona per il cliente

1. **Installa e attiva il tema.** La home compare subito, senza creare nulla.
2. **Installa e attiva Perla Starter**, poi Aspetto → Perla Starter → "Build the site". In pochi secondi ci sono 17 pagine fatte di blocchi normali, il menu, tre articoli di esempio e le foto nella Libreria media. La pagina Home diventa la pagina iniziale e Journal la pagina degli articoli.
3. **Modifica.** Ogni pagina, Home compresa, si apre e si modifica come qualsiasi pagina di WordPress.

Il plugin non sovrascrive nulla: se una pagina con lo stesso indirizzo esiste già, la lascia com'è. Il menu invece viene creato sempre, anche se il sito ne aveva già uno di un altro tema o di un'altra demo: l'header mostra il menu più recente, quindi quello nuovo; i menu vecchi restano e si scelgono in Aspetto → Editor → Navigazione. Una casella permette di non crearlo. Un secondo clic non crea doppioni. C'è un pulsante per annullare, che sposta nel cestino ciò che il plugin ha creato e rimette le impostazioni di prima. Finito il lavoro, il plugin si può anche disinstallare: le pagine restano.

Chi non vuole il plugin crea le pagine a mano: Pagine → Aggiungi, WordPress propone i pattern, due clic per pagina.

### La home

Finché non esiste una pagina iniziale con del contenuto, il tema mostra la sua home già pronta. Appena il cliente (o il plugin) imposta come homepage una pagina con del contenuto, il tema mostra quella. Così il sito non sembra mai vuoto e la home resta una pagina normale.

Se in Impostazioni → Lettura la homepage è "Gli ultimi articoli", la home mostra le stesse sezioni ma al posto del riquadro Journal c'è l'elenco vero degli articoli, con le pagine successive.

I pulsanti e i link delle sezioni puntano alle pagine Contact, Treatments, About e così via. Finché una di queste pagine non esiste il link resta fermo invece di portare a una pagina di errore; comincia a funzionare appena esiste una pagina con quell'indirizzo.

### Perché serve un plugin a parte

WordPress.org non permette ai temi di creare pagine né di importare contenuti: lo permette ai plugin. Per questo la creazione del sito sta in Perla Starter. Un tema può consigliare un plugin solo se è già su WordPress.org, quindi per ora il tema non lo nomina: quando il plugin sarà approvato si potrà aggiungere il consiglio.

## Cosa c'è

| Cosa | Dove | Note |
| --- | --- | --- |
| Colori, font, misure | `theme/perla/theme.json` | Si cambiano da Aspetto → Editor → Stili |
| Sezioni | `theme/perla/patterns/` | 25 sezioni, nell'inseritore sotto "Perla sections" |
| Pagine intere | `theme/perla/patterns/page-*.php` | 15: Home, Chi siamo, Team, Recensioni, Trattamenti, 6 trattamenti, Prezzi, Prima visita, Domande, Contatti |
| Header e footer | `theme/perla/parts/`, `patterns/` | Due header e due footer tra cui scegliere |
| Blog, articolo, archivio, ricerca, 404 | `theme/perla/templates/` | 8 template |
| Prima / dopo trascinabile | `assets/js/compare.js` | Due immagini normali in un gruppo; lo script le trasforma in slider |
| Animazioni e scorrimento fluido | `assets/js/motion.js`, `lenis.js` | Si spengono da Aspetto → Personalizza → Animazioni |
| Foto, icone, font | `theme/perla/assets/` | Licenze accettate da WordPress.org, elenco in `readme.txt` |
| Plugin | `plugin/perla-starter/` | Un file PHP, i dati del sito in `data/site.json` |

## Come sono stati convertiti i moduli Divi

| In Divi | In Gutenberg |
| --- | --- |
| Sezione, riga, colonna | Gruppo, Colonne, Griglia |
| Blurb (icona, titolo, testo) | Gruppo con Immagine (icona SVG), Titolo, Paragrafo |
| Contatore numerico | Paragrafo: il conteggio lo fa `motion.js` |
| Accordion delle domande | Blocco Dettagli |
| Testimonianza, Persona, Tabella prezzi | Gruppi con titoli, paragrafi, elenchi, tabelle e pulsanti |
| Modulo Blog | Query Loop |
| Prima / dopo | Gruppo con due immagini, trascinabile grazie a `compare.js` |
| Header, footer e template del Theme Builder | Template part e template del tema |
| Colori, font e variabili globali di Divi | `theme.json` |
| Sito demo creato all'attivazione | Plugin Perla Starter |

## Cosa cambia rispetto alla versione Divi, e perché

Queste differenze servono a rispettare le regole di WordPress.org.

- **Le pagine le crea il plugin, non il tema.** Un clic in più, ma è l'unico modo ammesso.
- **Niente modulo contatti e niente mappa.** I moduli spettano ai plugin, e una mappa esterna non è ammessa senza consenso. Nella pagina Contatti ci sono due pulsanti, "chiama" e "scrivi": chi vuole un modulo mette al loro posto il blocco del suo plugin.
- **Foto diverse.** Le foto Pexels della versione Divi non hanno una licenza compatibile con la GPL. Qui ci sono 9 fotografie CC0 (da PxHere, rawpixel e StockSnap), usate in 11 immagini. Nessuna mostra minori.
- **Animazioni senza GSAP.** La licenza di GSAP non è compatibile con la GPL. Le stesse animazioni sono riscritte in `motion.js`. Lenis è rimasto perché è MIT.
- **Icone disegnate apposta** (15 SVG) al posto del font di icone di Divi.
- **Foto del team:** un segnaposto da sostituire, oppure la variante con le iniziali.

## Provarlo sul computer

Serve Docker.

```bash
./bin/setup.sh
```

Il sito è su http://localhost:8080 (utente `admin`, password `admin`). Lo script installa WordPress, attiva tema e plugin e fa costruire il sito al plugin, come farebbe un clic sul suo pulsante.

## Versione 1.0.1: tutto quello che è cambiato dalla 1.0.0

La 1.0.0 è quella caricata su WordPress.org. La revisione si è chiusa come "not approved" con quattro richieste: non è un rifiuto definitivo, si corregge, si alza la versione e si ricarica. La 1.0.1 è la versione da ricaricare e contiene tutte le correzioni fatte da allora.

Durante il lavoro le correzioni erano state numerate una per volta, da 1.0.1 a 1.0.4, e i messaggi dei commit portano ancora quei numeri. Nessuna di quelle versioni è mai stata caricata: sono riunite in un numero solo, quello che viene subito dopo la versione pubblicata.

### Le quattro richieste del revisore

| Richiesta del revisore | Che cosa non andava | Correzione |
| --- | --- | --- |
| Le pagine con i commenti attivi devono mostrare commenti e modulo | I modelli delle pagine non avevano la sezione dei commenti: c'era solo negli articoli | La sezione è in un pattern (`comments`) usato da articoli, pagine e pagine senza titolo. Compare solo quando ci sono commenti o il modulo è aperto, così le altre pagine non hanno una fascia vuota in fondo |
| Usare `esc_html__` al posto di `__` | 15 testi in `functions.php` (nomi degli stili, categorie dei pattern, opzioni) e una frase con un grassetto nel pattern dell'hero usavano `__` | Tutti i testi passano da `esc_html__`, `esc_attr__` o `esc_html_x`. Le frasi che contengono un tag sono scritte con `printf`: il testo è protetto e il tag viene rimesso al suo posto |
| File `.pot` e caricamento delle traduzioni | Mancavano | `languages/perla.pot` con 547 testi, generato con lo strumento ufficiale (`wp i18n make-pot`), e `load_theme_textdomain` in `functions.php`. Si rigenera con `npm run pot` |
| Contenuti larghi che fanno scorrere la pagina in orizzontale (articolo "Markup: HTML Tags and Formatting" dei dati di prova) | Su uno schermo da 1440 px la pagina diventava larga 1846 px: testo preformattato con righe lunghe, indirizzi lunghi scritti per esteso, immagini con didascalia a larghezza fissa, contenuti incorporati | Regole nel foglio di stile per tutto il contenuto scritto a mano o importato: le righe vanno a capo, le immagini e gli incorporati non superano la colonna, le tabelle senza blocco scorrono dentro il proprio riquadro. In più tabelle, citazioni e testo preformattato scritti a mano prendono l'aspetto dei blocchi corrispondenti |

Prima della correzione 11 viste su 86 dei dati di prova scorrevano in orizzontale; dopo, nessuna.

### La verifica di tutti i requisiti

Prima di ricaricarlo, il tema è stato confrontato punto per punto con la pagina dei requisiti obbligatori dei revisori (https://make.wordpress.org/themes/handbook/review/required/, aggiornata il 9 giugno 2026). Un tema con tre o più problemi distinti può essere chiuso di nuovo, quindi conviene arrivarci senza.

Che cosa è stato corretto:

| Requisito | Che cosa non andava | Correzione |
| --- | --- | --- |
| 8. Tutti i testi traducibili | Nei pattern i nomi dei blocchi che si leggono nella Vista elenco dell'editor ("Hero", "Footer", …) erano scritti fissi in inglese. Lo stesso per i dati di esempio che non sono frasi: telefono, e-mail, prezzi, cifre, numeri dei passi, iniziali, stelle, "404" | I nomi dei blocchi passano da `esc_attr__`, i dati di esempio da `esc_html_x` con una nota per chi traduce ("Sample phone number", "Sample price", …). Nei template, che sono HTML e non possono contenere traduzioni, i nomi sono stati tolti. Il pulsante "Call (217) 555-0142" era fatto di due pezzi incollati: ora è una frase sola, così in un'altra lingua le parole possono cambiare ordine |
| 3. Fuoco della tastiera sempre visibile | Le sezioni restano invisibili finché non entrano nella finestra, poi compaiono con l'animazione. Con il tasto Tab un link poteva ricevere il fuoco mentre la sua sezione era ancora invisibile | Appena un link o un pulsante riceve il fuoco, la sezione in cui si trova compare subito (`motion.js` e una regola in `style.css`) |
| 3. Fuoco della tastiera sullo slider prima / dopo | Lo slider si comanda con le frecce attraverso un campo che non si vede. Quando Tab ci arrivava, a certe misure di schermo lo slider restava quasi tutto fuori dalla finestra (a larghezza di telefono se ne vedeva il 35%) e il segno del fuoco, che sta sulla maniglia, non si vedeva | Quando riceve il fuoco, lo slider si porta al centro della finestra (`compare.js`). Verificato a 1280 × 800, 1280 × 600 e 390 × 844 |
| 9. Tag del tema | Il tag `blog` è riservato ai temi "pensati soprattutto per i blog". Perla ha un blog, ma è pensato per gli studi | Tag tolto. Tra i tag di argomento ammessi non ce n'è uno per studi medici o aziende, quindi Perla non ne ha |
| 8. Testi negli script | `compare.js` aveva una frase inglese di riserva, mai mostrata | Tolta: la frase arriva solo dalla traduzione |

Esito punto per punto:

| Requisito | Esito | Come è stato verificato |
| --- | --- | --- |
| 1. Licenza e copyright | In regola | GPL v2 o successiva in `style.css`; copyright del tema in `style.css` e `readme.txt`; ognuno dei 37 file in `assets/` ha licenza, autore e fonte nella sezione Resources di `readme.txt` (font OFL 1.1, Lenis MIT, 11 foto CC0, icone disegnate per il tema); il footer mostra "© nome del sito", nessun nome dell'autore del tema |
| 2. Privacy | In regola | Negli script del tema nessuna chiamata di rete, nessun cookie, nessuna memoria del browser; in PHP nessuna chiamata esterna |
| 3. Accessibilità | In regola dopo la correzione | `npm run check:keyboard`, 25 prove su 25: skip link su home, pagina, articolo, blog, ricerca e 404; ogni link e controllo raggiunto con Tab, visibile e con il segno del fuoco, su schermo largo e a larghezza di telefono; sottomenu, menu del telefono, modulo dei commenti, ricerca, domande e slider prima / dopo |
| 4. Codice | In regola | Registro degli errori PHP vuoto dopo aver aperto 31 viste da visitatore e 11 da amministratore (compresi editor del sito e Personalizza); nessun errore JavaScript; ogni testo in uscita passa da una funzione di protezione; nessuna funzione deprecata; funzioni, script, stili, opzioni e categorie dei pattern hanno il prefisso `perla`, Lenis no perché è di terzi |
| 5. Funzioni | In regola | Nessun tipo di contenuto, blocco, ruolo, shortcode, avviso in bacheca, reindirizzamento, rimozione di funzioni di WordPress |
| 6. Plugin | In regola | Il tema non contiene né consiglia plugin; `readme.txt` non nomina Perla Starter |
| 7. Nome e marchi | In regola | Il nome non usa parole vietate; "WordPress" è scritto giusto ovunque; nessun marchio nei testi |
| 8. Lingua | In regola dopo la correzione | Scansione di pattern, template e parti: nessun testo visibile fuori dalle funzioni di traduzione; dominio `perla` uguale al nome della cartella; `languages/perla.pot` con 547 testi |
| 9. File | In regola | Zip senza file nascosti o vietati, un solo tipo di fine riga, nessuna risorsa esterna, nessun file minificato, intestazioni di `style.css` complete, `readme.txt` valido (un solo nome in Contributors, descrizione breve di 84 caratteri), nessuna libreria già presente in WordPress, nessun bambino nelle foto, screenshot 1200 × 900 |
| 10. Temi classici | Non riguarda Perla | È un tema a blocchi |
| 11. Temi a blocchi | In regola | `style.css`, `readme.txt`, `theme.json` e `templates/index.html` ci sono; 3933 blocchi validi su WordPress 6.6 e 7.1 |
| 12. Impostazioni | In regola | Nessuna pagina di impostazioni; i due interruttori delle animazioni sono in Personalizza, con controllo del valore, e finiscono nell'unica opzione `theme_mods_perla` |
| 13. Vendita, crediti, link | In regola | Nessun link di credito, nessuna offerta di versioni a pagamento, nessun link di affiliazione |
| 14. Autore e invii | Da rispettare | Vedi sotto |

### Tre cose che dipendono dall'autore

- **Un tema nuovo alla volta.** Finché Perla non è approvato non si può inviare un altro tema nuovo, nemmeno da un secondo account. Dimora deve aspettare.
- **Quello che si vende altrove deve essere 100% GPL, e l'inserzione deve dirlo.** Vale anche per "Perla for Divi" su Etsy. Oggi quel pacchetto contiene foto con licenza Pexels e la libreria GSAP, che non sono compatibili con la GPL. Prima di metterlo in vendita con lo stesso nome d'autore vanno sostituite (il tema a blocchi ha già foto CC0 e animazioni senza GSAP) e l'inserzione deve riportare la licenza.
- **Il design deve essere tuo.** Perla riprende solo l'impostazione generale di un kit Figma della community; colori, caratteri, testi, foto e icone sono stati fatti apposta. Se un revisore lo chiedesse, questa è la risposta.

### Altre correzioni

- **Link dei pattern.** Con il solo tema installato portavano a pagine che non esistevano ancora (errore 404). Ora ogni link cerca la sua pagina e resta fermo finché non c'è.
- **Blog in home.** Con la homepage impostata su "Gli ultimi articoli" l'elenco degli articoli e le sue pagine non erano raggiungibili. Ora la home li mostra.
- **Link "Privacy policy" nel footer.** Compare solo se il sito ha una pagina della privacy pubblicata.
- **Menu del plugin.** Su un sito che aveva già un menu (anche solo quello lasciato da un altro tema) il plugin non creava il suo. Ora lo crea sempre, una volta sola, con una casella per escluderlo. Inoltre crea prima tutte le pagine e poi le riempie, così i link fra una pagina e l'altra sono giusti dal primo momento.

### Per rimandarlo

1. Carica `dist/perla.zip` (versione 1.0.1) da https://wordpress.org/themes/upload/. Il biglietto precedente è chiuso, quindi ne nasce uno nuovo e il tema torna in coda.
2. Il plugin non fa parte di questa revisione: si carica dopo che il tema è stato accettato.

### Dati di prova dei revisori

I revisori usano i dati "Theme Unit Test". Per rifare la loro prova su un sito di test:

```bash
curl -L -o unit.xml https://raw.githubusercontent.com/WPTT/theme-unit-test/master/themeunittestdata.wordpress.xml
docker compose run --rm cli wp plugin install wordpress-importer --activate
docker compose run --rm -T cli sh -c 'cat > /tmp/unit.xml && wp import /tmp/unit.xml --authors=create' < unit.xml
npm run check:unit
```

L'importazione aggiunge una novantina di articoli e pagine: conviene farla su un sito a parte, non su quello della demo. `check:unit` apre ogni articolo e pagina a quattro larghezze (1440, 782, 390 e 320 px) e segnala quelli che scorrono in orizzontale, poi guarda i commenti nelle pagine.

## Prima di inviare a WordPress.org

Tema e plugin si inviano separatamente.

1. **Controlla i nomi.** Come autore c'è "Fontana Jonathan" e nella riga `Contributors:` dei due `readme.txt` (tema e plugin) c'è il nome utente di WordPress.org `grayfox86`. Tema e plugin vanno caricati con quell'account.
2. **Crea gli zip.**

   ```bash
   ./bin/package.sh
   ```

   Escono `dist/perla.zip` (tema) e `dist/perla-starter.zip` (plugin).
3. **Carica il tema** su https://wordpress.org/themes/upload/.
4. **Carica il plugin** su https://wordpress.org/plugins/developers/add/. Conviene farlo quando il tema è già stato accettato, perché il plugin funziona solo con Perla.
5. **Aspetta le revisioni.** Per ogni correzione richiesta si aumenta il numero di versione (in `style.css` e `readme.txt` per il tema, in `perla-starter.php` e `readme.txt` per il plugin) e si ricarica lo zip.

Il 14 novembre 2026 risultavano liberi su WordPress.org sia l'indirizzo `perla` tra i temi sia `perla-starter` tra i plugin. Su WordPress.org tema e plugin sono gratuiti.

## Modificare il tema

Per piccole modifiche basta l'editor del sito di WordPress.

Per cambiare i testi o le sezioni di partenza, le sezioni sono descritte in `src/`:

- `src/content.js`: i testi (trattamenti, team, recensioni, domande, prezzi).
- `src/patterns.js`: le sezioni e le pagine.
- `src/templates.js`: i template.
- `src/blocks.js`: i mattoncini con cui sono scritte.

Dopo una modifica:

```bash
npm run build
```

Lo script passa le sezioni all'editor di WordPress del sito di prova e fa scrivere a lui il codice dei blocchi. Così i file contengono esattamente ciò che l'editor salverebbe, e nessun blocco si apre con l'avviso "contenuto non valido". Scrive anche `plugin/perla-starter/data/site.json`, l'elenco di pagine, menu e articoli che il plugin crea.

I file consegnati sono stati generati con WordPress 6.6, la versione più vecchia che il tema dichiara di supportare: il codice scritto dalla versione più vecchia è letto anche da tutte quelle successive. Per rifarlo allo stesso modo serve un sito con WordPress 6.6 e `WP_URL=http://indirizzo-del-sito npm run build`.

Una cosa da sapere: WordPress tiene in memoria l'elenco dei pattern di un tema finché non cambia il numero di versione. Se aggiungi un pattern, aumenta `Version` in `style.css`, altrimenti i siti che hanno già il tema non lo vedono. Il sito di prova non ha questo problema perché è in modalità sviluppo.

### I nomi delle funzioni

Le funzioni hanno nomi presi da Metal Gear Solid, sempre dietro il prefisso che WordPress.org richiede.

Nel tema (`functions.php`):

| Funzione | Cosa fa |
| --- | --- |
| `perla_dog_tag` | Versione del tema |
| `perla_shadow_moses` | Carica le traduzioni e porta gli stili del tema nell'editor |
| `perla_octocamo` | Carica `style.css` |
| `perla_stealth_camo` | Stili aggiuntivi dei blocchi |
| `perla_codec` | Categorie dei pattern |
| `perla_soliton_radar` | Trova l'indirizzo di una pagina del sito; finché la pagina non esiste il link resta fermo |
| `perla_big_boss` | Decide se la home mostra la pagina del cliente o quella pronta |
| `perla_mei_ling` | Dice se l'articolo o la pagina ha commenti da mostrare o il modulo aperto |
| `perla_psycho_mantis` | Carica lo slider prima / dopo solo dove serve |
| `perla_otacon` | I due interruttori in Aspetto → Personalizza |
| `perla_grey_fox` | Controlla il valore degli interruttori |
| `perla_liquid_snake` | Carica animazioni e scorrimento fluido |

Nel plugin (`perla-starter.php`):

| Funzione | Cosa fa |
| --- | --- |
| `perla_starter_codec` | Voce di menu sotto Aspetto |
| `perla_starter_frequency` | Collegamento rapido nell'elenco dei plugin |
| `perla_starter_briefing` | La schermata |
| `perla_starter_colonel` | Riceve il clic e controlla i permessi |
| `perla_starter_intel` | Legge l'elenco di pagine, menu e articoli |
| `perla_starter_suit_on` | Verifica che il tema Perla sia attivo |
| `perla_starter_radar` | Dice se a un indirizzo c'è già una pagina vera (un file caricato con lo stesso nome non conta) |
| `perla_starter_nanomachines` | Trasforma un pattern in blocchi veri |
| `perla_starter_fulton` | Copia una foto nella Libreria media |
| `perla_starter_extraction` | Collega le immagini alle foto della Libreria |
| `perla_starter_soliton` | Costruisce il menu |
| `perla_starter_outer_heaven` | Crea il sito |
| `perla_starter_foxdie` | Annulla |
| `perla_starter_game_over` | Pulisce le opzioni quando il plugin viene eliminato |

## Controlli

```bash
npm run check           # ogni blocco di pattern, template e pagine è valido per l'editor, ogni immagine si carica
npm run check:motion    # animazioni, slider prima / dopo, tastiera, movimento ridotto, senza JavaScript
npm run check:starter   # il plugin dalla sua schermata: crea, secondo clic, annulla, menu su un sito che ne ha già uno, ricrea
npm run check:unit      # i dati di prova dei revisori: nessuna pagina scorre in orizzontale, commenti nelle pagine
npm run check:keyboard  # il sito usato solo con la tastiera: skip link, fuoco visibile, menu, moduli, slider
npm run pot             # rigenera languages/perla.pot dopo aver cambiato dei testi
```

Risultati sulla versione 1.0.1, quella da caricare:

| Controllo | WordPress 6.6.4 | WordPress 7.1.4 |
| --- | --- | --- |
| 3933 blocchi in 51 pattern, 8 template, 2 template part e 16 pagine create dal plugin: tutti validi | sì | sì |
| Dati di prova dei revisori: 83 viste a 4 larghezze, nessuna scorre in orizzontale; pagina con commenti attivi: 3 commenti e modulo; pagina con commenti chiusi: niente modulo | non eseguito | sì |
| `languages/perla.pot`: 547 testi per i 1057 richiami di traduzione dei file PHP; nessun testo visibile fuori dalle funzioni di traduzione | controllo sui file | controllo sui file |
| Traduzione di prova in italiano (nome di un blocco, telefono, prezzo, pulsante, etichetta dello slider): il tema la carica e i pattern la mostrano | non eseguito | sì, prima delle ultime due correzioni alla tastiera, che non toccano i testi |
| Solo tastiera: 25 prove su 25 (skip link, ogni link raggiunto e visibile con il segno del fuoco, sottomenu, menu del telefono, moduli, domande, slider) | sì | sì |
| Registro degli errori PHP dopo una trentina di viste da visitatore e 11 da amministratore: nessuna riga del tema | sì | sì |
| Plugin dalla sua schermata: 16 prove su 16 (anche: menu creato dove ne esisteva già uno, casella per non crearlo, link della Home verso pagine vere) | sì | sì |
| Sito nuovo, tema e plugin installati dai due zip definitivi, un clic | non eseguito | sì, 15 prove su 15; sullo stesso sito anche le prove del plugin, delle animazioni, della tastiera e Theme Check |
| Home con "Gli ultimi articoli" e 13 articoli: 10 nella home, gli altri 3 nella seconda pagina | non eseguito | sì |
| Animazioni, slider, tastiera, movimento ridotto, senza JavaScript: 22 prove su 22 | sì | sì |
| Theme Check ufficiale (versione 20260901): nessun errore né avviso | sì | sì |
| Plugin Check ufficiale (versione 2.2.0) su Perla Starter 1.0.1: nessun errore; il plugin non è più cambiato da allora | sì | sì |
| Home identica nelle due versioni (confronto delle schermate) | solo sulla 1.0.0 | solo sulla 1.0.0 |
| Pagina creata a mano dal pattern "About": 115 blocchi, nessun avviso | solo sulla 1.0.0 | solo sulla 1.0.0 |

Nel registro degli errori compaiono solo gli avvisi di WordPress che non riesce a collegarsi a WordPress.org dal computer di prova. Nell'editor di WordPress 7.1 la console mostra un avviso sugli stili globali: compare identico con il tema ufficiale Twenty Twenty-Five, quindi non dipende da Perla.

Non verificato: lettori di schermo veri, Safari e Firefox, telefoni veri (solo le dimensioni simulate in Chromium, compreso il trascinamento dello slider con il dito), le versioni di WordPress tra la 6.7 e la 7.0, PHP diverso da 8.3 (tema e plugin dichiarano 7.4 e usano solo sintassi vecchia, ma non sono stati eseguiti su 7.4), lingue da destra a sinistra, l'esito delle revisioni di WordPress.org.

## Fotografie

Tutte le immagini partono da originali larghi tra 960 e 1200 pixel e nel tema non vengono mai mostrate più larghe di 564 pixel, quindi restano nitide anche sugli schermi ad alta densità.

Le fonti, una per una, sono in `theme/perla/readme.txt`. Tutte sono indicate come CC0. Ecco come è stata controllata ogni licenza:

| Immagine | Fonte usata | Come è stata verificata la licenza CC0 |
| --- | --- | --- |
| `hero.jpg` | PxHere 917219 | Letta sulla pagina della foto |
| `teeth-whitening.jpg`, `smile-after.jpg`, `smile-before.jpg` | PxHere 496715 | Letta sulla pagina della foto |
| `studio.jpg` | StockSnap, Daniel Frank | Catalogo Openverse; la stessa foto è su PxHere (1276386) e lì la licenza è stata letta sulla pagina |
| `general-dentistry.jpg` | rawpixel | Catalogo Openverse; la stessa foto è su PxHere (783408), licenza letta sulla pagina |
| `emergency-care.jpg` | rawpixel | Catalogo Openverse; la stessa foto è su PxHere (1095804), licenza letta sulla pagina |
| `orthodontics.jpg` | rawpixel | Catalogo Openverse; la stessa foto è su PxHere (921710), licenza letta sulla pagina |
| `dental-implants.jpg` | rawpixel | Catalogo Openverse; il file di rawpixel porta il numero PxHere 931122, e sulla pagina PxHere la licenza è stata letta |
| `chair.jpg` | rawpixel | Solo catalogo Openverse |
| `cosmetic-dentistry.jpg` | rawpixel | Solo catalogo Openverse |

"Stessa foto" è stato verificato confrontando le immagini, non a occhio. Il catalogo Openverse è quello di WordPress.org. Le pagine di rawpixel e StockSnap rifiutano gli accessi automatici, quindi non sono state lette: per le ultime due righe conviene che una persona apra il link e controlli che ci sia scritto CC0.

Per rifare i ritagli: salva gli originali come `.photos-cache/<nome>.jpg` (i nomi sono in `tools/photos.py`) ed esegui `python3 tools/photos.py`.

L'immagine "prima" dello slider è la stessa foto con i denti scuriti: è un'illustrazione, non un caso clinico, ed è scritto in `readme.txt`.
