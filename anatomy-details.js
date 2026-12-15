// Short patient-facing descriptions. Keys are the atlas source labels, shared by
// left and right meshes. Unreviewed structures deliberately have no description.
const notes = new Map();
function group(ref, entries) {
 const pubmed = typeof ref === 'number';
 const [source,url] = Array.isArray(ref) ? ref : pubmed
  ? ['PubMed','https://pubmed.ncbi.nlm.nih.gov/'+ref+'/']
  : ['TeachMeAnatomy','https://teachmeanatomy.info/'+ref+'/'];
 for (const [label, en, fi] of entries) notes.set(label, {en, fi, url, source});
}
export function detailFor(p) { return notes.get(p?.label) ?? null; }

group('lower-limb/joints/knee-joint', [
 ['Patella', 'The kneecap gives the front thigh muscles more leverage when you straighten your knee.', 'Polvilumpio pidentää etureiden lihasten vipuvartta, kun ojennat polvea.'],
 ['Tibia', 'The top of your shinbone bears weight where it meets the thigh bone at the knee.', 'Sääriluun yläpää kantaa painoa polvessa, jossa se niveltyy reisiluuhun.'],
 ['Medial meniscus', 'This pad spreads the load on the inner side of the knee. It also attaches to the inner side ligament.', 'Tämä kierukka jakaa kuormaa polven sisäsivulla. Se kiinnittyy myös sisempään sivusiteeseen.'],
 ['Lateral meniscus', 'This pad spreads the load between the thigh bone and shinbone on the outer side of the knee.', 'Tämä kierukka jakaa kuormaa reisi- ja sääriluun välissä polven ulkosivulla.'],
 ['Anterior cruciate ligament', 'The ACL limits how far the shinbone can slide forward relative to the thigh bone.', 'Eturistiside eli ACL rajoittaa sääriluun liukumista eteenpäin suhteessa reisiluuhun.'],
 ['Posterior cruciate ligament', 'The PCL limits how far the shinbone can slide backward relative to the thigh bone.', 'Takaristiside eli PCL rajoittaa sääriluun liukumista taaksepäin suhteessa reisiluuhun.'],
 ['Fibular collateral ligament', 'This band runs from the thigh bone to the top of the fibula. It steadies the outer side of the knee.', 'Tämä side kulkee reisiluusta pohjeluun päähän ja tukee polven ulkosivua.'],
 ['Superficial part of tibial collateral ligament', 'The outer layer of the MCL connects the thigh bone and shinbone on the inner side of the knee.', 'Polven sisemmän sivusiteen pinnallinen osa yhdistää reisiluun sääriluuhun.'],
 ['Deep part of tibial collateral ligament', 'The deeper layer of the MCL attaches to the inner meniscus and the shinbone.', 'Polven sisemmän sivusiteen syvä osa kiinnittyy sisempään nivelkierukkaan ja sääriluuhun.']
]);
group(17449381, [
 ['Transverse ligament of knee', 'This band usually links the front ends of the two menisci.', 'Tämä side yhdistää tavallisesti polven nivelkierukoiden etupäät.']
]);
group(28324130, [
 ['Oblique popliteal ligament', 'Fibres from a hamstring tendon run diagonally across the back of the knee capsule.', 'Puolikalvoisen lihaksen jänteestä lähtevät säikeet kulkevat vinosti polven nivelkapselin takana.']
]);
group(35119143, [
 ['Popliteofibular ligament', 'This band links the popliteus at the back of the knee to the head of the fibula.', 'Tämä side yhdistää polven takana olevan polvitaivelihaksen pohjeluun päähän.']
]);
group(32159227, [
 ['Infrapatellar fat pad', 'This soft pad fills space below your kneecap, behind the patellar tendon.', 'Rasvapatja täyttää polvilumpion alapuolella olevaa tilaa polvilumpiojänteen takana.']
]);
group('lower-limb/joints/tibiofibular-joints', [
 ['Anterior ligament of fibular head', 'This band supports the front of the small joint between the shinbone and fibula just below the knee.', 'Tämä side tukee sääri- ja pohjeluun välistä pientä niveltä edestä heti polven alapuolella.'],
 ['Posterior ligament of fibular head', 'This band supports the back of the small joint between the shinbone and fibula just below the knee.', 'Tämä side tukee sääri- ja pohjeluun välistä pientä niveltä takaa heti polven alapuolella.'],
 ['Interosseous membrane of leg', 'This sheet of connective tissue spans the gap between the two bones of the lower leg.', 'Tämä sidekudoskalvo yhdistää sääri- ja pohjeluun varret toisiinsa.'],
 ['Anterior tibiofibular ligament', 'This band joins the lower ends of the shinbone and fibula at the front of the ankle.', 'Tämä side yhdistää sääri- ja pohjeluun alapäät nilkan etupuolella.'],
 ['Posterior tibiofibular ligament', 'This band joins the lower ends of the shinbone and fibula at the back of the ankle.', 'Tämä side yhdistää sääri- ja pohjeluun alapäät nilkan takapuolella.'],
 ['Transverse tibiofibular ligament', 'This band continues the ligament joining the shinbone and fibula at the back of the ankle.', 'Tämä side on nilkan takaosassa sijaitsevan sääri-pohjeluusiteen jatke.']
]);
group('lower-limb/joints/hip-joint', [
 ['Femur', 'The rounded upper end of the thigh bone forms the ball of the hip joint.', 'Reisiluun pyöreä yläpää muodostaa lonkkanivelen pallomaisen osan.'],
 ['Hip bone', 'The socket on the outer side of this bone holds the head of the thigh bone.', 'Tämän luun ulkosivun kuoppa eli lonkkamalja ottaa vastaan reisiluun pään.'],
 ['Acetabular labrum', 'This rim of cartilage deepens the hip socket and helps hold the ball of the joint in place.', 'Tämä rustoinen reunus syventää lonkkamaljaa ja auttaa pitämään reisiluun pään paikallaan.'],
 ['Transverse part of iliofemoral ligament', 'This branch of a Y-shaped ligament runs across the front of the hip. The ligament limits backward movement of the thigh.', 'Tämä Y:n muotoisen siteen haara kulkee lonkan edessä poikittain. Side rajoittaa lonkan ojennusta.'],
 ['Descending part of iliofemoral ligament', 'This branch runs down the front of the hip. It tightens as the hip straightens.', 'Tämä haara kulkee alaspäin lonkan etupuolella ja kiristyy lonkan ojentuessa.'],
 ['Pubofemoral ligament', 'This band runs from the pubic bone toward the thigh bone and supports the lower front of the hip capsule.', 'Häpyluusta reisiluuhun kulkeva side tukee lonkan nivelkapselin etuosaa alhaalta.'],
 ['Ischiofemoral ligament', 'This band runs from the sitting bone to the thigh bone and supports the back of the hip capsule.', 'Tämä side kulkee istuinluusta reisiluuhun ja tukee lonkan nivelkapselia takaa.'],
 ['Ligament of head of femur', 'Inside the hip joint, this short band links the socket to a small hollow in the head of the thigh bone.', 'Tämä lyhyt side kulkee lonkkanivelen sisällä lonkkamaljasta reisiluun pään pieneen kuoppaan.']
]);
group('lower-limb/joints/ankle-joint', [
 ['Fibula', 'The lower end of this slender bone forms the bump on the outside of your ankle.', 'Tämän hoikan luun alapää muodostaa nilkan ulkosivulla tuntuvan ulkokehräksen.'],
 ['Anterior talofibular ligament', 'This band runs forward from the outer ankle bone to the talus. It helps limit inward rolling of the foot.', 'Tämä side kulkee ulkokehräksestä eteenpäin telaluuhun ja rajoittaa jalkapohjan kääntymistä sisäänpäin.'],
 ['Posterior talofibular ligament', 'This band connects the outer ankle bone to the back of the talus.', 'Tämä side yhdistää ulkokehräksen telaluun takaosaan.'],
 ['Calcaneofibular ligament', 'This band runs from the outer ankle bone to the heel bone. It helps limit inward rolling of the foot.', 'Tämä side kulkee ulkokehräksestä kantaluuhun ja rajoittaa jalkapohjan kääntymistä sisäänpäin.'],
 ['Tibiocalcaneal ligament', 'This part of the inner ankle ligament runs down to the heel bone.', 'Tämä nilkan sisäsivun nivelsiteen osa kulkee sisäkehräksestä kantaluuhun.'],
 ['Tibionavicular ligament', 'This part of the inner ankle ligament reaches forward to the navicular bone.', 'Tämä nilkan sisäsivun nivelsiteen osa kulkee eteenpäin jalkaterän veneluuhun.'],
 ['Posterior tibiotalar ligament', 'This band on the inner side of the ankle connects the shinbone to the back of the talus.', 'Tämä nilkan sisäsivun side yhdistää sääriluun telaluun takaosaan.']
]);
const footBones='lower-limb/bones/bones-of-the-foot-tarsals-metatarsals-and-phalanges';
group(footBones, [
 ['Talus', 'The talus sits between the bones of the lower leg and the heel bone. It transfers weight into the foot.', 'Telaluu sijaitsee säären luiden ja kantaluun välissä. Se välittää painoa jalkaterään.'],
 ['Calcaneus', 'This bone forms your heel. The Achilles tendon attaches to its back surface.', 'Kantaluu muodostaa kantapään. Akillesjänne kiinnittyy sen takapintaan.'],
 ['Navicular bone', 'This bone sits on the inner side of the foot between the talus and the three cuneiform bones.', 'Veneluu sijaitsee jalkaterän sisäsivulla telaluun ja kolmen vaajaluun välissä.'],
 ['Cuboid bone', 'On the outer side of the foot, this bone sits just in front of the heel bone.', 'Kuutioluu sijaitsee jalkaterän ulkosivulla heti kantaluun edessä.'],
 ['Medial cuneiform bone', 'This is the innermost of three wedge-shaped bones that help form the arch across the foot.', 'Tämä on sisin kolmesta vaajaluusta, jotka muodostavat osan jalkaterän poikittaiskaaresta.'],
 ['Intermediate cuneiform bone', 'The middle of the three cuneiform bones lies between the navicular and the metatarsals.', 'Keskimmäinen vaajaluu sijaitsee veneluun ja jalkapöydän luiden välissä.'],
 ['Lateral cuneiform bone', 'This is the outermost of three wedge-shaped bones that help form the arch across the foot.', 'Tämä on uloin kolmesta vaajaluusta, jotka muodostavat osan jalkaterän poikittaiskaaresta.']
]);

