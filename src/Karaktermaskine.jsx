import React, { useState, useEffect } from 'react';
import { Dice5, Heart, Download, Copy, RotateCcw, Clock, X, Sparkles, Film, User, Scroll, Ghost, Target, Compass, AlertTriangle } from 'lucide-react';

const fornavne = ["Astrid","Magnus","Ingrid","Viggo","Sigrid","Bjørn","Freja","Valdemar","Signe","Oskar","Clara","Emil","Alma","Lauritz","Josefine","Anton","Vilhelmine","Frederik","Elvira","Holger","Karla","Mikkel","Maja","Jonas","Thea","Søren","Agnes","Kasper","Liv","Rasmus","Silke","Elias","Rosa","August","Johanne","Silas","Marie","Theo","Nora","Lukas","Helene","Villads","Ellen","Oscar","Ida","Nikolaj","Cecilie","Aksel","Esther","Hugo","Marit","Erik","Ane","Henrik","Bodil","Kristian","Olga","Tobias","Ruth","Malthe","Britta","Palle","Vibeke","Arne","Gerda","Carl","Hanne","Peter","Lise","Mogens","Birgit","Knud","Else","Svend","Kirsten","Leif","Anna","Finn","Grethe","Jens","Sofia","Milo","Luna","Noah","Ellie","Felix","Mira","Alfred","Sanna","Otto","Iben","Bertil","Mette","Axel","Sara","Oliver","Camilla","Sebastian","Tilde","Nikoline"];

const efternavne = ["Holm","Krogh","Bjerre","Winther","Dahl","Lund","Skov","Bøgh","Vang","Rask","Storm","Ravn","Friis","Bech","Toft","Kjær","Egede","Brandt","Schjødt","Lykke","Due","Svendsen","Jensen","Nielsen","Pedersen","Hansen","Andersen","Christensen","Larsen","Sørensen","Rasmussen","Jørgensen","Petersen","Madsen","Kristensen","Olsen","Thomsen","Christiansen","Poulsen","Johansen","Møller","Mortensen","Knudsen","Schmidt","Jakobsen","Iversen","Clausen","Bertelsen","Henriksen","Simonsen","Berg","Dam","Kjeldsen","Bach","Ahlmann","Bonde","Kofoed","Agger","Tønder","Fogh","Juel","Gram","Hjort","Kongsbak","Linde","Mols","Nørgaard","Overgaard","Risom","Stær","Thygesen","Uldahl","Villadsen","Worm","Yde","Ødegaard","Ågaard","Blicher","Carstensen","Engholm","Falk","Gade","Hauge","Ingemann","Jessen","Kirk","Leth","Mourier","Nyborg","Ottesen","Piil","Qvist","Ry","Spang","Tranberg","Ulv","Vester","Wellendorf","Zangenberg","Østergaard"];

const backstories = ["Opvokset i en lille fiskerby, hvor alle kendte familiens hemmeligheder undtagen hovedpersonen selv.","Blev opdraget af en bedstemor, der aldrig talte om krigen, men gemte et gammelt fotografi under madrassen.","Enebarn af to akademikere der elskede debatter mere end at holde om deres barn.","Opvokset på en nedlagt gård, som forældrene forsøgte at redde, indtil banken tog det sidste.","Barnet af en berømt kunstner, der altid stod i skyggen af forældrens ry.","Flygtede som teenager hjemmefra efter en hændelse, ingen i familien siden har nævnt.","Tilbragte barndommen mellem skilte forældres to hjem og følte sig hjemme i ingen af dem.","Ældste af fem søskende med en far, der forsvandt, og en mor, der arbejdede tre jobs.","Opvokset i en religiøs sekt og brød fri som 19-årig med intet andet end tøjet på kroppen.","Barn af diplomater, flyttede hver andet år, lærte at binde sig til steder men ikke mennesker.","Opvokset bag disken i familiens lille bageri, hvor duften af brød dækkede over ægteskabets stilhed.","Adopteret fra udlandet, aldrig fortalt, hvorfor den biologiske mor valgte at give afkald.","Eneste overlevende fra en bilulykke som teenager, skyldfølelsen har aldrig forladt karakteren.","Opdraget af en alkoholisk far efter moren døde i barsel - en skygge der altid har fulgt med.","Barndommens helt var en ældre bror, der endte i fængsel og aldrig kom ud igen.","Opvokset som mirakelbarn efter forældrene havde mistet tre børn før denne blev født.","Tvunget som barn til at vælge side i en bitter skilsmissesag - valget hjemsøger stadig.","Familiens sorte får efter at have nægtet at overtage den virksomhed tre generationer havde bygget.","Opvokset i fosterfamilier fra 8-årsalderen, mødte sin biologiske mor for første gang som voksen.","Blev mobbet gennem hele folkeskolen for et fysisk træk, der siden er forsvundet, men skammen er tilbage.","Opvokset i et hus fyldt med bøger og tavshed, hvor følelser blev betragtet som upassende.","Mistede sin tvillingesøster som 12-årig og har siden mærket en tomhed, der aldrig kan fyldes.","Opvokset mellem cirkusvogne - forældrene drev et cirkus, og barndommen var en endeløs rejse.","Fik konstateret en alvorlig sygdom som barn, overlevede den, men familien gik fra hinanden i processen.","Er den første i familien nogensinde der har taget en uddannelse, og bærer alles forventninger.","Var vidne til sin mors selvmordsforsøg som 9-årig og lovede sig selv at være stærk.","Voksede op med en far, der var en lokal helt udadtil og en tyran indadtil.","Mistede sin barndomsveninde til en gådefuld forsvinden, der aldrig er blevet opklaret.","Blev sendt på kostskole som 10-årig, fordi forældrene ikke havde tid, og lærte aldrig at vende hjem.","Opvokset på en militærbase i udlandet, har aldrig haft et rigtigt hjem at vende tilbage til.","Barn af en politiker, der ofrede familien på karrierens alter.","Opvokset i ekstrem fattigdom, men ingen måtte vide det - familiens facade var alt.","Overlevede et missionsophold i udlandet, hvor troen knækkede og der kom intet tilbage i stedet.","Fik et talent opdaget som barn og brugte hele sin ungdom på at leve op til det løfte.","Opvokset med en psykisk syg mor, som karakteren passede på fra tidlig alder.","Forældrene drev et hotel, og barndommens nærmeste relationer var gæster, der altid rejste igen.","Flygtede som barn med sin familie fra krig - husker lyde og lugte men ikke ansigter.","Er det eneste barn i en familie, hvor alle andre er tvillinger - har altid følt sig udenfor.","Opvokset med hemmeligheden om at faren ikke var den biologiske, indtil sandheden brød frem ved 16.","Var bandmedlem som teenager og kunne have fået pladekontrakt, men valgte stabiliteten - eller blev tvunget til det.","Har en tvilling, der altid har været mere succesfuld, og familien har aldrig lagt skjul på præferencen.","Opvokset som plejebarn hos en kærlig familie, men mødte som voksen en biologisk mor der aldrig havde glemt.","Barndommens sommerhus blev solgt efter en familiekonflikt - stedet eksisterer stadig i drømme.","Opvokset i et kollektiv med idealistiske forældre, der brugte verden på andet end deres barn.","Mistede sin far i en arbejdsulykke som 15-årig og blev pludselig familiens forsørger.","Blev drevet hårdt gennem sporten af en far, der selv aldrig nåede toppen.","Opvokset i en indvandrerfamilie mellem to kulturer, aldrig helt hjemme i nogen af dem.","Er barn af en berømthed og har brugt hele livet på at finde ud af hvem karakteren selv er.","Opvokset med en søster, der altid var familiens yndling - lærte tidligt at forsvinde.","Mistede sit barndomshjem i en brand som 11-årig, har aldrig rigtigt pakket ud siden.","Er det første barn efter krig - forældrenes eneste håb og samtidig erstatning for noget tabt.","Voksede op med forventningen om at blive læge som alle andre i familien, uanset egne drømme.","Havde en barnepige der betød mere end moren, og som blev sendt væk uden forklaring.","Lærte tidligt at læse voksenes humør, for at undgå faderens vredesudbrud.","Er opvokset med troen på at have en særlig skæbne - ingen har turdet sige det modsatte.","Barndommen var en lang række flyttebiler - forældrene flygtede altid fra gæld eller fortiden.","Voksede op i et hus, hvor musik fyldte stilheden, når ingen kunne tale om det vigtige.","Har en ældre søster der er funktionsnedsat - forældrenes opmærksomhed var altid optaget.","Opvokset på en ø — så verden som noget, man skulle rejse bort for at nå.","Er det ene ud af to børn - det andet er dødt, selvom ingen i familien taler om det.","Voksede op som den 'fornuftige', mens lillesøsteren fik lov at være det vilde barn.","Levede en del af barndommen hos bedsteforældre, fordi moren var 'syg' - først senere forstået som afhængig.","Har en far, der sad i fængsel i syv af barndommens år. Møderne i besøgsrummet er de stærkeste minder.","Opvokset med en mor der hele tiden forelskede sig i nye mænd - ingen blev længe nok til at lære navnet.","Er født med et modermærke i ansigtet der blev årsag til konstant mobning - fjernet som voksen, men spor er tilbage.","Opvokset med forventningen om at overtage familiens gård, selvom drømmen altid har været et andet liv.","Opdraget med ordsproget 'vi viser ikke følelser i denne familie' - og har ikke lært det siden.","Var et ønskebarn efter mange år med barnløshed - byrden af at være svaret på bønner er tung.","Opvokset i kunstnerhjem, hvor barndommen blev forvekslet med en endeløs kreativ performance.","Har en morfar der var krigshelt og et billede på væggen som alle sammenlignes med.","Blev som barn brugt som postkasse mellem forældrene efter skilsmissen.","Voksede op med hemmeligheden om at være uplanlagt - moren sagde det i et skænderi som 14-årig.","Lærte tidligt at skjule sin intelligens for ikke at skille sig ud i en familie der ikke satte pris på det.","Er opvokset med en ældre bror der tog alle tæskene, så resten af børnene kunne være usynlige.","Voksede op som kirketjenerens barn - byens øjne var altid rettet mod familien.","Havde en fantasiven som barn, der forblev længere end normalt, og som stadig dukker op i svære stunder.","Er opvokset som 'det mislykkede projekt' i en familie, hvor søskende blev akademikere.","Mistede troen på Gud som 10-årig da bedstemoren døde i smerter - familien har aldrig tilgivet det.","Voksede op med en far, der havde en dobbelttilværelse, afsløret da anden familie dukkede op til begravelsen.","Havde en lærer i 5. klasse, der så noget særligt og blev mere forælder end de rigtige.","Er det barn der blev født efter en abort - skyggen af den ikke-fødte har fulgt karakteren hele livet.","Voksede op i et hus der altid var under ombygning - intet var nogensinde færdigt eller trygt.","Har været den stærke søster, siden en af forældrene blev syg, da karakteren var 12.","Opvokset med troen på at familiens formue aldrig måtte forlades - et gyldent bur siden fødslen.","Voksede op på landet og blev mobbet da familien flyttede til byen som teenager.","Er den sidstfødte af mange og har hele livet kæmpet for at blive set som andet end 'den lille'.","Havde forældre der drev en café sammen, indtil de skilte sig - karakteren arbejdede stadig der som ung.","Opvokset med en mor der talte om det liv, hun kunne have haft, hvis hun ikke havde fået børn.","Blev som barn sendt rundt i familien efter morens død — ingen vidste rigtigt, hvad de skulle stille op.","Voksede op med en alt for dominerende storesøster, som skabte både beskyttelse og skygge.","Opvokset i et land, hvor karakteren aldrig hørte til, og flyttede 'hjem' som ung uden at føle det.","Havde en far, der drak i hemmelighed - alle vidste det, ingen talte om det.","Er opvokset som enebarn efter at det første barn i familien døde før karakteren blev født.","Voksede op med en morbror, der betød alt, og som begik selvmord da karakteren var 17.","Opvokset med troen på at være adopteret - fik først som voksen at vide at det var en løgn.","Havde en barndom fyldt med musik, indtil faren en dag smed instrumentet ud uden forklaring.","Voksede op i skyggen af en familieskandale i lokalsamfundet som ingen nogensinde glemte.","Er barn af en kunstnerisk mor, der aldrig fandt succes, og en far, der aldrig forstod, hvorfor hun blev ved.","Opvokset med følelsen af aldrig at være god nok - efter en ubestemmelig målestok der aldrig blev nået.","Levede en hemmelig tilværelse som teenager, fordi familien ville have afvist sandheden om karakterens identitet.","Er opvokset med et lille familieritual hver søndag - det sidste der bandt familien sammen før alt gik i stykker."];

