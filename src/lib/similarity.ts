const DOMAINS: Record<string, string[]> = {
  geology: ['rock','stone','mineral','crystal','gem','diamond','quartz','granite','basalt','obsidian','limestone','sandstone','marble','slate','shale','sediment','erosion','tectonic','fault','earthquake','seismic','volcano','lava','magma','eruption','geyser','hotspring','geothermal','crater','caldera','mantle','crust','core','plate','continental','rift','canyon','gorge','cliff','cave','cavern','stalactite','stalagmite','fossil','petrified','ore','vein','strata','bedrock','boulder','pebble','gravel','soil','clay','silt','mud','loam','geode','pumice','feldspar','mica','topaz','emerald','ruby','sapphire','amethyst','jade','opal','agate','obsidian','yellowstone'],
  water: ['ocean','sea','wave','tide','current','surf','coast','shore','beach','reef','coral','lagoon','bay','gulf','strait','inlet','cove','harbor','port','river','stream','creek','brook','tributary','delta','estuary','waterfall','cascade','rapids','lake','pond','reservoir','dam','flood','tsunami','whirlpool','maelstrom','ice','glacier','iceberg','frost','snow','sleet','hail','rain','drizzle','monsoon','hurricane','typhoon','cyclone','storm','cloud','fog','mist','dew','vapor','steam','spring','aquifer','groundwater','well','marsh','swamp','wetland','bog','fen'],
  atmosphere: ['air','wind','breeze','gust','tornado','hurricane','typhoon','cyclone','storm','thunder','lightning','weather','climate','temperature','pressure','humidity','cloud','fog','mist','rain','snow','hail','sleet','rainbow','aurora','ozone','atmosphere','stratosphere','troposphere','mesosphere','thermosphere','ionosphere','jet stream','monsoon','drought','heat','cold','freeze','thaw','season','winter','summer','spring','autumn','fall'],
  space: ['star','sun','moon','planet','earth','mars','venus','jupiter','saturn','mercury','neptune','uranus','pluto','asteroid','comet','meteor','meteorite','galaxy','nebula','cosmos','universe','constellation','orbit','gravity','blackhole','supernova','pulsar','quasar','telescope','satellite','rocket','spacecraft','astronaut','cosmonaut','nasa','space station','launch','payload','trajectory','solar','lunar','eclipse','aurora','cosmic','celestial','lightyear','parsec','redshift','bigbang','dark matter','dark energy','exoplanet','habitable','milkyway','andromeda','hubble','rover','probe'],
  biology: ['cell','dna','rna','gene','chromosome','genome','protein','enzyme','bacteria','virus','microbe','organism','species','evolution','mutation','adaptation','natural selection','darwin','fossil','extinction','biodiversity','ecosystem','habitat','biome','photosynthesis','respiration','metabolism','mitosis','meiosis','nucleus','membrane','organelle','mitochondria','chloroplast','ribosome','cytoplasm','tissue','organ','blood','bone','muscle','nerve','brain','heart','lung','liver','kidney','stomach','skin','eye','ear','nose','tongue','spine','skeleton','immune','antibody','vaccine','parasite','symbiosis','predator','prey','food chain','decomposer'],
  plant: ['tree','flower','leaf','root','stem','branch','bark','seed','fruit','pollen','petal','stamen','pistil','chlorophyll','photosynthesis','deciduous','evergreen','conifer','oak','pine','maple','birch','willow','cedar','redwood','sequoia','palm','bamboo','fern','moss','lichen','mushroom','fungus','spore','algae','seaweed','kelp','grass','wheat','corn','rice','barley','oat','vine','ivy','rose','tulip','orchid','lily','sunflower','daisy','dandelion','cactus','succulent','herb','shrub','bush','garden','forest','jungle','rainforest','canopy','understory','mangrove'],
  animal: ['mammal','reptile','amphibian','bird','fish','insect','spider','snake','lizard','frog','toad','turtle','crocodile','alligator','shark','whale','dolphin','octopus','jellyfish','starfish','crab','lobster','shrimp','clam','oyster','snail','worm','butterfly','moth','bee','ant','beetle','dragonfly','mosquito','fly','cricket','grasshopper','caterpillar','cocoon','eagle','hawk','falcon','owl','penguin','parrot','crow','raven','sparrow','robin','hummingbird','flamingo','pelican','seagull','swan','duck','goose','chicken','turkey','peacock','lion','tiger','bear','wolf','fox','deer','elk','moose','horse','zebra','giraffe','elephant','rhino','hippo','gorilla','chimpanzee','monkey','bat','rabbit','squirrel','mouse','rat','cat','dog','pig','cow','sheep','goat'],
  chemistry: ['atom','molecule','element','compound','reaction','bond','ionic','covalent','electron','proton','neutron','nucleus','ion','isotope','periodic table','hydrogen','helium','lithium','carbon','nitrogen','oxygen','fluorine','neon','sodium','magnesium','aluminum','silicon','phosphorus','sulfur','chlorine','argon','potassium','calcium','iron','copper','zinc','silver','gold','platinum','mercury','lead','uranium','plutonium','acid','base','ph','solution','solvent','solute','catalyst','oxidation','reduction','combustion','precipitation','distillation','crystallization','polymer','monomer','organic','inorganic','mole','avogadro'],
  physics: ['force','energy','mass','velocity','acceleration','momentum','gravity','friction','inertia','newton','einstein','quantum','relativity','electromagnetic','wave','particle','photon','boson','fermion','quark','lepton','higgs','string theory','thermodynamics','entropy','heat','temperature','pressure','volume','density','buoyancy','archimedes','optics','light','spectrum','prism','lens','mirror','reflection','refraction','diffraction','interference','polarization','magnetism','magnetic','electric','current','voltage','resistance','ohm','ampere','watt','circuit','capacitor','inductor','transistor','semiconductor','superconductor','nuclear','fission','fusion','radioactive','halflife'],
  math: ['number','integer','fraction','decimal','ratio','proportion','percent','algebra','equation','variable','function','graph','slope','intercept','linear','quadratic','polynomial','exponent','logarithm','factorial','fibonacci','prime','composite','even','odd','geometry','angle','triangle','square','rectangle','circle','sphere','cube','cylinder','cone','pyramid','area','volume','perimeter','circumference','diameter','radius','pi','theorem','proof','axiom','postulate','calculus','derivative','integral','limit','infinity','set','matrix','vector','scalar','tensor','probability','statistics','mean','median','mode','deviation','correlation','regression'],
  technology: ['computer','software','hardware','code','program','algorithm','data','database','server','network','internet','web','browser','email','cloud','ai','machine learning','neural network','deep learning','robot','automation','chip','processor','cpu','gpu','ram','memory','storage','disk','ssd','binary','byte','bit','pixel','resolution','screen','monitor','keyboard','mouse','printer','scanner','router','modem','wifi','bluetooth','usb','hdmi','fiber optic','bandwidth','latency','encryption','cybersecurity','firewall','malware','virus','hack','blockchain','cryptocurrency','bitcoin','ethereum','api','framework','library','frontend','backend','fullstack','devops','agile','scrum','git','github','deploy','container','docker','kubernetes','microservice','rest','graphql','typescript','javascript','python','java','rust','golang'],
  music: ['melody','harmony','rhythm','tempo','beat','note','chord','scale','key','octave','pitch','tone','timbre','dynamics','crescendo','decrescendo','fortissimo','pianissimo','allegro','andante','adagio','presto','soprano','alto','tenor','bass','baritone','orchestra','symphony','concerto','sonata','opera','aria','chorus','verse','bridge','refrain','riff','solo','duet','trio','quartet','ensemble','conductor','composer','musician','singer','vocalist','instrument','piano','guitar','violin','cello','viola','flute','clarinet','oboe','trumpet','trombone','saxophone','drums','percussion','harp','organ','synthesizer','bass guitar','acoustic','electric','amplifier','microphone','speaker','recording','studio','album','track','genre','classical','jazz','blues','rock','pop','hip hop','rap','country','folk','reggae','electronic','techno','soul','funk','gospel','punk','metal','indie'],
  art: ['painting','drawing','sculpture','sketch','portrait','landscape','abstract','impressionism','expressionism','surrealism','cubism','realism','modernism','postmodern','renaissance','baroque','gothic','romantic','classical','contemporary','canvas','brush','palette','pigment','oil','watercolor','acrylic','pastel','charcoal','ink','fresco','mural','mosaic','collage','printmaking','lithography','etching','woodcut','photography','camera','exposure','aperture','shutter','focus','lens','composition','perspective','vanishing point','color','hue','saturation','value','contrast','texture','form','line','shape','space','balance','symmetry','proportion','gallery','museum','exhibition','installation','performance','conceptual','ceramic','pottery','glass','textile','weaving','tapestry','origami','calligraphy'],
  literature: ['novel','story','poem','poetry','prose','fiction','nonfiction','essay','memoir','biography','autobiography','drama','tragedy','comedy','satire','allegory','fable','myth','legend','epic','saga','sonnet','haiku','limerick','ballad','ode','elegy','verse','stanza','rhyme','meter','metaphor','simile','symbol','imagery','irony','paradox','alliteration','onomatopoeia','personification','hyperbole','narrative','plot','character','protagonist','antagonist','setting','theme','conflict','climax','resolution','dialogue','monologue','narrator','author','writer','poet','playwright','publisher','editor','manuscript','chapter','paragraph','sentence','word','language','grammar','syntax','semantics','rhetoric','genre','literary','criticism','canon'],
  history: ['ancient','medieval','renaissance','enlightenment','revolution','industrial','colonial','empire','dynasty','kingdom','republic','democracy','monarchy','aristocracy','feudal','civilization','culture','society','war','battle','conquest','treaty','peace','alliance','invasion','siege','army','navy','soldier','general','emperor','king','queen','pharaoh','caesar','knight','crusade','viking','samurai','spartan','roman','greek','egyptian','persian','ottoman','byzantine','mongol','aztec','maya','inca','mesopotamia','babylon','sumer','silk road','trade route','exploration','discovery','colonization','independence','constitution','declaration','abolition','suffrage','civil rights'],
  food: ['cooking','baking','roasting','grilling','frying','boiling','steaming','sauteing','braising','recipe','ingredient','spice','herb','salt','pepper','sugar','flour','butter','oil','vinegar','sauce','broth','stock','dough','batter','bread','pasta','rice','noodle','grain','cereal','wheat','corn','oat','barley','rye','bean','lentil','pea','nut','almond','walnut','cashew','peanut','fruit','apple','banana','orange','lemon','lime','grape','berry','strawberry','blueberry','raspberry','cherry','peach','plum','mango','pineapple','coconut','melon','watermelon','vegetable','potato','tomato','onion','garlic','carrot','broccoli','spinach','lettuce','cabbage','cucumber','pepper','mushroom','corn','pumpkin','squash','meat','beef','pork','chicken','lamb','turkey','fish','salmon','tuna','shrimp','lobster','crab','cheese','milk','cream','yogurt','egg','chocolate','vanilla','cinnamon','ginger','turmeric','cumin','oregano','basil','thyme','rosemary','mint','tea','coffee','wine','beer','juice','water','fermentation','yeast','sourdough','kimchi','sauerkraut','pickle','preserve','jam','honey'],
  medicine: ['doctor','nurse','surgeon','physician','patient','hospital','clinic','pharmacy','medicine','drug','prescription','diagnosis','symptom','disease','illness','infection','bacteria','virus','cancer','tumor','surgery','operation','anesthesia','vaccine','antibiotic','therapy','treatment','rehabilitation','recovery','blood','transfusion','transplant','organ','heart','brain','lung','liver','kidney','bone','muscle','nerve','artery','vein','capillary','immune','antibody','allergy','inflammation','fever','pain','wound','fracture','sprain','bruise','stethoscope','xray','mri','ct scan','ultrasound','biopsy','lab','test','screenin','anatomy','physiology','pathology','epidemiology','pandemic','epidemic','quarantine','sanitize','sterile','hygiene','nutrition','diet','exercise','mental health','psychology','psychiatry','therapy','counseling'],
  geography: ['continent','country','nation','state','province','city','town','village','capital','border','territory','region','district','hemisphere','equator','tropic','arctic','antarctic','latitude','longitude','meridian','timezone','map','compass','north','south','east','west','island','peninsula','isthmus','archipelago','plateau','plain','valley','basin','mesa','butte','tundra','taiga','savanna','steppe','prairie','desert','oasis','dune','jungle','rainforest','forest','woodland','meadow','moor','heath','fjord','atoll','cape','promontory','summit','peak','ridge','pass','africa','asia','europe','america','australia','oceania','pacific','atlantic','indian','arctic ocean','mediterranean','caribbean','amazon','nile','ganges','mississippi','danube','thames','sahara','gobi','himalayas','alps','andes','rockies'],
  architecture: ['building','house','tower','skyscraper','bridge','arch','dome','column','pillar','beam','wall','floor','ceiling','roof','window','door','staircase','elevator','foundation','facade','balcony','terrace','courtyard','atrium','corridor','hall','lobby','foyer','room','chamber','vault','buttress','gargoyle','spire','minaret','pagoda','temple','church','cathedral','mosque','synagogue','monastery','castle','palace','fort','fortress','citadel','pyramid','amphitheater','colosseum','aqueduct','gothic','romanesque','baroque','neoclassical','art deco','modernist','brutalist','deconstructivist','architect','blueprint','plan','design','construction','concrete','steel','glass','brick','timber','stone','marble'],
  philosophy: ['truth','knowledge','wisdom','reason','logic','ethics','morality','justice','freedom','virtue','beauty','good','evil','existence','consciousness','mind','soul','spirit','god','religion','faith','belief','doubt','skepticism','empiricism','rationalism','idealism','realism','materialism','dualism','monism','nihilism','existentialism','pragmatism','utilitarianism','stoicism','epicureanism','buddhism','taoism','confucianism','hinduism','islam','christianity','judaism','atheism','agnosticism','metaphysics','epistemology','ontology','aesthetics','phenomenology','hermeneutics','dialectic','syllogism','paradox','dilemma','thought','idea','concept','theory','hypothesis','argument','premise','conclusion','deduction','induction','analogy','abstraction'],
  language: ['word','sentence','paragraph','grammar','syntax','semantics','phonetics','phonology','morphology','etymology','lexicon','vocabulary','dictionary','thesaurus','alphabet','letter','vowel','consonant','syllable','accent','dialect','idiom','slang','jargon','colloquial','formal','informal','translation','interpretation','bilingual','multilingual','polyglot','linguist','communication','speech','writing','reading','listening','speaking','sign language','braille','hieroglyph','cuneiform','script','font','typeface','serif','punctuation','comma','period','semicolon','colon','apostrophe','quotation','hyphen','dash','parenthesis','bracket','exclamation','question','noun','verb','adjective','adverb','pronoun','preposition','conjunction','article'],
  psychology: ['mind','brain','consciousness','perception','cognition','memory','learning','intelligence','emotion','feeling','mood','personality','temperament','behavior','habit','motivation','desire','fear','anxiety','depression','stress','trauma','phobia','obsession','compulsion','addiction','disorder','therapy','counseling','psychotherapy','cognitive','behavioral','psychoanalysis','freud','jung','pavlov','skinner','maslow','piaget','ego','id','superego','unconscious','subconscious','dream','sleep','attention','concentration','focus','distraction','bias','heuristic','illusion','hallucination','delusion','empathy','sympathy','compassion','narcissism','introvert','extrovert','ambivert'],
  economics: ['market','trade','commerce','business','industry','economy','capitalism','socialism','communism','supply','demand','price','cost','value','profit','loss','revenue','income','wage','salary','tax','inflation','deflation','recession','depression','growth','gdp','stock','bond','investment','portfolio','dividend','interest','loan','debt','credit','bank','currency','exchange','dollar','euro','pound','yen','yuan','monopoly','oligopoly','competition','regulation','deregulation','tariff','subsidy','import','export','globalization','outsourcing','labor','employment','unemployment','entrepreneur','startup','corporation','conglomerate','merger','acquisition','bankruptcy','audit','accounting','budget','fiscal','monetary','federal reserve','central bank'],
  law: ['law','legal','justice','court','judge','jury','lawyer','attorney','prosecutor','defendant','plaintiff','witness','testimony','evidence','verdict','sentence','appeal','trial','hearing','case','statute','regulation','constitution','amendment','rights','liberty','freedom','equality','contract','agreement','liability','negligence','tort','crime','criminal','civil','felony','misdemeanor','arrest','bail','prison','jail','parole','probation','fine','penalty','punishment','deterrence','rehabilitation','precedent','jurisdiction','legislation','congress','parliament','senate','house','executive','judicial','legislative','supreme court','magistrate','arbitration','mediation','settlement'],
  sports: ['game','match','tournament','championship','league','team','player','athlete','coach','referee','score','goal','point','win','loss','draw','tie','overtime','penalty','foul','offense','defense','strategy','tactic','training','practice','fitness','endurance','strength','speed','agility','flexibility','football','soccer','basketball','baseball','tennis','golf','cricket','rugby','hockey','volleyball','swimming','track','marathon','sprint','relay','javelin','discus','shot put','long jump','high jump','pole vault','gymnastics','wrestling','boxing','martial arts','karate','judo','taekwondo','fencing','archery','shooting','cycling','rowing','sailing','skiing','skating','surfing','climbing','diving','triathlon','decathlon','olympic','medal','trophy','cup','ring','stadium','arena','field','court','pitch','pool','rink','track'],
  textile: ['fabric','cloth','textile','thread','yarn','fiber','silk','cotton','wool','linen','polyester','nylon','rayon','satin','velvet','denim','leather','suede','lace','chiffon','organza','taffeta','tweed','flannel','cashmere','mohair','angora','fleece','felt','burlap','canvas','muslin','gauze','tulle','embroidery','knitting','crocheting','weaving','spinning','dyeing','printing','pattern','plaid','stripe','check','polka dot','floral','paisley','herringbone','houndstooth','argyle','tartan','batik','tie dye','sewing','needle','bobbin','loom','shuttle','thimble','scissors','button','zipper','snap','hook','velcro','hem','seam','stitch','tailor','seamstress','fashion','garment','dress','suit','shirt','pants','skirt','jacket','coat','sweater','scarf','hat','glove','shoe','boot','sandal'],
  material: ['wood','metal','glass','plastic','rubber','ceramic','porcelain','clay','concrete','cement','morite','brick','tile','plaster','stucco','asphalt','tar','resin','epoxy','fiberglass','carbon fiber','kevlar','titanium','aluminum','steel','iron','copper','brass','bronze','tin','lead','zinc','nickel','chromium','cobalt','tungsten','platinum','gold','silver','mercury','paper','cardboard','foam','gel','wax','adhesive','glue','tape','paint','lacquer','varnish','enamel','polish','stain','sealant','insulation','composite','alloy','amalgam','polymer','silicone'],
};

