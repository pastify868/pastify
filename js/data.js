/* PASTIFY content. Edit this file to add articles, quiz questions, events and map places. */
window.DATA = {};

/* Channel settings shared by everyone who uses the app.
   videos: [{id:"11-character YouTube ID", title:"...", cat:"ancient"}] */
window.CONFIG = { channelUrl: "https://www.youtube.com/channel/UCz-v76_bT_ZTYa0kwa90LAQ", youtubeApiKey: "", videos: [] };

DATA.cats = [
  {id:"ancient",  name:"Ancient India",        icon:"🏺"},
  {id:"medieval", name:"Medieval India",       icon:"🏰"},
  {id:"modern",   name:"Modern India",         icon:"🇮🇳"},
  {id:"world",    name:"World History",        icon:"🌍"},
  {id:"civ",      name:"Ancient Civilizations",icon:"🏛️"}
];

const T=(id,cat,icon,title,period,summary,body,place)=>({id,cat,icon,title,period,summary,body,place});
DATA.topics = [
T("maurya","ancient","🦁","Maurya Empire","c. 322–185 BCE","The rise of a major empire in ancient India.",["Chandragupta Maurya founded the empire around 322 BCE after overthrowing the Nanda dynasty. Kautilya (Chanakya) is traditionally described as his adviser and is associated with the Arthashastra.","Under Ashoka the empire covered most of the subcontinent. After the bloody Kalinga war around 261 BCE, Ashoka turned towards Buddhism and had edicts on dhamma carved on rocks and pillars.","The Lion Capital of Ashoka at Sarnath is today the State Emblem of India."],"pataliputra"),
T("vedic","ancient","🔥","The Vedic Age","c. 1500–500 BCE","Early Sanskrit texts and the growth of kingdoms.",["The Vedic period is known mainly from the Vedas. The Rigveda, the oldest, describes a largely pastoral society in the north-western part of the subcontinent.","In the later Vedic period settlement shifted towards the Ganga plain, farming expanded and larger territorial kingdoms developed."],"hastinapur"),
T("buddha","ancient","🪷","Buddha and Mahavira","c. 6th–5th century BCE","Two teachers who reshaped Indian thought.",["Siddhartha Gautama, the Buddha, attained enlightenment at Bodh Gaya and gave his first sermon at Sarnath. He taught the Four Noble Truths and the Eightfold Path.","Mahavira, the 24th Tirthankara of Jainism, emphasised non-violence, truth and non-attachment. Scholars differ on the exact dates of both teachers."],"bodhgaya"),
T("gupta","ancient","🪙","Gupta Empire","c. 320–550 CE","A celebrated age of learning and art.",["The Guptas rose in the Ganga valley. Samudragupta expanded the realm, and Chandragupta II extended it to the western coast.","Aryabhata wrote on mathematics and astronomy, Kalidasa is usually placed in this era, and the place-value decimal system developed in India during this broad period."],"pataliputra"),
T("sultanate","medieval","🕌","Delhi Sultanate","1206–1526","Five dynasties that ruled from Delhi.",["The Sultanate began under Qutb-ud-din Aibak. Its dynasties were the Mamluk, Khalji, Tughlaq, Sayyid and Lodi.","Alauddin Khalji introduced market price controls. The Qutub Minar was begun by Aibak and completed under Iltutmish."],"delhi"),
T("chola","medieval","⛵","The Chola Empire","c. 850–1279","A southern power with a strong navy.",["The imperial Cholas ruled from Thanjavur. Rajaraja I built the Brihadisvara Temple, completed around 1010.","Rajendra I led campaigns to the Ganga and a naval expedition against Srivijaya in Southeast Asia. Chola bronzes are famous."],"thanjavur"),
T("vijayanagara","medieval","🛕","Vijayanagara Empire","1336–1646","The great southern kingdom of Hampi.",["Founded by Harihara and Bukka, Vijayanagara grew into a rich centre of trade and temple building.","It reached a high point under Krishnadevaraya (1509–1529). After the battle of Talikota in 1565 the capital was sacked."],"hampi"),
T("mughal","medieval","👑","Mughal Empire","1526–1857","From Panipat to the revolt of 1857.",["Babur founded the empire after winning the First Battle of Panipat in 1526. Akbar consolidated it with a ranked service system (mansabdari) and alliances with Rajput houses.","Shah Jahan commissioned the Taj Mahal. The empire was at its largest under Aurangzeb and weakened after his death in 1707."],"agra"),
T("maratha","medieval","🚩","The Marathas","1674–1818","Shivaji and the rise of Maratha power.",["Shivaji was crowned Chhatrapati at Raigad in 1674. He built a disciplined army, hill forts and a navy.","In the 18th century the Peshwas led an expanding confederacy. The Third Battle of Panipat (1761) was a severe setback, and British victory came in 1818."],"raigad"),
T("plassey","modern","⚔️","Battle of Plassey","23 June 1757","A turning point for Bengal and the East India Company.",["Robert Clive's East India Company force defeated Siraj-ud-Daulah, the Nawab of Bengal, near the Bhagirathi river.","Mir Jafar, the Nawab's commander, had secretly agreed to support the British. The victory gave the Company enormous political and financial power in Bengal."],"plassey"),
T("revolt1857","modern","🔥","Revolt of 1857","1857–1858","A vast uprising against Company rule.",["Sepoys at Meerut rose on 10 May 1857 and marched to Delhi, where they proclaimed Bahadur Shah II their leader.","Rani Lakshmibai, Tatya Tope, Begum Hazrat Mahal and Kunwar Singh were among the leaders. After the revolt was suppressed, the Crown took over from the Company in 1858."],"meerut"),
T("freedom","modern","🕊️","The Freedom Movement","1885–1947","From the founding of Congress to independence.",["The Indian National Congress first met in Bombay on 28 December 1885.","Gandhi led mass movements including Non-Cooperation (1920), the Salt March (1930) and Quit India (1942). Many others, including revolutionaries and Subhas Chandra Bose's INA, also challenged British rule.","India became independent on 15 August 1947, accompanied by Partition."],"dandi"),
T("constitution","modern","📜","Making of the Constitution","1946–1950","How India wrote its founding law.",["The Constituent Assembly first met on 9 December 1946. B. R. Ambedkar chaired the Drafting Committee.","The Constitution was adopted on 26 November 1949 and came into force on 26 January 1950."],"delhi"),
T("french","world","🗼","French Revolution","1789–1799","Liberty, equality and upheaval in France.",["Financial crisis and social inequality led to the Estates-General of 1789. The Bastille was stormed on 14 July.","The monarchy was abolished in 1792, followed by the Terror. Napoleon took power in 1799."],"paris"),
T("industrial","world","⚙️","Industrial Revolution","c. 1760–1840","Machines, factories and a changing world.",["Beginning in Britain, mechanised textile production, steam power and iron transformed how goods were made.","It brought railways and fast-growing cities, along with harsh working conditions and new demands for reform."],"london"),
T("ww1","world","🎖️","First World War","1914–1918","A conflict that redrew the map.",["The assassination of Archduke Franz Ferdinand in June 1914 triggered war between rival alliances.","Well over a million Indian soldiers served. Fighting ended with the armistice of 11 November 1918."],"sarajevo"),
T("ww2","world","🌐","Second World War","1939–1945","The deadliest war in history.",["Germany invaded Poland on 1 September 1939. The war spread across Europe, Africa, Asia and the Pacific.","It included the Holocaust and the atomic bombings of Hiroshima and Nagasaki. Japan's formal surrender was signed on 2 September 1945, and the United Nations was founded the same year."],"hiroshima"),
T("indus","civ","🏺","Indus Valley Civilization","c. 2600–1900 BCE (mature phase)","Ancient cities, town planning and trade in South Asia.",["Harappa, Mohenjo-daro, Dholavira and Lothal had planned streets, standard bricks and remarkable drainage.","People traded with Mesopotamia and carved seals with a script that has not yet been deciphered."],"mohenjodaro"),
T("egypt","civ","🔺","Ancient Egypt","c. 3100–30 BCE","The Nile, pyramids, pharaohs and daily life.",["Egypt was unified around 3100 BCE. The Nile's annual flood supported farming and settlement.","The Great Pyramid of Giza was built for Khufu in the 26th century BCE. Egyptians wrote in hieroglyphs and developed mummification."],"giza"),
T("mesopotamia","civ","🧱","Mesopotamia","c. 3500–539 BCE","Some of the world's earliest cities and writing systems.",["The land between the Tigris and Euphrates saw Sumerian cities such as Uruk and Ur.","Cuneiform writing and the wheel appear here, and Babylon's king Hammurabi issued a famous law code around 1750 BCE."],"ur"),
T("greece","civ","🏛️","Ancient Greece","c. 800–146 BCE","City-states, democracy and philosophy.",["Athens developed an early form of democracy, while Sparta was known for its military society.","Socrates, Plato and Aristotle shaped philosophy. Alexander of Macedon carried Greek culture as far as north-western India."],"athens"),
T("rome","civ","🦅","Ancient Rome","753 BCE (traditional) – 476 CE","From city to republic to empire.",["Rome grew from a city into a republic and, from 27 BCE under Augustus, an empire around the Mediterranean.","Roman law, roads and engineering had lasting influence. The Western Empire ended in 476 CE; the Eastern continued until 1453."],"rome"),
T("china","civ","🐉","Ancient China","c. 1600 BCE – 220 CE","Dynasties, inventions and the Great Wall.",["The Shang left the earliest substantial Chinese writing, on oracle bones.","Qin Shi Huang unified China in 221 BCE. The Han dynasty that followed saw the growth of Silk Road trade and improvements in papermaking."],"xian")
];