const ghosts = ["Lod sin yngre søster være alene hjemme den aften hun forsvandt - har aldrig tilgivet sig selv.","Stak af fra en bilulykke som 17-årig og lod en ven dø alene.","Forrådte sin bedste ven, for at få et job - de har ikke talt sammen i ti år.","Var den der fandt faren efter selvmordet og har aldrig fortalt nogen, hvad der stod i afskedsbrevet.","Bedrog sin første kærlighed og har aldrig kunnet elske ordentligt siden.","Kørte sin bil ind i en fodgænger under påvirkning og stak af - sagen blev aldrig opklaret.","Valgte karrieren frem for at være hos sin mor de sidste uger - hun døde alene.","Lod sit barn blive opdraget af andre og mødte det først som voksen.","Svigtede sin bror da han havde mest brug for det og så ham aldrig levende igen.","Stjal fra en velgørende fond som ung - ingen ved det, men det æder indefra.","Sagde nej til at hjælpe en fremmed i nød - personen døde samme aften.","Løj under ed i en retssag der ødelagde en uskyldigs liv.","Afleverede sit barn til adoption og fortrød øjeblikket efter, men det var for sent.","Brugte år på at gemme sig for den rigtige kærlighed, fordi karakteren ikke følte sig værdig.","Forrådte sin far i et familieopgør der splittede hele slægten.","Mistede et barn til sygdom og har aldrig tilladt sig selv at sørge helt.","Var med til at mobbe en klassekammerat der senere tog sit eget liv.","Gav efter for pres og lod sit livsværk blive stjålet af en kollega.","Brød et løfte givet på dødslejet og kan ikke se sig selv i øjnene.","Har et forsvundet barn, som karakteren stoppede med at lede efter, for at kunne leve videre.","Sveg sit land under krigen på en måde ingen anden overlevende kender til.","Fik en elev til at fortælle sandheden om overgreb og gjorde intet - eleven forsvandt siden.","Var skyld i at mentoren mistede sit job, men fik selv succes på dennes ruin.","Kyssede sin bedste vens ægtefælle en enkelt gang og har båret det som en sten siden.","Brugte sin mors sygdom til at manipulere familien - hun døde uden at vide det.","Lod en uskyldig kollega tage skylden for sin fejl og byggede sin karriere på det.","Svigtede sit barn i et afgørende øjeblik og så en skygge falde i øjnene der aldrig forsvandt.","Efterlod sin første kærlighed uden forklaring og har altid frygtet sandheden om hvorfor.","Deltog i et overgreb i sin ungdom og har ikke kunnet sone det siden.","Løj for sin familie om, hvad der skete den nat, og løgnen har forgrenet sig i alt.","Mistede troen på Gud efter et trauma og har savnet den lige siden uden at kunne vende tilbage.","Var den der skulle have reddet nogen men frøs fast i øjeblikket.","Solgte ud af sin integritet for en succes der smagte bittert fra dag ét.","Efterlod sin ældre mor i et dårligt plejehjem og besøgte hende ikke før hun døde.","Opgav sit talent for at passe på andre, og har siden båret et nag ingen fortjener.","Havde en affære, mens ægtefællen lå syg - har aldrig fortalt nogen.","Var skyld i en ulykke som barn der lammede en anden - fortalte aldrig sandheden.","Mistede en bror på grund af et skænderi, hvor karakteren sagde ord, der ikke kan tages tilbage.","Lod sin første store mulighed gå forbi af frygt, og har aldrig forladt den skygge.","Var med i en kult, som hjalp med at ødelægge nogen - og slap selv ud af det uden konsekvenser.","Begravede et vidnesbyrd, der kunne have hjulpet ofret i en sag, karakteren kendte til.","Svigtede sin fars sidste ønske, fordi det krævede et opgør med sandheden.","Udsatte sit barn for partnervold og brød aldrig selv voldsmønstret.","Begik utroskab aftenen før sit bryllup og har båret hemmeligheden siden.","Lod sin bedste ven rejse alene til en fremmed by, hvor venen forsvandt for altid.","Afslørede en anden i et forsøg på at fremme sig selv - vedkommende genrejste sig aldrig.","Var skyld i en affære der splittede to familier og påtog sig aldrig ansvaret.","Nægtede at se sin tvilling den sidste gang - og fortryder det hver morgen.","Sendte en trussel der fik utilsigtede konsekvenser - og ingen ved hvem der var afsender.","Levede på løgnen om at være en andens barn, for at få arv - sandheden ulmer.","Efterlod en tidligere elsker på en bar den aften hun forsvandt.","Udnyttede en mindre bemidlet person for egen vinding og har aldrig betalt tilbage.","Var vidne til et mord som ung og vidnede aldrig af frygt.","Mistede et barn i en ulykke karakteren kunne have forhindret med bedre opmærksomhed.","Stod stille, mens en kollega blev racistisk nedgjort - og må leve med det blik resten af livet.","Lod misbrug ske i sit hjem og beskyttede den forkerte person.","Forrådte sit fag gennem forfalskning af dokumenter og er aldrig blevet opdaget.","Valgte at rejse bort i stedet for at blive og hjælpe en familieven ud af krise.","Mistede sit forhold til sit barn efter en skilsmisse og gav op for tidligt.","Var den der introducerede en ven for stoffer, og venen døde af en overdosis.","Afgav en hemmelig rapport om en nabo der førte til familiens ødelæggelse.","Stjal idéen til sit livsværk fra en gammel mentor, som aldrig selv fik æren.","Efterlod sit band på toppen af deres succes uden forklaring.","Mistede kontakten med sine søskende efter en arvestrid karakteren selv startede.","Havde muligheden for at tilgive en ødelagt forælder, men valgte vreden.","Brugte sin position i kirken til at skade en der var afhængig af karakteren.","Deltog i et fupnummer der kostede en ældre kvinde hendes livsopsparing.","Blev forælder tidligt og gav barnet væk, og har aldrig sagt det til sin nuværende familie.","Gav sit eneste barn en forfærdelig fødselsdag ved et skænderi der aldrig blev repareret.","Begik et kæmpe svigt mod sin partner i ung alder som stadig er årsagen til ensomheden.","Slog op med sin store kærlighed en time før ceremonien uden ordentlig forklaring.","Forlod sin syge bedstefar den aften han havde mest brug for selskab.","Var med i en mobbeklike i skolen som udløste alvorlige konsekvenser for et offer.","Lod en hemmelighed om barnets rigtige far være ufortalt i mere end 20 år.","Var vidne til et drab i en krig og greb ikke ind. Offerets blik har fulgt med lige siden.","Brugte penge, der ikke tilhørte karakteren, for at finansiere en drøm, der lykkedes.","Forlod sit første job, hvor en kollega skulle have taget skylden for karakterens fejl.","Var skyld i at en yngre bror blev hjemløs i en periode, og har aldrig kompenseret det.","Faldt for en forbudt person og mistede alt det, der havde været stabilt.","Afslørede en terapeutisk hemmelighed hos en patient for egen fordel.","Stjal en rolle fra en kollega gennem sabotage - kollegaen forlod branchen for altid.","Forlod sit barn ved daginstitutionen en dag og flygtede i to år.","Havde et barn uden for ægteskabet der aldrig er blevet anerkendt officielt.","Lod sin mentor blive fyret i stedet for at tage skylden selv.","Havde en affære med en ansat og afskedigede personen, da det gik galt.","Brugte sit barndomstrauma som undskyldning, for at såre alle omkring sig.","Var vidne til et overgreb i familien som barn og har aldrig konfronteret det.","Stødte en ven fra sig, der blev psykisk syg, og kunne have gjort en forskel.","Gav sin ex skylden for noget, hun ikke havde gjort - truede karrieren.","Havde et alkoholproblem, der ødelagde et ægteskab, og har aldrig ordentligt undskyldt.","Forlod et kollektiv og stak af med en fælles pengesum.","Har et uægte barn som kun karakteren selv kender eksistensen af.","Lod en kollega begå selvmord efter systematisk udskamning i et team, som karakteren ledede.","Ødelagde sin egen søsters forhold ved at lyve til hendes partner af jalousi.","Var med til at dække over en chef, der havde forbrudt sig mod en medarbejder.","Mistede en nær ven ved at vælge side i en konflikt uden at høre begge sider.","Forrådte sine fagforeningskammerater under en strejke for egen vinding.","Var skyld i en brand som barn, der tog en families hjem - sagen kom aldrig frem.","Levede sit voksenliv på en falsk identitet efter at have flygtet fra fortiden.","Stjal kærligheden fra sin bedste ven ved at ægte vedkommendes forlovede.","Svigtede den eneste person, der nogensinde har elsket karakteren ubetinget."];

