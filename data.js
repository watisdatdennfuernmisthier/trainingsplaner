// Übungsdaten: jeder Platz (Slot) ist ein Bewegungsmuster.
// Varianten nach Art: M = Maschine, F = Freihantel, C = Calisthenics. Die erste Variante je Art ist die einfachste.
window.TP_DATA = {
GROUPS: ['Brust','Rücken','Beine','Schultern','Arme','Core'],
TYPES: {M:'Maschine',F:'Freihantel',C:'Calisthenics'},
SLOTS: {
beine:{n:'Beine beugen',g:'Beine',why:'Vorderer Oberschenkel und Po, die größten Muskeln des Körpers.',v:{
 M:[{id:'presse',n:'Beinpresse',r:'10–12',d:['Rücken und Po fest am Polster','Füße schulterbreit mittig auf der Platte','Tief gehen, solange der Po nicht abhebt'],x:['Knie oben durchstrecken und einrasten']},
    {id:'beinstrecker',n:'Beinstrecker',r:'12–15',d:['Knie auf Höhe der Drehachse','Beine ganz strecken, oben 1 s halten','Langsam ablassen'],x:['Mit Schwung hochkicken']},
    {id:'hack',n:'Hackenschmidt-Kniebeuge',r:'8–12',d:['Schultern fest unter den Polstern','Füße etwas vor dem Körper','Langsam und tief runter'],x:['Fersen von der Platte heben']}],
 F:[{id:'goblet',n:'Goblet Squat',r:'10–12',d:['Kurzhantel senkrecht vor der Brust halten','Knie in Richtung Zehen schieben','Brust bleibt oben, Blick nach vorne'],x:['Knie nach innen fallen lassen']},
    {id:'kniebeuge',n:'Langhantel-Kniebeuge',r:'6–10',img:'kniebeuge',d:['Stange auf dem oberen Rücken, nicht im Nacken','Knie in Richtung Zehen schieben','So tief, wie der Rücken neutral bleibt'],x:['Knie nach innen fallen lassen','Fersen vom Boden heben']}],
 C:[{id:'bulgar',n:'Bulgarian Split Squat',r:'8–12 je Bein',d:['Hinterer Fuß auf der Bank','Senkrecht nach unten sinken','Gewicht über dem vorderen Fuß'],x:['Vorderes Knie nach innen kippen']},
    {id:'pistol',n:'Pistol Squat an der Bank',r:'5–8 je Bein',d:['Einbeinig auf eine Bank absitzen','Arme nach vorne für Gleichgewicht','Ferse des Standbeins bleibt unten'],x:['Unten unkontrolliert fallen lassen']}]}},
huefte:{n:'Hüfte strecken',g:'Beine',why:'Po und Beinrückseite, gut für Haltung und starken Rücken.',v:{
 M:[{id:'beinbeuger',n:'Beinbeuger-Maschine',r:'10–12',d:['Knie auf Höhe der Drehachse','Langsam zurück in die Streckung','Hüfte bleibt am Polster'],x:['Mit Schwung arbeiten']},
    {id:'glutem',n:'Glute-Kickback-Maschine',r:'10–12 je Bein',d:['Oberkörper fest am Polster','Bein nach hinten strecken, Po anspannen','Langsam zurück'],x:['Ins Hohlkreuz drücken']},
    {id:'hipm',n:'Hip-Thrust-Maschine',r:'10–12',d:['Rücken am Polster, Füße hüftbreit','Oben den Po fest anspannen','Kontrolliert ablassen'],x:['Ins Hohlkreuz drücken statt die Hüfte zu strecken']}],
 F:[{id:'rdl',n:'Rumänisches Kreuzheben',r:'8–12',d:['Knie leicht gebeugt und fix','Hüfte nach hinten schieben, Hanteln nah am Bein','Runter bis zur deutlichen Dehnung hinten'],x:['Rücken runden']},
    {id:'hip',n:'Hip Thrust Langhantel',r:'8–12',d:['Schulterblätter auf der Bank','Oben Hüfte ganz strecken, Po anspannen','Kinn leicht zur Brust'],x:['Ins Hohlkreuz drücken']}],
 C:[{id:'bridge',n:'Glute Bridge einbeinig',r:'10–15 je Bein',d:['Rücken am Boden, ein Fuß aufgestellt','Hüfte hoch, bis Knie, Hüfte und Schulter eine Linie bilden','Oben 1 s halten'],x:['Hüfte zur Seite kippen lassen']},
    {id:'nordic',n:'Nordic Curl negativ',r:'4–6',d:['Fersen fest fixieren lassen','Körper gerade, langsam nach vorne sinken','Mit den Händen abfangen'],x:['In der Hüfte einknicken']}]}},
brust:{n:'Drücken nach vorne',g:'Brust',why:'Brust, vordere Schulter und Trizeps in einer Bewegung.',v:{
 M:[{id:'brustpresse',n:'Brustpresse',r:'8–12',d:['Griffe auf Höhe der mittleren Brust','Schulterblätter nach hinten-unten','Kontrolliert zurück bis zur Dehnung'],x:['Schultern nach vorne rollen lassen']},
    {id:'butterfly',n:'Butterfly-Maschine',r:'12–15',d:['Ellbogen leicht gebeugt, auf Brusthöhe','Arme in einem Bogen zusammenführen','Hinten kontrolliert dehnen'],x:['Schultern nach vorne rollen lassen']},
    {id:'dipm',n:'Dip-Maschine mit Unterstützung',r:'6–10',d:['Unterstützung so wählen, dass 6–10 sauber gehen','Schultern unten halten','Runter, bis die Oberarme etwa waagerecht sind'],x:['Zu tief in die Schulter fallen lassen']},
    {id:'schraegm',n:'Schräge Brustpresse',r:'8–12',d:['Sitz so, dass Griffe auf Höhe der oberen Brust sind','Brust raus, Rücken am Polster','Langsam zurück'],x:['Arme oben ganz einrasten und entspannen']}],
 F:[{id:'khbank',n:'Kurzhantel-Bankdrücken',r:'8–12',d:['Schulterblätter zusammen und nach unten','Hanteln bis auf Brusthöhe senken','Ellbogen etwa 45° vom Körper'],x:['Hanteln oben zusammenschlagen']},
    {id:'bank',n:'Langhantel-Bankdrücken',r:'6–10',d:['Füße fest am Boden, leichter Bogen','Stange kontrolliert zur unteren Brust','Schulterblätter fest zusammen'],x:['Stange auf der Brust abfedern','Po von der Bank heben']},
    {id:'schraeg',n:'Schrägbankdrücken Kurzhantel',r:'8–12',d:['Bank auf 30–45°','Unten volle Dehnung','Langsam ablassen, kräftig hoch'],x:['Bank zu steil stellen']}],
 C:[{id:'liege',n:'Liegestütze schwer',r:'8–15',d:['Körper wie ein Brett, Po fest','Hände auf Erhöhungen für mehr Tiefe','Ellbogen etwa 45° zum Körper'],x:['Hüfte durchhängen lassen']},
    {id:'dips',n:'Dips',r:'4–8',d:['Schultern unten, weg von den Ohren','Runter, bis die Oberarme etwa waagerecht sind','Zu schwer? Mit Band oder nur langsam runter'],x:['Zu tief in die Schulter fallen lassen']}]}},
oben:{n:'Ziehen von oben',g:'Rücken',why:'Latissimus, der Muskel für einen breiten Rücken und die V-Form.',v:{
 M:[{id:'latzug',n:'Latzug',r:'10–12',d:['Oberschenkel fest unter dem Polster','Stange zur oberen Brust ziehen','Oben volle Dehnung zulassen'],x:['Stange in den Nacken ziehen']},
    {id:'assist',n:'Klimmzugmaschine mit Unterstützung',r:'6–10',d:['Unterstützung so wählen, dass 6–10 sauber gehen','Brust zur Stange','Langsam ablassen'],x:['Halbe Wiederholungen']}],
 F:[],
 C:[{id:'klimmzug',n:'Klimmzüge',r:'5–8',img:'klimmzug',d:['Aus dem vollen Hang, Schultern zuerst runterziehen','Brust zur Stange, Ellbogen Richtung Hosentasche','Langsam ablassen (2–3 s)'],x:['Mit Schwung arbeiten','Unten nicht ganz strecken']},
    {id:'chin',n:'Chin-ups (Untergriff)',r:'6–10',d:['Hände schulterbreit, Handflächen zu dir','Kinn klar über die Stange','Unten kurz aushängen'],x:['Hals nach vorne strecken']}]}},
rudern:{n:'Ziehen nach hinten',g:'Rücken',why:'Oberer Rücken für gute Haltung, Gegengewicht zum Drücken.',v:{
 M:[{id:'kabelrud',n:'Kabelrudern sitzend',r:'10–12',d:['Aufrecht sitzen, Brust raus','Griff zum Bauch, Ellbogen nah am Körper','Vorne Schulterblätter nach vorne gleiten lassen'],x:['Mit dem Oberkörper schaukeln']},
    {id:'rudm',n:'Rudermaschine mit Brustpolster',r:'10–12',d:['Brust fest am Polster','Ellbogen nach hinten ziehen','Hinten kurz Schulterblätter zusammendrücken'],x:['Brust vom Polster heben']},
    {id:'revfly',n:'Reverse Butterfly',r:'12–15',d:['Brust am Polster, Arme leicht gebeugt','Arme in einem Bogen nach hinten führen','Hinten kurz halten'],x:['Schultern zu den Ohren hochziehen']}],
 F:[{id:'khrud',n:'Kurzhantelrudern einarmig',r:'8–12 je Seite',d:['Hand und Knie auf der Bank, Rücken gerade','Hantel zur Hüfte ziehen','Unten volle Dehnung'],x:['Oberkörper aufdrehen']},
    {id:'tbar',n:'T-Bar-Rudern',r:'8–12',d:['Brust am Polster oder Rücken gerade vorgebeugt','Griff zum Bauch ziehen','Unten volle Dehnung'],x:['Rundrücken']}],
 C:[{id:'aussie',n:'Australian Rows',r:'10–15',d:['Unter Stange oder Ringe legen, Körper gestreckt','Brust zur Stange ziehen','Je waagerechter, desto schwerer'],x:['Hüfte hängen lassen']}]}},
schulter:{n:'Seitliche Schulter',g:'Schultern',rot:1,why:'Macht die Schultern breiter, der schnellste Weg zur V-Form.',v:{
 M:[{id:'seitkabel',n:'Seitheben am Kabel',r:'12–15 je Seite',d:['Kabel unten, seitlich zum Gerät','Arm leicht schräg vor dem Körper heben, nur bis Schulterhöhe','Leichtes Gewicht, langsam ablassen'],x:['Schulter zum Ohr hochziehen','Zwickt es: Gewicht runter, Bewegung kleiner']},
    {id:'seitm',n:'Seitheben-Maschine',r:'12–15',d:['Ellbogen an den Polstern','Bis Schulterhöhe heben','Oben kurz halten'],x:['Mit Schwung arbeiten']}],
 F:[{id:'seit',n:'Seitheben Kurzhantel',r:'12–20',d:['Leichtes Gewicht, Arme leicht gebeugt','Leicht schräg vor dem Körper heben, Ellbogen führen','Nur bis Schulterhöhe, langsam ablassen'],x:['Schwung aus dem Oberkörper','Schultern hochziehen']}],
 C:[]}},
sdruck:{n:'Drücken nach oben',g:'Schultern',why:'Vordere und seitliche Schulter plus Trizeps.',v:{
 M:[{id:'sdm',n:'Schulterdrück-Maschine',r:'8–12',d:['Griffe auf Schulterhöhe','Rücken fest an der Lehne','Kontrolliert runter bis Ohrhöhe'],x:['Ins Hohlkreuz drücken']}],
 F:[{id:'sdkh',n:'Schulterdrücken Kurzhantel',r:'8–12',d:['Sitzend mit Lehne','Hanteln bis etwa Ohrhöhe senken','Ellbogen leicht vor dem Körper'],x:['Ins Hohlkreuz drücken']}],
 C:[{id:'pike',n:'Pike Push-ups',r:'8–12',d:['Hüfte hoch, Körper wie ein umgedrehtes V','Kopf vor die Hände senken','Füße erhöht macht es schwerer'],x:['Daraus einen normalen Liegestütz machen']}]}},
core:{n:'Bauch',g:'Core',rot:1,why:'Rumpfspannung für alle anderen Übungen und ein flacher Bauch.',v:{
 M:[{id:'bauchm',n:'Bauchmaschine',r:'10–15',d:['Polster auf der Brust, Füße fixiert','Oberkörper einrollen, Rippen zum Becken','Langsam zurück, Spannung halten'],x:['Mit den Armen ziehen']},
    {id:'drehm',n:'Drehmaschine',r:'10–12 je Seite',d:['Aufrecht sitzen, Becken fixiert','Oberkörper langsam zur Seite drehen','Kontrolliert zurück'],x:['Mit Schwung drehen']},
    {id:'kabelcrunch',n:'Kabel-Crunch',r:'10–15',d:['Kniend, Seil neben dem Kopf','Rücken einrollen, Ellbogen zu den Knien','Hüfte bleibt still'],x:['Nur mit den Armen ziehen']}],
 F:[],
 C:[{id:'kniestation',n:'Knieheben an der Beinheben-Station',r:'10–15',d:['Unterarme auf den Polstern, Rücken an der Lehne','Knie zur Brust ziehen, Becken einrollen','Langsam runter'],x:['Mit Schwung arbeiten']},
    {id:'knieheb',n:'Hängendes Knieheben',r:'8–12',d:['Becken einrollen, nicht nur Beine heben','Kontrolliert runter','Schultern aktiv nach unten'],x:['Schwingen']},
    {id:'plank',n:'Plank',r:'30–60 s',d:['Ellbogen unter den Schultern','Po und Bauch fest, Körper gerade','Ruhig weiteratmen'],x:['Hüfte hängen lassen']},
    {id:'wheel',n:'Ab Wheel Rollout',r:'6–10',d:['Start auf den Knien, Becken eingerollt','Nur so weit raus, wie der Rücken gerade bleibt','Mit dem Bauch zurückziehen'],x:['Unterer Rücken hängt durch']}]}},
bizeps:{n:'Bizeps',g:'Arme',rot:1,why:'Kleiner Muskel, schnell trainiert, sichtbar am Oberarm.',v:{
 M:[{id:'bizm',n:'Bizeps-Maschine',r:'10–12',d:['Oberarme fest auf dem Polster','Ganz hoch, oben kurz anspannen','Langsam bis fast gestreckt runter'],x:['Hintern vom Sitz heben']},
    {id:'curlkabel',n:'Bizeps-Curls am Kabel',r:'10–15',d:['Ellbogen fest an der Seite','Ganz hoch und ganz runter','Langsam ablassen'],x:['Mit dem Rücken schwingen']}],
 F:[{id:'curl',n:'Kurzhantel-Curls',r:'10–12',d:['Ellbogen am Körper','Oben Handgelenk leicht nach außen drehen','Langsam runter'],x:['Schwung holen']},
    {id:'scott',n:'Scott-Curls SZ-Stange',r:'8–12',d:['Oberarme flach auf dem Pult','Unten fast ganz strecken','Langsam ablassen'],x:['Unten ins Gelenk fallen lassen']},
    {id:'hammer',n:'Hammer Curls',r:'10–12',d:['Daumen zeigen nach oben','Ellbogen bleiben ruhig','Oben kurz halten'],x:['Ellbogen nach vorne wandern lassen']}],
 C:[]}},
trizeps:{n:'Trizeps',g:'Arme',rot:1,why:'Größter Teil des Oberarms, hilft bei allen Drückübungen.',v:{
 M:[{id:'trim',n:'Trizeps-Dip-Maschine',r:'10–12',d:['Aufrecht sitzen, Ellbogen nah am Körper','Griffe nach unten drücken bis die Arme gestreckt sind','Langsam zurück'],x:['Schultern nach vorne rollen']},
    {id:'trikabel',n:'Trizepsdrücken am Kabel',r:'10–15',d:['Ellbogen fest an der Seite','Unten Arme ganz strecken','Oberkörper leicht nach vorne'],x:['Ellbogen wandern lassen']},
    {id:'trioverkabel',n:'Trizeps über Kopf am Kabel',r:'10–12',d:['Rücken zum Kabel, Seil hinter dem Kopf','Arme nach vorne-oben strecken','Ellbogen bleiben vorne'],x:['Ins Hohlkreuz fallen']}],
 F:[{id:'triover',n:'Trizeps über Kopf Kurzhantel',r:'10–12',d:['Ellbogen zeigen nach oben','Tief hinter den Kopf absenken','Bauch fest'],x:['Ins Hohlkreuz fallen']}],
 C:[{id:'diamond',n:'Enge Liegestütze',r:'8–15',d:['Hände eng unter der Brust','Ellbogen nah am Körper','Körper bleibt gerade'],x:['Ellbogen weit nach außen']}]}},
waden:{n:'Waden',g:'Beine',why:'Runden das Beintraining ab.',v:{
 M:[{id:'wadm',n:'Wadenmaschine',r:'12–15',d:['Unten 1–2 s in der Dehnung','Oben ganz auf die Zehen','Langsam statt wippend'],x:['Kleine Wippbewegungen']}],
 F:[{id:'wadkh',n:'Wadenheben einbeinig mit Kurzhantel',r:'10–15 je Bein',d:['Auf einer Stufe, Ferse tief','Ganz hoch auf die Zehen','Mit der freien Hand festhalten'],x:['Knie beugen, um Schwung zu holen']}],
 C:[{id:'wadc',n:'Wadenheben an der Stufe',r:'15–20',d:['Ferse tief absenken','Ganz hoch','Oben 1 s halten'],x:['Wippen']}]}}
},
GYM:['LEG','brust','oben','rudern','schulter','bizeps','trizeps','core'],
GYMDEF:{beine:'M',huefte:'M',brust:'M',oben:'C',rudern:'M',schulter:'M',core:'M',sdruck:'M',bizeps:'M',trizeps:'M',waden:'M'},
SUPERSET:{bizeps:'trizeps'},
CALI:['LEG','brust','oben','rudern','sdruck','trizeps','core'],
KNOW:[
['Was ist ein Supersatz?','Zwei Übungen im Wechsel ohne Pause dazwischen: ein Satz Bizeps, direkt ein Satz Trizeps, dann erst Pause. Weil die beiden Muskeln Gegenspieler sind, erholt sich der eine, während der andere arbeitet. Du sparst etwa die Hälfte der Zeit bei gleicher Wirkung.','Robbins et al. 2010; Weakley et al. 2017'],
['Warum diese Übungen?','Drei große Bewegungen tragen den Oberkörper: Drücken nach vorne, Ziehen von oben und Ziehen nach hinten. Dazu kommen deine Prioritäten mit eigenem Platz: seitliche Schulter, Arme als Supersatz und Bauch. Beine bekommen nur einen Platz, der sich abwechselt (Hüfte strecken, Beine beugen), weil das Radfahren die Beine schon fordert. Jedes Training ist komplett, egal ob du 1, 2 oder 3 Mal pro Woche gehst.','Herleitung aus deinem Profil; Volumen nach Schoenfeld, Ogborn & Krieger 2017'],
['Warum 3 Sätze?','Um Fett durch Muskeln zu ersetzen, reichen etwa 6 bis 10 harte Sätze pro Muskel und Woche, für Prioritäten eher 10. Bei 2 Trainings mit je 3 Sätzen bist du genau da, Rücken und Arme durch Mitarbeit sogar darüber.','Schoenfeld, Ogborn & Krieger 2017, Meta-Analyse'],
['Wie hart muss ein Satz sein?','Hör auf, wenn noch etwa 1 bis 3 saubere Wiederholungen gehen würden. Sauber heißt: genau so, wie es in den Dos steht. Sobald die Technik bricht, ist der Satz vorbei.','Refalo et al. 2023, Meta-Analyse'],
['Wie steigere ich mich?','Schaffst du in allen 3 Sätzen das obere Ende der Wiederholungen, nimm beim nächsten Mal etwas mehr Gewicht oder eine schwerere Variante. Dann wieder unten im Bereich starten.','Progressive Überlastung, ACSM-Leitlinien 2009'],
['Maschine, Freihantel oder Calisthenics?','Für Muskelaufbau wirken alle drei ähnlich gut. Maschinen sind am leichtesten zu lernen und sicher bis kurz vors Muskelversagen. Freihanteln und Calisthenics fordern mehr Gleichgewicht. Wechseln ist erlaubt und kann den Gelenken guttun.','Haugen et al. 2023 zu Maschinen und Freihanteln; Kassiano et al. 2022 zu Übungsvariation'],
['Wie lange Pause?','Bei großen Übungen wie Beinpresse oder Klimmzug 2 bis 3 Minuten, bei kleinen wie Seitheben 1 bis 1,5 Minuten. Mit längerer Pause schaffst du im nächsten Satz mehr, und das bringt mehr.','Schoenfeld et al. 2016 zu Satzpausen'],
['Schlank und definiert','Training baut die Muskeln, sichtbar werden sie durch wenig Körperfett, und das regelt die Ernährung. Etwa 1,6 g Eiweiß pro kg Körpergewicht am Tag und, wenn du abnehmen willst, ein leichtes Kaloriendefizit.','Morton et al. 2018, Meta-Analyse']
]
};