const ROOTS: Record<string, string[]> = {
  'hydro': ['water','liquid','fluid','rain','ocean','sea','river','lake','aqua','moist','wet','damp','humid','irrigation','hydraulic'],
  'geo': ['earth','ground','land','soil','terrain','geography','geology','geothermal','geode'],
  'therm': ['heat','hot','warm','temperature','thermal','geothermal','thermometer','thermostat','endothermic','exothermic'],
  'bio': ['life','living','organism','biology','biodiversity','biome','biochemistry','biotech','biosphere'],
  'photo': ['light','sun','solar','bright','illuminate','photography','photon','photosynthesis','photoelectric'],
  'chrono': ['time','clock','watch','hour','minute','second','temporal','era','epoch','period','age','century','decade','year'],
  'astro': ['star','space','cosmos','celestial','galaxy','universe','astronomy','astronaut','astrophysics'],
  'pyro': ['fire','flame','burn','blaze','inferno','combustion','ignite','kindle','scorch','char','ash','ember','spark'],
  'aero': ['air','wind','fly','flight','aviation','aircraft','airplane','aerodynamic','aeronautics','atmosphere'],
  'crypto': ['hidden','secret','code','cipher','encrypt','decode','mystery','cryptography','blockchain'],
  'electro': ['electric','electricity','current','voltage','circuit','charge','battery','generator','motor','electromagnetic'],
  'neuro': ['brain','nerve','neural','neuron','cognitive','mental','cerebral','cortex','synapse','neuroscience'],
  'cardio': ['heart','cardiac','pulse','beat','blood','cardiovascular','circulation','artery','vein'],
  'micro': ['small','tiny','minute','microscope','microbe','microorganism','microchip','microprocessor'],
  'macro': ['large','big','grand','broad','wide','macroscopic','macroeconomics'],
  'tele': ['distant','far','remote','television','telephone','telescope','telecom','telepathy'],
  'auto': ['self','automatic','automobile','autonomous','autopilot','automate','autograph'],
  'philo': ['love','wisdom','philosophy','philanthropist','philharmonic'],
  'morph': ['form','shape','change','transform','metamorphosis','morphology','polymorph','amorphous'],
  'graph': ['write','draw','record','photograph','telegraph','biography','calligraphy','typography'],
};