const wants = ["At vinde en eftertragtet pris der beviser karakterens værd over for verden.","At finde sit forsvundne barn efter mange års adskillelse.","At hævne drabet på et familiemedlem uanset prisen.","At overtage familievirksomheden fra en dominerende forælder.","At bevise sin uskyld efter fejlagtigt at være blevet dømt.","At vinde den perfekte kærlighed tilbage efter års adskillelse.","At redde sit barndomshjem fra tvangsauktion.","At flygte fra landet med en hemmelighed ingen må opdage.","At blive optaget i en eksklusiv klub som altid har afvist karakteren.","At opnå berømmelse som kunstner før det er for sent.","At afsløre en korrupt politiker offentligt.","At vinde en arv som er udfordret af en anden arving.","At finde den forsvundne skat som familien har jagtet i generationer.","At ødelægge personen der ødelagde karakterens liv.","At overleve en rejse gennem et fjendtligt landskab.","At få adoptionen af et barn gennemført før systemet stopper det.","At vinde sit gamle embede tilbage efter at være blevet skubbet ud.","At finde sin biologiske forælder før de dør.","At gennemføre den perfekte forbrydelse og slippe væk med det.","At genvinde sin familie efter en bitter skilsmisse.","At afværge et mord karakteren har fået viden om.","At fuldføre det værk en afdød familiemedlem efterlod ufærdigt.","At score mod en modstander karakteren aldrig har kunnet besejre.","At redde en person fra en kult.","At smugle sig selv eller en anden ud af landet før det er for sent.","At få et manuskript ud blandt de store produktionsselskaber.","At overtage forældrenes gård og vise at det kan lykkes.","At blive kåret som leder af en vigtig ekspedition.","At finde morderen på sin partner i en uopklaret sag.","At vinde forældremyndigheden over sit barn fra en farlig ex.","At få en bestemt person til at forelske sig i karakteren.","At redde en dødssyg slægtning ved at finde en eksperimentel behandling.","At blive optaget på landets eliteuniversitet.","At finde sin forsvundne bror eller søster som alle andre har opgivet.","At afsløre familiens store hemmelighed før den tager karakteren selv.","At forhindre et bryllup mellem to personer der ikke må bindes sammen.","At vinde et politisk valg efter at være blevet en outsider.","At bygge sit drømmehus på et stykke jord andre kræver.","At blive fri af en tvungen forlovelse.","At vinde sit barn tilbage fra plejefamilien.","At få publiceret sin første roman før en deadline der nærmer sig.","At genskabe sit band og komme tilbage på scenen en sidste gang.","At bevise at en frikendt morder er skyldig på trods af dommen.","At overleve en nat i et farligt miljø med indespærrede personer.","At vinde en kontrakt der kan redde virksomheden fra konkurs.","At finde et skjult vidneudsagn der kan frikende en uretfærdigt dømt.","At redde sit forhold ved en sidste intervention.","At finde den perfekte fejlslagne opfindelse og endelig få den til at virke.","At overtage den magt en afdød mentor har efterladt.","At vinde et væddemål der vil redde eller ødelægge alt.","At få forældrenes anerkendelse før det er for sent - en af dem er syg.","At forhindre at en hemmelighed bliver afsløret offentligt.","At finde den legendariske læremester og få vedkommende til at optage karakteren.","At fuldføre et oprør mod et undertrykkende system.","At blive opdaget af en talentspejder ved årets store konkurrence.","At få sin sidste film færdig før helbredet svigter.","At vinde en retssag mod en overmægtig modstander.","At finde den nøjagtige lokation, hvor karakterens forældre forsvandt.","At komme ind i en eliteenhed i militæret.","At redde et stykke natur fra nedrivning.","At bevise at karakteren er den rigtige arving til en omstridt titel.","At få sit barn til at tale med karakteren igen efter års tavshed.","At nå frem til en bestemt destination før en anden person når dertil først.","At oversætte og udgive et hemmeligt manuskript, som en afdød i familien efterlod ufærdigt.","At redde et barn fra en truende situation uden at myndighederne blander sig.","At genvinde sit tidligere liv efter hukommelsestab.","At få en chance for at indspille den drømmeplade der har ligget i skuffen.","At afvikle en gæld til en farlig person før tidsfristen løber ud.","At genfinde sin tidligere partner i en storby uden at vide adressen.","At få et vigtigt vidne til at tale før de forsvinder.","At finde det stjålne familieklenodie før det sælges på auktion.","At afvikle en truet overtagelse af familievirksomheden.","At genåbne en længe lukket sag der stadig hjemsøger karakteren.","At blive optaget som medlem i en gammel hemmelig orden.","At forhindre at en ondsindet person får adgang til magt.","At bevise sin værdi ved at udføre en umulig opgave inden for en tidsfrist.","At finde den sande arvtager til en position karakteren selv har usurperet.","At vinde et barns hjerte tilbage efter at have været fraværende i vigtige år.","At redde en ven der er i gang med at ødelægge sig selv.","At stoppe en udvisning af en kær person gennem opfindsomme midler.","At blive kåret som årets mentor af sine elever.","At få en uundværlig genstand ud af et sikret sted.","At nedlægge en rival der har overgået karakteren år efter år.","At vinde sin gamle rolle tilbage i teatret efter at være blevet erstattet.","At vise verden at karakterens skøre teori faktisk er korrekt.","At nå at se alle verdens største vidundere inden sygdommen gør det umuligt.","At udfordre og vinde over sin ærkerival i den kommende turnering.","At få en benådning igennem for en elsket person i fængsel.","At redde en hemmelig kærlighed fra en tvungen ægteskabsaftale.","At finde og genopføre en glemt koreografi.","At blive ansat drømmejobbet hos et firma karakteren altid har idoliseret.","At overbevise en afdød forælders partner om sin værdi.","At forsvare sin lille by mod store udviklingsinteresser.","At vinde et individuelt VM-guld før karrierens slutning.","At gennemføre den store rejse karakterens afdøde partner drømte om.","At afsløre et familiekompleks der gemmer sig i gamle breve.","At få tilladelse til at udgive afslørende materiale om en mægtig person.","At kæmpe sig til toppen af en hierarkisk organisation ingen udefrakommende kommer ind i.","At nå at bygge det hus, karakteren og partneren altid talte om.","At vinde en kokkekonkurrence mod alle odds.","At finde en plads i en verden der systematisk har afvist karakteren."];

const needs = ["At lære at tilgive sig selv for en fortid der ikke kan ændres.","At forstå at kærlighed ikke skal fortjenes - den skal modtages.","At give slip på kontrollen og stole på andre mennesker.","At erkende at hævn ikke kan erstatte det tabte.","At acceptere sin egen sårbarhed som en styrke, ikke en svaghed.","At opdage sin egen værdi uafhængigt af andres anerkendelse.","At turde være ærlig over for dem der elsker karakteren.","At finde fred med en forælder før det er for sent.","At lære at det er okay at sørge åbent og ikke skjule smerte.","At indse at flugten fra fortiden skaber mere smerte end konfrontationen.","At lære at bede om hjælp uden at føle sig svag.","At give slip på et barndomsbillede af sig selv der ikke længere er sandt.","At indse at karakteren ikke bærer skylden for andres valg.","At åbne sig for ny kærlighed efter et tab.","At stoppe med at bruge arbejdet som undskyldning for ikke at leve.","At sætte grænser over for dem der har udnyttet karakterens godhed.","At turde være alene uden at frygte det.","At finde balancen mellem at være stærk og at være blød.","At acceptere at visse mennesker ikke kan reddes - kun elskes.","At lære at lytte før karakteren reagerer.","At finde ud af hvem karakteren er uden titel eller rolle.","At gøre op med troen på at være 'det forkerte barn'.","At lære at sige undskyld uden betingelser.","At opgive illusionen om en perfekt familie og elske den man har.","At konfrontere den sandhed karakteren har gemt sig for i årevis.","At lære at det er okay at have egne behov.","At holde op med at tage ansvar for alle andres følelser.","At give slip på et forhold der ikke længere nærer karakteren.","At tillade glæde at eksistere, selvom en anden har lidt.","At acceptere at karakteren ikke kan redde alle.","At lære forskellen mellem kærlighed og afhængighed.","At stoppe med at gentage forældrenes mønstre i egne relationer.","At turde sætte sig selv først uden skyld.","At indse at stilheden i familien ikke er et tegn på harmoni men på fortrængning.","At opgive ideen om en fortid der aldrig har eksisteret.","At lære at tro på egne følelser igen efter års gaslighting.","At tillade sig selv at blive set som man er, ikke som man præsenterer sig.","At tilgive en forælder man har hadet uden at glorificere dem.","At indse at drømmen man jager tilhører en anden.","At lære at små skridt er vigtigere end store gennembrud.","At finde sin egen stemme efter altid at have gentaget andres.","At forstå at karakteren ikke behøver at være den stærkeste i rummet.","At acceptere sin identitet uden at være bange for andres reaktioner.","At stoppe med at flygte hver gang noget bliver svært.","At erkende egen andel i de forhold der er gået i stykker.","At turde knytte sig til andre efter gentagne tab.","At give slip på sin forældres dom over sig selv.","At forstå at succes uden meningsfulde relationer er tom.","At vælge nutiden frem for altid at leve i fortiden eller fremtiden.","At lære at modtage omsorg uden straks at give dobbelt igen.","At tilgive den ven der svigtede - for sin egen skyld.","At stoppe med at bruge ironi som skjold mod nærhed.","At vælge sandheden, selvom den koster relationer eller status.","At lære at leve med en usikkerhed i stedet for at kræve svar.","At møde sit eget indre barn med mildhed i stedet for foragt.","At opgive fortællingen om at være et offer og tage ansvar for sit eget liv.","At forstå at vrede kan være en kappe over en dyb sorg.","At indse at det mål man har jaget ikke vil bringe den lykke man tror.","At turde miste en maske der har beskyttet i årtier.","At acceptere at karakteren fortjener kærlighed uden betingelser.","At holde op med at ville reparere andre og fokusere på sig selv.","At indse at tilgivelse er en gave til én selv, ikke til den anden.","At stoppe med at bruge sit talent som udelukkende selvværdsmål.","At genopdage nysgerrigheden efter år med rutine og pligt.","At vælge fred frem for at have ret i et gammelt skænderi.","At lære at et nej kan være en kærlighedshandling.","At finde hjem i sig selv i stedet for at lede efter hjem hos andre.","At indse at karakteren ikke er sin fejl - fejlen var en handling, ikke en identitet.","At holde op med at bekræfte fortidens mørkeste tanker om sig selv.","At acceptere at karakteren ikke er så speciel som troen hidtil har været - og finde fred i det.","At indse at karakterens værdi ikke afgøres af det værste, karakteren har gjort.","At lære at være til stede for andre uden at miste sig selv.","At forstå at det er okay at slippe et barn fri uden at tabe det.","At vælge at være sårbar med én person som en begyndelse.","At acceptere at kærligheden fra en forælder aldrig kom - og gå videre alligevel.","At lære at kroppen også er et hjem.","At turde genopleve sorg for at kunne mærke glæde igen.","At opgive sit selvbedrag om at leve for andres skyld.","At finde en spiritualitet der ikke er arvet men valgt.","At se sig selv gennem kærlige øjne for første gang.","At lære at bede om tid i stedet for straks at løse.","At stoppe med at teste andres loyalitet med stadigt højere prøver.","At tilgive en afdød for det der aldrig blev sagt.","At vælge en mindre version af drømmen som er reel fremfor den store som er umulig.","At indse at fællesskab er vigtigere end at have ret.","At vælge venskab og fællesskab frem for ensom sejr.","At turde være amatør igen i stedet for altid at skulle være ekspert.","At acceptere at alderdom og forfald også er en del af livet.","At vælge at fortælle sandheden, selvom andre ikke tilgiver.","At stoppe med at bruge andre som spejle for egen værdi.","At acceptere at man kan elske nogen og stadig have brug for at forlade dem.","At genvinde sin tro på at mennesker kan være gode.","At opgive den livsløgn karakterens identitet er bygget på.","At finde meningen i at tjene andre uden at ofre sig selv.","At turde være oprigtig lykkelig uden at føle skyld over det.","At indse at stilhed også er et svar - og lade det være nok.","At lære at græde uden at undskylde.","At møde sin egen forældrefigur i sig selv og give den kærlighed videre.","At stoppe med at forestille sig at næste succes løser alt.","At forstå at man bliver set af dem der tør se én - og de er få, men nok.","At lære at kaldet ikke altid er den stemme der råber højest.","At vælge at blive, selv når impulsen er at flygte."];

