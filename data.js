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
T('Economy','Basics and national income',`
Economy types: capitalist; socialist; mixed (India)
Sectors: primary; secondary; tertiary
Measures: GDP inside borders; GNP adds net factor income from abroad; NNP removes depreciation
National income: NNP at factor cost`,`
Who is called the father of economics?|Adam Smith|Keynes|Marshall|Marx~Adam Smith wrote The Wealth of Nations (1776).
National income of India means|NNP at factor cost|GDP at market price|GNP at market price|NDP at market price~NNP at factor cost removes depreciation and net indirect taxes from GNP.
Agriculture belongs to which sector?|Primary|Secondary|Tertiary|Quaternary~The primary sector uses natural resources directly.
NNP equals GNP minus|Depreciation|Subsidies|Exports|Direct taxes~Depreciation is the wear and tear of capital.
India follows which economic system?|Mixed|Capitalist|Socialist|Barter~Public and private sectors both operate.`)
T('Economy','Money, banking and RBI',`
RBI: set up 1935; nationalised 1949; issues notes
Policy: repo; reverse repo; CRR; SLR; open market operations
Banks: 14 nationalised in 1969; 6 more in 1980
Regulators: SEBI (markets); IRDAI (insurance); NABARD (rural credit)`,`
RBI was established in|1935|1949|1921|1955~It began on 1 April 1935 and was nationalised in 1949.
The rate at which RBI lends short term to banks is|Repo rate|Reverse repo|CRR|SLR~Banks borrow against government securities at the repo rate.
One rupee notes are issued by|Government of India|RBI|SBI|SEBI~They carry the Finance Secretary's signature.
NABARD was founded in|1982|1975|1969|1990~It is the apex body for rural and farm credit.
How many banks were nationalised in 1969?|14|6|20|8~Six more followed in 1980.`)
T('Economy','Budget, tax and inflation',`
Budget: Article 112; revenue and capital parts
Deficits: revenue; fiscal; primary
Taxes: direct (income, corporate); indirect (GST from 1 July 2017)
Inflation: CPI guides RBI; target 4% with 2% band`,`
Primary deficit is fiscal deficit minus|Interest payments|Subsidies|Grants|Revenue receipts~It shows borrowing needed apart from old interest.
Which is a direct tax?|Income tax|GST|Customs duty|Excise duty~A direct tax is borne by the person on whom it is levied.
GST came into force on|1 July 2017|1 April 2016|1 January 2018|8 November 2016~It was enabled by the 101st Amendment.
The GST Council is chaired by the|Union Finance Minister|Prime Minister|RBI Governor|President~It is set up under Article 279A.
RBI's inflation target is based on|CPI|WPI|GDP deflator|IIP~The target is 4 percent, plus or minus 2.`)
T('Economy','Planning and world bodies',`
Planning: Commission 1950; NITI Aayog 2015
Plans: First 1951 (agriculture); Second (industry, Mahalanobis)
Bodies: IMF and World Bank (Washington); WTO (Geneva); ADB (Manila)
Reforms: liberalisation, privatisation, globalisation in 1991`,`
The First Five Year Plan focused on|Agriculture|Heavy industry|Services|Exports~It ran from 1951 to 1956.
The Second Plan is linked with|Mahalanobis|Gadgil|Dantwala|Raj Krishna~It stressed heavy industry.
NITI Aayog was formed in|2015|2014|2017|2012~It replaced the Planning Commission on 1 January 2015.
The headquarters of the WTO is in|Geneva|Washington|Paris|Vienna~The WTO began in 1995.
India's major economic reforms began in|1991|1985|1999|1975~A balance of payments crisis triggered them.`)
T('Biology','Cell and genetics',`
Cell: Hooke named it 1665; prokaryotic or eukaryotic
Organelles: mitochondria (ATP); ribosome (protein); lysosome (digestive)
Division: mitosis gives 2 cells; meiosis gives 4
Genetics: Mendel's laws; DNA double helix 1953`,`
The powerhouse of the cell is the|Mitochondria|Ribosome|Golgi body|Lysosome~Mitochondria make ATP by respiration.
Suicide bags of the cell are|Lysosomes|Vacuoles|Plastids|Ribosomes~Their enzymes can digest the cell itself.
Human body cells have how many chromosomes?|46|23|44|48~That is 23 pairs.
In DNA, adenine pairs with|Thymine|Guanine|Cytosine|Uracil~Uracil replaces thymine only in RNA.
Who is the father of genetics?|Mendel|Darwin|Watson|Hooke~He experimented with pea plants.`)
T('Biology','Human body systems',`
Blood: RBC carry oxygen; WBC defend; platelets clot
Heart: four chambers; aorta is largest artery
Excretion: kidney; nephron is its unit
Glands: liver largest; pituitary master gland`,`
The universal donor blood group is|O negative|AB positive|A positive|B negative~O negative red cells lack A, B and Rh antigens.
The functional unit of the kidney is the|Nephron|Neuron|Alveolus|Villus~Each kidney has about a million nephrons.
Insulin is secreted by the|Pancreas|Liver|Thyroid|Adrenal~Beta cells of the pancreas make it.
The largest gland in the body is the|Liver|Pancreas|Thyroid|Pituitary~The liver makes bile.
The longest bone is the|Femur|Tibia|Humerus|Fibula~The femur is the thigh bone.`)
T('Biology','Nutrition and diseases',`
Fat soluble vitamins: A; D; E; K
Deficiency: A night blindness; C scurvy; D rickets; B1 beriberi
Germs: bacteria (TB, cholera); virus (measles, polio); protozoa (malaria)
Vaccines: Jenner smallpox; Salk polio`,`
Scurvy is caused by lack of vitamin|C|A|D|K~Vitamin C is found in citrus fruit.
Which vitamin helps blood clot?|K|E|B2|C~Vitamin K is needed to make prothrombin.
Malaria is caused by|Plasmodium|A virus|A bacterium|A fungus~The female Anopheles mosquito spreads it.
Sleeping sickness is spread by the|Tsetse fly|Culex mosquito|Sandfly|Housefly~The parasite is Trypanosoma.
BCG vaccine protects against|Tuberculosis|Polio|Measles|Tetanus~BCG is given at birth in India.`)
T('Biology','Plants and environment',`
Process: photosynthesis in chloroplasts
Transport: xylem (water); phloem (food)
Hormones: auxin; gibberellin; ethylene ripens fruit
Ecology: producers; consumers; decomposers`,`
Water is carried in plants by|Xylem|Phloem|Stomata|Cambium~Phloem carries food.
The gas released in photosynthesis is|Oxygen|Carbon dioxide|Nitrogen|Hydrogen~The oxygen comes from splitting water.
Which hormone ripens fruit?|Ethylene|Auxin|Cytokinin|Abscisic acid~Ethylene is a gas.
Amphibians of the plant kingdom are|Bryophytes|Pteridophytes|Algae|Gymnosperms~They need water to reproduce.
The first trophic level consists of|Producers|Herbivores|Carnivores|Decomposers~Green plants make their own food.`)
T('Static GK','Dances, music and festivals',`
Classical: Bharatanatyam (Tamil Nadu); Kathakali (Kerala); Sattriya (Assam)
Festivals: Onam (Kerala); Bihu (Assam); Hornbill (Nagaland)
Instruments: sitar (Ravi Shankar); tabla (Zakir Hussain)
Fairs: Kumbh; Pushkar; Sonepur`,`
Kuchipudi belongs to|Andhra Pradesh|Kerala|Odisha|Manipur~It is named after a village in Krishna district.
The Hornbill Festival is held in|Nagaland|Mizoram|Assam|Sikkim~It is held in early December.
Bismillah Khan played the|Shehnai|Sarod|Flute|Santoor~He received the Bharat Ratna in 2001.`)
T('Static GK','Awards and books',`
Civilian: Bharat Ratna since 1954; Padma awards
Gallantry: Param Vir Chakra (war); Ashoka Chakra (peace)
Literature: Jnanpith; Booker
Books: Wings of Fire (Kalam)`,`
The highest wartime gallantry award is|Param Vir Chakra|Ashoka Chakra|Maha Vir Chakra|Kirti Chakra~Ashoka Chakra is the highest in peacetime.
The first Jnanpith Award went to|G. Sankara Kurup|Tagore|Ashapurna Devi|Premchand~It was given in 1965.
India's first Nobel laureate is|Rabindranath Tagore|C. V. Raman|Mother Teresa|Amartya Sen~He won for literature in 1913.`)
T('Static GK','Days, heritage and firsts',`
Days: 5 June environment; 21 June yoga; 26 November Constitution
Heritage: Ajanta; Konark; Hampi; Kaziranga
Firsts: Sukumar Sen (Election Commissioner); Kalpana Chawla (space)
Headquarters: UNESCO Paris; WHO Geneva`,`
World Environment Day is on|5 June|22 April|21 March|16 September~22 April is Earth Day.
The Konark Sun Temple is in|Odisha|Gujarat|Bihar|Tamil Nadu~Narasimhadeva I built it.
The first Indian in space was|Rakesh Sharma|Kalpana Chawla|Sunita Williams|Ravish Malhotra~He flew in 1984.`)