group(39113679, [
 ['Anterior meniscotibial ligament (Medial meniscus)', 'This band anchors the front of the inner meniscus to the shinbone.', 'Tämä side kiinnittää sisemmän nivelkierukan etuosan sääriluuhun.'],
 ['Posterior meniscotibial ligament (Medial meniscus)', 'This band anchors the back of the inner meniscus to the shinbone.', 'Tämä side kiinnittää sisemmän nivelkierukan takaosan sääriluuhun.'],
 ['Anterior meniscotibial ligament (Lateral meniscus)', 'This band anchors the front of the outer meniscus to the shinbone.', 'Tämä side kiinnittää ulomman nivelkierukan etuosan sääriluuhun.'],
 ['Posterior meniscotibial ligament (Lateral meniscus)', 'This band anchors the back of the outer meniscus to the shinbone.', 'Tämä side kiinnittää ulomman nivelkierukan takaosan sääriluuhun.']
]);
group(8442831, [
 ['Arcuate popliteal ligament', 'This band helps steady the outer part of the knee at the back. Its shape varies between people.', 'Tämä side tukee polven ulkosivua takaa. Sen muoto vaihtelee ihmisestä toiseen.']
]);
group(36610240, [
 ['Lateral patellar retinaculum', 'This sheet of tissue helps steady the outer edge of the kneecap as the knee bends.', 'Tämä sidekudoskalvo tukee polvilumpion ulkoreunaa polven koukistuessa.'],
 ['Medial patellar retinaculum', 'This sheet of tissue supports the inner edge of the kneecap, especially as the knee starts to bend.', 'Tämä sidekudoskalvo tukee polvilumpion sisäreunaa etenkin polven koukistuksen alussa.']
]);
group(19148941, [
 ['Zona orbicularis', 'These ring-like fibres of the hip capsule help keep the ball of the joint in its socket.', 'Nämä lonkan nivelkapselin rengasmaiset säikeet auttavat pitämään reisiluun pään lonkkamaljassa.']
]);

group('lower-limb/muscles/thigh/anterior-compartment', [
 ['Psoas major', 'This muscle runs from the lower spine to the thigh bone. It helps lift the thigh toward your trunk.', 'Tämä lihas kulkee lannerangasta reisiluuhun. Se auttaa nostamaan reittä kohti vartaloa.'],
 ['Iliacus muscle', 'This hip flexor starts on the inside of the pelvis and joins the psoas major on the way to the thigh bone.', 'Tämä lonkankoukistaja lähtee lantion sisäpinnalta ja liittyy isoon lannelihakseen matkalla reisiluuhun.'],
 ['Rectus femoris muscle', 'This part of the quadriceps crosses two joints. It helps lift the thigh and straighten the knee.', 'Tämä nelipäisen reisilihaksen osa ylittää kaksi niveltä. Se koukistaa lonkkaa ja ojentaa polvea.'],
 ['Vastus medialis muscle', 'This part of the quadriceps on the inner thigh helps straighten the knee and steady the kneecap.', 'Tämä nelipäisen reisilihaksen sisäosa ojentaa polvea ja tukee polvilumpiota.'],
 ['Vastus lateralis muscle', 'This part of the quadriceps on the outer thigh helps straighten the knee and steady the kneecap.', 'Tämä nelipäisen reisilihaksen ulko-osa ojentaa polvea ja tukee polvilumpiota.'],
 ['Vastus intermedius muscle', 'This deep part of the quadriceps lies against the thigh bone and helps straighten the knee.', 'Tämä nelipäisen reisilihaksen syvä osa sijaitsee reisiluuta vasten ja ojentaa polvea.'],
 ['Sartorius muscle', 'This long muscle crosses the front of the thigh diagonally. It helps bend both the hip and the knee.', 'Tämä pitkä lihas kulkee vinosti reiden etupuolella. Se auttaa koukistamaan sekä lonkkaa että polvea.'],
 ['Pectineus muscle', 'This muscle near the groin helps lift your thigh and draw it toward the other leg.', 'Tämä nivusen lähellä oleva lihas auttaa nostamaan reittä ja tuomaan sitä kohti toista jalkaa.']
]);
group('lower-limb/muscles/thigh/hamstrings', [
 ['Long head of biceps femoris', 'This outer hamstring runs from the sitting bone to the fibula. It helps bend your knee and extend your hip.', 'Tämä takareiden ulkosivun lihasosa kulkee istuinluusta pohjeluuhun. Se koukistaa polvea ja ojentaa lonkkaa.'],
 ['Short head of biceps femoris', 'This shorter head starts on the thigh bone. It bends the knee and helps turn the lower leg outward when the knee is bent.', 'Lyhyt pää lähtee reisiluusta. Se koukistaa polvea ja auttaa kiertämään säärtä ulospäin polven ollessa koukussa.'],
 ['Semitendinosus muscle', 'This hamstring has a long tendon on the inner side of the knee. It bends the knee and extends the hip.', 'Tämän takareiden lihaksen pitkä jänne kulkee polven sisäsivulla. Lihas koukistaa polvea ja ojentaa lonkkaa.'],
 ['Semimembranosus muscle', 'This broad hamstring lies beneath the semitendinosus. It helps bend the knee and turn the lower leg inward.', 'Tämä leveä takareiden lihas sijaitsee puolijänteisen lihaksen alla. Se koukistaa polvea ja kiertää säärtä sisäänpäin.']
]);
group('lower-limb/muscles/thigh/medial-compartment', [
 ['Adductor magnus', 'This large inner thigh muscle draws the thigh inward. Its back portion also helps extend the hip.', 'Tämä suuri sisäreiden lihas lähentää reittä. Sen takaosa auttaa myös ojentamaan lonkkaa.'],
 ['Adductor longus', 'This fan-shaped muscle runs from the pubic bone to the thigh bone and draws the thigh inward.', 'Tämä viuhkamainen lihas kulkee häpyluusta reisiluuhun ja lähentää reittä.'],
 ['Adductor brevis', 'This short muscle on the inner thigh draws the thigh toward the midline of the body.', 'Tämä lyhyt sisäreiden lihas vetää reittä kohti vartalon keskilinjaa.'],
 ['Gracilis muscle', 'This slender muscle runs down the inner thigh to the shinbone. It draws the thigh inward and bends the knee.', 'Tämä hoikka lihas kulkee reiden sisäsivua pitkin sääriluuhun. Se lähentää reittä ja koukistaa polvea.'],
 ['Obturator externus', 'This muscle passes under the neck of the thigh bone and helps turn the thigh outward.', 'Tämä lihas kulkee reisiluun kaulan alapuolelta ja auttaa kiertämään reittä ulospäin.']
]);
group('lower-limb/muscles/gluteal-region', [
 ['Gluteus maximus muscle', 'This large buttock muscle extends your hip, for example when you climb stairs.', 'Tämä suuri pakaralihas ojentaa lonkkaa esimerkiksi portaita noustessa.'],
 ['Gluteus medius muscle', 'This muscle moves your thigh sideways. It also helps keep your pelvis level when the other foot lifts off the ground.', 'Tämä lihas loitontaa reittä ja auttaa pitämään lantion vaakatasossa, kun toinen jalka nousee maasta.'],
 ['Gluteus minimus muscle', 'Beneath the gluteus medius, this muscle helps move the thigh sideways and steady the pelvis during walking.', 'Keskimmäisen pakaralihaksen alla sijaitseva lihas loitontaa reittä ja vakauttaa lantiota kävellessä.'],
 ['Tensor fasciae latae', 'This muscle attaches to the long band down the outer thigh. It helps move the thigh sideways and turn it inward.', 'Tämä lihas kiinnittyy reiden ulkosivun pitkään kalvojänteeseen. Se loitontaa reittä ja kiertää sitä sisäänpäin.'],
 ['Iliotibial tract', 'This band runs along the outer thigh to the shinbone. The gluteus maximus and tensor fasciae latae both pull on it.', 'Tämä kalvojänne kulkee reiden ulkosivua pitkin sääriluuhun. Siihen kiinnittyvät iso pakaralihas ja leveän peitinkalvon jännittäjälihas.'],
 ['Piriformis muscle', 'This deep muscle runs from the sacrum to the thigh bone and helps rotate the thigh outward.', 'Tämä syvä lihas kulkee ristiluusta reisiluuhun ja auttaa kiertämään reittä ulospäin.'],
 ['Quadratus femoris muscle', 'This flat muscle runs from the sitting bone to the thigh bone and turns the thigh outward.', 'Tämä litteä lihas kulkee istuinluusta reisiluuhun ja kiertää reittä ulospäin.'],
 ['Superior gemellus muscle', 'This small muscle starts at a pointed projection of the sitting bone and helps turn the thigh outward.', 'Tämä pieni lihas lähtee istuinluun kärjestä ja auttaa kiertämään reittä ulospäin.'],
 ['Inferior gemellus muscle', 'This small muscle starts at the part of the pelvis you sit on and helps rotate the thigh outward.', 'Tämä pieni lihas lähtee istuinkyhmystä ja auttaa kiertämään reittä ulospäin.'],
 ['Obturator internus', 'This deep hip muscle runs from inside the pelvis to the thigh bone and helps rotate the thigh outward.', 'Tämä syvä lonkkalihas kulkee lantion sisältä reisiluuhun ja auttaa kiertämään reittä ulospäin.']
]);
group('lower-limb/muscles/leg/posterior-compartment', [
 ['Calcaneal tendon', 'The Achilles tendon carries the pull of the calf muscles to your heel bone when you rise onto your toes.', 'Akillesjänne välittää pohjelihasten voiman kantaluuhun, kun nouset varpaille.'],
 ['Soleus muscle', 'This deep calf muscle pulls on the Achilles tendon to lift the heel when the front of the foot stays on the ground.', 'Tämä syvä pohjelihas vetää akillesjännettä ja nostaa kantapäätä päkiän pysyessä maassa.'],
 ['Medial head of gastrocnemius', 'This inner part of the calf starts above the knee. It helps raise the heel and bend the knee.', 'Tämä pohkeen sisäsivun lihasosa lähtee polven yläpuolelta. Se auttaa nostamaan kantapäätä ja koukistamaan polvea.'],
 ['Lateral head of gastrocnemius', 'This outer part of the calf starts above the knee. It helps raise the heel and bend the knee.', 'Tämä pohkeen ulkosivun lihasosa lähtee polven yläpuolelta. Se auttaa nostamaan kantapäätä ja koukistamaan polvea.'],
 ['Plantaris muscle', 'Its long tendon runs between two calf muscles. The muscle helps point the foot downward.', 'Tämän lihaksen pitkä jänne kulkee kahden pohjelihaksen välissä. Lihas auttaa ojentamaan nilkkaa.'],
 ['Popliteus muscle', 'This small muscle behind the knee helps start bending the knee from a straight position.', 'Tämä pieni polvitaipeen lihas auttaa aloittamaan polven koukistuksen suorasta asennosta.'],
 ['Tibialis posterior muscle', 'Its tendon runs behind the inner ankle bone. The muscle supports the arch and turns the sole inward.', 'Jänne kulkee sisäkehräksen takaa. Lihas tukee jalkaterän sisäkaarta ja kääntää jalkapohjaa sisäänpäin.'],
 ['Flexor hallucis longus', 'This muscle deep in the calf pulls the big toe downward.', 'Tämä syvällä pohkeessa sijaitseva lihas koukistaa isovarvasta.'],
 ['Flexor digitorum longus', 'This deep calf muscle bends the four smaller toes toward the sole.', 'Tämä syvä pohjelihas koukistaa neljää pienempää varvasta kohti jalkapohjaa.']
]);
group('lower-limb/muscles/leg/anterior-compartment', [
 ['Tibialis anterior muscle', 'This muscle beside the shinbone lifts the front of the foot and turns the sole inward.', 'Tämä sääriluun vieressä kulkeva lihas nostaa jalkaterää ja kääntää jalkapohjaa sisäänpäin.'],
 ['Extensor hallucis longus', 'Its tendon crosses the front of the ankle to lift the big toe.', 'Jänne kulkee nilkan etupuolelta isovarpaaseen. Lihas nostaa isovarvasta.'],
 ['Extensor digitorum longus', 'This muscle lifts the four smaller toes and helps lift the front of the foot.', 'Tämä lihas ojentaa neljää pienempää varvasta ja auttaa nostamaan jalkaterää.'],
 ['Tendon of extensor digitorum longus', 'The tendon carries the pull of the shin muscle to the four smaller toes to straighten them.', 'Jänne välittää säären etuosan lihaksen voiman neljään pienempään varpaaseen, jolloin varpaat ojentuvat.'],
 ['Fibularis tertius muscle', 'This muscle helps lift the foot and turn the sole outward.', 'Tämä lihas auttaa nostamaan jalkaterää ja kääntämään jalkapohjaa ulospäin.']
]);
group('lower-limb/muscles/leg/lateral-compartment', [
 ['Fibularis longus muscle', 'This muscle on the outside of the lower leg turns the sole outward and helps support the arch across the foot.', 'Tämä säären ulkosivun lihas kääntää jalkapohjaa ulospäin ja tukee jalkaterän poikittaiskaarta.'],
 ['Fibularis brevis muscle', 'Its tendon runs behind the outer ankle bone to the little-toe side of the foot. The muscle turns the sole outward.', 'Jänne kulkee ulkokehräksen takaa jalkaterän ulkoreunaan. Lihas kääntää jalkapohjaa ulospäin.']
]);