const brister = ["Tror at kærlighed er noget, man skal gøre sig fortjent til.","Tror at kontrol er det samme som sikkerhed.","Tror at ensomhed er bevis på styrke.","Tror at den eneste vej ud er, at blive uundværlig for andre.","Tror at hvis andre vidste sandheden, ville de forsvinde.","Tror at det at vise svaghed er det samme som at invitere skade.","Tror at skyld kan afbetales gennem selvopofrelse.","Tror at kærlighed altid ender med tab.","Tror at den vigtigste person i rummet er den, der taler mindst.","Tror at behovet for andre er en defekt.","Tror at loyalitet betyder aldrig at sige fra.","Tror at det at være god er det samme som at være tålmodig med alt.","Tror at det farligste man kan gøre er, at stole på nogen helt.","Tror at succes kan reparere en ødelagt barndom.","Tror at det at forsvinde er en form for hensyn.","Tror at man kun fortjener hjælp, hvis man selv er ude af stand til at klare det.","Tror at verden belønner dem der ikke beder om noget.","Tror at den stærkeste handling altid er, at udholde i stilhed.","Tror at den der siger undskyld først, taber.","Tror at vrede er det samme som ærlighed.","Tror at man kun er elsket, så længe man præsterer.","Tror at det at være alene er sikrere end at risikere svigt.","Tror at det altid er bedre at vide end at føle.","Tror at sorg er en svaghed, der skal overvindes, ikke gennemleves.","Tror at det at give slip er det samme som at svigte.","Tror at man kan elske uden at lade sig forandre.","Tror at alle forlader én til sidst - så det er bedre at gå først.","Tror at det er muligt at kontrollere andre menneskers følelser.","Tror at den der ofrer mest, elsker mest.","Tror at et tilstrækkeligt stort offer kan udslette enhver fejl.","Tror at den der aldrig beder om noget, heller aldrig skylder nogen noget.","Tror at tillid er noget, der kan tjenes én gang for alle.","Tror at man er sin fejl.","Tror at det bedste forsvar er aldrig at blive set.","Tror at alle hemmeligheder er farlige.","Tror at den der ikke viser smerte, ikke har smerte.","Tror at fortiden altid indhenter én - så der er ingen grund til at løbe.","Tror at det at tilgive er det samme som at acceptere.","Tror at andre menneskers vrede altid handler om én selv.","Tror at kærlighed kræver at man giver alt og beholder intet.","Tror at det eneste rigtige svar altid er det sværeste.","Tror at sandheden altid gør ondt - og at det er meningen.","Tror at det at have brug for nogen er det samme som at belaste dem.","Tror at det at føle sig hjemme er en illusion, man vokser fra.","Tror at man ikke kan elske nogen uden at miste sig selv.","Tror at ens værdi hænger sammen med ens evne til at udholde.","Tror at det at beholde hemmeligheder er en form for omsorg.","Tror at man kan planlægge sig ud af sorg.","Tror at det at have ret er vigtigere end at have nogen.","Tror at alle relationer til sidst handler om magt.","Tror at hårdt arbejde automatisk fører til retfærdighed.","Tror at børn skylder deres forældre alt.","Tror at det at bede om undskyldning er, at aflevere magten.","Tror at det farligste sted i verden er inde i andre menneskers hænder.","Tror at den der sætter sine egne behov højest er egoistisk.","Tror at det at grine over noget smertefuldt gør det mindre sandt.","Tror at det at holde ud er det samme som at elske.","Tror at der altid er én, der har skylden - og det er bedst at finde dem først.","Tror at man kan undgå sorg ved at undgå nærhed.","Tror at det at blive forladt er bevis på, at man ikke var nok.","Tror at et ordentligt menneske aldrig mister kontrollen.","Tror at man kun kan stole på dem der har lidt det samme.","Tror at det at føle vrede gør én til en dårlig person.","Tror at stilhed er det samme som samtykke.","Tror at det at tage imod omsorg skaber en gæld.","Tror at man skal have en grund til at være her.","Tror at lykke er noget, der sker for andre.","Tror at det eneste sikre fundament er det man bygger helt alene.","Tror at det er for sent at ændre sig.","Tror at det at miste kontrol er det samme som at dø.","Tror at et normalt liv er det samme som et mislykket liv.","Tror at man enten er stærk eller ingenting.","Tror at det at sige nej vil koste alt.","Tror at man kan gøre sig selv uskadelig ved at blive lille nok.","Tror at det eneste bevis på kærlighed er, at nogen bliver trods alt.","Tror at sårbarhed er en fælde, der altid klapper sammen.","Tror at det at flygte er det samme som at beskytte sig selv.","Tror at den der venter længst, vinder.","Tror at det at miste et menneske er bevis på, at man ikke passede godt nok på.","Tror at man kun kan tilgive én gang - og at den ene gang allerede er brugt.","Tror at det at lide i stilhed er det ædleste et menneske kan gøre.","Tror at kærlighed og frihed udelukker hinanden.","Tror at det altid er bedre at være forberedt end at blive overrasket.","Tror at man ikke kan være god og vred på samme tid.","Tror at det vigtigste i livet er, at ingen kan bebrejde én noget.","Tror at man skal fortjene sin plads i verden hver eneste dag.","Tror at det at vise glæde åbent er, at fremprovokere tab.","Tror at den der kender ens hemmeligheder ejer én.","Tror at det at holde fast er det samme som at elske.","Tror at intet godt varer - og at det er bedst at vænne sig til det.","Tror at man skal have styr på sig selv før man kan elske andre.","Tror at det at blive misforstået er bevis på, at man er alene i verden.","Tror at det eneste der kan redde én er en helt ny begyndelse.","Tror at det at sige sandheden altid ødelægger mere end det reparerer.","Tror at den der lever alene lever ærligst.","Tror at den eneste rigtige form for styrke er den der ikke kræver nogen.","Tror at det at klamre sig til noget gammelt er det samme som at ære det.","Tror at mennesker kun hjælper for at få noget igen.","Tror at det at give er sikrere end at modtage.","Tror at det vigtigste er aldrig at stå i gæld til nogen."];

const traits = ["stædig men loyal","karismatisk men utryg","analytisk men følelsesmæssigt lukket","varm udadtil, kold indadtil","impulsiv men intuitiv","forsigtig og observant","perfektionist med lav selvtillid","selvsikker facade over stor tvivl","generøs til det selvdestruktive","sarkastisk som forsvar","tålmodig til det passive","ambitiøs men ensom","trofast men hævngerrig","drømmende og upraktisk","pragmatisk og kølig","en god lytter der aldrig deler","konfliktsky og sitrende","modig men utilregnelig","ironisk og hudløs","stille men skarpt iagttagende","idealistisk og lettere dømmende","intens og altopslugende","forsigtig med fremmede, loyal med få","strategisk og beregnende","varm men nem at såre","selvstændig til det isolerende","nysgerrig til det grænseoverskridende","bruger humor som skjold mod nærhed","uforsonlig med sig selv","en naturlig leder med bedragersyndrom","eftertænksom og langsom til at handle","energisk og spontan","melankolsk med skjult humor","tillidsfuld til det naive","kynisk efter for mange skuffelser","bange for at blive set men længes efter det","beskyttende over for de svageste","bundet af pligt","frigjort fra konventioner","bærer en vrede under overfladen","sørger gennem arbejde","har en skarp moral men glemmer sig selv","kræver meget af andre — fordi kravene rammer også indad","afhængig af at være nyttig","charmerende manipulator","ærlig til det grænseløse","diplomatisk og konfliktundgående","loyal over for idealer frem for mennesker","elsker stærkere end vist","frygter at være gennemsnitlig","usentimental men loyal","romantisk men realist","bange for egen vrede","bærer andres hemmeligheder som egne","kreativ men kaotisk","disciplineret og udmattet","spontan og pålidelig","observant og underdrevet","dramatisk og ærlig","stille og ubøjelig","åben og ubeslutsom","distant men dybt loyal","elsker regler og hader dem der håndhæver dem","bange for succes","bange for tab","har svært ved at være alene","har svært ved at være sammen med andre","søger konflikt for at mærke sig selv","undgår konflikt for ikke at forsvinde","bærer alt med humor","bærer alt med stoisk tavshed","troende uden religion","religiøs uden tro","tænker hurtigere end ordene kan følge med","taler hurtigere end tanken","en vild i pænt tøj","et stille menneske i larmende miljø","moderne sind i konservativ klædedragt","varm i store forsamlinger, kold én til én","blød i én til én, hård i store grupper","har brug for en sag at kæmpe for","har brug for nogen at passe på","har brug for at blive set af én person","bange for at bede om noget","god til at få andre til at føle sig set","føler sig aldrig set selv","sanselig og jordbunden","abstrakt og fjern","konkret og utålmodig","taktfuld og udmattet","direkte og ensom","en perfekt samarbejdspartner, en umulig partner","en elsker uden sprog for kærlighed","en taler uden at lytte til sig selv","ulykkelig i succes, levende i krise","fredfyldt i krise, ulykkelig i hverdag","venter altid på at noget skal ske","handler før tanken kommer","tænker så længe at muligheder forsvinder","lever i minder","lever i planer","lever i øjeblikket til sit eget forfald"];

const occupations = ["skolelærer","sygeplejerske","fiskekutterskipper","landmand","journalist","kriminalassistent","præst der tvivler","restauratør","bogholder","psykiater","keramiker","litteraturprofessor","arkitekt","byggearbejder","tandlæge","bibliotekar","vinimportør","jordemoder","dyrlæge","skuespiller uden job","musiker i pauseret band","fotograf","jurist i provinsen","socialrådgiver","sømand","gårdmand","hotelejer","bager","kok uden restaurant","cykelbud","tolk","lærerinde på sabbat","militærofficer","politiker på vej ud","professor emeritus","brandmand","ambulanceredder","konservator","auktionarius","antikvitetshandler","selvstændig tømrer","murer","elektriker","sygehjælper","bedemand","missionær der er vendt hjem","teaterinstruktør","filminstruktør mellem projekter","manuskriptforfatter","ejer af pladeforretning","ejer af boghandel","mekaniker","garagemand","tøjdesigner","modefotograf","modelbureauejer","retoucheur","it-supporter","programmør der drømmer om andet","hacker med samvittighed","whistleblower på flugt","revisor der har set for meget","advokat der har mistet troen","domstolsreporter","biografejer","ølbrygger","destillatør","chokolatier","havnefoged","færgemand","turistguide","museumsinspektør","galleriejer","kunstkritiker","kunstner mellem udstillinger","danser der stopper","operasanger i aftrædelse","dirigent","komponist på dødslejet","boghandler","forlagsredaktør","ghostwriter","oversætter","sprogprofessor","skakmester","pokerspiller","privatdetektiv","forsikringsagent","ejendomsmægler","erhvervsdrivende i familieforetagende","iværksætter i modvind","direktør i en startup","fyret direktør","konsulent","terapeut med egne problemer","coach med dårlig tro","fitnessinstruktør","forhenværende atlet","gammel bokser","dommer","rådmand","borgmester i lille kommune","kirkebetjent"];

