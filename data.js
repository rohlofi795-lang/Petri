// Add topics or questions here. Notes: "Branch: point; point". Question: "question|correct|wrong|wrong|wrong"
// Embed a video: VIDEOS["Topic title"]="YouTubeVideoID"
const VIDEOS={};
const TOPICS=[];
function T(s,t,n,q){TOPICS.push({s,t,n:n.trim().split('\n'),q:q.trim().split('\n')})}
T('History','Indus Valley Civilisation',`
Basics: Bronze Age urban culture; Harappa excavated 1921
Sites: Mohenjodaro (Great Bath); Lothal (dockyard); Kalibangan (ploughed field)
Finds: Pashupati seal; bronze dancing girl
Recent: Dholavira became a World Heritage Site in 2021`,`
Who led the Harappa excavation of 1921?|Daya Ram Sahni|R. D. Banerji|John Marshall|B. B. Lal
Which site is known for a dockyard?|Lothal|Banawali|Ropar|Harappa
Evidence of a ploughed field comes from|Kalibangan|Lothal|Chanhudaro|Surkotada
The Great Bath is at|Mohenjodaro|Dholavira|Harappa|Rakhigarhi`)
T('History','Buddhism and Jainism',`
Buddha: born at Lumbini; enlightenment at Bodh Gaya; first sermon at Sarnath; died at Kushinagar
Mahavira: 24th Tirthankara; born at Kundagrama; died at Pavapuri
Councils: Rajgriha; Vaishali; Pataliputra; Kashmir
Texts: Tripitaka in Pali; Jain Agamas`,`
Where did Buddha give his first sermon?|Sarnath|Bodh Gaya|Lumbini|Rajgir
The first Jain Tirthankara was|Rishabhadeva|Parshvanatha|Mahavira|Neminatha
The Third Buddhist Council was held at|Pataliputra|Vaishali|Rajgriha|Kashmir
Early Buddhist texts are mainly in|Pali|Sanskrit|Tamil|Ardhamagadhi`)
T('History','Mauryas and Guptas',`
Mauryas: Chandragupta founded the line; Ashoka fought Kalinga; Brihadratha was last
Sources: Arthashastra; Indica; Ashokan edicts
Guptas: Samudragupta's conquests; Chandragupta II's Navratnas; Nalanda under Kumaragupta
Travellers: Megasthenes (Maurya); Fa-Hien (Gupta)`,`
Who deciphered Ashoka's Brahmi script in 1837?|James Prinsep|William Jones|Cunningham|Max Muller
The Prayag Prashasti praises|Samudragupta|Ashoka|Skandagupta|Harsha
Fa-Hien visited India under|Chandragupta II|Ashoka|Kanishka|Harsha
Indica was written by|Megasthenes|Kautilya|Fa-Hien|Al-Biruni`)
T('History','Delhi Sultanate and Mughals',`
Sultanate: Slave; Khilji; Tughlaq; Sayyid; Lodi
Turning points: First Panipat 1526; Second Panipat 1556; Haldighati 1576
Mughals: Babur; Humayun; Akbar; Jahangir; Shah Jahan; Aurangzeb
Reforms: Alauddin's market control; Akbar's mansabdari`,`
The first woman ruler of the Delhi Sultanate was|Razia Sultan|Nur Jahan|Chand Bibi|Mumtaz Mahal
Market control was introduced by|Alauddin Khilji|Balban|Iltutmish|Firoz Tughlaq
The First Battle of Panipat was fought in|1526|1556|1761|1527
Who built the Buland Darwaza?|Akbar|Shah Jahan|Babur|Sher Shah`)
T('History','Freedom struggle',`
Early: 1857 revolt; Congress formed 1885; Bengal partition 1905
Gandhian: Champaran 1917; Non-Cooperation 1920; Dandi March 1930; Quit India 1942
Pacts: Lucknow 1916; Gandhi-Irwin 1931; Poona 1932
End: Cabinet Mission 1946; Independence 1947`,`
The first session of Congress was held in|Bombay|Calcutta|Madras|Lahore
Gandhi's first satyagraha in India was at|Champaran|Kheda|Ahmedabad|Bardoli
Purna Swaraj was declared at which session?|Lahore 1929|Surat 1907|Karachi 1931|Nagpur 1920
The Chauri Chaura incident took place in|1922|1919|1930|1942`)
T('Geography','Solar system and Earth',`
Planets: eight; Jupiter largest; Mercury smallest; Venus hottest
Motions: rotation gives day and night; revolution with tilt gives seasons
Lines: Equator; Tropics; Prime Meridian
Layers: crust; mantle; core`,`
Which is the hottest planet?|Venus|Mercury|Mars|Jupiter
Sunlight reaches Earth in about|8 minutes 20 seconds|1.3 seconds|24 minutes|3 minutes
A solar eclipse happens on|New moon|Full moon|Half moon|Any day
The epicentre of an earthquake lies|On the surface above the focus|In the core|In the mantle|At the focus`)
T('Geography','India: location and relief',`
Size: 3.28 million sq km; seventh largest
Time: standard meridian 82°30' E
Relief: Himalayas; Northern Plains; Peninsular Plateau; Thar; coasts; islands
Peaks: Anamudi in the south; Guru Shikhar in the Aravallis`,`
India's largest state by area is|Rajasthan|Madhya Pradesh|Maharashtra|Uttar Pradesh
The highest peak of South India is|Anamudi|Doddabetta|Mahendragiri|Guru Shikhar
India's longest land border is with|Bangladesh|China|Pakistan|Nepal
The 10 Degree Channel separates|Andaman from Nicobar|Minicoy from Maldives|India from Sri Lanka|Andaman from Myanmar`)
T('Geography','Rivers and dams',`
Himalayan: Indus; Ganga; Brahmaputra; perennial
Peninsular: Godavari longest; Narmada and Tapi flow west
Projects: Tehri (Bhagirathi); Hirakud (Mahanadi); Sardar Sarovar (Narmada)
Confluence: Devprayag joins Bhagirathi and Alaknanda`,`
The longest peninsular river is|Godavari|Krishna|Kaveri|Narmada
Hirakud Dam is on the|Mahanadi|Damodar|Krishna|Tapi
The Ganga takes its name after the confluence at|Devprayag|Rudraprayag|Karnaprayag|Prayagraj
Which river flows through a rift valley to the west?|Narmada|Mahanadi|Godavari|Kaveri`)
T('Geography','Climate, soil and crops',`
Monsoon: south-west June to September; north-east in Tamil Nadu
Soils: alluvial; black; red; laterite; desert
Seasons of crops: kharif; rabi; zaid
Revolutions: Green (grain); White (milk)`,`
Which soil suits cotton best?|Black|Alluvial|Laterite|Desert
Wheat is mainly a|Rabi crop|Kharif crop|Zaid crop|Plantation crop
The hot dry summer wind of north India is|Loo|Mistral|Chinook|Bora
M. S. Swaminathan is linked with India's|Green Revolution|White Revolution|Blue Revolution|Yellow Revolution`)
T('Geography','Environment and census',`
Laws: Wildlife Protection Act 1972; Project Tiger 1973
Areas: Jim Corbett first national park; Hemis largest
Treaties: Ramsar; Montreal; Kyoto; Paris
Census 2011: literacy about 74%; sex ratio 943`,`
India's first national park is|Jim Corbett|Kaziranga|Hemis|Gir
The Montreal Protocol protects the|Ozone layer|Wetlands|Forests|Oceans
As per Census 2011, the most literate state is|Kerala|Mizoram|Goa|Tripura
Keibul Lamjao floating park is in|Manipur|Assam|Meghalaya|Tripura`)
T('Polity','Making of the Constitution',`
Acts: Regulating 1773; 1909 separate electorates; 1935 federal scheme
Assembly: first met 9 December 1946; Rajendra Prasad chaired
Drafting: B. R. Ambedkar headed the committee
Dates: adopted 26 November 1949; in force 26 January 1950`,`
Who chaired the Drafting Committee?|B. R. Ambedkar|Rajendra Prasad|B. N. Rau|Nehru
The temporary chairman of the Constituent Assembly was|Sachchidananda Sinha|Rajendra Prasad|H. C. Mookerjee|Patel
Directive Principles were borrowed from|Ireland|USA|Canada|Japan
The Objective Resolution was moved by|Nehru|Ambedkar|Patel|K. M. Munshi`)
T('Polity','Rights, DPSP and duties',`
Rights: Part III; Articles 12 to 35; Article 32 remedies
DPSP: Part IV; not enforceable in court
Duties: Article 51A; eleven duties; added 1976
Writs: habeas corpus; mandamus; prohibition; certiorari; quo warranto`,`
Untouchability is abolished by Article|17|14|18|23
Ambedkar called which Article the heart and soul?|32|19|21|14
The Right to Property is now under Article|300A|31|19|39
The 86th Amendment added which Article?|21A|51B|39A|48A`)
T('Polity','President and Parliament',`
President: Article 52; five-year term; impeachment under 61
Parliament: President; Lok Sabha; Rajya Sabha
Bills: money bill Article 110; joint sitting Article 108
Finance: budget Article 112; appropriation Article 114`,`
The ex officio Chairman of Rajya Sabha is the|Vice-President|President|Speaker|Prime Minister
Who decides whether a bill is a money bill?|Speaker|President|Finance Minister|Vice-President
The minimum age for Rajya Sabha is|30|25|35|21
An Appropriation Bill falls under Article|114|104|110|112`)
T('Polity','Courts and constitutional bodies',`
Supreme Court: Article 124; CJI plus 33 judges
Writ powers: Supreme Court Article 32; High Courts Article 226
Bodies: Election Commission 324; Finance Commission 280; CAG 148; UPSC 315
Statutory: NHRC; Lokpal`,`
The Election Commission is under Article|324|280|315|148
The CAG's term is six years or up to age|65|62|60|70
The NHRC is a|Statutory body|Constitutional body|Court|Cabinet committee
Advisory jurisdiction of the Supreme Court is in Article|143|131|136|129`)
T('Polity','Panchayats and amendments',`
Local bodies: 73rd Amendment (Panchayats); 74th (Municipalities)
Committees: Balwant Rai Mehta three-tier; Ashok Mehta two-tier
Key changes: 42nd in 1976; 44th in 1978; 101st GST; 102nd NCBC status
Recent: 106th reserves seats for women`,`
Panchayati Raj was first launched in 1959 in|Nagaur|Jaipur|Wardha|Anand
The Eleventh Schedule lists how many subjects?|29|18|22|12
GST came through which Amendment?|101st|102nd|103rd|100th
The voting age was cut to 18 by the|61st Amendment|42nd Amendment|44th Amendment|73rd Amendment`)