group('upper-limb/joints/shoulder', [
 ['Scapula', 'The shoulder blade forms a shallow socket for the rounded top of the upper arm bone.', 'Lapaluussa on matala nivelkuoppa olkaluun pyöreää päätä varten.'],
 ['Humerus', 'The rounded head of the upper arm bone moves in the socket of the shoulder blade as you lift or rotate your arm.', 'Olkaluun pyöreä pää liikkuu lapaluun nivelkuopassa, kun nostat tai kierrät käsivartta.'],
 ['Glenoid labrum', 'This rim of cartilage deepens the shallow shoulder socket and helps keep the upper arm bone in place.', 'Tämä rustoinen reunus syventää olkanivelen matalaa kuoppaa ja auttaa pitämään olkaluun pään paikallaan.'],
 ['Superior glenohumeral ligament', 'This upper band runs from the shoulder socket to the upper arm bone and reinforces the joint capsule.', 'Tämä ylempi side kulkee nivelkuopan reunasta olkaluuhun ja vahvistaa olkanivelen nivelkapselia.'],
 ['Middle glenohumeral ligament', 'This middle band reinforces the front of the shoulder capsule between the socket and the upper arm bone.', 'Tämä keskimmäinen side vahvistaa olkanivelen etuosaa nivelkuopan ja olkaluun välissä.'],
 ['Inferior glenohumeral ligament', 'This lower band connects the rim of the shoulder socket to the upper arm bone and helps steady the joint.', 'Tämä alempi side yhdistää nivelkuopan reunan olkaluuhun ja tukee olkaniveltä.'],
 ['Coracohumeral ligament', 'This band runs from the hook-like projection of the shoulder blade to the upper arm bone. It supports the top of the capsule.', 'Tämä side kulkee lapaluun korppilisäkkeestä olkaluuhun ja tukee nivelkapselin yläosaa.'],
 ['Transverse humeral ligament', 'This band crosses a groove in the upper arm bone and helps hold the long biceps tendon in the groove.', 'Tämä side ylittää olkaluun uurteen ja auttaa pitämään hauislihaksen pitkän pään jänteen siinä.'],
 ['Coraco-acromial ligament', 'This band connects two projections of the shoulder blade, forming an arch above the shoulder joint.', 'Tämä side yhdistää lapaluun kaksi uloketta kaareksi olkanivelen yläpuolelle.']
]);
group('upper-limb/joints/acromioclavicular', [
 ['Clavicle', 'The outer end of the collarbone meets the tip of the shoulder blade at the top of the shoulder.', 'Solisluun ulkopää niveltyy lapaluun olkalisäkkeeseen olkapään päällä.'],
 ['Articular capsule of acromioclavicular joint', 'This sleeve encloses the joint between the collarbone and the tip of the shoulder blade.', 'Nivelkapseli ympäröi solisluun ja lapaluun olkalisäkkeen välistä niveltä.'],
 ['Articular disc of acromioclavicular joint', 'This wedge of cartilage lies between the collarbone and the tip of the shoulder blade.', 'Tämä rustokiila sijaitsee solisluun ja lapaluun olkalisäkkeen välissä.'],
 ['Acromioclavicular ligament', 'This band reinforces the top of the joint between the shoulder blade and collarbone.', 'Tämä side vahvistaa lapaluun olkalisäkkeen ja solisluun välisen nivelen yläosaa.'],
 ['Conoid ligament', 'This nearly vertical band links the shoulder blade to the collarbone. Together with the trapezoid ligament, it supports the weight of the arm.', 'Tämä lähes pystysuora side yhdistää lapaluun solisluuhun. Se kannattaa yläraajan painoa yhdessä epäkässiteen kanssa.'],
 ['Trapezoid ligament', 'This band links the shoulder blade to the underside of the collarbone. It works with the conoid ligament to support the arm.', 'Tämä side yhdistää lapaluun solisluun alapintaan ja tukee yläraajaa yhdessä kartiositeen kanssa.']
]);
group('upper-limb/muscles/shoulder/intrinsic', [
 ['Supraspinatus muscle', 'This rotator cuff muscle helps lift the arm out to the side and steady the ball in the shoulder socket.', 'Tämä kiertäjäkalvosimen lihas auttaa nostamaan käsivartta sivulle ja pitämään olkaluun pään nivelkuopassa.'],
 ['Infraspinatus muscle', 'This broad rotator cuff muscle sits on the back of the shoulder blade. It turns the upper arm outward.', 'Tämä leveä kiertäjäkalvosimen lihas sijaitsee lapaluun takapinnalla. Se kiertää olkavartta ulospäin.'],
 ['Teres minor muscle', 'This small rotator cuff muscle runs from the outer edge of the shoulder blade to the upper arm. It turns the arm outward.', 'Tämä pieni kiertäjäkalvosimen lihas kulkee lapaluun ulkoreunalta olkaluuhun. Se kiertää olkavartta ulospäin.'],
 ['Subscapularis muscle', 'This rotator cuff muscle lies between the shoulder blade and the ribs. It turns the upper arm inward.', 'Tämä kiertäjäkalvosimen lihas sijaitsee lapaluun ja kylkiluiden välissä. Se kiertää olkavartta sisäänpäin.'],
 ['Teres major muscle', 'This muscle draws the upper arm back and toward your side. It also turns it inward.', 'Tämä lihas vetää olkavartta taakse ja kohti kylkeä sekä kiertää sitä sisäänpäin.'],
 ['Acromial part of deltoid muscle', 'The middle part of the deltoid raises the arm out to the side.', 'Hartialihaksen keskiosa nostaa käsivartta sivulle.'],
 ['Clavicular part of deltoid muscle', 'The front of the deltoid lifts the arm forward and turns the upper arm inward.', 'Hartialihaksen etuosa nostaa käsivartta eteen ja kiertää olkavartta sisäänpäin.'],
 ['Scapular spinal part of deltoid muscle', 'The back of the deltoid draws the arm backward and turns the upper arm outward.', 'Hartialihaksen takaosa vetää käsivartta taakse ja kiertää olkavartta ulospäin.']
]);
group('back/muscles/superficial', [
 ['Descending part of trapezius muscle', 'The upper fibres lift the shoulder blade and help it rotate as you raise your arm.', 'Yläosan säikeet nostavat lapaluuta ja auttavat sitä kiertymään, kun nostat käsivartta.'],
 ['Transverse part of trapezius muscle', 'The middle fibres pull the shoulder blade toward the spine.', 'Keskiosan säikeet vetävät lapaluuta kohti selkärankaa.'],
 ['Ascending part of trapezius muscle', 'The lower fibres run upward to the shoulder blade and pull it downward.', 'Alaosan säikeet kulkevat ylöspäin lapaluuhun ja vetävät sitä alaspäin.'],
 ['Latissimus dorsi muscle', 'This broad back muscle draws the upper arm backward and toward your body. It also turns it inward.', 'Tämä leveä selkälihas vetää olkavartta taakse ja lähemmäs vartaloa sekä kiertää sitä sisäänpäin.'],
 ['Levator scapulae', 'This muscle runs from the upper neck to the inner edge of the shoulder blade and lifts it.', 'Tämä lihas kulkee kaularangan yläosasta lapaluun sisäreunaan ja nostaa lapaluuta.'],
 ['Rhomboid major muscle', 'This muscle connects the upper back to the shoulder blade. It draws the blade toward the spine.', 'Tämä lihas yhdistää rintarangan lapaluuhun ja vetää lapaluuta kohti selkärankaa.'],
 ['Rhomboid minor muscle', 'This small muscle runs from the base of the neck to the shoulder blade and draws it toward the spine.', 'Tämä pieni lihas kulkee niskan tyvestä lapaluuhun ja vetää sitä kohti selkärankaa.']
]);
group('upper-limb/muscles/pectoral-region', [
 ['Clavicular head of pectoralis major muscle', 'These fibres start at the collarbone and help lift the upper arm forward.', 'Nämä säikeet lähtevät solisluusta ja auttavat nostamaan olkavartta eteen.'],
 ['Sternocostal head of pectoralis major muscle', 'These fibres pull the upper arm toward the body and turn it inward.', 'Nämä säikeet vetävät olkavartta kohti vartaloa ja kiertävät sitä sisäänpäin.'],
 ['Pectoralis minor muscle', 'This muscle draws the shoulder blade forward and down against the rib cage.', 'Tämä lihas vetää lapaluuta eteen ja alas rintakehää vasten.'],
 ['Serratus anterior muscle', 'This muscle holds the shoulder blade against the ribs and rotates it upward when you reach overhead.', 'Tämä lihas pitää lapaluuta kylkiluita vasten ja kiertää sitä ylöspäin, kun kurotat ylös.'],
 ['Subclavius muscle', 'This small muscle connects the first rib to the underside of the collarbone and helps steady it.', 'Tämä pieni lihas yhdistää ensimmäisen kylkiluun solisluun alapintaan ja tukee solisluuta.']
]);
group('upper-limb/muscles/upper-arm', [
 ['Long head of biceps brachii', 'This head starts above the shoulder socket. It helps bend the elbow and turn the palm upward.', 'Pitkä pää lähtee olkanivelen nivelkuopan yläpuolelta. Se auttaa koukistamaan kyynärpäätä ja kääntämään kämmentä ylöspäin.'],
 ['Short head of biceps brachii', 'This head starts on the hook-like projection of the shoulder blade. It helps bend the elbow and turn the palm upward.', 'Lyhyt pää lähtee lapaluun korppilisäkkeestä. Se auttaa koukistamaan kyynärpäätä ja kääntämään kämmentä ylöspäin.'],
 ['Brachialis muscle', 'This muscle connects the upper arm bone to the ulna and bends the elbow.', 'Tämä lihas yhdistää olkaluun kyynärluuhun ja koukistaa kyynärpäätä.'],
 ['Coracobrachialis muscle', 'This muscle helps bring the upper arm forward and closer to the body.', 'Tämä lihas auttaa tuomaan olkavartta eteen ja lähemmäs vartaloa.'],
 ['Long head of triceps brachii', 'This head starts just below the shoulder socket and joins the other two heads to straighten the elbow.', 'Pitkä pää lähtee olkanivelen nivelkuopan alapuolelta. Se ojentaa kyynärpäätä yhdessä kahden muun osan kanssa.'],
 ['Medial head of triceps brachii', 'This part of the triceps starts on the upper arm bone below the radial nerve groove. It straightens the elbow.', 'Tämä ojentajalihaksen osa lähtee olkaluusta värttinähermon uurteen alapuolelta ja ojentaa kyynärpäätä.'],
 ['Lateral head of triceps brachii', 'This part of the triceps starts on the upper arm bone above the radial nerve groove. It straightens the elbow.', 'Tämä ojentajalihaksen osa lähtee olkaluusta värttinähermon uurteen yläpuolelta ja ojentaa kyynärpäätä.']
]);
group('upper-limb/joints/elbow-joint', [
 ['Ulna', 'The notch at the top of the ulna fits around the lower end of the upper arm bone to form a hinge at the elbow.', 'Kyynärluun yläpään lovi asettuu olkaluun alapään ympärille. Yhdessä ne muodostavat kyynärnivelen saranan.'],
 ['Radial collateral ligament', 'This band helps steady the outer side of the elbow as it bends and straightens.', 'Tämä side tukee kyynärnivelen ulkosivua, kun kyynärpää koukistuu ja ojentuu.'],
 ['Ulnar collateral ligament', 'This band links the upper arm bone to the ulna and supports the inner side of the elbow.', 'Tämä side yhdistää olkaluun kyynärluuhun ja tukee kyynärnivelen sisäsivua.']
]);
group('upper-limb/joints/radioulnar-joints', [
 ['Radius', 'The head of the radius turns inside a ring of tissue near the elbow when you turn your palm up or down.', 'Värttinäluun pää kiertyy rengassiteen sisällä kyynärpään lähellä, kun käännät kämmenen ylös tai alas.'],
 ['Annular ligament of radius', 'This ring of tissue holds the head of the radius in place while allowing it to turn.', 'Tämä rengasmainen side pitää värttinäluun pään paikallaan ja sallii sen kiertymisen.'],
 ['Articular disc of distal radio-ulnar joint', 'This disc helps hold the two forearm bones together and separates their joint from the wrist joint.', 'Tämä levy tukee kyynärvarren luita ja erottaa niiden välisen nivelen rannenivelestä.'],
 ['Interosseous membrane of forearm', 'This sheet connects the forearm bones and spreads forces from the radius to the ulna.', 'Tämä kalvo yhdistää kyynärvarren luut ja välittää kuormaa värttinäluusta kyynärluuhun.'],
 ['Palmar radio-ulnar ligament', 'This band steadies the joint between the two forearm bones on the palm side of the wrist.', 'Tämä side tukee värttinä- ja kyynärluun välistä niveltä ranteen kämmenpuolella.'],
 ['Dorsal radio-ulnar ligament', 'This band steadies the joint between the two forearm bones on the back of the wrist.', 'Tämä side tukee värttinä- ja kyynärluun välistä niveltä ranteen selkäpuolella.'],
 ['Pronator quadratus', 'This muscle turns the forearm so the palm can face downward.', 'Tämä lihas kiertää kyynärvartta niin, että kämmen kääntyy alaspäin.'],
 ['Supinator', 'This muscle turns the forearm so the palm can face upward.', 'Tämä lihas kiertää kyynärvartta niin, että kämmen kääntyy ylöspäin.']
]);
group('upper-limb/joints/wrist-joint', [
 ['Dorsal radiocarpal ligament', 'This band connects the radius to the wrist bones on the back of the hand and helps steady the wrist.', 'Tämä side yhdistää värttinäluun ranneluihin kämmenselän puolella ja tukee rannetta.'],
 ['Ulnar collateral ligament of wrist joint', 'This band on the little finger side of the wrist limits bending toward the thumb.', 'Tämä ranteen pikkusormen puoleinen side rajoittaa ranteen taipumista peukalon suuntaan.'],
 ['Radial collateral ligament of wrist joint', 'This band on the thumb side of the wrist limits bending toward the little finger.', 'Tämä ranteen peukalon puoleinen side rajoittaa ranteen taipumista pikkusormen suuntaan.']
]);