const quirks = ["kan aldrig kaste noget ud - huset bugner af tomme lightere og breve","taler til sig selv i tredje person, når ingen hører","har en fast café — hver tirsdag kl. 17.00, uden undtagelse","læser bagsiden af hver eneste bog før forsiden","skriver dagbog hver aften men brænder den hver nytårsaften","husker alle telefonnumre fra barndommen, ingen nye","har aldrig lært at svømme - men bor ved havet","kan ikke sove uden radioen tændt","samler på nøgler uden at vide, hvad de passer til","ryger kun til et glas rødvin","kan lugte regn før andre mærker den","har et gammelt ur der ikke virker, men bæres alligevel","kan citere hele Babettes gæstebud udenad","tager sin kaffe med tre sukker - har gjort det i 40 år","har en ceremoni før sengetid der tager 22 minutter","hader lukkede døre uden at kunne forklare hvorfor","ejer tre ens skjorter i forskellige farver og skifter hver tredje dag","går altid den lange vej hjem, for at passere et bestemt vindue","har en stemme der skifter - dialekten kommer frem i rørte øjeblikke","lærer sig selv et nyt sprog hvert år og glemmer det meste","har samme frisure siden 22-årsalderen","kender alle hundes navne i nabolaget, intet menneskes","skriver små sedler og gemmer dem i bøger på biblioteket","kan ikke spise noget rødt","har en overtro om visse tal der styrer hele dagen","holder hænderne i lommen, når nervøsiteten kommer","stryger sit tøj hver aften, selvom ingen ser","lytter kun til kassettebånd","har en beskeden notesbog i baglommen med alles fødselsdage","drikker altid te af den samme kop, har limet den sammen tre gange","kan ikke tale om bestemte år - et hul i fortællingen","fløjter ved tankemylder - mærker det ikke selv","går til gudstjeneste uden at tro - for musikken","drømmer tilbagevendende om et hus aldrig set","kan huske duften af sin bedstemor men ikke ansigtet","spiller skak mod sig selv hver søndag","holder en plante i live siden ungdommen - den vokser ikke men dør heller ikke","har en kat opkaldt efter en tidligere kæreste","samler på gamle fotografier af fremmede - finder dem på loppemarkeder","har en spisevane der afslører barndommens sult","kan altid finde en gemmeplads i ethvert hus inden for fem minutter","skifter mening om musik efter alder - hader nu det der blev elsket som ung","har aldrig åbnet et bestemt brev - det ligger i skuffen","tager fire busruter ekstra for at undgå sin gamle skole","har et billede af en tidligere kæreste i tegnebogen stadig","bruger for mange eller for få ord - aldrig det passende","læser hver aften en halv time af den samme roman - kommer ikke videre","drikker altid et glas vand før noget vigtigt siges","bærer en ring, der ikke betyder, hvad alle tror","har aldrig set sin favoritfilm alene","sover altid med tøj på - selv hjemme","åbner aldrig gardiner om morgenen","kan genkalde enhver samtale ordret","mister tidsfornemmelse i enhver bog","kan ikke modtage komplimenter uden at afvise dem","har en ubesvaret telefonsvarerbesked der ikke kan slettes","drikker kaffe af et gammelt guldrandet service arvet fra en afdød","skriver små historier og sender dem til sig selv i posten","har et bestemt værktøj der tages frem i sorg - reparerer intet","kan huske, hvad alle havde på til mindre hændelser","stryger lagner, selvom ingen andre ser sengen","drikker altid den samme drink i afgørende øjeblikke","samler nye bogreoler hver gang noget nyt i livet skal begynde","kan ikke udtale navnet på sin bedsteforælder uden at græde","samler på kinderæg-figurer uden ironi","bader altid med radioen tændt","har en gammel notesbog fra gymnasiet som nøgle til mange minder","hader at spise alene på restaurant","kan finde vejen i enhver skov men farer vild i storbyer","har altid for mange tændstikker - fra hoteller og caféer","går i bad to gange dagligt, det andet som meditation","kan ikke holde øjenkontakt under ros","drikker sin morgenkaffe udenfor selv i vinter","har en let stammen der vender tilbage under stress","laver lister over ting der skal siges - glemmer dem alligevel","kender alle de gamle fortællinger fra sit sogn","genhører den samme plade hvert efterår i november","har et bestemt stykke tøj fra en afdød elsket - bruges aldrig","sender anonyme blomster til folk der beundres","glemmer ansigter men husker sko","kan identificere enhver fugl på lyden alene","synger kun i ensomhed","har aldrig fortalt sit mellemnavn til nogen","laver altid mad til mindst to, selv boende alene","hader fødselsdage men fejrer andres med inderlighed","sover altid med vinduet åbent - selv i frost","kan huske, hvad der var på af tøj hver dag den sidste uge","har et hemmeligt sted på kroppen, hvor noget gemmes","bruger for meget tid på én vasketøjspose","har et øje der flagrer ved løgn","trækker vejret dybt før hver åbnet post","har en ceremoni omkring den første kop kaffe hver morgen","kan aldrig huske ord i sange - synger egne tekster","samler på bogmærker fra hoteller","drikker altid vand ved midnat","låser tre gange på sin dør, altid","er altid den sidste der forlader en fest","går altid den samme rute på sin morgentur, men en ny rute hjem","kan skrive med begge hænder - skjuler det","har aldrig smagt østers - det er blevet en principsag","svarer på breve, aldrig e-mails","går i biografen alene hver onsdag"];