/* Timeline: [year (negative = BCE), display date, title, description, region, MM-DD or ""] */
DATA.events = [
[-3100,"c. 3100 BCE","Unification of Egypt","Upper and Lower Egypt come under one ruler.","World",""],
[-2600,"c. 2600 BCE","Indus cities flourish","Mature Harappan urban phase begins.","India",""],
[-1750,"c. 1750 BCE","Code of Hammurabi","A Babylonian king issues his law code.","World",""],
[-1500,"c. 1500 BCE","Early Vedic period","Composition of the Rigveda is usually dated from around this time.","India",""],
[-776,"776 BCE","First recorded Olympics","Traditional date of the first Olympic Games.","World",""],
[-326,"326 BCE","Battle of the Hydaspes","Alexander fights King Porus on the Jhelum.","India",""],
[-322,"c. 322 BCE","Maurya Empire founded","Chandragupta Maurya takes power.","India",""],
[-261,"c. 261 BCE","Kalinga War","The war that changed Ashoka.","India",""],
[-221,"221 BCE","China unified","Qin Shi Huang becomes the first emperor.","World",""],
[-44,"15 March 44 BCE","Julius Caesar assassinated","A crisis that helped end the Roman Republic.","World","03-15"],
[320,"c. 320 CE","Gupta era begins","Chandragupta I builds Gupta power.","India",""],
[476,"476 CE","Fall of Western Rome","The last western emperor is deposed.","World",""],
[1192,"1192","Second Battle of Tarain","Muhammad of Ghor defeats Prithviraj Chauhan.","India",""],
[1206,"1206","Delhi Sultanate begins","Qutb-ud-din Aibak rules from northern India.","India",""],
[1336,"1336","Vijayanagara founded","Harihara and Bukka establish the kingdom.","India",""],
[1453,"29 May 1453","Fall of Constantinople","The Ottomans take the Byzantine capital.","World","05-29"],
[1492,"12 October 1492","Columbus reaches the Americas","Lasting contact between the hemispheres begins.","World","10-12"],
[1498,"20 May 1498","Vasco da Gama reaches Calicut","A sea route links Europe and India.","India","05-20"],
[1526,"21 April 1526","First Battle of Panipat","Babur defeats Ibrahim Lodi.","India","04-21"],
[1556,"5 November 1556","Second Battle of Panipat","Akbar's forces defeat Hemu.","India","11-05"],
[1565,"1565","Battle of Talikota","Deccan sultanates defeat Vijayanagara.","India",""],
[1576,"June 1576","Battle of Haldighati","Maharana Pratap faces a Mughal army under Man Singh.","India",""],
[1674,"6 June 1674","Shivaji's coronation","Shivaji becomes Chhatrapati at Raigad.","India","06-06"],
[1757,"23 June 1757","Battle of Plassey","The East India Company gains control in Bengal.","India","06-23"],
[1761,"14 January 1761","Third Battle of Panipat","Ahmad Shah Abdali defeats the Marathas.","India","01-14"],
[1764,"October 1764","Battle of Buxar","Company victory over an alliance of three rulers.","India",""],
[1776,"4 July 1776","US Declaration of Independence","Adopted by the Continental Congress.","World","07-04"],
[1789,"14 July 1789","Storming of the Bastille","A symbol of the French Revolution.","World","07-14"],
[1857,"10 May 1857","Revolt of 1857 begins","Sepoys rise at Meerut.","India","05-10"],
[1869,"2 October 1869","Birth of Mahatma Gandhi","Born at Porbandar.","India","10-02"],
[1885,"28 December 1885","Indian National Congress founded","Its first session opens in Bombay.","India","12-28"],
[1903,"17 December 1903","First powered flight","The Wright brothers fly at Kitty Hawk.","World","12-17"],
[1905,"16 October 1905","Partition of Bengal","It sparks the Swadeshi movement.","India","10-16"],
[1911,"27 December 1911","Jana Gana Mana first sung","Sung at the Calcutta session of Congress.","India","12-27"],
[1914,"28 July 1914","First World War begins","Austria-Hungary declares war on Serbia.","World","07-28"],
[1919,"13 April 1919","Jallianwala Bagh massacre","Troops fire on a gathering in Amritsar.","India","04-13"],
[1930,"12 March 1930","Salt March begins","Gandhi sets out from Sabarmati to Dandi.","India","03-12"],
[1939,"1 September 1939","Second World War begins","Germany invades Poland.","World","09-01"],
[1942,"8 August 1942","Quit India resolution","Congress demands an end to British rule.","India","08-08"],
[1945,"24 October 1945","United Nations established","The UN Charter comes into force.","World","10-24"],
[1947,"15 August 1947","India's independence","India becomes free, accompanied by Partition.","India","08-15"],
[1948,"30 January 1948","Gandhi assassinated","Observed as Martyrs' Day.","India","01-30"],
[1949,"26 November 1949","Constitution adopted","Now marked as Constitution Day.","India","11-26"],
[1950,"26 January 1950","India becomes a republic","The Constitution takes effect.","India","01-26"],
[1969,"20 July 1969","Humans land on the Moon","Apollo 11; 21 July in India.","World","07-20"],
[1971,"16 December 1971","Bangladesh liberation","Pakistani forces surrender at Dhaka.","India","12-16"],
[1989,"9 November 1989","Fall of the Berlin Wall","A turning point near the end of the Cold War.","World","11-09"],
[1991,"26 December 1991","Soviet Union dissolved","The USSR formally ceases to exist.","World","12-26"]
];