function tokenize(word: string): string {
  return word.toLowerCase().trim().replace(/[^a-z\s]/g, '');
}

function getDomains(word: string): Set<string> {
  const w = tokenize(word);
  const found = new Set<string>();
  for (const [domain, words] of Object.entries(DOMAINS)) {
    if (words.some(dw => w.includes(dw) || dw.includes(w) || (w.length > 3 && dw.length > 3 && (w.startsWith(dw.slice(0, 4)) || dw.startsWith(w.slice(0, 4)))))) {
      found.add(domain);
    }
  }
  return found;
}

function getRootScore(a: string, b: string): number {
  const wa = tokenize(a);
  const wb = tokenize(b);
  let best = 0;
  for (const [, related] of Object.entries(ROOTS)) {
    const aMatch = related.some(r => wa.includes(r) || r.includes(wa));
    const bMatch = related.some(r => wb.includes(r) || r.includes(wb));
    if (aMatch && bMatch) best = Math.max(best, 4);
  }
  return best;
}

function morphologicalScore(a: string, b: string): number {
  const wa = tokenize(a);
  const wb = tokenize(b);
  if (wa === wb) return 0;
  if (wa.includes(wb) || wb.includes(wa)) return 2;
  const minLen = Math.min(wa.length, wb.length);
  let shared = 0;
  for (let i = 0; i < minLen; i++) {
    if (wa[i] === wb[i]) shared++;
    else break;
  }
  if (shared >= 4) return 3;
  if (shared >= 3) return 2;
  return 0;
}