group(28662894, [
 ['Meniscopatellar ligament', 'This band runs between the meniscus and the lower part of the kneecap.', 'Tämä side kulkee nivelkierukasta polvilumpion alaosaan.']
]);
group(9259881, [
 ['Transverse acetabular ligament', 'This band spans the gap in the rim of the hip socket.', 'Tämä side kulkee lonkkamaljan reunassa olevan loven yli.']
]);
group(2275304, [
 ['Frenula capsulae', 'These folds in the lining of the hip capsule carry blood vessels toward the head of the thigh bone.', 'Lonkan nivelkapselin sisäpinnan poimuissa kulkee verisuonia kohti reisiluun päätä.']
]);
group(24804224, [
 ['Superior transverse scapular ligament', 'This band crosses a notch in the top edge of the shoulder blade.', 'Tämä side kulkee lapaluun yläreunan loven yli.']
]);
group(9840630, [
 ['Inferior transverse scapular ligament', 'This band runs from the ridge on the back of the shoulder blade toward the shoulder socket.', 'Tämä side kulkee lapaluun takapinnan harjusta kohti olkanivelen nivelkuoppaa.']
]);
group(16988920, [
 ['Quadrate ligament', 'Near the elbow, this band connects the neck of the radius to the ulna and limits forearm rotation.', 'Tämä side yhdistää värttinäluun kaulan kyynärluuhun lähellä kyynärpäätä ja rajoittaa kyynärvarren kiertoa.']
]);
group(15241636, [
 ['Oblique cord', 'This narrow band runs diagonally between the two forearm bones just below the elbow.', 'Tämä kapea side kulkee vinosti kyynärvarren luiden välissä heti kyynärpään alapuolella.']
]);
group('lower-limb/joints/subtalar', [
 ['Lateral talocalcaneal ligament', 'This band supports the outer side of the joint between the talus and the heel bone.', 'Tämä side tukee tela- ja kantaluun välistä niveltä ulkosivulta.'],
 ['Medial talocalcaneal ligament', 'This band supports the inner side of the joint between the talus and the heel bone.', 'Tämä side tukee tela- ja kantaluun välistä niveltä sisäsivulta.'],
 ['Posterior talocalcaneal ligament', 'This band supports the back of the joint between the talus and the heel bone.', 'Tämä side tukee tela- ja kantaluun välistä niveltä takaa.'],
 ['Talocalcaneal interosseous ligament', 'This strong band lies deep in the space between the talus and the heel bone and holds them together.', 'Tämä vahva side sijaitsee syvällä tela- ja kantaluun välissä ja sitoo luut toisiinsa.']
]);
group(30097077, [
 ['Anterior talocalcaneal ligament', 'This band joins the talus to the heel bone and helps steady the joint below the ankle.', 'Tämä side yhdistää telaluun kantaluuhun ja tukee alempaa nilkkaniveltä.']
]);
group(20539954, [
 ['Superior extensor retinaculum of ankle', 'This upper band holds the tendons that lift the foot and toes close to the front of the ankle.', 'Tämä ylempi side pitää jalkaterää ja varpaita nostavat jänteet lähellä nilkan etupintaa.'],
 ['Inferior extensor retinaculum of ankle', 'This lower band holds the extensor tendons close to the bones as they cross onto the top of the foot.', 'Tämä alempi side pitää ojentajajänteet lähellä luita jänteiden kulkiessa jalkapöydän päälle.'],
 ['Superior fibular retinaculum', 'This upper band helps hold the fibular muscle tendons in place at the outer ankle.', 'Tämä ylempi side pitää pohjeluulihasten jänteitä paikallaan nilkan ulkosivulla.'],
 ['Inferior fibular retinaculum', 'This lower band holds the fibular muscle tendons close to the outer side of the heel bone.', 'Tämä alempi side pitää pohjeluulihasten jänteet lähellä kantaluun ulkosivua.'],
 ['Flexor retinaculum of ankle', 'This band keeps the flexor tendons close to the inner side of the ankle.', 'Tämä side pitää koukistajajänteet lähellä nilkan sisäsivua.']
]);
group('lower-limb/misc/foot-arches', [
 ['Plantar aponeurosis', 'This broad sheet of tissue under the foot helps support its arches.', 'Tämä jalkapohjan leveä sidekudoskalvo tukee jalkaterän kaaria.'],
 ['Long plantar ligament', 'This long band along the sole helps support the arch on the outer side of the foot.', 'Tämä jalkapohjan pitkä side tukee jalkaterän ulkokaarta.'],
 ['Plantar calcaneonavicular ligament', 'This band between the heel bone and navicular helps support the arch on the inner side of the foot.', 'Tämä kanta- ja veneluun välinen side tukee jalkaterän sisäkaarta.']
]);
group('pelvis/bones/sacroiliac-joint', [
 ['Sacrum', 'This bone joins the two sides of the pelvis at the base of the spine. It transfers forces between the legs and spine.', 'Ristiluu yhdistää lantion puoliskot selkärangan tyvessä. Se välittää kuormaa alaraajojen ja selkärangan välillä.'],
 ['Anterior sacro-iliac ligament', 'This thin band reinforces the front of the joint between the sacrum and the pelvis.', 'Tämä ohut side vahvistaa risti-suoliluunivelen etuosaa.'],
 ['Posterior sacro-iliac ligament', 'This band supports the joint from behind and covers the deeper ligament between the bones.', 'Tämä side tukee risti-suoliluuniveltä takaa ja peittää syvemmällä olevan luidenvälisen siteen.'],
 ['Interosseous sacro-iliac ligament', 'This strong band binds the sacrum to the broad upper part of the hip bone.', 'Tämä vahva side sitoo ristiluun lonkkaluun leveään yläosaan eli suoliluuhun.']
]);
group('pelvis/bones/hip-bone', [
 ['Sacrotuberous ligament', 'This band joins the sacrum to the bony point you sit on.', 'Tämä side yhdistää ristiluun istuinkyhmyyn, jonka varassa istut.'],
 ['Sacrospinous ligament', 'This band joins the sacrum to a pointed projection of the sitting bone.', 'Tämä side yhdistää ristiluun istuinluun terävään kärkeen.']
]);
group(8985109, [
 ['Iliolumbar ligament', 'This band links the lowest lumbar vertebra to the upper rim of the pelvis.', 'Tämä side yhdistää alimman lannenikaman suoliluun harjuun.']
]);
group('head/joints/temporomandibular', [
 ['Mandible', 'The upper ends of the lower jaw form movable joints with the skull just in front of the ears.', 'Alaleuan yläpäät niveltyvät kalloon aivan korvien edessä.'],
 ['Temporal bone', 'A hollow in this skull bone forms the upper part of the jaw joint.', 'Tämän kallon luun kuoppa muodostaa leukanivelen yläosan.'],
 ['Articular disc of temporomandibular joint', 'This disc lies between the lower jaw and the skull. It divides the joint into two spaces.', 'Tämä levy erottaa alaleuan ja kallon nivelpinnat toisistaan ja jakaa nivelontelon kahteen osaan.'],
 ['Lateral temporomandibular ligament', 'This band on the outer side of the jaw joint limits how far the jaw can move backward.', 'Tämä leukanivelen ulkosivun side rajoittaa alaleuan liikettä taaksepäin.'],
 ['Sphenomandibular ligament', 'This band runs from the base of the skull to the lower jaw.', 'Tämä side kulkee kallonpohjasta alaleukaan.'],
 ['Stylomandibular ligament', 'This thickened band of connective tissue helps support the weight of the lower jaw.', 'Tämä sidekudoksen paksuuntuma auttaa kannattelemaan alaleuan painoa.']
]);
group('head/muscles/mastication', [
 ['Superficial part of masseter', 'The outer layer of this cheek muscle lifts the lower jaw when you bite down.', 'Tämän posken alueen lihaksen pinnallinen osa nostaa alaleukaa, kun puret hampaat yhteen.'],
 ['Deep part of masseter', 'The deeper layer of this cheek muscle helps lift the lower jaw when you chew.', 'Tämän posken alueen lihaksen syvä osa auttaa nostamaan alaleukaa pureskellessa.'],
 ['Temporalis muscle', 'This fan-shaped muscle at the temple lifts the lower jaw and pulls it backward.', 'Tämä viuhkamainen ohimolihas nostaa alaleukaa ja vetää sitä taaksepäin.'],
 ['Medial pterygoid muscle', 'This muscle on the inner side of the lower jaw helps close the mouth.', 'Tämä alaleuan sisäpuolella sijaitseva lihas auttaa sulkemaan suun.']
]);
group('abdomen/muscles/abdominal-wall', [
 ['External abdominal oblique muscle', 'One side of this muscle helps turn the trunk toward the opposite side.', 'Toisen puolen ulompi vino vatsalihas auttaa kiertämään vartaloa vastakkaiselle puolelle.'],
 ['Internal abdominal oblique muscle', 'One side of this muscle helps turn the trunk toward that same side.', 'Toisen puolen sisempi vino vatsalihas auttaa kiertämään vartaloa samalle puolelle.'],
 ['Transversus abdominis muscle', 'This deep layer tightens the abdominal wall and compresses the contents of the abdomen.', 'Tämä syvä lihaskerros jännittää vatsan seinämää ja puristaa vatsaontelon sisältöä.'],
 ['Rectus abdominis muscle', 'This long muscle down the front of the abdomen helps steady the pelvis when you walk.', 'Tämä vatsan etupuolella kulkeva pitkä lihas auttaa vakauttamaan lantiota kävellessä.'],
 ['Linea alba', 'This strip of connective tissue runs down the centre of the abdomen between the two halves of the rectus abdominis.', 'Tämä sidekudosjuoste kulkee vatsan keskellä suoran vatsalihaksen puoliskojen välissä.']
]);
group('thorax/muscles/diaphragm', [
 ['Diaphragm', 'When you breathe in, this dome-shaped muscle contracts and flattens, making more room for the lungs.', 'Sisäänhengityksessä tämä kupolimainen lihas supistuu ja madaltuu, jolloin keuhkoille tulee lisää tilaa.']
]);
group('thorax/bones/sternum', [
 ['Manubrium of sternum', 'The upper part of the breastbone meets both collarbones at the base of the neck.', 'Rintalastan yläosa niveltyy molempiin solisluihin kaulan tyvessä.'],
 ['Body of sternum', 'This long, flat middle part of the breastbone connects to several ribs through cartilage.', 'Tämä rintalastan pitkä ja litteä keskiosa liittyy useisiin kylkiluihin ruston välityksellä.'],
 ['Xiphoid process', 'This is the small tip at the bottom of the breastbone. Its shape varies between people.', 'Tämä pieni uloke on rintalastan alapäässä. Sen muoto vaihtelee ihmisestä toiseen.']
]);

