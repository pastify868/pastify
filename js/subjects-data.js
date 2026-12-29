/* Geography, Polity and Economics content, subject list, facts and subject links. */
window.CONFIG.instagram = "https://www.instagram.com/pastify.x_/";   // https://www.instagram.com/yourpage
window.CONFIG.helpEmail = "devjeetchaubey@gmail.com";   // doubts are sent here
window.CONFIG.firebase = { apiKey: "AIzaSyCFVfz5R2xIEyywkuSVNWUGI8mP-AZpQFM", projectId: "pastify-68f72" };  // leaderboard

DATA.subjects = [
 {id:"history",   name:"History",   icon:"🏛️", cats:["ancient","medieval","modern","world","civ"]},
 {id:"geography", name:"Geography", icon:"🌏", cats:["geo"]},
 {id:"polity",    name:"Polity",    icon:"⚖️", cats:["polity"]},
 {id:"economics", name:"Economics", icon:"📈", cats:["eco"]}
];
DATA.cats.push({id:"geo",name:"Geography",icon:"🌏"},{id:"polity",name:"Polity",icon:"⚖️"},{id:"eco",name:"Economics",icon:"📈"});

(()=>{const T=(id,cat,icon,title,period,summary,body,place)=>DATA.topics.push({id,cat,icon,title,period,summary,body,place});
T("himalaya","geo","🏔️","The Himalayas","Physical geography","Young fold mountains in the north.",["The Himalayas formed as the Indian plate pushed into the Eurasian plate, and they are still rising.","They have three broad ranges: the Greater Himalaya, the Lesser Himalaya and the Shiwaliks. They block cold winds and help shape the monsoon."],"kanchenjunga");
T("rivers","geo","🏞️","Rivers of India","Drainage","Himalayan and peninsular rivers.",["Himalayan rivers such as the Ganga, Indus and Brahmaputra are fed by both snow and rain.","Peninsular rivers such as the Godavari, Krishna and Kaveri depend mainly on rain. The Narmada and Tapi flow west into the Arabian Sea."],"gangotri");
T("monsoon","geo","🌧️","The Indian Monsoon","Climate","Seasonal winds that bring most of India's rain.",["The south-west monsoon usually reaches Kerala around the start of June and brings most of India's annual rainfall.","It has two branches, over the Arabian Sea and the Bay of Bengal. The retreating monsoon brings much of Tamil Nadu's rain."]);
T("fundrights","polity","🗽","Fundamental Rights","Part III","Rights protected by the Constitution.",["They include equality, freedom, protection against exploitation, freedom of religion, cultural and educational rights, and constitutional remedies.","Article 32 lets a person approach the Supreme Court. The right to property stopped being a fundamental right in 1978."]);
T("parliament","polity","🏛️","Parliament of India","Union legislature","President, Lok Sabha and Rajya Sabha.",["Parliament consists of the President and two Houses. The Lok Sabha is directly elected for a term of up to five years.","The Rajya Sabha is a permanent House; one third of its members retire every two years."],"delhi");
T("panchayat","polity","🏘️","Panchayati Raj","73rd Amendment, 1992","Local self-government in villages.",["The 73rd Amendment gave constitutional status to Panchayats, usually at village, block and district levels.","It provides for regular elections and reserves at least one third of seats for women."]);
T("gdp","eco","📊","What is GDP?","Basic concept","Measuring the size of an economy.",["Gross Domestic Product is the value of final goods and services produced within a country in a period.","Real GDP removes the effect of price changes, so it shows growth in output better than nominal GDP."]);
T("rbi","eco","🏦","Reserve Bank of India","Since 1935","India's central bank.",["The RBI began work on 1 April 1935 and was nationalised in 1949.","It issues currency notes, manages monetary policy and regulates banks. The repo rate is a key policy rate."]);
T("reforms1991","eco","🔓","Economic Reforms of 1991","Liberalisation","A turning point for India's economy.",["Facing a balance of payments crisis, India reduced industrial licensing and trade barriers.","The reforms are summed up as liberalisation, privatisation and globalisation."]);
})();