export default function Karaktergenerator() {
  const [current, setCurrent] = useState(null);
  const [history, setHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [view, setView] = useState('generator');
  const [rollingField, setRollingField] = useState(null);
  const [showAllRoll, setShowAllRoll] = useState(false);
  const [toast, setToast] = useState(null);
  const [sceneText, setSceneText] = useState('');
  const [showScene, setShowScene] = useState(false);
  const [editingName, setEditingName] = useState(false);

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const makeCharacter = () => ({
    id: Date.now() + Math.random(),
    fornavn: pick(fornavne),
    efternavn: pick(efternavne),
    occupation: pick(occupations),
    trait: pick(traits),
    quirk: pick(quirks),
    backstory: pick(backstories),
    ghost: pick(ghosts),
    want: pick(wants),
    need: pick(needs),
    brist: pick(brister),
  });

  useEffect(() => {
    setCurrent(makeCharacter());
  }, []);

  const generateAll = () => {
    setShowAllRoll(true);
    setEditingName(false);
    setTimeout(() => setShowAllRoll(false), 500);
    if (current) setHistory((h) => [current, ...h].slice(0, 50));
    setCurrent(makeCharacter());
  };

  const rerollField = (field) => {
    if (!current) return;
    setRollingField(field);
    setTimeout(() => setRollingField(null), 400);
    const u = { ...current };
    if (field === 'name') { u.fornavn = pick(fornavne); u.efternavn = pick(efternavne); }
    else if (field === 'occupation') u.occupation = pick(occupations);
    else if (field === 'trait') u.trait = pick(traits);
    else if (field === 'quirk') u.quirk = pick(quirks);
    else if (field === 'backstory') u.backstory = pick(backstories);
    else if (field === 'ghost') u.ghost = pick(ghosts);
    else if (field === 'want') u.want = pick(wants);
    else if (field === 'need') u.need = pick(needs);
    else if (field === 'brist') u.brist = pick(brister);
    setCurrent(u);
  };

  const formatChar = (c) => `${c.fornavn.toUpperCase()} ${c.efternavn.toUpperCase()}
${c.occupation} · ${c.trait}

KVALITET
${c.quirk}

BACKSTORY
${c.backstory}

GHOST
${c.ghost}

WANT
${c.want}

NEED
${c.need}

BRIST
${c.brist}`;

  const showMsg = (m) => { setToast(m); setTimeout(() => setToast(null), 2000); };

  const copyChar = () => {
    if (!current) return;
    navigator.clipboard.writeText(formatChar(current));
    showMsg('Kopieret');
  };

  const downloadChar = () => {
    if (!current) return;
    const blob = new Blob([formatChar(current)], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${current.fornavn}_${current.efternavn}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showMsg('Hentet');
  };

  const toggleFav = () => {
    if (!current) return;
    const exists = favorites.find(f => f.id === current.id);
    if (exists) {
      setFavorites(favorites.filter(f => f.id !== current.id));
      showMsg('Fjernet fra favoritter');
    } else {
      setFavorites([current, ...favorites]);
      showMsg('Gemt i favoritter');
    }
  };

  const isFav = current && favorites.find(f => f.id === current.id);

  const loadChar = (c) => {
    if (current && current.id !== c.id) {
      setHistory(h => [current, ...h.filter(x => x.id !== current.id)].slice(0, 50));
    }
    setCurrent(c);
    setView('generator');
  };

  const downloadAllFavs = () => {
    if (favorites.length === 0) return;
    const text = favorites.map(formatChar).join('\n\n' + '═'.repeat(60) + '\n\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `karakterer_${new Date().toISOString().slice(0,10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showMsg(`${favorites.length} karakterer hentet`);
  };

  const generateScene = () => {
    if (!current) return;
    const n = current.fornavn;
    const scenes = [
      `${n} sidder alene i sin bil uden for huset. Mobilen ringer. Det er afgørelsens øjeblik — ${current.want.toLowerCase()}`,
      `Morgen. ${n} står foran spejlet og ser ikke sig selv. I dag skal noget ændres: ${current.need.toLowerCase()}`,
      `En kold aften møder ${n} en skikkelse fra fortiden på en tilfældig gade. Den anden siger kun ét ord. Det er nok.`,
      `${n} åbner en gammel kasse på loftet. Et fotografi falder ud. Nu står det klart: ${current.need.toLowerCase()}`,
      `${n} sidder over for en elsket. Sandheden burde siges. Munden åbner sig ikke.`,
      `${n} går gennem byen og ved, at alt hænger på en samtale der venter.`,
      `Regn mod ruden. ${n} læser et brev for tredje gang. Nu ved ${n} det: ${current.want.toLowerCase()}`,
      `Det er midnat. ${n} står ved et åbent vindue med en beslutning der ikke kan tages tilbage.`,
      `${n} kommer hjem og finder døren åben. Indenfor sidder en fra fortiden og venter.`,
      `Et begravelsesfølge. ${n} står længst bagerst og ved, at dette er begyndelsen, ikke enden.`,
      `${n} spiser morgenmad som enhver anden dag. Vi kan se konvolutten på kommoden. ${n} kan ikke. Den indeholder alt.`,
      `Et hotelværelse. ${n} pakker en kuffert med systematisk ro. I skuffen bagved ligger noget ${n} har besluttet at glemme. Kameraet dvæler ved skuffen.`,
      `${n} går op ad en trappe i et gammelt hus. Hvert trin knirker. Bag den lukkede dør venter en der kender sandheden.`,
      `${n} observerer en fremmed i et tog. Den fremmede smiler. Det er et smil der siger: jeg ved hvem du er. ${n} ${current.brist.toLowerCase()} — og netop derfor reagerer ${n} forkert.`,
      `Et middagsselskab. ${n} taler med let stemme, charme, kontrol. Under bordet dirrer hænderne. Alle i rummet ved noget ${n} ikke ved.`,
      `${n} kører ad en øde landevej med en passager der ikke taler. Stilheden er uudholdelig. Passageren har et spørgsmål. ${n} kender svaret men kan ikke sige det.`,
      `En telefonsamtale. ${n} hører en stemme der har været tavs i årevis. Stemmen siger: "Jeg har fortalt dem det hele." Stilhed. Så tonen.`,
      `${n} vågner i et hotelværelse i en ukendt by. Pungen er der. Nøglerne er der. Men ringen er væk.`,
      `KAPITEL 3: ${n.toUpperCase()}. — Et diner-bord. Neonlys. ${n} sidder med en kop kaffe og fortæller en historie om en hund der bed sin ejer. Det handler ikke om hunden.`,
      `Kameraet viser ${n}s hænder. De folder en serviet. Folder den igen. En stemme uden for billedet siger: "Så du vidste det hele tiden?" ${n} folder servietten en tredje gang.`,
      `${n} ankommer til et møde 22 minutter for sent. Alle er der stadig. Det er ikke et godt tegn. ${n} sætter sig ned og siger præcis det forkerte — fordi ${n} ${current.brist.toLowerCase()}`,
      `To mennesker i en bil. ${n} bag rattet. Den anden siger: "Fortæl mig noget sandt." ${n} griner. Det er ikke sjovt. Bilen kører videre.`,
      `${n} har en monolog foran et tomt bord. Den handler tilsyneladende om mad. Den handler i virkeligheden om ${current.ghost.toLowerCase()}`,
      `Et lagerlokale. ${n} åbner en kasse der burde indeholde noget andet end det den indeholder. Lang pause. Så: "Det var ikke meningen." Men det var det.`,
      `${n} sidder i en frisørstol og kigger i spejlet. En fremmed i stolen ved siden af siger noget der ændrer alt. Frisøren klipper videre som om intet er hændt.`,
      `Splitscreen. Til venstre: ${n} der smiler og taler i telefon. Til højre: det ${n} taler om, som det faktisk skete. De to billeder er ikke enige.`,
      `Kapitel 1: MODET. — ${n} knæler i en have og trækker ukrudt op med bare hænder. Det er ikke ukrudtet der er problemet. Det er jorden. Alt det der gror nedenunder.`,
      `${n} sidder i en kirke efter lukketid. Lyset falder ind fra siden. ${n} taler ikke til Gud. ${n} taler til sig selv. Ordene er: "${current.brist.charAt(0).toUpperCase() + current.brist.slice(1)}"`,
      `En vej. Intet andet end en vej. ${n} går. Der er ingen destination. Der har aldrig været en destination. Det er pointen.`,
      `${n} holder et barn i hånden foran et vindue. Udenfor regner det. Barnet spørger: "Hvorfor er du ked af det?" ${n} siger: "Det er jeg ikke." Barnet ved det er løgn.`,
      `Et skib. ${n} står ved rælingen og kigger ned i vandet. Ikke for at springe. For at mærke trækket. For at vide at valget stadig er der.`,
      `${n} er alene i et køkken midt om natten. Et glas vand. Et ur der tikker. En tanke der vender tilbage: ${current.brist.toLowerCase()} Glasset knuses ikke. Det sættes bare ned. Det er værre.`,
      `${n} ser en udsendelse om en katastrofe langt væk. Begynder at græde. Ikke over dem derude. Over sig selv. Over at følelserne kun kommer ad omveje.`,
      `En bryllupsscene. ${n} er gæst. Smiler til de rigtige tidspunkter. Under bordet skriver ${n} en besked der aldrig sendes.`,
      `${n} tager et fotografi af sig selv med armene ud til siden. Sender det til ingen. Sletter det. Tager det igen. Dette er den eneste bøn ${n} kender.`,
      `${n} afviser en undskyldning der er oprigtig. Ikke af vrede, men fordi ${n} ${current.brist.toLowerCase()} Døren lukker stille. Lyden af skridt i trappen.`,
      `${n} sidder med sin ældste ven. Venen siger: "Du behøver ikke klare det alene." ${n} smiler og skifter emne. Det var det øjeblik alting kunne have ændret sig.`,
      `${n} får tilbudt nøglen til alt det der har været ønsket. Hånden rækker ud. Trækker sig tilbage. Fordi ${n} i bund og grund ${current.brist.toLowerCase()}`,
      `Et jobinterview. ${n} er den bedste kandidat i rummet. Alligevel saboterer ${n} det i den sidste sætning. Ikke bevidst. Det er bristen der taler.`,
      `${n} ser sin ex på gaden med en ny. Smiler. Går videre. Lægger sig den aften og bliver liggende i tre dage. Ikke af sorg. Af bekræftelse — fordi ${n} ${current.brist.toLowerCase()}`,
      `${n} skriver et brev til en person der er død. I brevet står alt det der aldrig blev sagt. ${n} lægger det i en skuffe. Fordi bristen siger: det er for sent.`,
      `${n} har en chance for at sige "bliv." Siger i stedet: "Du gør som du vil." Det lyder frit. Det er fængsel.`,
      `${n} holder en tale til en forsamling. Ordene er velvalgte, tonelejet roligt. Men inde bag ordene kører én sætning i ring: ${current.brist.toLowerCase()}`,
      `${n} opdager at der er nogen der elsker betingelsesløst. Reaktionen er ikke glæde. Det er mistænksomhed. Bristen har altid ret. Indtil den ikke har.`,
      `Nat. ${n} ringer til et nummer der ikke svarer mere. Lader det ringe ud. 17 ring. Lægger på. Ringer igen. Det er ikke håb. Det er mønsteret.`,
      `${n} står med en gave i hånden foran en dør. Banker ikke på. Går hjem. Gaven bliver stående i entreen i fire måneder. Fordi ${n} ${current.brist.toLowerCase()}`,
      `To stole. ${n} og en terapeut. "Hvad er du bange for?" Stilhed. Så: "At det er sandt." "Hvad?" "At ${current.brist.slice(8).toLowerCase()}"`,
      `${n} finder et gammelt kassettebånd med sin egen stemme som ung. Stemmen siger noget ${n} ikke længere tror på. Eller måske aldrig stoppede med at tro på.`,
      `${n} står i et supermarked og kan ikke vælge. Ikke mellem varer. Mellem to liv. Den ene kurv er fuld. Den anden er tom. ${n} vælger den tomme. Igen.`,
      `Totalbillede: ${n} alene på en bænk ved en legeplads. Ingen børn. Ingen voksne. Bare ${n} og den overbevisning der har styret alt: ${current.brist.toLowerCase()}`,
      `${n} sidder i et venteværelse. Alle andre bliver kaldt ind. ${n} sidder stadig der da lyset slukkes. Det er ikke første gang.`,
      `Et tomt klasseværelse. ${n} visker noget ud fra tavlen. Vi ser det ikke. ${n} ser det heller ikke mere. Men det sidder stadig der.`,
      `${n} læser en nekrolog i avisen. Navnet er ikke et navn ${n} kender. Alligevel folder ${n} avisen sammen og lægger den i lommen.`,
      `Første snefald. ${n} står udenfor uden jakke. Ikke af glemsel. ${n} vil mærke det. Har altid skullet mærke det hårdere end andre.`,
      `${n} er på vej ud ad døren. Telefonen ringer. ${n} tæller til syv. Tager den ikke. Lukker døren. Ude på gaden stopper ${n} op. Vender ikke om. Går videre.`,
      `En gammel melodis første takt fra et vindue ovenpå. ${n} fryser på fortovet. Alle andre går udenom. ${n} er ikke der mere. ${n} er et andet sted. Et andet år.`,
      `${n} tager et billede af et tomt bord på en restaurant. Ingen ved hvorfor. ${n} ved det heller ikke. Men det er det eneste billede ${n} har taget i tre år.`,
      `Morgen. ${n} sætter to kaffekrus frem. Sætter det ene tilbage. Drikker alene. Det er blevet en vane. Vaner er farligere end beslutninger.`,
      `${n} møder et barn der ligner nogen. ${n} siger ingenting. Barnet siger ingenting. De ser på hinanden for længe. Så går barnet. ${n} drejer sig ikke om.`,
      `Et tomt scenegulv. ${n} står i midten. Ingen publikum. Ingen modspiller. ${n} siger alligevel teksten. Den sidder stadig i kroppen. ${current.ghost.toLowerCase()}`,
      `${n} har sovet i det samme hotellokale tre gange dette år. Ikke samme hotel. Det samme lokale. Samme udsigt. ${n} ved ikke hvorfor. Kroppen ved.`,
      `${n} sidder i en taxa og giver en forkert adresse. Opdager det ikke. Eller opdager det og siger ingenting. Begge muligheder er sande på én gang.`,
      `Et bibliotek ved lukketid. ${n} sidder med en bog der ikke er åbnet. En bibliotekar siger: "Vi lukker." ${n} nikker. Sætter ikke bogen på plads. Tager den med.`,
      `${n} ringer til sin mor. Telefonen ringer. ${n} lægger på inden hun tager den. Gør det igen. Tredje gang lader ${n} det ringe ud. Det er fremskridt. Eller det modsatte.`,
      `En have om efteråret. ${n} river blade sammen. En nabo siger hej. ${n} svarer ikke. Ikke af uhøflighed. ${n} hørte det ikke. ${n} er et andet sted. ${current.ghost.toLowerCase()}`,
      `${n} holder en tale ved en reception. Ordene er de rigtige. Stemmen er den rigtige. Øjnene er ikke til stede. Ingen i rummet lægger mærke til det. Det er det værste.`,
      `Kameraet følger ${n}s fødder. Fortov. Asfalt. Græs. Grus. Så stopper fødderne. Vi ved ikke hvorfor. ${n} ved det heller ikke endnu.`,
      `${n} finder et gammelt postkort under en skuffe. Ordene på bagsiden er udvisket. ${n} læser dem alligevel. Husker dem. De var aldrig gået af erindringen.`,
      `En café. ${n} sidder og tegner cirkler på en serviet. Den person der skulle komme er to timer forsinket. ${n} bestiller endnu en kaffe. Tegner endnu en cirkel. ${current.brist.toLowerCase()}`,
      `${n} pakker en kasse med ting der tilhørte en anden. Folder hvert stykke tøj. Metodisk. Langsomt. Som om forsiktighed kan ændre på hvad der er sket.`,
      `Nyt job. Første dag. ${n} finder sin plads, sætter én ting på skrivebordet. Én ting. Et valg der fortæller alt om hvem ${n} er og ikke vil afsløre.`,
      `${n} sidder i en biograf alene. Filmen er begyndt. ${n} ser ikke på lærredet. Ser på de andre ansigter i lyset fra filmen. Leder efter noget. Finder det ikke.`,
      `Et barn spørger ${n}: "Hvad er du bedst til?" ${n} åbner munden. Lukker den igen. Det er det sværeste spørgsmål ${n} er blevet stillet i år.`,
      `${n} låser sin cykel foran en bygning ${n} ikke er gået ind i fire år. Nøglen sidder stadig i lommen. ${n} ved at den stadig passer. Har aldrig prøvet.`,
      `Regn. ${n} har en paraply men slår den ikke op. En fremmed tilbyder at dele sin. ${n} siger nej tak. Det er ikke vejret der er problemet.`,
      `${n} sover med lyset tændt. Ikke af frygt. Af vane. En vane der startede den aften for mange år siden, som ${n} ikke taler om. ${current.ghost.toLowerCase()}`,
      `En fest. ${n} er den der holder af alle andre. Spørger ind. Husker navne. Til sidst er der ingen tilbage der spørger ind til ${n}. ${n} går hjem. Det er som forventet.`,
      `${n} har skrevet det samme navn i margenen på tre forskellige bøger. Opdager det først nu. Lukker alle tre. Sætter dem tilbage på hylden med ryggen ind ad væggen.`,
      `Kameraet holder på ${n}s ansigt mens en anden person taler. Vi hører ikke hvad der siges. Vi behøver det ikke. ${n}s ansigt fortæller alt og ingenting på én gang.`,
      `${n} er den sidste til at forlade en fest. Ikke fordi ${n} hygger sig. Men fordi ${n} ikke kan finde ud af hvornår det er det rigtige tidspunkt at gå. Det har altid været svært.`,
      `${n} besøger en gravsten alene. Sætter blomster. Siger ikke noget. Sidder bare. Til sidst siger ${n} ét ord. Vi hører det ikke. Det er ikke til os.`,
      `En søn eller datter ringer. ${n} ser nummeret. Venter. Tager den til sidst. Siger: "Hej." Pausen efter er tre sekunder for lang.`,
      `${n} stirrer på et maleri i et museum i to minutter. En vagt nærmer sig. ${n} er ikke mistænkelig. ${n} græder bare stille. Det er det maleri der altid gør det.`,
      `${n} siger noget sjovt. Alle griner. ${n} griner med. Bagefter, alene, sidder ${n} og forsøger at huske hvornår det sidst var sandt. ${current.need.toLowerCase()}`,
      `Tidlig morgen. ${n} løber. Ikke for motionens skyld. For stilheden. For at der er ét sted i verden hvor ingen kan finde ${n} og ingen forventer noget.`,
      `${n} opdager et navn i en gammel telefonbog. Et navn ${n} ikke har tænkt på i tyve år. Slår nummeret op. Taster halvvejs. Sletter det. Taster igen.`,
      `SCENE 1. INT. KØN. MORGEN. — ${n} børster tænder. I spejlet: en person ${n} genkender men ikke helt kan vedkende sig. Det er ikke en dårlig dag. Det er bare alle dage.`,
      `${n} skriver en lang besked. Læser den. Sletter den. Skriver: "Hej." Sender den. Lægger telefonen ned med skærmen nedad. Sådan forbliver den i en time.`,
      `To søskende. Det ene er ${n}. Det andet siger noget der er ment som en joke. ${n} smiler. Det er ikke en joke for ${n}. Det har aldrig været en joke.`,
      `${n} tænder for fjernsynet. Slukker det igen. Åbner en bog. Lukker den. Går ud på altanen. Går ind igen. Det er ikke rastløshed. Det er noget der mangler et navn.`,
      `${n} hjælper en fremmed med at bære noget tungt op ad en trappe. Den fremmede takker varmt. ${n} siger det var ingen ting. Det var ikke ingen ting. Det var det eneste ${n} ved hvordan man gør.`,
      `Et gammelt hus ${n} kender. ${n} er ikke inviteret. Ringer alligevel på. Venter. Ingen svarer. ${n} lægger hånden fladt mod døren. Et sekund. To. Går.`,
      `${n} sidder ved sengen hos en der sover. Siger noget lavt. Den sovende hører det ikke. Det var meningen. Nogle ting kan kun siges i stilhed. ${current.need.toLowerCase()}`,
      `En lang tabel til middag. ${n} sidder i den ene ende. En person ${n} engang kendte sidder i den anden. De ser på hinanden én gang. Ser væk. Taler med de andre.`,
      `${n} finder et gammelt billede af sig selv som barn. Ser på det længe. Siger stille til billedet: "Det går nok." Sætter det ned. Det var ikke til barnet. Det var til sig selv.`,
      `${n} er i gang med at skrive noget ned. Hånden stopper. ${n} ser ud ad vinduet. Ude på gaden sker der ingenting særligt. Alligevel sidder ${n} og ser ud i fem minutter. Så fortsætter ${n}.`,
      `Et tomt kontor fredag eftermiddag. ${n} er den eneste tilbage. Slukker ikke for lyset. Ikke endnu. Der er noget ved at være det eneste varme i et mørkt rum.`,
      `${n} og en gammel ven mødes efter mange år. De siger: "Vi ses meget snart igen." De ved begge to at det er løgn. De omfavner hinanden alligevel. Det gør det ikke mindre sandt.`,
      `${n} stopper op foran et spejl i en tøjbutik. Ikke for tøjets skyld. For at se: hvem er det der kigger tilbage i dag? Svaret er anderledes end i går. Det bekymrer ${n}. Det burde måske ikke.`,
      `Slutbillede — men det er åbningsscenen: ${n} lukker en dør. Ikke med et smæld. Stille. Grundigt. Som man lukker noget man ikke vil åbne igen. Vi ved endnu ikke hvilken dør det er.`,
    ];
    setSceneText(pick(scenes));
    setShowScene(true);
  };


  const cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';

  const Section = ({ icon: Icon, label, content, field, italic }) => (
    <div className={`section ${rollingField === field ? 'rolling' : ''}`}>
      <div className="section-head">
        <div className="section-label">
          <Icon size={13} strokeWidth={1.5} />
          <span>{label}</span>
        </div>
        <button className="mini-reroll" onClick={() => rerollField(field)} title={`Nyt ${label.toLowerCase()}`}>
          <RotateCcw size={12} strokeWidth={2} />
        </button>
      </div>
      <div className={`section-content ${italic ? 'italic' : ''}`}>{cap(content)}</div>
    </div>
  );

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=JetBrains+Mono:wght@300;400;500&display=swap');

        .app {
          min-height: 100vh;
          background: #0a0907;
          color: #e8dfcf;
          font-family: 'Cormorant Garamond', Georgia, serif;
          position: relative;
          overflow-x: hidden;
        }
        .app::before {
          content: '';
          position: fixed;
          inset: 0;
          background:
            radial-gradient(ellipse at 20% 10%, rgba(184, 134, 71, 0.12), transparent 50%),
            radial-gradient(ellipse at 80% 80%, rgba(120, 40, 30, 0.10), transparent 55%);
          pointer-events: none;
          z-index: 0;
        }
        .app::after {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.35' /%3E%3C/svg%3E");
          opacity: 0.04;
          pointer-events: none;
          mix-blend-mode: overlay;
          z-index: 1;
        }
        .main {
          max-width: 820px;
          margin: 0 auto;
          padding: 28px 20px 60px;
          position: relative;
          z-index: 2;
        }
        .header {
          text-align: center;
          padding: 16px 0 32px;
        }
        .header-ornament {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 14px;
          margin-bottom: 14px;
          color: #8a6a3a;
        }
        .header-ornament .line {
          height: 1px;
          background: linear-gradient(90deg, transparent, #8a6a3a, transparent);
          width: 70px;
        }
        h1 {
          font-weight: 300;
          font-style: italic;
          font-size: clamp(2.2rem, 6vw, 3.4rem);
          letter-spacing: 0.02em;
          line-height: 1;
          color: #e8c878;
          margin: 0;
        }
        .subtitle {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #8a7a5a;
          margin-top: 12px;
        }
        .nav {
          display: flex;
          justify-content: center;
          gap: 2px;
          margin-bottom: 26px;
          padding: 4px;
          background: rgba(30, 22, 14, 0.6);
          border: 1px solid #3a2e1e;
          max-width: 480px;
          margin-left: auto;
          margin-right: auto;
        }
        .nav-btn {
          flex: 1;
          background: transparent;
          border: none;
          color: #8a7a5a;
          padding: 9px 10px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }
        .nav-btn.active {
          background: #e8c878;
          color: #1a1208;
        }
        .nav-btn:hover:not(.active) {
          color: #e8c878;
          background: rgba(232, 200, 120, 0.06);
        }
        .card {
          background: linear-gradient(180deg, #1a1410 0%, #140e08 100%);
          border: 1px solid #3a2e1e;
          padding: 32px 28px;
          position: relative;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(232, 200, 120, 0.06);
          animation: ${showAllRoll ? 'shake 0.5s' : 'fadeIn 0.5s'};
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-2px); }
          75% { transform: translateX(2px); }
        }
        .card::before, .card::after {
          content: '';
          position: absolute;
          width: 18px;
          height: 18px;
          border-color: #8a6a3a;
          border-style: solid;
        }
        .card::before {
          top: 8px; left: 8px;
          border-width: 1px 0 0 1px;
        }
        .card::after {
          bottom: 8px; right: 8px;
          border-width: 0 1px 1px 0;
        }
        .name-block {
          text-align: center;
          padding-bottom: 24px;
          margin-bottom: 22px;
          border-bottom: 1px solid #3a2e1e;
          position: relative;
        }
        .name-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.4em;
          text-transform: uppercase;
          color: #8a6a3a;
          margin-bottom: 10px;
        }
        .name {
          font-weight: 500;
          font-size: clamp(1.8rem, 5vw, 2.6rem);
          letter-spacing: 0.04em;
          color: #e8c878;
          line-height: 1.1;
        }
        .name-meta {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: 1rem;
          color: #c9a870;
          margin-top: 10px;
        }
        .name-reroll {
          position: absolute;
          top: 0;
          right: 0;
          background: none;
          border: 1px solid #3a2e1e;
          color: #8a7a5a;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
        }
        .name-reroll:hover {
          border-color: #e8c878;
          color: #e8c878;
          transform: rotate(180deg);
        }
        .name-edit-row {
          display: flex;
          gap: 10px;
          justify-content: center;
          align-items: center;
        }
        .name-input {
          background: transparent;
          border: none;
          border-bottom: 1px solid #5a4a30;
          color: #e8c878;
          font-family: 'Cormorant Garamond', serif;
          font-weight: 500;
          font-size: clamp(1.4rem, 4vw, 2rem);
          letter-spacing: 0.04em;
          text-align: center;
          padding: 4px 8px;
          width: 45%;
          outline: none;
          transition: border-color 0.3s;
        }
        .name-input:focus {
          border-bottom-color: #e8c878;
        }
        .name-input::placeholder {
          color: #5a4a30;
        }
        .name-clickable {
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .name-clickable:hover {
          opacity: 0.7;
        }
        .name-hint {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.55rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #5a4a30;
          margin-top: 8px;
        }
        .section {
          padding: 14px 0;
          border-bottom: 1px solid rgba(58, 46, 30, 0.5);
        }
        .section:last-child { border-bottom: none; }
        .section.rolling { animation: flash 0.4s; }
        @keyframes flash {
          0% { background: transparent; }
          50% { background: rgba(232, 200, 120, 0.05); }
          100% { background: transparent; }
        }
        .section-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
        }
        .section-label {
          display: flex;
          align-items: center;
          gap: 7px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.62rem;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #b8956a;
          font-weight: 500;
        }
        .mini-reroll {
          background: none;
          border: none;
          color: #6a5a40;
          cursor: pointer;
          padding: 5px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
        }
        .mini-reroll:hover {
          color: #e8c878;
          background: rgba(232, 200, 120, 0.08);
          transform: rotate(-180deg);
        }
        .section-content {
          font-size: 1.1rem;
          line-height: 1.5;
          color: #dacdb4;
        }
        .section-content.italic {
          font-style: italic;
          color: #c9a870;
        }
        .actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
          margin-top: 26px;
        }
        .btn {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          padding: 11px 18px;
          cursor: pointer;
          transition: all 0.25s;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-weight: 500;
          border-radius: 2px;
        }
        .btn-primary {
          background: linear-gradient(180deg, #e8c878 0%, #c9a658 100%);
          color: #1a1208;
          border: 1px solid #e8c878;
          box-shadow: 0 4px 16px rgba(200, 150, 80, 0.25);
        }
        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(200, 150, 80, 0.4);
        }
        .btn-secondary {
          background: transparent;
          color: #c9a870;
          border: 1px solid #5a4a30;
        }
        .btn-secondary:hover {
          border-color: #e8c878;
          color: #e8c878;
          background: rgba(232, 200, 120, 0.04);
        }
        .btn-ghost {
          background: transparent;
          color: #8a7a5a;
          border: 1px solid #3a2e1e;
        }
        .btn-ghost:hover {
          color: #c9a870;
          border-color: #5a4a30;
        }
        .btn-fav.active {
          color: #d84a4a;
          border-color: #5a2a2a;
        }
        .list-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
          padding-bottom: 14px;
          border-bottom: 1px solid #3a2e1e;
        }
        .list-title {
          font-style: italic;
          font-size: 1.6rem;
          color: #e8c878;
        }
        .list-count {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          color: #8a7a5a;
        }
        .list-empty {
          text-align: center;
          padding: 50px 20px;
          color: #6a5a40;
          font-style: italic;
        }
        .list-item {
          background: linear-gradient(180deg, #15100a 0%, #0f0b07 100%);
          border: 1px solid #2a2218;
          padding: 16px 20px;
          margin-bottom: 8px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .list-item:hover {
          border-color: #8a6a3a;
          transform: translateX(2px);
        }
        .list-item-info { flex: 1; min-width: 0; }
        .list-item-name {
          font-size: 1.35rem;
          color: #e8c878;
          margin-bottom: 3px;
        }
        .list-item-occ {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.15em;
          color: #8a7a5a;
          text-transform: uppercase;
        }
        .list-action {
          background: none;
          border: 1px solid #3a2e1e;
          color: #8a7a5a;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .list-action:hover { color: #e8c878; border-color: #e8c878; }
        .list-action.danger:hover { color: #d84a4a; border-color: #d84a4a; }
        .toast {
          position: fixed;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          background: #e8c878;
          color: #1a1208;
          padding: 12px 22px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          z-index: 100;
          animation: toastIn 0.3s ease;
          box-shadow: 0 10px 40px rgba(0,0,0,0.4);
        }
        @keyframes toastIn {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.75);
          backdrop-filter: blur(4px);
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.3s;
        }
        .modal {
          background: linear-gradient(180deg, #1a1410 0%, #140e08 100%);
          border: 1px solid #5a4a30;
          max-width: 540px;
          width: 100%;
          padding: 32px;
          position: relative;
          animation: fadeIn 0.4s ease;
        }
        .modal-close {
          position: absolute;
          top: 10px;
          right: 10px;
          background: none;
          border: none;
          color: #8a7a5a;
          cursor: pointer;
          padding: 6px;
        }
        .modal-close:hover { color: #e8c878; }
        .modal h2 {
          font-weight: 400;
          font-style: italic;
          font-size: 1.7rem;
          color: #e8c878;
          margin: 0 0 6px 0;
        }
        .modal-subtitle {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #8a7a5a;
          margin-bottom: 20px;
        }
        .modal-scene {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #dacdb4;
          padding: 18px;
          border-left: 2px solid #8a6a3a;
          background: rgba(30, 22, 14, 0.5);
          font-style: italic;
          margin-bottom: 18px;
        }
        .footer {
          text-align: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.6rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #5a4a30;
          margin-top: 30px;
        }
        @media (max-width: 600px) {
          .card { padding: 22px 18px; }
          .nav-btn { padding: 8px 5px; font-size: 0.55rem; letter-spacing: 0.12em; }
          .section-content { font-size: 1rem; }
          .btn { padding: 10px 14px; font-size: 0.62rem; }
        }
      `}</style>

      <div className="main">
        <div className="header">
          <div className="header-ornament">
            <div className="line"></div>
            <Film size={15} strokeWidth={1} />
            <div className="line"></div>
          </div>
          <h1>Asaheims Dramatiske Karaktermaskine</h1>
          <div className="subtitle">Backstory · Ghost · Want · Need · Brist</div>
        </div>

        <div className="nav">
          <button className={`nav-btn ${view === 'generator' ? 'active' : ''}`} onClick={() => setView('generator')}>
            <Dice5 size={12} /> Generator
          </button>
          <button className={`nav-btn ${view === 'history' ? 'active' : ''}`} onClick={() => setView('history')}>
            <Clock size={12} /> Historik ({history.length})
          </button>
          <button className={`nav-btn ${view === 'favorites' ? 'active' : ''}`} onClick={() => setView('favorites')}>
            <Heart size={12} /> Favoritter ({favorites.length})
          </button>
        </div>

        {view === 'generator' && current && (
          <>
            <div className="card">
              <div className="name-block">
                <div className="name-label">Karakter</div>
                {editingName ? (
                  <>
                    <div className="name-edit-row">
                      <input
                        className="name-input"
                        type="text"
                        value={current.fornavn}
                        placeholder="Fornavn"
                        autoFocus
                        onChange={(e) => setCurrent({ ...current, fornavn: e.target.value })}
                        onKeyDown={(e) => { if (e.key === 'Enter') setEditingName(false); }}
                      />
                      <input
                        className="name-input"
                        type="text"
                        value={current.efternavn}
                        placeholder="Efternavn"
                        onChange={(e) => setCurrent({ ...current, efternavn: e.target.value })}
                        onKeyDown={(e) => { if (e.key === 'Enter') setEditingName(false); }}
                      />
                    </div>
                    <div className="name-hint">Tryk enter eller klik uden for feltet</div>
                  </>
                ) : (
                  <div className="name name-clickable" onClick={() => setEditingName(true)}>
                    {current.fornavn} {current.efternavn}
                  </div>
                )}
                <div className="name-meta">{cap(current.occupation)} · {cap(current.trait)}</div>
                <button className="name-reroll" onClick={() => { rerollField('name'); setEditingName(false); }} title="Nyt navn">
                  <RotateCcw size={13} strokeWidth={2} />
                </button>
              </div>

              <Section icon={User} label="Beskæftigelse" content={current.occupation} field="occupation" />
              <Section icon={Sparkles} label="Træk" content={current.trait} field="trait" />
              <Section icon={Sparkles} label="Kvalitet · særhed" content={current.quirk} field="quirk" italic />
              <Section icon={Scroll} label="Backstory" content={current.backstory} field="backstory" />
              <Section icon={Ghost} label="Ghost · det fortidige sår" content={current.ghost} field="ghost" />
              <Section icon={Target} label="Want · det ydre mål" content={current.want} field="want" />
              <Section icon={Compass} label="Need · det indre behov" content={current.need} field="need" />
              <Section icon={AlertTriangle} label="Brist · det blinde punkt" content={current.brist} field="brist" />
            </div>

            <div className="actions">
              <button className="btn btn-primary" onClick={generateAll}>
                <Dice5 size={13} /> Ny karakter
              </button>
              <button className={`btn btn-secondary btn-fav ${isFav ? 'active' : ''}`} onClick={toggleFav}>
                <Heart size={13} fill={isFav ? '#d84a4a' : 'none'} /> {isFav ? 'Gemt' : 'Gem'}
              </button>
              <button className="btn btn-secondary" onClick={generateScene}>
                <Film size={13} /> Åbningsscene
              </button>
              <button className="btn btn-ghost" onClick={copyChar}>
                <Copy size={13} /> Kopiér
              </button>
              <button className="btn btn-ghost" onClick={downloadChar}>
                <Download size={13} /> Hent
              </button>
            </div>
          </>
        )}

        {view === 'history' && (
          <div>
            <div className="list-header">
              <div className="list-title">Tidligere karakterer</div>
              <div className="list-count">{history.length} / 50</div>
            </div>
            {history.length === 0 ? (
              <div className="list-empty">Ingen karakterer i historikken endnu.</div>
            ) : history.map(c => (
              <div key={c.id} className="list-item" onClick={() => loadChar(c)}>
                <div className="list-item-info">
                  <div className="list-item-name">{c.fornavn} {c.efternavn}</div>
                  <div className="list-item-occ">{c.occupation}</div>
                </div>
                <button className="list-action" onClick={(e) => { e.stopPropagation(); if (!favorites.find(f => f.id === c.id)) { setFavorites([c, ...favorites]); showMsg('Gemt i favoritter'); } }}>
                  <Heart size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        {view === 'favorites' && (
          <div>
            <div className="list-header">
              <div className="list-title">Favoritter</div>
              {favorites.length > 0 && (
                <button className="btn btn-ghost" onClick={downloadAllFavs} style={{padding: '6px 10px', fontSize: '0.6rem'}}>
                  <Download size={11} /> Hent alle
                </button>
              )}
            </div>
            {favorites.length === 0 ? (
              <div className="list-empty">Tryk hjertet på en karakter for at gemme den her.</div>
            ) : favorites.map(c => (
              <div key={c.id} className="list-item" onClick={() => loadChar(c)}>
                <div className="list-item-info">
                  <div className="list-item-name">{c.fornavn} {c.efternavn}</div>
                  <div className="list-item-occ">{c.occupation}</div>
                </div>
                <button className="list-action danger" onClick={(e) => { e.stopPropagation(); setFavorites(favorites.filter(f => f.id !== c.id)); showMsg('Fjernet'); }}>
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="footer">Backstory · Ghost · Want · Need · Brist</div>
      </div>

      {toast && <div className="toast">{toast}</div>}

      {showScene && (
        <div className="modal-backdrop" onClick={() => setShowScene(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowScene(false)}>
              <X size={17} />
            </button>
            <h2>Åbningsscene</h2>
            <div className="modal-subtitle">Et muligt første billede</div>
            <div className="modal-scene">{sceneText}</div>
            <div style={{display: 'flex', gap: '8px', justifyContent: 'flex-end'}}>
              <button className="btn btn-ghost" onClick={() => { navigator.clipboard.writeText(sceneText); showMsg('Kopieret'); }}>
                <Copy size={12} /> Kopiér
              </button>
              <button className="btn btn-secondary" onClick={generateScene}>
                <RotateCcw size={12} /> Ny scene
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}