/* Map places: [id, name, lat, lon, type(site|battle|capital), description] */
DATA.places = [
["mohenjodaro","Mohenjo-daro",27.33,68.14,"site","Great city of the Indus civilization."],
["harappa","Harappa",30.63,72.87,"site","The first excavated Indus city."],
["dholavira","Dholavira",23.89,70.21,"site","Indus city known for water management."],
["lothal","Lothal",22.52,72.25,"site","Indus trading settlement with a dock-like basin."],
["hastinapur","Hastinapur",29.16,78.02,"site","Ancient site on the Ganga plain."],
["bodhgaya","Bodh Gaya",24.70,84.99,"site","Where the Buddha attained enlightenment."],
["sarnath","Sarnath",25.38,83.02,"site","Site of the Buddha's first sermon."],
["pataliputra","Pataliputra",25.61,85.14,"capital","Mauryan and Gupta capital (Patna)."],
["delhi","Delhi",28.61,77.21,"capital","Seat of many dynasties."],
["agra","Agra",27.18,78.01,"capital","Mughal capital, home of the Taj Mahal."],
["thanjavur","Thanjavur",10.79,79.14,"capital","Chola capital."],
["hampi","Hampi",15.34,76.46,"capital","Vijayanagara capital."],
["raigad","Raigad",18.23,73.44,"capital","Shivaji's fort capital."],
["dandi","Dandi",20.89,72.80,"site","End of the 1930 Salt March."],
["meerut","Meerut",28.98,77.71,"site","The 1857 revolt began here."],
["plassey","Plassey (1757)",23.80,88.25,"battle","Company forces defeat Siraj-ud-Daulah."],
["panipat","Panipat (1526, 1556, 1761)",29.39,76.97,"battle","Three decisive battles."],
["haldighati","Haldighati (1576)",24.89,73.70,"battle","Maharana Pratap against the Mughal army."],
["kalinga","Kalinga (c. 261 BCE)",20.19,85.84,"battle","Ashoka's war; marked near Dhauli."],
["buxar","Buxar (1764)",25.56,83.98,"battle","A major Company victory."],
["talikota","Talikota (1565)",16.47,76.31,"battle","Defeat of Vijayanagara."],
["giza","Giza",29.98,31.13,"site","Pyramids of Egypt."],
["ur","Ur",30.96,46.10,"site","Sumerian city of Mesopotamia."],
["babylon","Babylon",32.54,44.42,"capital","City of Hammurabi."],
["athens","Athens",37.98,23.73,"capital","City-state of early democracy."],
["rome","Rome",41.90,12.50,"capital","Heart of the Roman world."],
["xian","Xi'an (Chang'an)",34.34,108.94,"capital","Ancient Chinese capital."],
["marathon","Marathon (490 BCE)",38.15,23.96,"battle","Athenians defeat a Persian force."],
["hastings","Hastings (1066)",50.91,0.49,"battle","Norman conquest of England."],
["waterloo","Waterloo (1815)",50.68,4.41,"battle","Napoleon's final defeat."],
["paris","Paris",48.86,2.35,"capital","Centre of the French Revolution."],
["london","London",51.51,-0.13,"capital","Capital of industrialising Britain."],
["sarajevo","Sarajevo (1914)",43.86,18.41,"site","Where Franz Ferdinand was assassinated."],
["hiroshima","Hiroshima (1945)",34.39,132.46,"site","First city struck by an atomic bomb."],
["machu","Machu Picchu",-13.16,-72.55,"site","15th-century Inca estate."]
];

/* Very approximate extents, for learning only: [id,name,colour,[[lon,lat],...]] */
DATA.empires = [
["maurya","Maurya (c. 250 BCE)","#e8772e",[[62,34],[70,36],[78,33],[88,27],[92,24],[86,20],[80,14],[77,12],[74,15],[72,21],[68,24],[62,26]]],
["gupta","Gupta (c. 400 CE)","#8a4fd3",[[70,23],[73,30],[78,30],[88,27],[91,23],[87,21],[80,20],[73,20]]],
["mughal","Mughal (c. 1700)","#1f9d63",[[66,34],[71,36],[78,33],[88,27],[92,23],[87,21],[80,15],[78,11],[75,14],[73,20],[68,24],[66,29]]],
["roman","Roman (117 CE)","#c23b4b",[[-9,37],[-9,43],[-2,44],[-4,48],[2,51],[-5,54],[-1,55],[4,52],[9,49],[18,47],[29,45],[41,42],[46,31],[39,32],[34,28],[31,22],[25,31],[10,34],[-6,34]]],
["egypt","Egypt (New Kingdom)","#c9a100",[[29,31],[33,31],[36,34],[35,30],[34,25],[34,19],[30,19],[31,24]]]
];
