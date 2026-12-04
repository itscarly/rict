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
 riptaFeed:{name:"RIPTA · dated official GTFS schedules",url:"https://www.ripta.com/RIPTA-GTFS.zip",kind:"Transit"},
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
    "walk": "Short walks at stops",
    "budget": [
      48,
      68
    ],
    "label": "Arrival day",
    "route": "PVD → Providence Station → CVS at Providence Place → Kennedy Plaza → Hilton",
    "food": [
      "barley"
    ],
    "note": "Buy shaving cream this afternoon as part of your arrival. Local times are Eastern after you land.",
    "stops": [
      {
        "time": "3:20am CT",
        "title": "Arrive at Corpus Christi airport",
        "type": "Booked travel",
        "duration": "2-hour airport buffer",
        "text": "Target arrival for the supplied 5:20am flight. Arrange transport the night before. Have your sandwich and coffee at home; no Corpus Christi breakfast purchase is budgeted.",
        "place": "Corpus Christi International Airport",
        "cost": "Breakfast at home · $0 trip spending",
        "shot": "Film your bag and the departures board only after checking that no booking code, barcode, or ID is visible."
      },
      {
        "time": "5:20am–3:34pm",
        "title": "CRP → Houston → Chicago → Providence",
        "type": "Booked travel",
        "duration": "All airport times local",
        "text": "UA4187: CRP 5:20am → IAH 6:29am. UA547: IAH 7:20am → ORD 10:10am. UA4664: ORD 11:59am → PVD 3:34pm. Houston connection 51 minutes; Chicago 1h49. Go directly to your next gate at IAH. Buy lunch at ORD after finding the gate; allow $15–20.",
        "cost": "Flights booked · fare not supplied",
        "shot": "Window view and a short terminal establishing shot. Keep strangers, boarding passes, and personal screens out of frame."
      },
      {
        "time": "4:08pm or 4:53pm",
        "title": "RIPTA 66 from PVD to Providence Station",
        "type": "Public transit",
        "text": "Board Route 66 toward Providence Station at TF Green Airport (Arrivals). The 4:08pm trip reaches Park Row West at 4:35pm; take it only if you have your bags. The 4:53pm trip reaches Park Row West at 5:20pm. The next published trip is 5:44pm → 6:05pm. Stay on past Kennedy Plaza for this first stop.",
        "place": "Providence Station, 100 Gaspee St, Providence",
        "cost": "$2 with Wave or exact cash",
        "sources": [
          "riptaFeed",
          "wave"
        ],
        "origin": "Rhode Island T. F. Green International Airport",
        "mode": "transit"
      },
      {
        "time": "4:45–5:10pm or 5:30–5:55pm",
        "title": "Buy shaving cream at CVS · Providence Place",
        "type": "Itinerary stop",
        "text": "Use the Francis Street entrance and allow roughly 5–10 minutes from Park Row West to the mall, then follow the indoor directory to CVS #1010. Buy travel-size shaving cream in the retail section. Aim to finish before 7pm; CVS’s locator lists an 8pm retail close. For a significant flight delay, check CVS at 291 Thayer Street, which CVS lists with later retail hours. From Kennedy Plaza take Route 1 or 40 to Tunnel & Thayer if service is running, then return downtown for 27 or 28 to La Salle Square.",
        "place": "CVS, 39 Providence Place, Providence",
        "cost": "Shelf price and stock vary",
        "sources": [
          "cvsRI",
          "mall",
          "riptaFeed"
        ]
      },
      {
        "time": "5:17pm or 6:03pm",
        "title": "Bus from the mall to Kennedy Plaza",
        "type": "Public transit",
        "text": "Use the Providence Place Mall stop (017040) toward downtown. Scheduled options after shopping include the 5:17pm Route 50 arriving 5:23pm and the 6:03pm Route 56 arriving 6:09pm. Use live departures if shopping runs longer.",
        "place": "Kennedy Plaza, Providence",
        "cost": "Wave rides within 60 minutes of first tap are included; otherwise $2",
        "sources": [
          "riptaFeed",
          "wave"
        ],
        "origin": "CVS, 39 Providence Place, Providence",
        "mode": "transit"
      },
      {
        "time": "5:30pm or 6:15pm",
        "title": "Bus to La Salle Square by the Hilton",
        "type": "Public transit",
        "text": "At Kennedy Plaza Stop W take the next outbound 27 or 28 to La Salle Square (Broadway before Service Rd). The 5:30pm 28 arrives at 5:33pm; the 6:15pm 27 arrives at 6:17pm. From La Salle Square allow about 2–5 minutes to the Hilton entrance. Check in and have dinner indoors.",
        "place": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence",
        "cost": "Wave transfer window applies; $6 daily cap",
        "sources": [
          "riptaFeed",
          "wave",
          "hotelRI"
        ],
        "origin": "Kennedy Plaza, Providence",
        "mode": "transit"
      }
    ]
  },
  {
    "id": "dec-10",
    "date": "Thu, Dec 10",
    "city": "Providence",
    "title": "Providence indoors",
    "sub": "State House if confirmed, Providence Place, student lunch and RISD.",
    "walk": "Short walks at stops",
    "budget": [
      46,
      66
    ],
    "label": "Museum evening",
    "route": "Hilton → State House → Providence Place → Thayer Street → RISD → Hilton",
    "food": [
      "east-pockets",
      "trinity"
    ],
    "note": "Take buses between neighborhoods and wait indoors where practical. Shaving cream is scheduled for Wednesday.",
    "stops": [
      {
        "time": "8:15–9:15am",
        "title": "Breakfast at the hotel",
        "type": "Food",
        "text": "Ask about the $10 food-and-beverage credit and eligibility. Budget breakfast if it does not apply.",
        "place": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence",
        "cost": "$8–15 planning allowance",
        "sources": [
          "hotelRI"
        ]
      },
      {
        "time": "9:05–10:00am",
        "title": "Bus to your confirmed State House tour",
        "type": "Public transit",
        "text": "From La Salle Square (Broadway opposite Atwells), aim for the 9:10am Route 28, reaching Kennedy Plaza Stop W at 9:13am. Transfer to the 9:25am Route 56 at Stop V and get off at Gaspee & Smith at 9:28am. Use the Smith Street entrance and allow time for security before the 10–11am tour.",
        "place": "Rhode Island State House, 82 Smith St, Providence",
        "cost": "$2 Wave fare within the transfer window",
        "sources": [
          "riptaFeed",
          "wave",
          "statehouse"
        ],
        "origin": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence",
        "mode": "transit"
      },
      {
        "time": "11:05am–noon",
        "title": "Providence Place · Rhode Island mug",
        "type": "Itinerary stop",
        "text": "From the State House, use the next downtown 50, 56 or 57 that serves Providence Place Mall, or keep this optional if the bus wait is long. Check Starbucks while inside. The shaving cream errand is on Wednesday.",
        "place": "Providence Place, Providence",
        "cost": "Mug allowance $21–27; bus fare counts toward Wave cap",
        "sources": [
          "mall",
          "starbucksRI",
          "riptaFeed"
        ]
      },
      {
        "time": "Noon–1:45pm",
        "title": "Bus to East Side Pockets for lunch",
        "type": "Public transit",
        "text": "Take a downtown 50, 56 or 57 from Providence Place back to Kennedy Plaza. At the plaza take Route 1 or 40 toward the East Side, get off at Tunnel & Thayer and use the short walk to the restaurant.",
        "place": "East Side Pockets, 278 Thayer St, Providence",
        "cost": "Wave $2 per hour of rides, $6 daily cap",
        "sources": [
          "riptaFeed",
          "wave",
          "pocketsHours"
        ],
        "origin": "Providence Place, Providence",
        "mode": "transit",
        "meal": "east-pockets"
      },
      {
        "time": "4:35–7:00pm",
        "title": "Bus down College Hill to free RISD evening",
        "type": "Public transit",
        "text": "Spend the afternoon indoors or take a hotel break. From Thayer, use a downtown 1 or 40 to Tunnel before S Main and continue to the North Main entrance. If starting at the Hilton, use 27 or 28 to Kennedy Plaza and Route 1 or 40 eastbound to Tunnel after S Main. Free admission begins at 5pm.",
        "place": "RISD Museum, 20 North Main St, Providence",
        "cost": "Free admission; Wave daily cap $6",
        "sources": [
          "riptaFeed",
          "wave",
          "risd"
        ],
        "origin": "Tunnel & Thayer, Providence",
        "mode": "transit"
      },
      {
        "time": "7:00–8:00pm",
        "title": "Bus back to the hotel",
        "type": "Public transit",
        "text": "Take a downtown tunnel bus to Kennedy Plaza, then outbound 27 or 28 from Stop W to La Salle Square. Wait in the museum until your bus is approaching when possible. Eat at the Hilton or order food after returning.",
        "place": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence",
        "cost": "Wave daily cap $6",
        "sources": [
          "riptaFeed",
          "wave"
        ],
        "origin": "RISD Museum, 20 North Main St, Providence",
        "mode": "transit"
      },
      {
        "time": "Afternoon · optional",
        "title": "Goodwill bins if you want a longer bus outing",
        "type": "Itinerary stop",
        "text": "The existing outlet is open Thursday 9am–6pm. Use the transit directions to check the live route and final stop-to-door distance. Swap this for the College Hill afternoon only if the bus and walking conditions work.",
        "place": "Goodwill Outlet, 100 Houghton St, Providence",
        "cost": "Wave daily cap $6; purchases separate",
        "sources": [
          "goodwillBins",
          "riptaFeed"
        ],
        "origin": "Kennedy Plaza, Providence",
        "mode": "transit"
      }
    ]
  },
  {
    "id": "dec-11",
    "date": "Fri, Dec 11",
    "city": "Providence → Hartford",
    "title": "Train day, then downtown Hartford",
    "sub": "Preserve the booked trains and stay warm during the transfer.",
    "walk": "Short walks at stops",
    "budget": [
      30,
      53
    ],
    "label": "Booked rail",
    "route": "Hilton → RIPTA 28/66 → Providence Station → Amtrak → Hartford Route 38C → Candlewood",
    "food": [
      "bears"
    ],
    "note": "Preserve both booked trains. Friday local buses use the downtown Hartford hotel.",
    "stops": [
      {
        "time": "7:30–8:30am",
        "title": "Breakfast and early checkout",
        "type": "Hotel",
        "text": "Eat, pack and leave the lobby in time for the 8:40am bus.",
        "place": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence",
        "cost": "$8–15 breakfast allowance",
        "sources": [
          "hotelRI"
        ]
      },
      {
        "time": "8:35–9:10am",
        "title": "RIPTA 28 → 66 to Providence Station",
        "type": "Public transit",
        "text": "Board the 8:40am Route 28 at La Salle Square (Broadway opposite Atwells). It reaches Kennedy Plaza Stop W at 8:43am. At Stop Y take the 9:00am Route 66 toward Providence Station and get off at Park Row West at 9:05am. If the transfer is disrupted, check northbound 50 or 56 to Gaspee at Providence Station. Be inside by 9:30am.",
        "place": "Providence Station, 100 Gaspee St, Providence",
        "cost": "$2 Wave fare for both scheduled buses within 60 minutes",
        "sources": [
          "riptaFeed",
          "wave"
        ],
        "origin": "Hilton Garden Inn Providence Downtown Convention Center, 21 Atwells Ave, Providence",
        "mode": "transit"
      },
      {
        "time": "10:01–11:56am",
        "title": "Northeast Regional 93",
        "type": "Booked travel",
        "duration": "Providence → New Haven",
        "text": "Board your reserved coach train. Keep the Amtrak eTicket available in the app and carry ID. Confirm the track from station displays; track numbers are not fixed in this plan.",
        "cost": "Booked · $93 total for both train segments",
        "shot": "Window scenery and a train exterior after you have confirmed boarding. Never film ticket QR codes."
      },
      {
        "time": "11:56am–1:36pm",
        "title": "Stay inside New Haven Union Station",
        "type": "Connection",
        "duration": "1h40 protected connection",
        "text": "Use the restroom, eat a station sandwich or packed lunch, and check the departure board. Allow $10–15 for lunch. Be ready around 1:05pm and follow boarding announcements for train 56. Do not travel downtown for pizza during this connection.",
        "place": "New Haven Union Station",
        "cost": "Lunch allowance $10–15"
      },
      {
        "time": "1:36–2:14pm",
        "title": "Vermonter 56 to Hartford",
        "type": "Booked travel",
        "duration": "38 min",
        "text": "Remain with your bags and get ready before Hartford Union Station. If train 93 runs late, contact Amtrak before choosing a replacement service; the booked Vermonter ticket is not automatically a ticket for any train.",
        "place": "Hartford Union Station",
        "cost": "Booked"
      },
      {
        "time": "2:35–3:00pm",
        "title": "Route 38C from Union Station to Candlewood",
        "type": "Public transit",
        "text": "Wait inside Hartford Union Station. Board the 2:35pm 38C marked CTtransit at Union Place and get off at Market St at Pequot St at 2:43pm. Backup 2:55 → 3:03pm. Allow a short walk along Market Street to 370 Market St. Check-in starts at 3pm.",
        "place": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford",
        "cost": "$1.75 local fare or $3.50 all-day pass",
        "sources": [
          "ctSchedule",
          "ct",
          "hotelCT"
        ],
        "origin": "Hartford Union Station, 1 Union Place, Hartford",
        "mode": "transit"
      },
      {
        "time": "4:45–6:20pm",
        "title": "Bus downtown for Winterfest and dinner",
        "type": "Public transit",
        "text": "Take the 4:46pm Route 38 from Market St at Travelers toward Union Station and get off at Central Row at Main St. Winterfest is optional given the outdoor block. For dinner, use the closest open downtown stop and head inside Bear’s at 25 Front St. Return on 38C from Main St at Atheneum Sq at 6:40pm to Market St at Pequot at 6:43pm, or use the hockey option below.",
        "place": "Bear’s Smokehouse, 25 Front St, Hartford",
        "cost": "Friday local pass or $1.75 per two-hour window",
        "sources": [
          "ctSchedule",
          "ct",
          "winterfest",
          "bearsMenu"
        ],
        "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford",
        "mode": "transit",
        "meal": "bears"
      },
      {
        "time": "7pm · optional",
        "title": "Wolf Pack College Night",
        "type": "Itinerary stop",
        "text": "Use indoor time at the arena. For the return, take Route 42 northbound from Main St at opp Church St at 10:45pm and get off at Main St at Dunkin Donuts Park at 10:46pm. A later pair is 11:45 → 11:46pm. There is still a short walk to Candlewood; skip hockey if you want to use the earlier 38C closer to the hotel. Check departures before entering the arena.",
        "place": "PeoplesBank Arena, 1 Civic Center Plaza, Hartford",
        "cost": "Ticket extra; $3 hot dogs through first intermission",
        "sources": [
          "ctSchedule",
          "ct",
          "wolfGame",
          "wolfOffer",
          "wolfDeals"
        ]
      }
    ]
  },
  {
    "id": "dec-12",
    "date": "Sat, Dec 12",
    "city": "Hartford",
    "title": "Museum and indoor holiday market",
    "sub": "Use Route 38 between Candlewood, the Wadsworth and Winterfair.",
    "walk": "Short walks at stops",
    "budget": [
      62,
      90
    ],
    "label": "Museum ticket received",
    "route": "Candlewood → Route 38 → Wadsworth → Winterfair → Route 38C → Candlewood",
    "food": [
      "bloom",
      "salute"
    ],
    "note": "Use Route 38 around the downtown core. Combine nearby indoor stops so short walks substitute for transfers only within the same block.",
    "stops": [
      {
        "time": "8:00–9:15am",
        "title": "Breakfast in the suite",
        "type": "Hotel",
        "text": "Use groceries in the suite kitchen, or order breakfast.",
        "place": "Candlewood Suites Hartford Downtown, 370 Market St",
        "cost": "$8–15 planning allowance",
        "sources": [
          "hotelCT"
        ]
      },
      {
        "time": "9:40–10:00am",
        "title": "Route 38 to the Wadsworth",
        "type": "Public transit",
        "text": "Board the 9:46am Route 38 at Market St at Travelers. Get off at Central Row at Main St at 9:49am and allow a few minutes to the museum entrance.",
        "place": "Wadsworth Atheneum, 600 Main St, Hartford",
        "cost": "$1.75 or $3.50 local all-day pass",
        "sources": [
          "ctSchedule",
          "ct"
        ],
        "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford",
        "mode": "transit"
      },
      {
        "time": "10:00–11:45am",
        "title": "Wadsworth · Festival of Trees and Traditions",
        "type": "Ticket received",
        "text": "Use your $0 Dec 12 general admission ticket. Saturday family activities run 10am–2pm. Visit the shop while you are inside.",
        "place": "Wadsworth Atheneum, 600 Main St, Hartford",
        "cost": "$0 admission",
        "sources": [
          "wadsFestival",
          "wads"
        ]
      },
      {
        "time": "11:45am–12:30pm",
        "title": "Lunch downtown",
        "type": "Itinerary stop",
        "text": "Stay near the museum for lunch or use a nearby café. Bloom Bake Shop is an optional café if the few blocks of walking are comfortable. Check mug availability before adding the Marriott stop.",
        "place": "Downtown Hartford",
        "cost": "Lunch and optional mug purchase",
        "sources": [
          "bloomMenu",
          "starbucksCT"
        ]
      },
      {
        "time": "12:45–2:40pm",
        "title": "Route 38 to Winterfair inside Union Station",
        "type": "Public transit",
        "text": "Board the 12:49pm Route 38 from Central Row at Main St to Union Station, arriving at 12:55pm. Winterfair is inside the Great Hall. For a direct hotel return, board the 2:35pm 38C at Union Place and get off at Market St at Pequot at 2:43pm.",
        "place": "Hartford Union Station, 1 Union Place, Hartford",
        "cost": "Covered by local day pass",
        "sources": [
          "ctSchedule",
          "ct",
          "winterfair"
        ],
        "origin": "Wadsworth Atheneum, 600 Main St, Hartford",
        "mode": "transit"
      },
      {
        "time": "Noon–6pm · optional",
        "title": "Winterfest McDonald’s pop-up",
        "type": "Itinerary stop",
        "text": "This event is outdoors at Bushnell Park. Keep the indoor market as the main stop; visit the pop-up only if you are comfortable with the short walk from Union Station and being outside.",
        "place": "Winterfest Hartford, Bushnell Park",
        "cost": "Food prices vary",
        "sources": [
          "winterfest"
        ]
      },
      {
        "time": "5:15–7:05pm",
        "title": "Salute dinner and bus home",
        "type": "Public transit",
        "text": "If returning downtown from Candlewood for dinner, check Route 38 from Market St at Travelers to Central Row. Salute is at 100 Trumbull. Return on the 7:00pm 38C from Main St at Atheneum Sq to Market St at Pequot at 7:03pm. Wait inside until departure time approaches.",
        "place": "Salute, 100 Trumbull St, Hartford",
        "cost": "Dinner plus local fare or day pass",
        "sources": [
          "ctSchedule",
          "ct",
          "salute"
        ],
        "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford",
        "mode": "transit",
        "meal": "salute"
      },
      {
        "time": "7:30pm · optional",
        "title": "Winter Wonderland Cabaret",
        "type": "Itinerary stop",
        "text": "One-night ticketed cabaret at Hartford Stage. Check the last nearby bus before buying a ticket. Late buses from Main St at opp Church St serve the Dunkin Donuts Park stop with a short final walk to Candlewood.",
        "place": "Hartford Stage, 50 Church St, Hartford",
        "cost": "Ticket extra; day pass covers local buses",
        "sources": [
          "ctSchedule",
          "ct",
          "cabaretCT"
        ]
      }
    ]
  },
  {
    "id": "dec-13",
    "date": "Sun, Dec 13",
    "city": "Hartford",
    "title": "Food hall and an indoor holiday outing",
    "sub": "A warm Sunday with an early return to pack.",
    "walk": "Short walks at stops",
    "budget": [
      43,
      60
    ],
    "label": "Indoor Sunday",
    "route": "Candlewood → Route 38 → Route 31 → Parkville Market → downtown event → 38C home",
    "food": [
      "parkville"
    ],
    "note": "Use the 11:30am Route 31 to make the 2pm show possible. Leave time to check the Monday bus alerts.",
    "stops": [
      {
        "time": "8:30–10:45am",
        "title": "Breakfast and the airport bus check",
        "type": "Itinerary stop",
        "text": "Use the suite kitchen or order breakfast. Save the stops and check CTtransit alerts for Monday’s 4:46am Route 38 and 5am Bradley Flyer.",
        "place": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford",
        "cost": "$8–15 breakfast allowance",
        "sources": [
          "ctSchedule",
          "ct",
          "hotelCT"
        ]
      },
      {
        "time": "11:20am–noon",
        "title": "Route 38 → 31 to Parkville Market",
        "type": "Public transit",
        "text": "Take the 11:21am Route 38 from Market St at Travelers to Central Row at Main St at 11:24am. Transfer to the 11:30am Route 31 to Charter Oak Marketplace at Main St at Pearl St. Get off at Park St at opp Bartholomew Ave at 11:42am, then make the short walk to the market.",
        "place": "Parkville Market, 1400 Park St, Hartford",
        "cost": "$1.75 two-hour fare or $3.50 all-day pass",
        "sources": [
          "ctSchedule",
          "ct"
        ],
        "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford",
        "mode": "transit"
      },
      {
        "time": "11:50am–1:15pm",
        "title": "Lunch inside Parkville Market",
        "type": "Itinerary stop",
        "text": "Eat inside and check the inbound 31 before leaving for the afternoon event.",
        "place": "Parkville Market, 1400 Park St, Hartford",
        "cost": "Lunch allowance $16–24",
        "sources": [],
        "meal": "parkville"
      },
      {
        "time": "1:25–1:40pm",
        "title": "Route 31 back downtown",
        "type": "Public transit",
        "text": "Board the 1:25pm downtown Route 31 at Park St at Parkville Station and ride to Main St at 750 Main St at 1:40pm. Allow a short walk to your chosen venue; choose a later Glow entry if the connection is delayed.",
        "place": "750 Main St, Hartford",
        "cost": "Covered by the local day pass",
        "sources": [
          "ctSchedule",
          "ct"
        ],
        "origin": "Parkville Market, 1400 Park St, Hartford",
        "mode": "transit"
      },
      {
        "time": "2:00pm · choose one",
        "title": "A Christmas Carol or Glow Hartford",
        "type": "Itinerary stop",
        "text": "Hartford Stage’s matinee is at 2pm at 50 Church St. Glow Hartford has timed entries at the Connecticut Convention Center, 100 Columbus Blvd. Pick one indoor event and check ticket availability before committing.",
        "place": "Downtown Hartford",
        "cost": "Optional ticket extra",
        "sources": [
          "stageCT",
          "glowCT"
        ]
      },
      {
        "time": "4:14pm or 4:49pm",
        "title": "Route 38C back to Candlewood",
        "type": "Public transit",
        "text": "Board 38C at Main St at Atheneum Sq for Market St at Pequot. The two scheduled departures arrive at 4:17pm and 4:52pm. If the event runs late, check the next live departure. Return to the hotel for dinner and packing.",
        "place": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford",
        "cost": "Covered by local day pass",
        "sources": [
          "ctSchedule",
          "ct"
        ],
        "origin": "Main St at Atheneum Square, Hartford",
        "mode": "transit"
      }
    ]
  },
  {
    "id": "dec-14",
    "date": "Mon, Dec 14",
    "city": "Hartford → home",
    "title": "Public buses to Bradley",
    "sub": "Keep the full airport buffer for your 8am flight.",
    "walk": "Short walks at stops",
    "budget": [
      32,
      44
    ],
    "label": "8am flight from BDL",
    "route": "Candlewood → Route 38 → Union Station → Bradley Flyer 30X → BDL",
    "food": [],
    "note": "The published bus transfer is five minutes. Leave a backup margin and verify both trips before bed.",
    "stops": [
      {
        "time": "4:40–5:33am ET",
        "title": "Route 38 → Bradley Flyer 30X",
        "type": "Public transit",
        "text": "Be at Market St at Travelers before the 4:46am Route 38 to Union Station. It is scheduled at Union Place at 4:55am. At the same station stop, board the 5:00am 30X marked Bradley International Airport. Terminal A arrival is 5:33am. The transfer is tight. To eliminate that connection, use the direct walk to Union Station only if you can safely manage about 15–20 minutes outside, and arrive by 4:45am. If missed, the 5:40am 30X arrives at 6:13am, 13 minutes past the planned airport arrival. Check live service and alerts before leaving.",
        "place": "Bradley International Airport, Terminal A",
        "cost": "$1.75 two-hour local fare for the scheduled connection",
        "sources": [
          "ctSchedule",
          "ct",
          "flyer",
          "hotelCT"
        ],
        "origin": "Candlewood Suites Hartford Downtown, 370 Market St, Hartford",
        "mode": "transit"
      },
      {
        "time": "By 6:00am ET",
        "title": "Terminal A, security and breakfast",
        "type": "Airport",
        "text": "Have your ID and boarding pass ready. Eat your portable breakfast or allow time to buy something after security.",
        "place": "Bradley International Airport, Terminal A",
        "cost": "$8–12 airport breakfast allowance"
      },
      {
        "time": "8:00am ET–11:07am CT",
        "title": "UA413 · Bradley → Houston",
        "type": "Booked travel",
        "duration": "4h07 elapsed",
        "text": "The itinerary’s 8am departure is Eastern and 11:07am arrival is Central. Find your next gate immediately at IAH: the connection is only 58 minutes. Aircraft and operating-carrier details can change; use the United app for current assignments.",
        "cost": "Booked · flight fare not supplied"
      },
      {
        "time": "12:05–1:16pm CT",
        "title": "UA4049 · Houston → Corpus Christi",
        "type": "Booked travel",
        "duration": "1h11",
        "text": "Board at IAH for the 12:05pm departure; arrive CRP 1:16pm Central. Allow $12–20 for lunch or a snack after reaching the gate or arriving home. Airline times remain the supplied reservation times until checked in United.",
        "place": "Corpus Christi International Airport",
        "cost": "Lunch allowance $12–20",
        "shot": "A window view and one quiet closing frame. Keep your boarding pass and personal screens private."
      }
    ]
  }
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
      4,
      6
    ],
    "busNote": "RIPTA 66 and downtown connections",
    "note": "Breakfast at home; ORD lunch, arrival dinner and a coffee/snack."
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
      4,
      6
    ],
    "busNote": "RIPTA across Providence; Wave cap",
    "note": "Ellie’s signature sandwich, East Side Pockets falafel-wrap lunch, Trinity dinner and Ceremony coffee. The $16–20 envelope leaves room above the verified $11 sample online wrap total."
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
      3.75,
      5.5
    ],
    "busNote": "RIPTA 28/66 and Hartford Route 38C",
    "note": "Modest breakfast, station lunch, casual dinner. Hotel credit is not deducted."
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
      1.75,
      3.5
    ],
    "busNote": "Hartford Route 38 and 38C",
    "note": "Breakfast from the suite kitchen or delivery. Food allowances exclude event tickets and rides."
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
      1.75,
      3.5
    ],
    "busNote": "Hartford Routes 38 and 31",
    "note": "Breakfast from the suite kitchen or delivery. Food allowances exclude event tickets and rides."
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
      1.75,
      1.75
    ],
    "busNote": "Route 38 → 30X to Bradley",
    "note": "Portable breakfast, airport lunch/snacks; dinner at home, outside trip budget."
  }
];
