/* Research checked November 18, 2026. Booked times supplied by traveler. */
const SOURCES = {
 uconnBucket:{name:"UConn · Hartford student bucket list (historical student-use context)",url:"https://saa-rso.media.uconn.edu/wp-content/uploads/sites/844/2022/08/81-Things-to-Do-Hartford-Edition.pdf",kind:"Student recommendations"},
 brownFood:{"name": "Brown University · student-favorite East Side Pockets", "url": "https://admission.brown.edu/beyond-the-tour", "kind": "Student recommendations"},
 pocketsMenu:{"name": "East Side Pockets · official linked ordering menu", "url": "https://www.ediningexpress.com/live40/617/1130/", "kind": "Verified menus"},
 pocketsHours:{"name": "East Side Pockets · official hours", "url": "https://www.eastsidepocket.com/hours.html", "kind": "Verified hours"},
 antoniosMenu:{"name": "Antonio’s Thayer · live Toast ordering menu", "url": "https://order.toasttab.com/online/antonios-pizza-by-the-slice-thayer-st", "kind": "Verified menus"},
 antoniosStudents:{"name": "Brown Classics · student account of Antonio’s", "url": "https://classics.brown.edu/news/2025-06-06/class-2025", "kind": "Student recommendations"},
 studentCafes:{"name": "Brown Daily Herald · student café interviews, December 2025", "url": "https://www.browndailyherald.com/article/2025/12/grounds-for-conversation-students-favorite-coffee-shops-near-campus", "kind": "Student reporting"},
 ceremonyMenu:{"name": "Ceremony Brook Street · official linked Toast menu", "url": "https://order.toasttab.com/online/ceremony", "kind": "Verified menus"},
 ceremonyHours:{"name": "Ceremony · official locations and hours", "url": "https://www.ceremonypvd.com/locations", "kind": "Verified hours"},
 ctStudentFood:{"name": "Trinity College · student recommendations for Bear’s and Story and Soil", "url": "https://www.trincoll.edu/admissions/treasured-spots-in-hartford/", "kind": "Student recommendations"},
 ctStudentPratt:{"name": "Trinity College · Pratt Street, Bloom and local shops", "url": "https://www.trincoll.edu/oiss/living-in-the-us/neighborhoods/downtown/", "kind": "Student recommendations"},
 bearsMenu:{"name": "Bear’s Hartford · official posted food menu", "url": "https://bearsbbq.com/hfw-menu", "kind": "Verified menus"},
 bloomMenu:{"name": "Bloom · current linked bakery and savory menu", "url": "https://bloombakeshopct.com/bakerymenu", "kind": "Verified menus"},
 bloomCoffee:{"name": "Bloom · current linked coffee menu", "url": "https://bloombakeshopct.com/coffeemenu", "kind": "Verified menus"},
 storyMenu:{"name": "Story and Soil · official-linked pickup menu, Hartford", "url": "https://order.online/business/872532/store/280533?pickup=true&redirected=true", "kind": "Verified menus"},
 ctCommunity:{"name": "Trinity College · public campus cafés, library and athletic events", "url": "https://www.trincoll.edu/cher/opportunities/community-visitors/", "kind": "Public access"},
 wolfGame:{"name": "Official AXS listing · December 11 College Night, 7pm", "url": "https://www.axs.com/events/1289708/hartford-wolf-pack-v-rochester-americans-tickets", "kind": "Sports"},
 wolfOffer:{"name": "Official AXS · December 11 $20 all-in offer", "url": "https://www.axs.com/events/1289708/hartford-wolf-pack-v-rochester-americans-tickets/promos/1230235", "kind": "Verified tickets"},
 wolfDeals:{"name": "Wolf Pack · Friday $3 hot-dog promotion", "url": "https://www.hartfordwolfpack.com/tickets/friday-night-den-deals", "kind": "Verified menus"},
 brownSports:{"name": "Brown Athletics · 2026–27 men’s basketball schedule", "url": "https://brownbears.com/sports/mens-basketball/schedule/2026-27", "kind": "Sports"},
 uconnSports:{"name": "UConn Athletics · 2026–27 men’s basketball schedule", "url": "https://uconnhuskies.com/sports/mens-basketball/schedule/2026-27", "kind": "Sports"},
 sallyCurrent:{"name": "Black-Eyed Sally’s · linked All Day Menu 2026", "url": "https://ohbz.com/design/82da5050-1cdd-41f4-87d3-56bb810d91eb", "kind": "Verified menus"},
 elliesMenu:{"name": "Ellie’s · official current daytime menu", "url": "https://elliesprov.com/menu/", "kind": "Verified menus"},
 parkvilleMenu:{"name": "Parkville · official pickup menu, Pho King Spot / Thai Street Food", "url": "https://parkvillemarket.menu/pickup?menu=89909a30-9790-41ef-8893-4c37dc16962a", "kind": "Verified menus"},

 pocketsStudents:{name:"The Food Lens · East Side Pockets and Brown student clientele",url:"https://www.thefoodlens.com/boston/explore/escapes/providence-ri/east-side-pockets/",kind:"Neighborhoods"},
 thayer:{name:"Thayer Street District · restaurants, shopping and College Hill",url:"https://www.thayerstreetdistrict.com/",kind:"Neighborhoods"},
 wickenden:{name:"Visit Rhode Island · Wickenden Street",url:"https://www.visitrhodeisland.com/things-to-do/trip-ideas-getaways/village-experiences-shops/wickenden-street-providence/",kind:"Neighborhoods"},
 pratt:{name:"Pratt Street · merchant directory",url:"https://prattst.com/merchants/",kind:"Neighborhoods"},
 bloom:{name:"Bloom Bake Shop · current shop hours and dining room",url:"https://bloombakeshopct.com/our-shop",kind:"Menus"},
 storySoil:{name:"Story and Soil · independent Hartford café",url:"https://www.storyandsoilcoffee.com/",kind:"Menus"},
 hartfordPrints:{name:"Hartford Prints · Pratt Street shop",url:"https://hartfordprints.com/pages/shop",kind:"Souvenirs"},
 eastPockets:{name:"East Side Pockets · official menu and ordering",url:"https://www.eastsidepocket.com/",kind:"Menus"},
 westDiner:{name:"West Side Diner · address and hours",url:"https://westsidedinerri.com/contact.html",kind:"Menus"},
 ashleys:{name:"CTvisit · Ashley’s breakfast and lunch diner",url:"https://ctvisit.com/listings/ashleys",kind:"Menus"},
 brownDates:{name:"Brown Registrar · 2026–27 academic calendar",url:"https://registrar.brown.edu/academic-calendar/2026-2027-academic-calendar",kind:"Neighborhoods"},
 uconnHartford:{name:"UConn · downtown Hartford campus",url:"https://admissions.uconn.edu/campuses/hartford/",kind:"Neighborhoods"},
 trinityCampus:{name:"Trinity College · Hartford campus location",url:"https://www.trincoll.edu/admissions/visit-trinity/travel-to-campus/",kind:"Neighborhoods"},
 uhart:{name:"University of Hartford · campus map and location",url:"https://www.hartford.edu/student-life/transportation/default.aspx",kind:"Neighborhoods"},
 ctfastrak:{name:"CTtransit · CTfastrak bus rapid transit",url:"https://www.cttransit.com/services/ctfastrak",kind:"Transit"},
 hartfordRail:{name:"CTrail · Hartford Line regional rail",url:"https://hartfordline.com/about/",kind:"Transit"},
 pvdRail:{name:"PVD Airport · public buses and MBTA commuter rail",url:"https://flyri.com/passengers/public-transit-buses/",kind:"Transit"},

 starbucksRI:{name:'Starbucks · Providence Place store locator',url:'https://www.starbucks.com/store-locator/store/1031725/providence-place-mall-1-providence-place-providence-ri-02903-us',kind:'Souvenirs'},
 starbucksRIlisting:{name:'Providence Place Starbucks · corroborating store listing',url:'https://www.yellowpages.com/providence-ri/mip/starbucks-coffee-503937169',kind:'Souvenirs'},
 mall:{name:'Providence Place · Official mall hours',url:'https://www.providenceplace.com/hours/',kind:'Souvenirs'},
 starbucksCT:{name:'Marriott · Hartford lobby Starbucks and hours',url:'https://www.marriott.com/en-us/hotels/bdldt-hartford-marriott-downtown/dining/',kind:'Souvenirs'},
 starbucksCTbackup:{name:'City Place Starbucks · secondary listing and phone',url:'https://www.waze.com/live-map/directions/starbucks-asylum-st-185-hartford?to=place.w.188285346.1882984529.8395081',kind:'Souvenirs'},
 starbucksMugs:{name:'Starbucks · Discovery destination collection',url:'https://about.starbucks.com/stories/2024/fun-facts-and-surprise-about-starbucks-new-collectible-merch/',kind:'Souvenirs'},
 riKnown:{name:'Visit Rhode Island · Coffee milk and local foods',url:'https://www.visitrhodeisland.com/editorial/post/unique-rhode-island-quirky-and-proud-of-it/',kind:'Souvenirs'},
 riJewelry:{name:'Visit Rhode Island · Providence jewelry history',url:'https://www.visitrhodeisland.com/listing/providence-walks%3A-the-jewelry-district-historic-tour/9575/',kind:'Souvenirs'},
 riPostcard:{name:'RISD Store · $1.50 vintage Rhode Island postcards',url:'https://www.risdstore.com/gifts/cards-stationery/postcards-4151363/',kind:'Souvenirs'},
 ctFood:{name:'CTvisit · Pizza and hot-buttered lobster rolls',url:'https://ctvisit.com/articles/lobster-lovers-guide',kind:'Souvenirs'},
 risdStore:{name:'RISD Store · 30 North Main Street and semester hours',url:'https://www.risdstore.com/service/hours/',kind:'Souvenirs'},
 ctKnown:{name:'CTvisit · Made-in-Connecticut gift ideas',url:'https://ctvisit.com/articles/made-connecticut-gift-giving-ideas',kind:'Souvenirs'},
 ctTwain:{name:'CTvisit · Mark Twain’s Hartford',url:'https://ctvisit.com/getaways/follow-mark-twains-footsteps',kind:'Souvenirs'},
 ctMagnet:{name:'Wadsworth shop · $6.95 Hartford / Connecticut magnets',url:'https://www.wadsworthshop.org/collections/magnets?page=2',kind:'Souvenirs'},

 wave:{name:'RIPTA · Wave fares and QR boarding',url:'https://wave.ripta.com/en/help/',kind:'Transit'},
 airportRI:{name:'RIPTA · Route 66, January 2026 schedule',url:'https://www.ripta.com/sites/default/files/2026-01/Route_66_1_26_Final_0.pdf',kind:'Transit'},
 ct:{name:'CTtransit · Fares and mobile ticket instructions',url:'https://www.cttransit.com/fare-options',kind:'Transit'},
 ctSchedule:{name:'CTtransit · Published stop-by-stop schedule data',url:'https://www.cttransit.com/about/developers',kind:'Transit'},
 ctAlerts:{name:'CTtransit · Service alerts',url:'https://www.cttransit.com/alerts',kind:'Transit'},
 flyer:{name:'CTtransit · Bradley Flyer weekday timetable',url:'https://www.cttransit.com/sites/default/files/schedules/30_weekday_15.html',kind:'Transit'},
 route87:{name:'CTtransit · Route 87 map',url:'https://www.cttransit.com/sites/default/files/maps/route/87.html',kind:'Transit'},
 risd:{name:'RISD Museum · Hours and free Thursday evenings',url:'https://risdmuseum.org/hours-admission',kind:'Free sights'},
 wads:{name:'The Wadsworth · December 12 free admission',url:'https://www.thewadsworth.org/event/second-saturdays-for-families-winter-wonderland-3/',kind:'Events'},
 winterfair:{name:'Winterfair · 2026 Hartford holiday market',url:'https://www.winterfairct.com/hartford',kind:'Events'},
 winterfest:{name:'Winterfest · 2026 event calendar',url:'https://www.winterfesthartford.com/events',kind:'Events'},
 waterfire:{name:'WaterFire · 2026 calendar',url:'https://waterfire.org/event-calendar/',kind:'Events'},
 library:{name:'Providence Public Library · Hours and tours',url:'https://provlib.org/visit-us/historic-library-tours/',kind:'Free sights'},
 statehouse:{name:'RI Department of State · Free State House tours',url:'https://www.sos.ri.gov/divisions/civics-and-education/ri-state-house/state-house-tours',kind:'Free sights'},
 climateRI:{name:'NOAA · Providence 1991–2020 monthly normals',url:'https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00014765&format=pdf&startDate=0001-01-01&endDate=9996-12-31',kind:'Weather'},
 climateCT:{name:'NOAA · Hartford Bradley 1991–2020 monthly normals',url:'https://www.ncei.noaa.gov/access/services/data/v1?dataset=normals-monthly-1991-2020&stations=USW00014740&format=pdf&startDate=0001-01-01&endDate=9996-12-31',kind:'Weather'},
 forecastRI:{name:'National Weather Service · Providence forecast',url:'https://forecast.weather.gov/MapClick.php?lat=41.824&lon=-71.413',kind:'Weather'},
 forecastCT:{name:'National Weather Service · Hartford forecast',url:'https://forecast.weather.gov/MapClick.php?lat=41.764&lon=-72.674',kind:'Weather'},
 hotelRI:{name:'Hilton · Providence hotel at 21 Atwells Avenue',url:'https://www.hilton.com/en/hotels/pvdprgi-hilton-garden-inn-providence-downtown/',kind:'Hotels'},
 hotelCT:{"name": "IHG · Candlewood Suites Hartford Downtown", "url": "https://www.ihg.com/candlewood/hotels/us/en/hartford/hfdcw/hoteldetail", "kind": "Hotels"},
 pvdPickup:{"name": "PVD · Taxi and rideshare pickup", "url": "https://flyri.com/passengers/taxi-ride-sharing/", "kind": "Trip updates"},
 cvsRI:{"name": "CVS · Providence Place pharmacy and store", "url": "https://www.cvs.com/store-locator/cvs-pharmacy-locations/Rhode-Island/Providence", "kind": "Trip updates"},
 cvsCT:{"name": "CVS · 150 Washington Street, Hartford", "url": "https://www.cvs.com/store-locator/hartford-ct-pharmacies/150-washington-st-hartford-ct-06106/storeid%3D5263", "kind": "Trip updates"},
 goodwillBins:{"name": "Goodwill · Providence outlet hours", "url": "https://www.goodwillsne.org/goodwill-outlet-locations/", "kind": "Trip updates"},
 stageCT:{"name": "Hartford Stage · A Christmas Carol", "url": "https://www.hartfordstage.org/2026-2027/a-christmas-carol/", "kind": "Trip updates"},
 glowCT:{"name": "Glow Hartford · tickets and dates", "url": "https://hartford.glowgardens.com/", "kind": "Trip updates"},
 cabaretCT:{"name": "Hartford Stage · Winter Wonderland Cabaret", "url": "https://www.hartfordstage.org/winter-wonderland-cabaret", "kind": "Trip updates"},
 dashCT:{"name": "CTtransit · free Hartford dash shuttle", "url": "https://www.cttransit.com/services/hartford-dash-shuttle", "kind": "Trip updates"},
 wadsFestival:{"name": "Wadsworth · Festival of Trees and Traditions", "url": "https://www.thewadsworth.org/support/festivaloftrees/", "kind": "Trip updates"},
 pvdCarol:{"name": "GoProvidence · Trinity Rep holiday production", "url": "https://www.goprovidence.com/events/a-christmas-carol/", "kind": "Trip updates"},
 barley:{name:'The Malted Barley · official food menu',url:'https://themaltedbarley.com/providence-downcity-the-malted-barley-food-menu',kind:'Menus'},
 trinity:{name:'Trinity Brewhouse · Current dinner menu',url:'https://www.trinitybrewhouse.com/dinner-menus',kind:'Menus'},
 trinityFee:{name:'Trinity Brewhouse · Card fee and hours',url:'https://www.trinitybrewhouse.com/',kind:'Menus'},
 ellies:{name:'Ellie’s · Official website and menu',url:'https://elliesprov.com/',kind:'Menus'},
 elliesHours:{name:'Providence Chamber · Ellie’s hours and location',url:'https://business.providencechamber.com/list/member/ellie-s-43176',kind:'Menus'},
 geoffs:{name:'Geoff’s · South Main location and hours',url:'https://geoffssuperlativesandwiches.com/',kind:'Menus'},
 bears:{name:'Bear’s · Hartford location and food menu',url:'https://bearsbbq.com/hartford',kind:'Menus'},
 sally:{name:'Black-Eyed Sally’s · Menu and hours',url:'https://blackeyedsallys.com/menu/',kind:'Menus'},
 salute:{name:'Salute · Official lunch and dinner menus',url:'https://salutehartford.com/menu',kind:'Menus'},
 parkville:{name:'Parkville Market · Vendor menus and hours',url:'https://parkvillemarket.com/food-drinks/',kind:'Menus'},
 riTax:{name:'RI Division of Taxation · 1% meals surcharge',url:'https://tax.ri.gov/tax-sections/sales-excise-taxes/meals-beverage-tax',kind:'Budget'},
 riSalesTax:{name:'RI Division of Taxation · 7% sales tax',url:'https://tax.ri.gov/tax-sections/sales-excise-taxes/sales-use-tax',kind:'Budget'},
 ctTax:{name:'CT Department of Revenue · 7.35% meals tax',url:'https://portal.ct.gov/drs/sales-tax/tax-information',kind:'Budget'},
 reviewRI:{name:'Traveler report · Providence autumn walks and indoor stops',url:'https://www.reddit.com/r/providence/comments/1x9adw2/providence_is_beautiful_in_the_fall/',kind:'Traveler context'},
 reviewCT:{name:'Local discussion · Convention Center walking and buses',url:'https://www.reddit.com/r/Hartford/comments/1xc3scl/convention_center_area_walkable/',kind:'Traveler context'}
};
const FOOD = [
 {"id": "antonios", "city": "Providence", "name": "Antonio’s Pizza · Thayer", "area": "256 Thayer Street · College Hill", "order": "Two cheese slices at $3.99 each", "base": 7.98, "status": "Live official-linked Toast menu checked Nov 18", "service": "counter", "note": "About $8.62 with RI meal tax before optional tip or online fees. Pepperoni slices are $4.99 each; two with tax about $10.78. Brown’s Classics site includes a student account of eating here. Thursday uses the regular listed prices; no Wednesday-only deal is applied. Use instead of the East Side Pockets lunch, not in addition.", "sources": ["antoniosMenu", "antoniosStudents"]},
 {"id": "ceremony", "city": "Providence", "name": "Ceremony · Brook Street", "area": "406 Brook Street · College Hill", "order": "Americano", "base": 4.5, "status": "Official linked pickup menu checked Nov 18", "service": "counter", "note": "Americano $4.50 before tax / $4.86 with RI meal tax. Latte $6.25 / $6.75 with tax; strawberry matcha $7 / $7.56 with tax. A student interview feature documents this as a study-and-coffee spot. A more expensive specialty café, so choose the Americano for the affordable option. Thu venue hours 8am–6:30pm. Replace your other café order.", "sources": ["ceremonyMenu", "ceremonyHours", "studentCafes"]},
 {"id": "story-soil", "city": "Hartford", "name": "Story and Soil Coffee", "area": "387 Capitol Avenue · Capitol / Frog Hollow", "order": "Americano, 12–16oz", "base": 5.56, "status": "Official-linked Hartford pickup menu checked Nov 18", "service": "counter", "note": "The website’s linked pickup menu shows $5.56 for an Americano (estimated $5.97 with CT meal tax) and $6.36 for a 12oz latte (estimated $6.83 with tax). Platform fees, tips and extras are not included in those estimates. Trinity’s student-written guide recommends the café. Current venue hours: Mon–Fri 8am–3pm, weekends 8am–4pm; older university-page hours are not used.", "sources": ["storyMenu", "storySoil", "ctStudentFood"]},

 {"id": "east-pockets", "city": "Providence", "name": "East Side Pockets", "area": "278 Thayer Street · College Hill", "service": "counter", "order": "Falafel wrap; water or other drinks priced separately", "base": 9.26, "status": "Official online menu checked Nov 18, 2026", "note": "Brown University calls this a student favorite. Verified sample online cart: wrap $9.26 + tax $0.74 + online processing fee $1 = $11 before optional tip, with no extras. A chicken kabob or gyro wrap is $12.04 before tax (about $13 with RI meal tax). The $1 fee was observed online; it is not assumed to apply at the counter. Official Thursday hours: 10am–2am. Your planned Thursday lunch, followed by Thayer browsing.", "sources": ["pocketsMenu", "pocketsHours", "brownFood"]},
 {"id": "bloom", "city": "Hartford", "name": "Bloom Bake Shop", "area": "80 Pratt Street · Downtown", "service": "counter", "order": "BLT ($12) + 12oz hot drip coffee ($3.50)", "base": 15.5, "status": "Official linked menus checked Nov 18, 2026", "note": "Published menu subtotal $15.50; about $16.64 with CT meal tax before optional tip. Lower-cost light option: $8 savory Danish + $3.50 drip coffee = $12.35 with tax. Case items rotate and may sell out; these are listed item prices, not a pre-order or stock guarantee. Tue–Sat 8am–4pm; Sun 8am–3pm. Trinity’s guide recommends Bloom/Pratt Street to its students.", "sources": ["bloomMenu", "bloomCoffee", "bloom", "ctStudentPratt"]},
 {"id": "ellies", "city": "Providence", "name": "Ellie’s", "area": "250 Westminster Street · Downcity", "service": "counter", "order": "Signature Breakfast Sandwich ($7); drinks separate", "base": 7, "status": "Official daytime menu checked Nov 18, 2026", "note": "The sandwich is $7 before tax ($7.56 with RI meal tax). Bacon, sausage or ham adds $3; a croissant substitution adds $3. Drink prices were not listed on this daytime menu, so the displayed order total covers the sandwich only. The daily breakfast envelope can cover a separately priced coffee. Breakfast served 8am–noon; Thu café hours 8am–4pm.", "sources": ["elliesMenu", "elliesHours"]},
 {id:'barley',city:'Providence',name:'The Malted Barley',area:'334 Westminster Street · Downcity',order:'Greek salad + marinated chicken + tap water',base:20,status:'Published menu: salad $15 + chicken $5',service:'table',note:'A lighter first-night choice than loaded fries. Ask for dressing on the side. Alternatives: turkey pretzel sandwich $15 or Cali Chicken pretzel sandwich $16. Sandwiches include chips; a side salad costs $6 extra. Pretzels are baked to order, so allow extra time when busy. About 10–15 minutes from the hotel.',sources:['barley']},
 {id:'trinity',city:'Providence',name:'Trinity Brewhouse',area:'186 Fountain Street · Near the hotel',order:'Brewhouse burger with fries + tap water',base:19,status:'Published menu price',service:'table',fee:.03,note:'A nearby seated dinner after RISD. Cheaper choice: $13 cheese bar pizza. Seafood alternative: $25 fish and chips. A 3% card fee is posted; reserve about $1 extra for it. Kitchen is open well beyond this itinerary’s dinner time.',sources:['trinity','trinityFee']},
 {"id": "bears", "city": "Hartford", "name": "Bear’s Smokehouse", "area": "25 Front Street · UConn Hartford / Front Street", "service": "counter", "order": "Classic pulled-pork sandwich ($12) + one side ($4); water", "base": 16, "status": "Official Hartford menu image checked Nov 18, 2026", "note": "Verified posted menu: classic sandwich $12, side $4, total $16 before tax or $17.18 with CT meal tax before an optional tip. Sandwich alone: $12.88 with tax. Skip the $9 double-meat upgrade. Trinity’s student-written admissions guide recommends Bear’s; UConn’s Hartford student bucket list also includes it. Fri–Sat 11am–10pm, Sun–Thu 11am–9pm on the current venue page.", "sources": ["bearsMenu", "bears", "ctStudentFood", "uconnBucket"]},
 {"id": "sally", "city": "Hartford", "name": "Black-Eyed Sally’s", "area": "350 Asylum Street · Union Station area", "service": "table", "order": "Southern Fried Chicken, 4 pieces with included sides", "base": 24.95, "status": "Official linked All Day Menu 2026 checked Nov 18", "note": "Correction: the restaurant’s currently linked 2026 menu lists four-piece Southern Fried Chicken at $24.95, not the older $18.95 third-party figure. With CT meal tax and an 18% pre-tax tip, about $31.27. Cheaper main: cheddar burger $16.95 before tax/tip. This is an optional alternative, outside Saturday’s cheaper café-lunch allowance. Music covers remain extra.", "sources": ["sallyCurrent", "sally"]},
 {id:'salute',city:'Hartford',name:'Salute',area:'100 Trumbull Street · Downtown',order:'Rose pasta + water',base:28,status:'Official June 2026 dinner menu',service:'table',note:'The one slightly nicer dinner: tortellini with sausage, mushrooms and spinach. Lower-cost alternative: $20 pomodoro. Book a single seat for Saturday 5:30pm if desired; no reservation has been made.',sources:['salute']},
 {"id": "parkville", "city": "Hartford", "name": "Parkville Market", "area": "1400 Park Street · Thai Street Food / Pho King Spot", "service": "counter", "order": "Thai Street Food / Pho King Spot: Chicken Pho", "base": 18.25, "status": "Official-linked pickup menu checked Nov 18, 2026", "note": "The market’s linked ordering system lists Chicken Pho at $18.25 and Veggie Pho at $17.18. Chicken Pho with estimated CT meal tax: $19.59, before optional tip or any checkout fee. These are online pickup menu prices, not an invented counter-price quote. Online items were unavailable during the after-hours check; use the posted Sunday vendor hours (11am–8pm) and confirm service on arrival. No weekday $10 deal is applied to Sunday.", "sources": ["parkvilleMenu", "parkville"]},
];
// A stop’s indoor alternative replaces that stop, never its booked transport.
const DAYS = [
 {
  "id": "dec-09",
  "date": "Wed, Dec 9",
  "city": "Providence",
  "title": "Arrive and settle in",
  "sub": "A warm arrival after three flights.",
  "walk": "Door-to-door rides",
  "budget": [75, 107],
  "label": "Arrival day",
  "route": "PVD → Hilton Garden Inn",
  "food": ["barley"],
  "note": "Airport pickup is curb-to-curb. Keep the evening flexible.",
  stops:[
   {time:'3:20am CT',title:'Arrive at Corpus Christi airport',type:'Booked travel',duration:'2-hour airport buffer',text:'Target arrival for the supplied 5:20am flight. Arrange transport the night before. Have your sandwich and coffee at home; no Corpus Christi breakfast purchase is budgeted.',place:'Corpus Christi International Airport',cost:'Breakfast at home · $0 trip spending',shot:'Film your bag and the departures board only after checking that no booking code, barcode, or ID is visible.'},
   {time:'5:20am–3:34pm',title:'CRP → Houston → Chicago → Providence',type:'Booked travel',duration:'All airport times local',text:'UA4187: CRP 5:20am → IAH 6:29am. UA547: IAH 7:20am → ORD 10:10am. UA4664: ORD 11:59am → PVD 3:34pm. Houston connection 51 minutes; Chicago 1h49. Go directly to your next gate at IAH. Buy lunch at ORD after finding the gate; allow $15–20.',cost:'Flights booked · fare not supplied',shot:'Window view and a short terminal establishing shot. Keep strangers, boarding passes, and personal screens out of frame.'},
   {"time": "4:00–5:15pm", "title": "Taxi or rideshare to the Hilton", "type": "Door-to-door ride", "text": "Collect bags and request a ride from inside the terminal. Use the airport’s signed pickup point. Check-in starts at 3pm.", "place": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence", "origin": "Rhode Island T. F. Green International Airport", "mode": "driving", "cost": "Budget $30–45 for one airport ride", "sources": ["pvdPickup", "hotelRI"]},
   {"time": "6:00–7:30pm", "title": "Dinner at the hotel or delivered", "type": "Food", "text": "Use the hotel restaurant if serving, or order delivery to the lobby. The Malted Barley remains an option by door-to-door ride if you want a sit-down dinner.", "place": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence", "cost": "Dinner allowance $23–30; delivery fees vary", "sources": ["hotelRI", "barley"]}
  ]
 },
 {
  "id": "dec-10",
  "date": "Thu, Dec 10",
  "city": "Providence",
  "title": "Providence indoors",
  "sub": "State House if confirmed, Providence Place, student lunch and RISD.",
  "walk": "Door-to-door rides",
  "budget": [92, 164],
  "label": "Museum evening",
  "route": "Hilton → State House → Providence Place → College Hill → RISD → Hilton",
  "food": ["east-pockets", "trinity"],
  "note": "Use a ride between addresses. Keep the mall errand, lunch and RISD as your anchors.",
  stops:[
   {"time": "8:15–9:15am", "title": "Breakfast at the hotel", "type": "Food", "text": "Ask about the $10 food-and-beverage credit and eligibility. Budget breakfast if it does not apply.", "place": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence", "cost": "$8–15 planning allowance", "sources": ["hotelRI"]},
   {"time": "9:35–10:00am", "title": "Ride to your confirmed State House tour", "type": "Door-to-door ride", "text": "Your acceptance confirms 10–11am. Aim for the Smith Street entrance around 9:45am for security, then meet outside the first-floor Visitor’s Center.", "place": "Rhode Island State House, 82 Smith St, Providence", "origin": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["statehouse"]},
   {"time": "11:00am–12:05pm", "title": "Providence Place · shaving cream and souvenir mug", "type": "Door-to-door ride", "text": "Request pickup at the Smith Street entrance when the tour finishes. Use the mall entrance closest to CVS. Buy travel-size shaving cream, then check Starbucks for the Rhode Island mug while inside the mall. CVS stock and price vary. Mall opens at 11am.", "place": "CVS, 39 Providence Place, Providence", "origin": "Rhode Island State House, 82 Smith St, Providence", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["cvsRI", "mall", "starbucksRI"]},
   {"time": "12:15–1:30pm", "title": "Ride to East Side Pockets for lunch", "type": "Door-to-door ride", "text": "Request a door-to-door ride. Falafel wrap and water are the budget choice. Wait indoors before the next ride.", "place": "East Side Pockets, 278 Thayer St, Providence", "origin": "Providence Place, Providence", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["pocketsMenu", "pocketsHours"], "meal": "east-pockets"},
   {"time": "1:45–3:30pm · optional", "title": "Goodwill by-the-pound bins", "type": "Shopping", "text": "Swap in the existing Providence outlet if bins are a priority. It is open 9am–6pm Thursday. Request a ride from lunch and a separate ride onward, or return to the hotel for a warm break.", "place": "Goodwill Outlet, 100 Houghton St, Providence", "origin": "East Side Pockets, 278 Thayer St, Providence", "mode": "driving", "cost": "Two short rides if you choose this detour; purchases separate", "sources": ["goodwillBins"]},
   {"time": "4:40–7:00pm", "title": "Ride to RISD Museum · free after 5pm", "type": "Door-to-door ride", "text": "If coming from the outlet, request pickup there instead. Use the North Main Street entrance and time the drop-off for the 5pm free admission window.", "place": "RISD Museum, 20 North Main St, Providence", "origin": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["risd"]},
   {"time": "7:00–8:15pm", "title": "Return to the hotel for dinner", "type": "Door-to-door ride", "text": "Order delivery or use the hotel restaurant. If you prefer Trinity Brewhouse, ride there and arrange a second ride back.", "place": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence", "origin": "RISD Museum, 20 North Main St, Providence", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["hotelRI", "trinity"]},
   {"time": "Evening · optional", "title": "Trinity Rep holiday show", "type": "Ticketed alternative", "text": "A Christmas Carol is in its 50th anniversary run at Trinity Rep. Check the performance calendar and seat price before selecting it as an evening alternative. Use curb drop-off and pickup.", "place": "Trinity Rep, 201 Washington St, Providence", "origin": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence", "mode": "driving", "cost": "Ticket and ride fares extra", "sources": ["pvdCarol"]}
  ]
 },
 {
  "id": "dec-11",
  "date": "Fri, Dec 11",
  "city": "Providence → Hartford",
  "title": "Train day, then downtown Hartford",
  "sub": "Preserve the booked trains and stay warm during the transfer.",
  "walk": "Door-to-door rides",
  "budget": [65, 114],
  "label": "Booked rail",
  "route": "Hilton → Providence Station → New Haven → Hartford Union Station → Candlewood",
  "food": ["bears"],
  "note": "Candlewood Suites Hartford Downtown is booked for Dec 11–14. The hotel is on Market Street in Hartford.",
  stops:[
   {"time": "7:30–8:30am", "title": "Breakfast and early checkout", "type": "Hotel", "text": "Eat, pack and wait in the lobby for pickup.", "place": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence", "cost": "$8–15 breakfast allowance", "sources": ["hotelRI"]},
   {"time": "8:45–9:30am", "title": "Ride to Providence Station", "type": "Door-to-door ride", "text": "Request pickup around 8:45am and target the station doors by 9:30am for the 10:01am train.", "place": "Providence Station, 100 Gaspee St, Providence", "origin": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence", "mode": "driving", "cost": "Budget $10–18 per short city ride"},
   {time:'10:01–11:56am',title:'Northeast Regional 93',type:'Booked travel',duration:'Providence → New Haven',text:'Board your reserved coach train. Keep the Amtrak eTicket available in the app and carry ID. Confirm the track from station displays; track numbers are not fixed in this plan.',cost:'Booked · $93 total for both train segments',shot:'Window scenery and a train exterior after you have confirmed boarding. Never film ticket QR codes.'},
   {time:'11:56am–1:36pm',title:'Stay inside New Haven Union Station',type:'Connection',duration:'1h40 protected connection',text:'Use the restroom, eat a station sandwich or packed lunch, and check the departure board. Allow $10–15 for lunch. Be ready around 1:05pm and follow boarding announcements for train 56. Do not travel downtown for pizza during this connection.',place:'New Haven Union Station',cost:'Lunch allowance $10–15'},
   {time:'1:36–2:14pm',title:'Vermonter 56 to Hartford',type:'Booked travel',duration:'38 min',text:'Remain with your bags and get ready before Hartford Union Station. If train 93 runs late, contact Amtrak before choosing a replacement service; the booked Vermonter ticket is not automatically a ticket for any train.',place:'Hartford Union Station',cost:'Booked'},
   {"time": "2:15–3:15pm", "title": "Ride from Union Station to Candlewood", "type": "Door-to-door ride", "text": "Request pickup from inside Union Station. Check-in is 3pm. Ask the front desk to hold luggage if you arrive early.", "place": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford", "origin": "Hartford Union Station, 1 Union Place, Hartford", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["hotelCT"]},
   {"time": "5:15–6:15pm", "title": "Bear’s BBQ · indoor dinner", "type": "Door-to-door ride", "text": "Ride to dinner and request the onward or return ride before stepping outside. Use delivery to the hotel if you want to avoid two short rides.", "place": "Bear’s Smokehouse, 25 Front St, Hartford", "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["bearsMenu"], "meal": "bears"},
   {"time": "6:15pm onward · optional", "title": "College Night at PeoplesBank Arena", "type": "Door-to-door ride", "text": "Game at 7pm. If going, request a ride to the arena and another back to Candlewood after the game. The $20 all-in offer and seat availability are subject to checkout. The $3 hot dog promotion runs through first intermission.", "place": "PeoplesBank Arena, 1 Civic Center Plaza, Hartford", "origin": "Bear’s Smokehouse, 25 Front St, Hartford", "mode": "driving", "cost": "Ticket and up to two additional ride quotes", "sources": ["wolfGame", "wolfOffer", "wolfDeals"]},
   {"time": "After dinner or the game", "title": "Ride back to Candlewood", "type": "Door-to-door ride", "text": "Set the origin to Bear’s if you skip hockey. Confirm the pickup point while still inside.", "place": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford", "origin": "PeoplesBank Arena, 1 Civic Center Plaza, Hartford", "mode": "driving", "cost": "Budget $10–18 per short city ride"},
   {"time": "11am–8pm · optional", "title": "Winterfest rink", "type": "Outdoor event", "text": "Free skating and rentals. Treat this as a short optional visit only if you want time outside. Use curb pickup and drop-off, and skip it if you would rather stay warm.", "place": "Winterfest Hartford, Bushnell Park", "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford", "mode": "driving", "cost": "Free event; rides extra", "sources": ["winterfest"]}
  ]
 },

 {
  "id": "dec-12",
  "date": "Sat, Dec 12",
  "city": "Hartford",
  "title": "Museum and indoor holiday market",
  "sub": "Use direct rides between the Wadsworth, lunch and Winterfair.",
  "walk": "Door-to-door rides",
  "budget": [95, 153],
  "label": "Museum ticket received",
  "route": "Candlewood → Wadsworth → lunch → Winterfair → Salute → Candlewood",
  "food": ["bloom", "salute"],
  "note": "Buy breakfast supplies for the suite or order breakfast. Keep the ticket email for the Wadsworth.",
  stops:[
   {"time": "8:00–9:15am", "title": "Breakfast in the suite", "type": "Hotel", "text": "Use groceries in the suite kitchen, or order breakfast.", "place": "Candlewood Suites Hartford Downtown, 370 Market St", "cost": "$8–15 planning allowance", "sources": ["hotelCT"]},
   {"time": "9:35–10:00am", "title": "Ride to the Wadsworth", "type": "Door-to-door ride", "text": "Use the museum entrance confirmed for your drop-off.", "place": "Wadsworth Atheneum, 600 Main St, Hartford", "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["wadsFestival"]},
   {"time": "10:00–11:45am", "title": "Wadsworth · Festival of Trees and Traditions", "type": "Ticket received", "text": "Use your $0 Dec 12 general admission ticket. Saturday family activities run 10am–2pm. Visit the shop while you are inside.", "place": "Wadsworth Atheneum, 600 Main St, Hartford", "cost": "$0 admission", "sources": ["wadsFestival", "wads"]},
   {"time": "11:45am–12:15pm · optional", "title": "Connecticut mug stop", "type": "Door-to-door ride", "text": "Use the Marriott entrance for the lobby Starbucks. Check stock before adding this ride. Skip the stop if stock is unavailable.", "place": "Hartford Marriott Downtown, 200 Columbus Blvd, Hartford", "origin": "Wadsworth Atheneum, 600 Main St, Hartford", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["starbucksCT"]},
   {"time": "12:20–1:15pm", "title": "Ride to lunch", "type": "Door-to-door ride", "text": "If you are at the Marriott, request pickup there. Use the nearest legal curb drop-off on Pratt Street or choose delivery if pedestrian access adds an outdoor walk.", "place": "Bloom Bake Shop, 80 Pratt St, Hartford", "origin": "Wadsworth Atheneum, 600 Main St, Hartford", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["bloomMenu", "bloomCoffee"], "meal": "bloom"},
   {"time": "1:25–2:35pm", "title": "Winterfair inside Union Station", "type": "Door-to-door ride", "text": "Request drop-off at the Great Hall entrance. The organizer lists 11am–4pm. Check admission details before paying for a ride.", "place": "Hartford Union Station, 1 Union Place, Hartford", "origin": "Bloom Bake Shop, 80 Pratt St, Hartford", "mode": "driving", "cost": "Budget $10–18 per short city ride", "sources": ["winterfair"]},
   {"time": "Noon–6pm · optional", "title": "McDonald’s of New England pop-up", "type": "Outdoor event", "text": "The organizer lists a Saturday pop-up at Winterfest, with menu and prices to check on site. Keep Winterfair as the warm default. Choose curb drop-off only if you want a short outdoor stop.", "place": "Winterfest Hartford, Bushnell Park", "origin": "Hartford Union Station, 1 Union Place, Hartford", "mode": "driving", "cost": "Food and ride prices vary", "sources": ["winterfest"]},
   {"time": "4:50–6:40pm", "title": "Salute dinner and ride back", "type": "Door-to-door ride", "text": "Reserve 5:30pm if you want a fixed table. If you return to Candlewood after Winterfair, request pickup from the hotel. Request your return ride to Candlewood from inside Salute.", "place": "Salute, 100 Trumbull St, Hartford", "origin": "Hartford Union Station, 1 Union Place, Hartford", "mode": "driving", "cost": "Dinner plus two city rides", "sources": ["salute"], "meal": "salute"},
   {"time": "7:30pm · optional", "title": "Winter Wonderland Cabaret", "type": "Ticketed alternative", "text": "One-night holiday cabaret in the Hartford Stage lobby. Choose it only if seats and pricing work, and request rides both ways.", "place": "Hartford Stage, 50 Church St, Hartford", "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford", "mode": "driving", "cost": "Ticket and rides extra", "sources": ["cabaretCT"]}
  ]
 },
 {
  "id": "dec-13",
  "date": "Sun, Dec 13",
  "city": "Hartford",
  "title": "Food hall and an indoor holiday outing",
  "sub": "A warm Sunday with an early return to pack.",
  "walk": "Door-to-door rides",
  "budget": [68, 122],
  "label": "Indoor Sunday",
  "route": "Candlewood → Parkville Market → optional theater or Glow → Candlewood",
  "food": ["parkville"],
  "note": "Choose one afternoon event. Leave time to confirm Monday’s pre-dawn pickup.",
  stops:[
   {"time": "8:30–10:15am", "title": "Breakfast and Monday ride check", "type": "Hotel", "text": "Use the suite kitchen or order breakfast. Confirm a direct airport pickup for 5am Monday, including pickup address and current quote.", "place": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford", "cost": "$8–15 breakfast planning allowance", "sources": ["hotelCT"]},
   {"time": "11:15am–1:00pm", "title": "Ride to Parkville Market", "type": "Door-to-door ride", "text": "Use the main entrance for curb drop-off. Eat inside and request your next ride before leaving.", "place": "Parkville Market, 1400 Park St, Hartford", "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford", "mode": "driving", "cost": "Budget $10–18 per short city ride", "meal": "parkville"},
   {"time": "1:10–4:15pm · optional", "title": "A Christmas Carol at Hartford Stage", "type": "Door-to-door ride", "text": "The published Sunday matinee starts at 2pm. Check ticket price and availability. Choose this or Glow Hartford.", "place": "Hartford Stage, 50 Church St, Hartford", "origin": "Parkville Market, 1400 Park St, Hartford", "mode": "driving", "cost": "Ticket plus city rides", "sources": ["stageCT"]},
   {"time": "1:15–4:00pm · optional", "title": "Glow Hartford at the Convention Center", "type": "Door-to-door ride", "text": "Indoor holiday lights and market. The organizer lists Sunday timed entries from noon. A 2pm ticket fits after lunch. Choose this or Hartford Stage.", "place": "Connecticut Convention Center, 100 Columbus Blvd, Hartford", "origin": "Parkville Market, 1400 Park St, Hartford", "mode": "driving", "cost": "Timed ticket plus city rides", "sources": ["glowCT"]},
   {"time": "Afternoon · if needed", "title": "Shaving cream backup and hotel return", "type": "Door-to-door ride", "text": "If you missed Providence CVS and the hotel market has no shaving cream, check CVS stock before requesting a ride. Change the pickup origin to the venue you choose. Request another ride back to Candlewood.", "place": "CVS, 150 Washington St, Hartford", "origin": "Connecticut Convention Center, 100 Columbus Blvd, Hartford", "mode": "driving", "cost": "Two short rides plus purchase", "sources": ["cvsCT"]},
   {"time": "By 5:30–7:30pm", "title": "Return, have dinner and pack", "type": "Hotel", "text": "Request a direct ride back from your final stop. Use delivery or eat in the suite. Set alarms, confirm the 5am pickup and pack portable breakfast.", "place": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford", "cost": "Dinner, delivery and final ride", "sources": ["hotelCT"]}
  ]
 },
 {
  "id": "dec-14",
  "date": "Mon, Dec 14",
  "city": "Hartford → home",
  "title": "Direct ride to Bradley",
  "sub": "Keep the full airport buffer for your 8am flight.",
  "walk": "Door-to-door rides",
  "budget": [80, 128],
  "label": "8am flight from BDL",
  "route": "Candlewood → BDL → Houston → Corpus Christi",
  "food": [],
  "note": "All airport transfer times below are Eastern. Prebook pickup and wait in the hotel lobby.",
  stops:[
   {"time": "5:00–6:00am ET", "title": "Prearranged taxi or rideshare to Bradley", "type": "Door-to-door ride", "text": "Plan for 5am pickup and terminal arrival by 6am. If your driver cancels, request a second direct ride from the lobby. A separately arranged ride to Union Station and the 5:00am 30X arriving at 5:33am is a cheaper option only if coordinated in advance.", "place": "Bradley International Airport, Terminal A", "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford", "mode": "driving", "cost": "Direct ride planning allowance $50–90; optional 30X $1.75 plus ride to station", "sources": ["hotelCT", "flyer", "ct"]},
   {"time": "By 6:00am ET", "title": "Terminal A, security and breakfast", "type": "Airport", "text": "Have your ID and boarding pass ready. Eat your portable breakfast or allow time to buy something after security.", "place": "Bradley International Airport, Terminal A", "cost": "$8–12 airport breakfast allowance"},
   {time:'8:00am ET–11:07am CT',title:'UA413 · Bradley → Houston',type:'Booked travel',duration:'4h07 elapsed',text:'The itinerary’s 8am departure is Eastern and 11:07am arrival is Central. Find your next gate immediately at IAH: the connection is only 58 minutes. Aircraft and operating-carrier details can change; use the United app for current assignments.',cost:'Booked · flight fare not supplied'},
   {time:'12:05–1:16pm CT',title:'UA4049 · Houston → Corpus Christi',type:'Booked travel',duration:'1h11',text:'Board at IAH for the 12:05pm departure; arrive CRP 1:16pm Central. Allow $12–20 for lunch or a snack after reaching the gate or arriving home. Airline times remain the supplied reservation times until checked in United.',place:'Corpus Christi International Airport',cost:'Lunch allowance $12–20',shot:'A window view and one quiet closing frame. Keep your boarding pass and personal screens private.'}
  ]
 },
];
const FLIGHTS = [
 ['Dec 9','UA4187','CRP','5:20am CT','IAH','6:29am CT','1h09','GoJet · CRJ550','51m at IAH'],
 ['Dec 9','UA547','IAH','7:20am CT','ORD','10:10am CT','2h50','United · 737 MAX 9','1h49 at ORD'],
 ['Dec 9','UA4664','ORD','11:59am CT','PVD','3:34pm ET','2h35','SkyWest · E175','Arrival'],
 ['Dec 14','UA413','BDL','8:00am ET','IAH','11:07am CT','4h07','United · 737-700','58m at IAH'],
 ['Dec 14','UA4049','IAH','12:05pm CT','CRP','1:16pm CT','1h11','Mesa · E175','Home']
];

const SOUVENIRS = [
 {item:'Rhode Island Starbucks destination mug',where:'Starbucks · 1 Providence Place',state:'RI',low:20,high:25,status:'Retail planning allowance; price and stock unverified'},
 {item:'Connecticut Starbucks destination mug',where:'Starbucks · Hartford Marriott, 200 Columbus Blvd',state:'CT',low:20,high:25,status:'Retail planning allowance; price and stock unverified'},
 {item:'Vintage Rhode Island postcard',where:'RISD Store · 30 North Main Street; check shelf stock',state:'RI',low:1.50,high:1.50,status:'Official online catalog price; in-store stock unverified'},
 {item:'Greetings from Hartford / Connecticut magnet',where:'Wadsworth Museum Shop · during Saturday visit',state:'CT',low:6.95,high:6.95,status:'Official online catalog price; in-store stock unverified'},
 {item:'Small maker ornament or print',where:'Winterfair · Union Station',state:'CT',low:10,high:20,status:'Planning allowance, not a vendor quote'}
];

// Inclusive planning allowances for one traveler, not quoted menu prices.
const BUDGET_DAYS = [
  {
    "id": "dec-09",
    "date": "Wed, Dec 9",
    "meals": [
      [
        0,
        0
      ],
      [
        16,
        22
      ],
      [
        23,
        28
      ],
      [
        6,
        10
      ]
    ],
    "bus": [
      0,
      0
    ],
    "busNote": "Direct PVD pickup",
    "note": "Breakfast at home; ORD lunch, arrival dinner and a coffee/snack.",
    "ride": [
      30,
      45
    ]
  },
  {
    "id": "dec-10",
    "date": "Thu, Dec 10",
    "meals": [
      [
        14,
        20
      ],
      [
        16,
        20
      ],
      [
        20,
        25
      ],
      [
        5,
        10
      ]
    ],
    "bus": [
      0,
      0
    ],
    "busNote": "Five to six local rides; optional detours extra",
    "note": "Ellie’s signature sandwich, East Side Pockets falafel-wrap lunch, Trinity dinner and Ceremony coffee. The $16–20 envelope leaves room above the verified $11 sample online wrap total.",
    "ride": [
      50,
      108
    ]
  },
  {
    "id": "dec-11",
    "date": "Fri, Dec 11",
    "meals": [
      [
        8,
        12
      ],
      [
        12,
        16
      ],
      [
        16,
        20
      ],
      [
        4,
        7
      ]
    ],
    "bus": [
      0,
      0
    ],
    "busNote": "Station and evening rides; optional hockey rides extra",
    "note": "Modest breakfast, station lunch, casual dinner. Hotel credit is not deducted.",
    "ride": [
      40,
      72
    ]
  },
  {
    "id": "dec-12",
    "date": "Sat, Dec 12",
    "meals": [
      [
        8,
        15
      ],
      [
        14,
        18
      ],
      [
        25,
        37
      ],
      [
        6,
        10
      ]
    ],
    "bus": [
      0,
      0
    ],
    "busNote": "Up to five short rides; skip optional stops to reduce rides",
    "note": "Breakfast from the suite kitchen or delivery. Food allowances exclude event tickets and rides.",
    "ride": [
      50,
      90
    ]
  },
  {
    "id": "dec-13",
    "date": "Sun, Dec 13",
    "meals": [
      [
        8,
        15
      ],
      [
        16,
        21
      ],
      [
        18,
        24
      ],
      [
        6,
        10
      ]
    ],
    "bus": [
      0,
      0
    ],
    "busNote": "Food hall, one afternoon venue and hotel return",
    "note": "Breakfast from the suite kitchen or delivery. Food allowances exclude event tickets and rides.",
    "ride": [
      30,
      72
    ]
  },
  {
    "id": "dec-14",
    "date": "Mon, Dec 14",
    "meals": [
      [
        6,
        8
      ],
      [
        18,
        24
      ],
      [
        0,
        0
      ],
      [
        6,
        8
      ]
    ],
    "bus": [
      0,
      0
    ],
    "busNote": "Direct airport ride; request a quote",
    "note": "Portable breakfast, airport lunch/snacks; dinner at home, outside trip budget.",
    "ride": [
      50,
      90
    ]
  }
];
