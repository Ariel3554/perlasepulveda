/* Alle inhoud van de site staat in dit ene bestand.
   Een gedicht toevoegen: kopieer een blok G({...}) en vul het in. Een regel met alleen ~ blijft leeg.
   Origineel en vertaling staan regel voor regel onder elkaar; een lege regel begint een nieuwe strofe. */
(() => {
  const strofen = (o, nl) => {
    const split = t => t.trim().split(/\n\s*\n/).map(s => s.split('\n').map(l => l.trim()).map(l => l === '~' ? '' : l));
    const a = split(o), b = split(nl);
    return a.map((st, i) => {
      const n = Math.max(st.length, (b[i] || []).length);
      return Array.from({ length: n }, (_, j) => [st[j] || '', (b[i] || [])[j] || '']);
    });
  };
  const G = g => ({ ...g, strofen: strofen(g.o, g.nl) });
  const T = 'media/tekeningen/tek-', B1 = 'Insoslayable / Onontkoombaar', B2 = 'Poemas para Lautaro';

  window.SITE = {
    naam: 'Perla Sepúlveda Urrejola',
    ondertitel: 'Gedichten, schilderijen en tekeningen van een Chileense dichter in Amsterdam.',
    taalOrigineel: 'Español',
    vertaler: 'Mariolein Sabarte Belacortu',
    motto: { o: 'porque antes de ser voz / la palabra / ya era polen', nl: 'want alvorens stem te zijn / was het woord / al stuifmeel', slug: 'modo-holandes' },

    hoofdstukken: ['Opening', 'Chili', '1973', 'Ballingschap', 'Moeder', 'Liefde en stad', 'Laat licht', 'Slot'],

    gedichten: [
      G({ slug: 'escribo', titel: ['Escribo', 'Ik schrijf'], deel: 'Opening', bundel: B2, tekening: T + '28.webp',
        o: `a lo mejor es porque siempre hay poesía
no capturada con la palabra escrita
y está ahí
perdura y aprisiona
en el balbuceo que se escucha
en el calor de manos que saludan
en el cementerio de árboles que crece

estas expresiones persiguen
conmueven
hasta con la voz sorprendida en papel

pero hay muchas situaciones que me inspiran
y no escribo
porque precipitados versos me encandilan
de emoción

esta poesía no escrita
son mis poemas ambulantes
van y vienen como un ambulante
siempre solo en la mirada de todos
y siempre todos en la mirada del vagabundo

o tal vez escribo porque cuando niña
cortaba los deseos en los sentimientos
por mi acentuada y temerosa tartamudez
y a través de los años lo no dicho
se almacenó en la caja de la memoria
y un día de pura conciencia y aflicción
escaparon
el miedo el llanto la risa
para detenerse impresos

o escribo
porque cuando lo intenté
por primera vez
me sentí con nuevos bríos en el mundo
porque el mundo debilitado de indiferencia
vino a beber de mis pechos llenos de leche`,
        nl: `misschien omdat er altijd poëzie is
die niet wordt gevangen door het geschreven woord
en daar ligt ze dan
blijvend en betoverend
in het niet-gehoorde gestamel
in de warmte van groetende handen
op het uitdijende bomen-kerkhof

deze uitingen achtervolgen
ontroeren
zelfs door de verbaasde stem op het papier

maar er zijn veel inspirerende situaties
en ik schrijf niet
omdat haastige verzen mij verblinden
van ontroering

deze niet-geschreven poëzie
zijn mijn wandelende gedichten
ze komen en gaan als een zwerver
altijd alleen in de blik van alle mensen
altijd alle mensen in de blik van de zwerver

of misschien schrijf ik omdat ik als meisje
mijn verlangen wegsneed uit mijn gevoelens
door mijn opvallende angstige gestotter
en in de loop der jaren hoopte het niet-gezegde
zich op in de lade van mijn geheugen
en op een dag zuiver bewustzijn en verdriet
zijn ze allemaal ontsnapt
de angst de tranen de lach
en bleven ze staan in gedrukte vorm

of ik schrijf
omdat ik door mijn pogingen
voor het eerst
een nieuwe kracht in mij voelde in de wereld
omdat de door onverschilligheid verzwakte wereld
kwam drinken van mijn borsten vol melk` }),

      G({ slug: 'el-sol-holandes', titel: ['El sol holandés', 'De Nederlandse zon'], deel: 'Chili', bundel: B1, tekening: T + '37.webp',
        o: `sombras alargadas
dan formas diferentes
a las cosas
rayos de sol las transforman
en visibles sensaciones

me sumerjo
busco papel y lápiz

en Yumbel juego
con mis hermanos
a pisarnos las sombras de marzo

tengo que forzar la memoria
obligarla a concentrarse
para detener el canto de la ronda
en un dibujo necesario
y abrazar el sol holandés
en la poesía`,
        nl: `langgerekte schaduwen
geven de dingen
een andere vorm
zonnestralen een andere gedaante
in zichtbare sensaties

dompel ik me onder
zoek papier en potlood

in Yumbel speel ik
met mijn broers en zusjes
schaduwtje trappen in maart

ik moet mijn geheugen forceren
het dwingen zich te concentreren
om het kringlied te laten stilhouden
in een noodzakelijke tekening
en de Nederlandse zon te omhelzen
in de poëzie` }),

      G({ slug: 'santiago-73', titel: ['Santiago 73', 'Santiago 73'], deel: '1973', bundel: B1,
        o: `KLM
ambiciona distancia
ya deja de ser punto
atropellado mis ojos
se nublan en otra despedida
vacío se ciñe mi pecho

de regreso a casa
las esquinas tienen miedo
el afecto es flagelado
en cada cuadra

subo al avión
en cada paso
el corazón desesperado
me indica
que estoy equivocada
de lugar`,
        nl: `KLM
verlangen naar afstand
niet langer een punt
van botsing mijn ogen
worden wazig bij een ander afscheid
leeg omgordt zich mijn borst

terug naar huis
de straathoeken zijn angstig
de affectie wordt gegeseld
in elk huizenblok

bij elke stap
stap ik in het vliegtuig
mijn wanhopige hart
geeft het aan
ik ben op de verkeerde
plaats` }),

      G({ slug: 'en-la-nevera-del-exilio', titel: ['En la nevera del exilio', 'In de koelkast van de ballingschap'], deel: 'Ballingschap', bundel: B1,
        o: `rayos tenues del sol
sacuden mi vestido interior
entonces giro el botón plástico
de la estufa
para encender el calor artificial`,
        nl: `flauwe zonnestralen
doen mij sidderen binnenin mijn jurk
dan draai ik aan de plastic knop
van de kachel
en zet de kunstmatige warmte aan` }),

      G({ slug: 'conservando-calor-para-el-calor', titel: ['Conservando calor para el calor', 'De ene warmte bewaren voor de andere'], deel: 'Ballingschap', bundel: 'Poemas inesperados', jaar: '2019',
        verhaal: ['Entre los chilenos se organizaban reuniones de convivencia sociales y de información con lo que ocurría en Chile con la dictadura militar. Muchas de las noticias se sabían de los Chile-comités o de otros medios con información de nivel internacional. Estos encuentros los considerábamos muy importantes, porque además nos sentíamos acompañados en un exilio de pocos años. Una vez con fecha equivocada fui a la reunión. Lo que significó haberme quedado sin la felicidad de saludarnos entre todos, y con los amigos holandeses. Muchos chilenos estábamos viviendo esa interesante experiencia que nos hacía sentir más en casa. Todo esto era el alma del exilio.',
          'De Chilenen organiseerden altijd allerlei bijeenkomsten waar over de gebeurtenissen in Chili tijdens de militaire dictatuur werd gesproken. Het Chilicomité of andere internationaal gerichte instellingen voorzagen ons van het laatste nieuws. Voor ons waren die bijeenkomsten heel belangrijk in die eerste jaren van ballingschap, want zo vonden we steun bij elkaar en voelden we ons een beetje meer thuis. Er kwamen ook Nederlandse vrienden naar deze interessante bijeenkomsten. Ze vormden de ziel van de ballingschap. Op een keer had ik me in de datum vergist en miste ik tot mijn grote verdriet de kans mijn landgenoten te ontmoeten.'],
        o: `como la frialdad
también pasea
común
en la temporada de verano
he decidido
guardar una gran porción
de expresión cálida
para que no se quebrante
al exteriorizarla

me pregunto
qué pasará si en invierno
al descuido desabrochado
de mi pecho
el frío encuentre
tal cantidad de calor
aprisionado en el espacio
tan pequeño
será capaz de congelarme
el alma

ante esta escalofriante duda
decido
pasear por Leidseplein
y cada vez que la expresión
se estremezca
frotaré su contenido
y frotando esperaré
y me quedaré desnuda de frío
en el vaho de la comunicación`,
        nl: `aangezien de kilte
gewoonlijk
ook rondloopt
in het zomerseizoen
heb ik besloten
een grote portie
warme expressie te bewaren
opdat ze niet breekt
als ik ermee naar buiten kom

ik vraag me af
wat er zal gebeuren wanneer de kou
in de winter
in de open geknoopte onoplettendheid
van mijn boezem
zo’n hoeveelheid warmte aantreft
opgesloten
in zo’n kleine ruimte
of ze in staat zal zijn mijn ziel
te bevriezen

door deze huiveringwekkende twijfel
besluit ik
over het Leidseplein te wandelen
en steeds wanneer de expressie
siddert
zal ik stevig over haar inhoud wrijven
en al wrijvend zal ik wachten
en naakt van de kou blijven staan
in de damp van de communicatie` }),

      G({ slug: 'modo-holandes', titel: ['Modo holandés', 'Op zijn Nederlands'], deel: 'Ballingschap', bundel: B1, tekening: T + '32.webp',
        o: `muy climático
con muchas emociones
acondicionadas
al carácter atmosférico

muy cerca del cielo
con muchas variaciones
de azul lluvioso
de blanco escamoso
de gris tumultuoso

un modo inseguro
de abrazo solar
pero no de silencio
primaveral

porque antes de ser voz
la palabra
ya era polen`,
        nl: `klimaatgericht
met veel emoties
die bepaald worden
door het karakter van de atmosfeer

heel dicht bij de hemel
met veel variaties
van regenachtig blauw
van schubbig wit
van lawaaiig grijs

een onzekere manier
van zonne-omhelzing
maar niet van
voorjaarsstilte

want alvorens stem te zijn
was het woord
al stuifmeel` }),

      G({ slug: 'el-dia-te-llama-rodeado-de-ninos', titel: ['El día te llama rodeado de niños', 'De dag roept je omringd door kinderen'], deel: 'Moeder', bundel: B1,
        o: `con golpecitos
de llantos
naciste en el exilio
te digo
que seremos un puente
con brisa
por donde juntos pasaremos
con nuestros días difíciles

con golpecitos
de besos
despierto tus brazos
te digo
que el día te llama
rodeado de niños
con voces extranjeras

con golpecitos
de palabras
veo que eres más grande
te digo
que también te contaré
las partes lastimadas
del cuento
para cuando vayas
a la escuela
juegues a distribuir
con todos
ideas enteras`,
        nl: `met huil-stootjes
~
werd je geboren in ballingschap
ik zeg je
dat we een brug zullen zijn
met wind
waar we samen overheen gaan
met onze moeilijke dagen

met zoen-stootjes
~
wek ik je armen
ik zeg je
dat de dag je roept
omringd door kinderen
die een vreemde taal spreken

met woord-stootjes
~
zie ik je groter worden
ik zeg je
dat ik je ook
de droevige gedeeltes
van het verhaal zal vertellen
zodat je later
op school
kunt spelen dat je
met iedereen
volledige ideeën uitdraagt` }),

      G({ slug: 'octubre', titel: ['Octubre', 'Oktober'], deel: 'Moeder', bundel: B1, tekening: T + '41.webp',
        o: `cada 15 de octubre
mientras cumple años mi hijo
yo
observo música
escuchando su cielo`,
        nl: `elk jaar op 15 oktober
op de verjaardag van mijn zoon
zie ik
muziek
als ik naar zijn hemel luister` }),

      G({ slug: 'tango-en-el-vondelpark', titel: ['Tango en el Vondelpark', 'Tango in het Vondelpark'], deel: 'Liefde en stad', bundel: B1, tekening: T + '22.webp',
        o: `el tango se adorna
melodiosamente abierto
en los labios de Juan
y el sol con los ojos cerrados
bebe sorbo a sorbo
a la solitaria nube Malena`,
        nl: `de tango slingert zich
open en melodieus
rond de lippen van Juan
en met gesloten ogen drinkt de zon
slokje voor slokje
de eenzame wolk Malena` }),

      G({ slug: 'amsterdam', titel: ['Amsterdam', 'Amsterdam'], deel: 'Liefde en stad', bundel: 'Beethoven', jaar: '2021', tekening: T + '39.webp',
        o: `en un paradero
que se llama a tiempo
espero un bus
que se llama ya viene
para viajar a Purmerend
que ahora lo llamo
recuerdo

y en un paradero
que se llama siempre
voy a bajar para ir
a caminar por una calle
que ahora la llamo
nostalgia`,
        nl: `bij een halte
met de naam op tijd
wacht ik op een bus
met de naam komt eraan
ik ga naar Purmerend
dat ik nu
herinnering noem

en bij een halte
met de naam altijd
stap ik uit en loop ik
door een straat
met de naam
heimwee` }),

      G({ slug: 'caminando', titel: ['Caminando', 'Lopend'], deel: 'Laat licht', bundel: 'Tiempo tan esperado', jaar: '2019', tekening: T + '05.webp',
        o: `caminando por Amstel Centro
y antes de llegar al sol
por el Magere Brug
una nube de pájaros
cantando me sigue
con un cielo cubierto
de melodías verdes`,
        nl: `ik loop over de Amstel Centrum
en voordat ik in de zon kom
over de Magere Brug
is er een wolk vogels
die me zingend volgt
en de hemel bedekt
met groene melodieën` }),

      G({ slug: 'musica', titel: ['Música', 'Muziek'], deel: 'Laat licht', bundel: 'Música', jaar: '2022', tekening: T + '44.webp',
        o: `la música que siempre
escucho
es la música
que una vez escuché
después de haberla
vivido con el corazón`,
        nl: `de muziek die ik altijd
hoor
is de muziek
die ik ooit heb gehoord
nadat ik haar met mijn hart
heb beleefd` }),

      G({ slug: 'adorno', titel: ['Adorno', 'Versiering'], deel: 'Laat licht', bundel: 'Música', jaar: '2022', tekening: T + '29.webp',
        o: `la luna plateada
adorna el atardecer
como si lo hubiera
pintado
como si fuera
viajando a Utrecht
a visitar a mis nietos`,
        nl: `de zilveren maan
versiert de namiddag
alsof hij hem had
geschilderd
alsof hij op weg was
naar Utrecht
om mijn kleinkinderen te bezoeken` }),

      G({ slug: 'ultima-sombra', titel: ['Última sombra', 'Laatste schaduw'], deel: 'Slot', bundel: B1, tekening: T + '21.webp',
        o: `una última sombra
abrirá mis ojos

pequeños versos
con delicadeza de menta
con silencio de cultrún
con sed de agosto
me deslizarán entre tierra
y tierra

con una inquietante
y diversa armonía
de poema eterno`,
        nl: `een laatste schaduw
zal mijn ogen openen

kleine verzen
met de lekkere smaak van munt
met de stilte van een trompet
met dorst als in augustus
zullen mij tussen aardkluit
en aardkluit laten glijden

met een onrustbarende
en gevarieerde harmonie
van eeuwig gedicht` }),
    ],

    /* Concept op basis van wat zij zelf in haar gedichten en toelichtingen vertelt. Nog door haar na te lopen. */
    portret: 'media/portret-perla-recht.webp',
    verhaal: [
      { jaar: 'Yumbel', titel: 'Een kindertijd in Chili', foto: '', tekst: 'In haar gedichten keert ze terug naar Yumbel en Chillán: schaduwtje trappen met haar broers en zusjes in maart, wijngaarden wieden, het kringlied. Ze schrijft dat ze als meisje stotterde, en dat alles wat ze niet zei zich opsloeg in de lade van haar geheugen.' },
      { jaar: '1973', titel: 'Santiago, en het vliegtuig', foto: '', tekst: 'Na de militaire staatsgreep verlaat ze Chili. "De straathoeken zijn angstig", schrijft ze in Santiago 73, en bij het instappen: "ik ben op de verkeerde plaats".' },
      { jaar: 'Nederland', titel: 'In de koelkast van de ballingschap', foto: '', tekst: 'Ze komt terecht in het Nederlandse licht en de Nederlandse kou. De bijeenkomsten van Chilenen en Nederlandse vrienden noemt ze "de ziel van de ballingschap". Haar zoon wordt in ballingschap geboren.' },
      { jaar: 'Amsterdam', titel: 'Woord en beeld', foto: '', tekst: 'Ze schrijft twee bundels, Insoslayable en Poemas para Lautaro, die Mariolein Sabarte Belacortu in het Nederlands vertaalt. Daarnaast schildert en tekent ze: vogels, vrouwen met lang haar, manen, fabeldieren.' },
      { jaar: '2019 – 2022', titel: 'De langverwachte tijd', foto: '', tekst: 'In korte, heldere gedichten schrijft ze over Amsterdam, muziek, de oorlog in de wereld en haar kleinkinderen in Utrecht.' },
    ],

    schilderijen: [
      ['azul', 'Azul'], ['banco-1', 'Banco 1'], ['banco-2', 'Banco 2'], ['banco-3', 'Banco 3'], ['banco-4', 'Banco 4'],
      ['caperucita-roja-en-amsterdam', 'Caperucita Roja en Amsterdam'], ['escarcha', 'Escarcha'], ['estrella-de-mar', 'Estrella de mar'],
      ['fiesta-de-otono', 'Fiesta de otoño'], ['flor-silvestre', 'Flor silvestre'], ['jardin-del-frente', 'Jardín del frente'], ['mira-sol', 'Mira-sol'],
      ['muerte-del-color-1', 'Muerte del color 1'], ['muerte-del-color-2', 'Muerte del color 2'], ['niebla', 'Niebla'], ['raices', 'Raíces'],
      ['susurro-indigena', 'Susurro indígena'], ['terreo-mundo', 'Terreo-mundo'], ['verde-mar', 'Verde mar'],
    ].map(([f, titel]) => ({ src: 'media/schilderijen/' + f + '.jpg', titel })),

    /* 01–44 en 48: alleen de lijnen, zonder papier. 45–47: werken in kleur, ongewijzigd. */
    tekeningen: Array.from({ length: 48 }, (_, i) => i + 1).filter(n => n !== 11 && n !== 40).map(n => {
      const nr = String(n).padStart(2, '0'), kleur = n >= 45 && n <= 47;
      return { src: T + nr + '.webp', titel: (kleur ? 'Werk in kleur ' : 'Tekening ') + nr, lijn: !kleur };
    }),

    voordrachten: [
      { titel: 'Voordracht in Rotterdam', plaats: 'Poetry International · begin jaren negentig', src: '', youtube: '', poster: '' },
    ],
  };
  window.SITE.G = G;
})();