group('upper-limb/misc/fascia-and-ligaments-of-the-hand', [
 ['Flexor retinaculum of wrist', 'This band forms the roof of the carpal tunnel on the palm side of the wrist. The median nerve and finger flexor tendons run beneath it.', 'Tämä side muodostaa rannekanavan katon kämmenpuolella. Sen alta kulkevat keskihermo ja sormien koukistajajänteet.'],
 ['Extensor retinaculum of wrist', 'This band holds the extensor tendons close to the back of the wrist as you bend it backward.', 'Tämä side pitää ojentajajänteet lähellä ranteen selkäpuolta, kun ojennat rannetta.']
]);
group('upper-limb/muscles/anterior-forearm', [
 ['Superficial head of pronator teres', 'This superficial part helps turn your forearm so the palm faces down.', 'Tämä pinnallinen osa auttaa kiertämään kyynärvartta niin, että kämmen kääntyy alaspäin.'],
 ['Deep head of pronator teres', 'This deeper part works with the superficial head to turn the palm downward.', 'Tämä syvempi osa auttaa yhdessä pinnallisen osan kanssa kääntämään kämmentä alaspäin.'],
 ['Humeral head of flexor carpi ulnaris', 'This part starts on the upper arm bone. It helps bend the wrist forward and toward the little finger.', 'Tämä osa lähtee olkaluusta. Se auttaa taivuttamaan rannetta kämmenen ja pikkusormen suuntaan.'],
 ['Ulnar head of flexor carpi ulnaris', 'This part starts on the ulna. It helps bend the wrist forward and toward the little finger.', 'Tämä osa lähtee kyynärluusta. Se auttaa taivuttamaan rannetta kämmenen ja pikkusormen suuntaan.'],
 ['Flexor carpi radialis', 'This muscle bends the wrist toward the palm and draws the hand toward the thumb side.', 'Tämä lihas koukistaa rannetta ja taivuttaa sitä peukalon suuntaan.'],
 ['Palmaris longus muscle', 'This muscle helps bend your wrist toward the palm. Its tendon joins the sheet of tissue in your palm.', 'Tämä lihas koukistaa rannetta. Sen jänne liittyy kämmenen sidekudoskalvoon.'],
 ['Flexor digitorum profundus', 'Four tendons run to the fingertips. They let you bend the last joint of each finger, from the index to the little finger.', 'Lihaksesta kulkee neljä jännettä sormien kärkiluihin. Niiden avulla voit koukistaa sormien kärkiniveliä etusormesta pikkusormeen.'],
 ['Flexor pollicis longus', 'Its tendon attaches to the last bone of the thumb and bends the thumb tip.', 'Lihaksen jänne kiinnittyy peukalon kärkiluuhun ja koukistaa peukalon kärkiniveltä.'],
 ['Humero-ulnar head of flexor digitorum superficialis', 'This part helps bend the middle joints of the four fingers from the index to the little finger.', 'Tämä lihasosa auttaa koukistamaan sormien keskiniveliä etusormesta pikkusormeen.'],
 ['Radial head of flexor digitorum superficialis', 'This part starts on the radius and helps bend the middle joints of the four fingers.', 'Tämä osa lähtee värttinäluusta ja auttaa koukistamaan neljän sormen keskiniveliä.']
]);
group('upper-limb/muscles/posterior-forearm', [
 ['Brachioradialis muscle', 'This muscle runs from above the elbow almost to the wrist. It helps bend the elbow.', 'Tämä lihas ulottuu kyynärpään yläpuolelta lähes ranteeseen. Se koukistaa kyynärpäätä.'],
 ['Anconeus muscle', 'This small muscle helps straighten and steady the elbow.', 'Tämä pieni lihas auttaa ojentamaan ja tukemaan kyynärniveltä.'],
 ['Extensor carpi radialis longus', 'This long forearm muscle lifts the back of the hand and draws the hand toward the thumb side.', 'Tämä pitkä kyynärvarren lihas ojentaa rannetta ja taivuttaa sitä peukalon suuntaan.'],
 ['Extensor carpi radialis brevis', 'This short wrist extensor starts at the outer elbow and helps draw the hand toward the thumb side.', 'Tämä lyhyt ranteen ojentaja lähtee kyynärpään ulkosivulta ja auttaa taivuttamaan rannetta peukalon suuntaan.'],
 ['Extensor digitorum', 'Four tendons on the back of the hand straighten the fingers from the index to the little finger.', 'Neljä kämmenselän puolella kulkevaa jännettä ojentavat sormia etusormesta pikkusormeen.'],
 ['Ulnar head of extensor carpi ulnaris', 'This part starts on the ulna and helps bend the wrist backward and toward the little finger.', 'Tämä osa lähtee kyynärluusta. Se auttaa ojentamaan rannetta ja taivuttamaan sitä pikkusormen suuntaan.'],
 ['Humeral head of extensor carpi ulnaris', 'This part starts at the outer elbow and helps bend the wrist backward and toward the little finger.', 'Tämä osa lähtee kyynärpään ulkosivulta. Se auttaa ojentamaan rannetta ja taivuttamaan sitä pikkusormen suuntaan.'],
 ['Extensor indicis', 'This forearm muscle straightens your index finger.', 'Tämä kyynärvarren lihas ojentaa etusormea.'],
 ['Extensor digiti minimi', 'This forearm muscle straightens your little finger.', 'Tämä kyynärvarren lihas ojentaa pikkusormea.'],
 ['Extensor pollicis longus', 'This muscle straightens the tip of the thumb through a tendon attached to the last bone.', 'Tämän lihaksen jänne ulottuu peukalon kärkiluuhun ja ojentaa peukalon kärkiniveltä.'],
 ['Extensor pollicis brevis', 'This muscle straightens the thumb at the knuckle.', 'Tämä lihas ojentaa peukalon tyviniveltä.'],
 ['Abductor pollicis longus', 'This muscle pulls the thumb away from the rest of the hand.', 'Tämä lihas loitontaa peukaloa muista sormista.']
]);
group('head/muscles/mastication', [
 ['Superior head of lateral pterygoid muscle', 'This is the upper part of a two-part chewing muscle that helps move the lower jaw forward.', 'Tämä on alaleukaa eteenpäin liikuttavan kaksiosaisen puremalihaksen ylempi osa.'],
 ['Inferior head of lateral pterygoid muscle', 'This lower part of the muscle helps slide the lower jaw forward.', 'Tämä lihaksen alempi osa auttaa liu’uttamaan alaleukaa eteenpäin.']
]);
group('upper-limb/muscles/pectoral-region', [
 ['(Abdominal part of pectoralis major muscle)', 'These lower fibres belong to the chest muscle that pulls the upper arm toward the trunk and turns it inward.', 'Nämä alimmat säikeet kuuluvat isoon rintalihakseen, joka lähentää olkavartta ja kiertää sitä sisäänpäin.']
]);
group('pelvis/muscles/pelvic-floor', [
 ['Coccygeus muscle', 'This muscle at the back of the pelvic floor supports the pelvic organs and helps move the tailbone forward.', 'Tämä lantionpohjan takaosan lihas tukee lantion elimiä ja auttaa vetämään häntäluuta eteenpäin.'],
 ['Iliococcygeus muscle', 'This thin muscle helps lift the pelvic floor.', 'Tämä ohut lihas auttaa kohottamaan lantionpohjaa.'],
 ['Pubococcygeus muscle', 'This muscle runs back from the pubic bone and helps support the pelvic organs.', 'Tämä lihas kulkee häpyluusta taaksepäin ja auttaa tukemaan lantion elimiä.']
]);
group('abdomen/muscles/posterior-wall', [
 ['Quadratus lumborum muscle', 'This muscle helps bend the trunk sideways and holds the lowest rib steady when you breathe in.', 'Tämä lihas taivuttaa vartaloa sivulle ja tukee alinta kylkiluuta sisäänhengityksen aikana.']
]);
group('back/muscles/intrinsic', [
 ['Multifidus lumborum muscle', 'These deep fibres span several vertebrae at a time and help steady the lower back during movement.', 'Nämä syvät säikeet kulkevat usean nikaman yli ja tukevat lannerankaa liikkeessä.'],
 ['Multifidus thoracis muscle', 'These short, deep fibres help steady the spine in the area of the rib cage.', 'Nämä lyhyet ja syvät lihassäikeet tukevat selkärankaa rintakehän alueella.'],
 ['Multifidus colli muscle', 'These deep fibres run between neck vertebrae and help steady the neck during movement.', 'Nämä syvät säikeet kulkevat kaulanikamien välillä ja tukevat niskaa liikkeessä.'],
 ['Splenius capitis muscle', 'This muscle at the back of the neck helps turn the head toward the same side.', 'Tämä niskan lihas auttaa kiertämään päätä lihaksen puolelle.'],
 ['Rotatores', 'These small muscles between vertebrae help steady and rotate the spine.', 'Nämä pienet nikamien väliset lihakset auttavat tukemaan ja kiertämään selkärankaa.']
]);