export function localJudge(prev: string, next: string): { score: number; explanation: string; valid: boolean } {
  const p = tokenize(prev);
  const n = tokenize(next);

  if (p === n) return { score: 0, explanation: "Can't use the same word!", valid: false };

  const pDomains = getDomains(prev);
  const nDomains = getDomains(next);
  const shared = Array.from(pDomains).filter(d => nDomains.has(d));

  const domainScore = shared.length > 1 ? 6 : shared.length === 1 ? 5 : 0;
  const crossDomain = pDomains.size > 0 && nDomains.size > 0 && shared.length === 0 ? 7 : 0;
  const rootScore = getRootScore(prev, next);
  const morphScore = morphologicalScore(prev, next);

  const best = Math.max(domainScore, crossDomain, rootScore, morphScore);

  if (best === 0) {
    return { score: 0, explanation: `No clear connection between "${prev}" and "${next}".`, valid: false };
  }

  let explanation = '';
  if (domainScore >= best && shared.length > 0) {
    explanation = `Both "${prev}" and "${next}" relate to ${shared.join(' and ')}.`;
  } else if (crossDomain >= best) {
    explanation = `"${next}" connects to "${prev}" across knowledge domains.`;
  } else if (rootScore >= best) {
    explanation = `"${prev}" and "${next}" share a semantic root.`;
  } else {
    explanation = `"${prev}" and "${next}" are morphologically related.`;
  }

  return { score: best, explanation, valid: true };
}