DATA.places.push(["kanchenjunga","Kanchenjunga",27.70,88.15,"geo","India's highest peak on the usual official count."],["gangotri","Gangotri",30.99,78.94,"geo","Source region of the Bhagirathi."],["thar","Thar Desert",27.0,71.0,"geo","Large arid region in the north-west."],["sundarbans","Sundarbans",21.95,89.18,"geo","Great mangrove delta."],["chilika","Chilika Lake",19.72,85.32,"geo","A large coastal lagoon in Odisha."],["anamudi","Anamudi",10.17,77.06,"geo","Highest peak of the Western Ghats."]);

DATA.quiz.push(
["geo","Which is the longest peninsular river in India?",["Krishna","Godavari","Kaveri","Narmada"],1,"The Godavari is the longest."],
["geo","Which of these rivers flows into the Arabian Sea?",["Narmada","Godavari","Krishna","Kaveri"],0,"The Narmada flows west."],
["geo","The south-west monsoon usually first reaches which state on the mainland?",["Gujarat","West Bengal","Kerala","Punjab"],2,"It reaches Kerala around 1 June."],
["geo","The highest peak of the Western Ghats is:",["Doddabetta","Anamudi","Guru Shikhar","Mahendragiri"],1,"Anamudi, in Kerala."],
["geo","Which line passes through the middle of India?",["Equator","Tropic of Capricorn","Tropic of Cancer","Arctic Circle"],2,"The Tropic of Cancer."],
["polity","Which Article gives the right to constitutional remedies?",["Article 14","Article 19","Article 21","Article 32"],3,"Article 32."],
["polity","The Rajya Sabha is:",["Dissolved every 5 years","A permanent House","Directly elected","Headed by the Prime Minister"],1,"One third of members retire every two years."],
["polity","Which amendment gave constitutional status to Panchayats?",["42nd","44th","73rd","86th"],2,"The 73rd Amendment."],
["polity","The minimum voting age in India is:",["16","18","21","25"],1,"18, since the 61st Amendment."],
["polity","Who appoints the Prime Minister?",["Chief Justice","Speaker","President","Vice-President"],2,"The President appoints the Prime Minister."],
["eco","When did the Reserve Bank of India begin work?",["1935","1947","1950","1969"],0,"1 April 1935."],
["eco","What does GDP stand for?",["General Domestic Price","Gross Domestic Product","Gross Development Plan","Global Demand Product"],1,"Gross Domestic Product."],
["eco","A general and sustained rise in prices is called:",["Deflation","Recession","Inflation","Devaluation"],2,"Inflation."],
["eco","Which year is known for major economic reforms in India?",["1969","1980","1991","2000"],2,"1991."],
["eco","The rate at which RBI lends to banks against securities is the:",["Repo rate","Tax rate","Exchange rate","Birth rate"],0,"Repo rate."]
);

DATA.facts = {
 history:["The word 'history' comes from a Greek word meaning inquiry.","The Indus cities had covered drains thousands of years ago.","Ashoka's edicts are among the oldest deciphered writings from India."],
 geography:["India's mainland coastline is washed by the Arabian Sea, the Bay of Bengal and the Indian Ocean.","The Himalayas are still rising.","Chilika is a lagoon on the Odisha coast."],
 polity:["The Constitution of India was handwritten in its original copies.","26 November is observed as Constitution Day.","The President is part of Parliament."],
 economics:["The rupee sign ₹ was adopted in 2010.","The RBI's financial year and the government's are not defined by the calendar year; the government's starts on 1 April.","GDP counts only final goods, to avoid counting things twice."]
};
DATA.links = [
 ["history","geography","The Indus and other rivers shaped where early cities grew.","indus"],
 ["history","polity","The freedom movement led to the Constituent Assembly and the Constitution.","constitution"],
 ["history","economics","Company rule changed India's trade and revenue, beginning with Bengal.","plassey"],
 ["geography","economics","The monsoon affects farm output, rural incomes and food prices.","monsoon"],
 ["polity","economics","Parliament approves the Budget: law and money meet.","parliament"]
];