group('neck/bones/cervical-spine', [
 ['Atlas (C1)', 'The first neck vertebra supports the skull. The joints where they meet let you nod.', 'Ensimmäinen kaulanikama kannattelee kalloa. Niiden väliset nivelet mahdollistavat nyökkäyksen.'],
 ['Axis (C2)', 'A projection on this second neck vertebra acts as a pivot when you turn your head.', 'Toisen kaulanikaman hammaslisäke toimii kiertoakselina, kun käännät päätä.'],
 ['Occipital bone', 'This bone at the base of the skull rests on the first neck vertebra. Their joints let you nod.', 'Tämä kallonpohjan luu lepää ensimmäisen kaulanikaman päällä. Niiden väliset nivelet mahdollistavat nyökkäyksen.'],
 ['Nuchal ligament', 'This band runs along the back of the neck and gives several neck muscles a place to attach.', 'Tämä side kulkee niskassa ja toimii useiden niskalihasten kiinnityskohtana.']
]);
const spine = 'back/bones/vertebral-column';
group(spine, [
 ['Anterior longitudinal ligament', 'This band along the front of the spine limits how far you can bend backward.', 'Tämä selkärangan etupinnan side rajoittaa taivutusta taaksepäin.'],
 ['Posterior longitudinal ligament', 'This band runs along the back of the vertebral bodies and helps limit forward bending.', 'Tämä side kulkee nikamasolmujen takapintaa pitkin ja rajoittaa eteentaivutusta.'],
 ['Interspinous ligaments', 'These bands fill the spaces between the bony projections you can feel along your back.', 'Nämä siteet sijaitsevat selän keskellä tuntuvien nikamien okahaarakkeiden väleissä.'],
 ['Supraspinous ligament', 'This band joins the tips of the bony projections along the back of the spine.', 'Tämä side yhdistää nikamien taaksepäin suuntautuvien okahaarakkeiden kärjet.'],
 ['Intertransverse ligaments', 'These bands connect the sideways projections of neighbouring vertebrae.', 'Nämä siteet yhdistävät vierekkäisten nikamien sivuille suuntautuvat poikkihaarakkeet.'],
 ['Ligamenta flava', 'These bands connect the bony arches at the back of neighbouring vertebrae.', 'Nämä siteet yhdistävät vierekkäisten nikamien kaarien takaosat toisiinsa.']
]);
// Source labels use ASCII hyphens, whereas text uses an en dash for levels.
const levels=[];
for (const [prefix, count] of [['C',7],['T',12],['L',5]]) {
 for (let n=prefix==='C'?2:1;n<=count;n++) {
  const id=prefix+n;
  levels.push(id);
  if (id==='C2') continue;
  const [en,fi]={
   C:[id+' is one of the seven neck vertebrae. The joints between them allow the neck to move.', id+' on yksi seitsemästä kaulanikamasta. Niiden väliset nivelet mahdollistavat kaulan liikkeet.'],
   T:[id+' is one of the twelve vertebrae where the ribs meet the spine.', id+' on rintarangan nikama, johon kylkiluu niveltyy.'],
   L:[id+' is one of the five large vertebrae in the lower back that support the weight of the trunk.', id+' on yksi viidestä suuresta lannenikamasta, jotka kantavat ylävartalon painoa.']
  }[prefix];
  group(spine, [['Vertebra '+id, en, fi]]);
 }
}
levels.push('S1');
for (let i=1;i<levels.length;i++) {
 const a=levels[i-1], b=levels[i], key=a+'-'+b, label=a+'–'+b;
 group(spine, [
  ['Intervertebral disc '+key, 'The '+label+' disc cushions the space between '+a+' and '+b+' and allows a little movement.', 'Välilevy tasaa kuormaa ja sallii pienen liikkeen nikamien '+a+' ja '+b+' välillä.'],
  ['Nucleus pulposus '+key, 'This soft centre of the '+label+' disc sits inside a tough ring of fibres.', 'Välilevyn '+label+' pehmeää ydintä ympäröi luja syykehä.']
 ]);
}
const handBones='upper-limb/bones/hand';
group(handBones, [
 ['Scaphoid bone', 'This wrist bone on the thumb side meets the radius, one of the two forearm bones.', 'Tämä peukalon puolella sijaitseva ranneluu niveltyy värttinäluuhun.'],
 ['Lunate bone', 'This wrist bone sits next to the scaphoid and meets the radius.', 'Tämä ranneluu sijaitsee veneluun vieressä ja niveltyy värttinäluuhun.'],
 ['Triquetrum bone', 'This bone sits on the little finger side of the row of wrist bones nearest the forearm.', 'Tämä luu sijaitsee lähempänä kyynärvartta olevassa ranneluurivissä pikkusormen puolella.'],
 ['Pisiform bone', 'This small wrist bone lies inside the tendon of a muscle that bends the wrist.', 'Tämä pieni ranneluu sijaitsee ranteen koukistajalihaksen jänteen sisällä.'],
 ['Trapezium bone', 'This wrist bone sits at the base of the thumb, in the row closer to the fingers.', 'Tämä ranneluu sijaitsee peukalon tyvessä, lähempänä sormia olevassa ranneluurivissä.'],
 ['Trapezoid bone', 'This bone sits between the trapezium and capitate in the row of wrist bones closer to the fingers.', 'Tämä luu sijaitsee ison monikulmaluun ja ison ranneluun välissä sormien puoleisessa ranneluurivissä.'],
 ['Capitate bone', 'This bone sits between the trapezoid and hamate in the row of wrist bones closer to the fingers.', 'Tämä luu sijaitsee pienen monikulmaluun ja hakaluun välissä sormien puoleisessa ranneluurivissä.'],
 ['Hamate bone', 'This wrist bone has a hook-shaped projection on the palm side of the hand.', 'Tässä ranneluussa on kämmenen puolelle suuntautuva koukkumainen uloke.']
]);
const ordinals='First Second Third Fourth Fifth Sixth Seventh Eighth Ninth Tenth Eleventh Twelfth'.split(' ');
for (const [index, word] of ordinals.entries()) {
 const n=index+1;
 const rib=n<=7?['This rib has its own strip of cartilage linking it to the breastbone.', 'Tämä kylkiluu liittyy rintalastaan oman kylkirustonsa välityksellä.']:
  n<=10?['This rib joins the cartilage of the rib above it at the front of the chest.', 'Tämä kylkiluu liittyy rintakehän etupuolella ylemmän kylkiluun rustoon.']:
  ['This floating rib attaches to the spine at the back and ends freely in the abdominal muscles.', 'Tämä vapaa kylkiluu niveltyy takaa selkärankaan. Sen etupää jää vapaaksi vatsalihasten sisään.'];
 const ribNotes=[[word+' rib',...rib]];
 if (n<=10) ribNotes.push(['Costal cartilage of '+word.toLowerCase()+' rib', ...(
  n<=7?['This cartilage links rib '+n+' to the breastbone.', 'Tämä rusto yhdistää kylkiluun numero '+n+' rintalastaan.']:
  ['This cartilage joins rib '+n+' to the cartilage of rib '+(n-1)+'.', 'Tämä rusto liittyy ylempänä olevan kylkiluun rustoon ja muodostaa osan kylkikaaresta.']
 )]);
 group('thorax/bones/ribcage',ribNotes);
 if (n>5) continue;
 const finger=['thumb','index finger','middle finger','ring finger','little finger'][index];
 const sormi=['peukalon','etusormen','keskisormen','nimettömän','pikkusormen'][index];
 const toe=['big toe','second toe','third toe','fourth toe','little toe'][index];
 const varvas=['isovarpaan','toisen varpaan','kolmannen varpaan','neljännen varpaan','pikkuvarpaan'][index];
 group(handBones, [[word+' metacarpal bone', 'This palm bone connects the wrist to the base of the '+finger+'.', 'Tämä kämmenluu yhdistää ranteen '+sormi+' tyveen.']]);
 group(footBones, [[word+' metatarsal bone', 'This bone links the midfoot to the base of the '+toe+'.', 'Tämä jalkapöydän luu yhdistää jalkaterän keskiosan '+varvas+' tyveen.']]);
 for (const [source,part,en,fi] of [[handBones,'hand',finger,sormi],[footBones,'foot',toe,varvas]]) {
  const suffix=' phalanx of '+word.toLowerCase()+' finger of '+part;
  const phalanges=[
   ['Proximal'+suffix,'This bone forms the base of the '+en+'.','Tämä luu muodostaa '+fi+' tyven.'],
   ['Distal'+suffix,'This is the bone at the tip of the '+en+'.','Tämä luu sijaitsee '+fi+' kärjessä.']
  ];
  if(n>1) phalanges.push(['Middle'+suffix,'This bone sits between the base and the tip of the '+en+'.','Tämä luu sijaitsee '+fi+' tyvi- ja kärkiluun välissä.']);
  group(source,phalanges);
 }
}

group(10357522, [
 ['Dorsal scaphotriquetral ligament', 'This band runs across the back of the wrist between the scaphoid and the triquetrum.', 'Tämä side kulkee ranteen selkäpuolella veneluun ja kolmioluun välillä.'],
 ['Dorsal intercarpal ligaments', 'These bands link several wrist bones across the back of the hand and help guide their movement.', 'Nämä siteet yhdistävät useita ranneluita kämmenselän puolella ja ohjaavat niiden liikettä.']
]);
group(8300661, [
 ['Palmar scaphotriquetral ligament', 'This band runs between the scaphoid and triquetrum on the palm side of the wrist.', 'Tämä side kulkee veneluun ja kolmioluun välillä ranteen kämmenpuolella.']
]);
group(11210966, [
 ['Scaphotrapeziotrapezoidal ligament', 'This band links the scaphoid to two smaller bones near the base of the thumb.', 'Tämä side yhdistää veneluun molempiin monikulmaluihin peukalon tyven lähellä.'],
 ['Scaphocapitate ligament', 'This band runs from the scaphoid toward the centre of the wrist, joining its two rows of bones.', 'Tämä side kulkee veneluusta kohti ranteen keskiosaa ja yhdistää ranteen kaksi luuriviä.'],
 ['Triquetrocapitate ligament', 'This band joins the triquetrum on the little finger side to the capitate near the centre of the wrist.', 'Tämä side yhdistää pikkusormen puolella olevan kolmioluun lähellä ranteen keskustaa sijaitsevaan isoon ranneluuhun.'],
 ['Triquetrohamate ligament', 'This band links the two rows of wrist bones on the little finger side, between the triquetrum and hamate.', 'Tämä side yhdistää ranteen kaksi luuriviä pikkusormen puolella kolmio- ja hakaluun välillä.'],
 ['Scapholunate interosseous ligament', 'This short band helps the scaphoid and lunate move together in the row nearest the forearm.', 'Tämä lyhyt side ohjaa vene- ja puolikuuluun yhteistä liikettä kyynärvarren puoleisessa ranneluurivissä.'],
 ['Lunotriquetral interosseous ligament', 'This band links the lunate and triquetrum in the row of wrist bones nearest the forearm.', 'Tämä side yhdistää puolikuu- ja kolmioluun kyynärvarren puoleisessa ranneluurivissä.'],
 ['Palmar lunotriquetral ligament', 'This band joins the lunate and triquetrum on the palm side of the wrist.', 'Tämä side yhdistää puolikuu- ja kolmioluun ranteen kämmenpuolella.'],
 ['Palmar capitohamate ligament', 'This band joins the capitate and hamate on the palm side of the wrist.', 'Tämä side yhdistää ison ranneluun ja hakaluun ranteen kämmenpuolella.'],
 ['Palmar trapezoideocapitate ligament', 'This band joins the trapezoid and capitate on the palm side of the wrist.', 'Tämä side yhdistää pienen monikulmaluun ja ison ranneluun ranteen kämmenpuolella.'],
 ['Trapeziotrapezoidal interosseous ligament', 'This band lies between the first two wrist bones in the row nearest the base of the thumb.', 'Tämä side on peukalon tyven lähellä ison ja pienen monikulmaluun välissä.'],
 ['Capitohamate interosseous ligament', 'This band runs deep between the capitate and hamate in the row of wrist bones nearest the fingers.', 'Tämä side on syvällä ison ranneluun ja hakaluun välissä sormien puoleisessa ranneluurivissä.'],
 ['Trapezoideocapitate interosseous ligament', 'This band runs deep between the trapezoid and capitate in the row of wrist bones nearest the fingers.', 'Tämä side on syvällä pienen monikulmaluun ja ison ranneluun välissä sormien puoleisessa ranneluurivissä.'],
 ['Ulnocapitate ligament', 'This band runs from the little finger side of the wrist toward the capitate near the centre.', 'Tämä side kulkee ranteen pikkusormen puoleiselta reunalta kohti ranteen keskellä sijaitsevaa isoa ranneluuta.'],
 ['Ulnotriquetral ligament', 'This band on the little finger side helps support the triquetrum on the palm side of the wrist.', 'Tämä pikkusormen puoleinen side tukee kolmioluuta ranteen kämmenpuolella.'],
 ['Ulnolunate ligament', 'This band reaches from the little finger side of the wrist to the lunate on the palm side.', 'Tämä side ulottuu ranteen pikkusormen puoleiselta reunalta puolikuuluuhun kämmenpuolella.']
]);
group(15925173, [
 ['Pisotriquetral ligament', 'This band helps steady the joint between the small pea-shaped pisiform and the triquetrum.', 'Tämä side tukee pienen herneluun ja kolmioluun välistä niveltä.'],
 ['Pisohamate ligament', 'This band links the pea-shaped pisiform to the hook of the hamate on the palm side of the wrist.', 'Tämä side yhdistää herneluun hakaluun koukkuun ranteen kämmenpuolella.'],
 ['Pisometacarpal ligament', 'This band runs from the pea-shaped pisiform to the palm bone at the base of the little finger.', 'Tämä side kulkee herneluusta pikkusormen puoleiseen kämmenluuhun.']
]);
const imaios='https://www.imaios.com/en/e-anatomy/anatomical-structures/';
group(['IMAIOS',imaios+'radiocapitate-ligament-1537028084'], [
 ['Radiocapitate ligament', 'This band runs diagonally from the radius to the capitate on the palm side of the wrist.', 'Tämä side kulkee vinosti värttinäluusta isoon ranneluuhun ranteen kämmenpuolella.']
]);
group(['IMAIOS',imaios+'radiate-carpal-ligament-1537029000'], [
 ['Radiate carpal ligament', 'These bands fan out from the centre of the wrist on the palm side.', 'Nämä siteet levittäytyvät viuhkamaisesti ranteen keskiosasta eri suuntiin kämmenpuolella.']
]);
group(['Complete Anatomy','https://www.elsevier.com/resources/anatomy/connective-tissue/connective-tissue-of-upper-limb/dorsal-ulnocarpal-ligament/21969'], [
 ['Dorsal ulnocarpal ligament', 'This band runs from the end of the ulna to the triquetrum on the back of the wrist.', 'Tämä side kulkee kyynärluun päästä kolmioluuhun ranteen selkäpuolella.']
]);
group(['Journal of Wrist Surgery','https://uninsubria.unifind.cineca.it/resource/item/316367?language=en-US'], [
 ['Ulnopisiform ligament', 'This band connects the end of the ulna to the small pea-shaped bone on the palm side of the wrist.', 'Tämä side yhdistää kyynärluun pään pieneen herneluuhun ranteen kämmenpuolella.']
]);
group(37511801, [
 ['Radioscaphocapitate ligament', 'This band runs from the radius across the scaphoid to the capitate, supporting the scaphoid from the palm side.', 'Tämä side kulkee värttinäluusta veneluun yli isoon ranneluuhun ja tukee veneluuta kämmenpuolelta.']
]);
