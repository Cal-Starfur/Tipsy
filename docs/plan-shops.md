# The shops past the Flats

1,145 shops in 11 hoods, 81 trades. A trade may stand in several hoods; no name is used twice, and each hood has its own names and colours.
Made from the game (`PLAN_SHOPS`, `planShops`), 2026-12-31. They have no rooms yet. Sugar Hill's and University's give orders (below, "How they come to life"); the other hoods' are fronts for now.
Bare ground still to cover along their blocks: `node tools/review/shop_gaps.js` (queue `ul-shop-gaps`).

| Hood | Shops | Trades |
|---|---|---|
| Little Harbor | 152 | 54 |
| Market Dist. | 57 | 31 |
| Meridian Hts. | 85 | 47 |
| Old Town | 177 | 56 |
| Palm Gardens | 118 | 52 |
| Scooter Row | 123 | 46 |
| Sugar Hill | 77 | 34 |
| Sunset Terrace | 150 | 52 |
| The Bluffs | 86 | 37 |
| University | 73 | 38 |
| University (boutique block behind Pier Plaza) | 33 | 12 |
| Warehouse Dist. | 14 | 11 |

## How they come to life

The code is one section of the game, "PLAN LIFE", which hands the plan's shops and houses to the Flats' own orders, doors, residents and shoppers.

- **Which hoods**: `PLAN_LIFE.hoods` (now Sugar Hill and University). Add a hood's name for a later season; nothing else is needed.
- **When**: a shop or house joins once its own slice is open (`sliceCellAt`, `hoodLockAllows`), the moment it opens. Until the first slice opens nothing is added and the Flats' orders are what they were.
- **Shops**: a shop with a door the kit can open gives orders from a mat on the pavement in front of it, with a pin, a shopkeeper (`PLAN_LIFE.staff`), goodwill and rating kept under its name as a Flats shop's. What it sends comes from
  its trade: the Flats' menu, or `PLAN_LIFE.trade` for a trade the Flats has none of. The day's board spreads them apart as it does the Flats', after the Flats' own are set.
- **Left out**: Pier Plaza's six (a terrace of tables before each door, no room for a mat), and a mat that an overpass would hide (Campus Sushi, Seminar Decks, Campus Tattoo).
- **Houses**: each that faces the street's view takes deliveries at its front path, has a household who are seen coming and going, and an address: a number from where it stands and one of its hood's street names (`HOODS`), since the plan's streets have no names of their own.
- **Orders**: a plan shop always sends to a plan house; a Flats shop sends 3 in 10 (`share`) to one in reach. A house is taken only if the GPS route to it stays inside what is open, and one within `drive` by road first. Time allowed is the Flats' own sum on that route.
- **A door's key**: a house is known by its block and where its door is, a shop by its name, never by a place in a list, so the houses can be laid again.
- **Saved**: nothing new. Goodwill is `tpCollect.shops[name]`, open slices come from the missions done.
- **To see it**: `HOOD_LOCK.session.add(sliceId(3, 0)); sliceSync()` opens Sugar Hill 1 until the page is reloaded; `tpProfile.missionsCompleted.add('pier-fry'); tpSaveProfile(); sliceSync()` opens it for good (`'campus-radio'`: University A).

## Little Harbor (152)

- **Antiques**: Keel Antiques
- **Art**: Gull Point Paints
- **Bait**: Dory Tackle, Harbormast Angling, Kittiwake Angling, Mooring Angling, Net Loft Angling, Rigger's Tackle, Spindrift Tackle
- **Bakery**: Capstan Bakehouse, Wharfside Bakehouse, Wharfside Bread
- **Bank**: Bosun's Bank
- **Bikes**: Keel Wheels, Lighthouse Wheels, Net Loft Cycles
- **Boba**: Cutlass Bubbles, Net Loft Bubbles
- **Books**: Ebb Books
- **Burgers**: Capstan Shakes, Jetty Burgers, Oyster Bed Patties, Wharfside Burgers
- **Butchers**: Ebb Meats, Gull Point Sausages, Kittiwake Butchers, Mooring Butchers, Oyster Bed Meats, Skipper's Sausages, Starboard Meats
- **Candles**: Foghorn Candles
- **Chandlery**: Barnacle Rope, Ebb Rope, Fathom Rope, Foghorn Outfitter, Foghorn Rope, Keel Outfitter, Starboard Chandlery, Trawler Outfitter
- **Cinema**: Lighthouse Pictures
- **Cleaners**: Capstan Cleaners, Ebb Pressing, Harbormast Cleaners, Keel Cleaners, Kittiwake Pressing, Mooring Garment, Net Loft Pressing, Spindrift Cleaners, Trawler Garment
- **Clocks**: Mooring Clocks
- **Comics**: Barnacle Panels, Gull Point Comics, Gull Point Panels, Lighthouse Heroes, Lighthouse Panels, Net Loft Panels, Skipper's Comics, Starboard Comics
- **Creamery**: Jetty Creamery, Trawler Creamery
- **Dance**: Gull Point Ballet
- **Diner**: Jetty Grill, Keel Diner, Net Loft Lunch, Rigger's Diner, Wharfside Grill
- **Exchange**: Keel Pawn
- **Fabrics**: Kittiwake Fabrics
- **Fish**: Capstan Seafood, Ebb Oysters, Fathom Seafood, Foghorn Oysters
- **Fitness**: Rigger's Gym
- **Frames**: Cutlass Gallery
- **Furniture**: Rigger's Home
- **Garage**: Spindrift Motors
- **Grocer**: Gull Point Produce, Kittiwake Greens
- **Hair**: Wharfside Curls
- **Ironworks**: Keel Ironworks
- **Jewels**: Bosun's Gems, Bosun's Jewels, Gull Point Jewels, Rigger's Gold, Skipper's Gems, Trawler Gold
- **Kites**: Skipper's Kites
- **Laundry**: Anchor Suds, Capstan Washhouse, Cutlass Washhouse, Foghorn Washhouse, Harbormast Suds, Lighthouse Washhouse, Mooring Washhouse, Net Loft Laundry, Oyster Bed Laundry, Trawler Laundry
- **Law**: Capstan Accounts, Ebb Accounts, Harbormast Accounts, Jetty Accounts, Net Loft Chambers, Oyster Bed Chambers, Rigger's Law
- **Locks**: Ebb Locksmith, Wharfside Keys
- **Music**: Barnacle Music, Foghorn Music, Foghorn Pianos, Gull Point Pianos, Oyster Bed Guitars, Rigger's Pianos, Starboard Pianos
- **Nails**: Kittiwake Nails
- **News**: Ebb Kiosk
- **Pets**: Trawler Pets
- **Phones**: Harbormast Phones, Net Loft Gadgets
- **Photo**: Barnacle Portraits, Foghorn Portraits, Net Loft Photo, Starboard Cameras
- **Pigeons**: Trawler Feathers
- **Pizza**: Barnacle Pizzeria
- **Pub**: Bosun's Tavern, Dory Tavern, Harbormast Tavern, Kittiwake Arms, Net Loft Alehouse
- **Records**: Anchor Records, Net Loft Records
- **Rooms**: Cutlass Rooms
- **Rugs**: Jetty Rugs
- **Shoes**: Dory Sneakers, Jetty Shoes, Kittiwake Sneakers, Lighthouse Sneakers
- **Skate**: Bosun's Skate, Ebb Decks
- **Spices**: Capstan Pepper, Trawler Saffron
- **Tacos**: Kittiwake Taqueria
- **Tailors**: Wharfside Suits
- **Thrift**: Bosun's Bargains, Oyster Bed Seconds, Starboard Seconds
- **Toys**: Barnacle Playthings, Keel Playthings, Mooring Toy Box, Spindrift Toy Box
- **Wines**: Cutlass Wines, Kittiwake Cellar

## Market Dist. (57)

- **Antiques**: Larder Antiques
- **Art**: Pantry Art
- **Bakery**: Awning Bread, Basket Bakehouse, Farmstand Bread, Haggler's Bread
- **Bank**: Barrel Savings
- **Barbers**: Bazaar Barbers, Cardamom Shaves, Harvest Shaves, Pomelo Cuts
- **Butchers**: Cardamom Butchers, Cardamom Meats, Harvest Meats, Paper Bag Sausages, Stallkeeper Sausages, Tin Scoop Butchers
- **Cinema**: Cornucopia Pictures
- **Dance**: Cornucopia Tango
- **Deli**: Basket Deli, Harvest Pickles
- **Diner**: Harvest Lunch, Weighbridge Lunch
- **Fish**: Stallkeeper Fish
- **Florist**: Cardamom Blooms
- **Garage**: Two Baskets Auto
- **Grocer**: Bazaar Produce
- **Hair**: Pantry Curls, Pantry Salon, Peddler's Curls
- **Ironworks**: Bazaar Metalwork
- **Jewels**: Bazaar Gems, Farmstand Jewels, Weighbridge Gems
- **Law**: Haggler's Law, Stallkeeper Chambers
- **Locks**: Turnip Keys
- **Models**: Turnip Models
- **News**: Cardamom Magazines
- **Pharmacy**: Pomelo Chemist
- **Pizza**: Bazaar Slices, Pantry Slices, Peddler's Pizzeria, Vendor's Pizzeria
- **Plants**: Pomelo Greenery
- **Radio**: Cardamom Radio
- **Records**: Pantry Records
- **Rugs**: Awning Weavers, Harvest Carpets, Pomelo Carpets
- **Sushi**: Turnip Maki
- **Tacos**: Bazaar Taqueria, Costers Burritos, Tin Scoop Taqueria
- **Thrift**: Paper Bag Seconds
- **Travel**: Costers Travel, Stallkeeper Travel

## Meridian Hts. (85)

- **Antiques**: Tramline Curios
- **Arcade**: Skyline Pinball
- **Bait**: Pulley Tackle
- **Bakery**: Belltop Bread, Grip Line Bakehouse, Pulley Bread
- **Bank**: Tramline Bank
- **Board games**: Gradient Boards, Mezzanine Puzzles
- **Books**: Gradient Pages, Parapet Bookshop
- **Butchers**: Ascent Butchers, Belltop Butchers, Belltop Meats
- **Chandlery**: Meridian Chandlery
- **Cheese**: Meridian Fromage, Pulley Dairy
- **Cobbler**: Parapet Heels
- **Coffee**: Cogwheel Espresso
- **Comics**: Cable Car Comics, Cogwheel Heroes, Penthouse Panels, Skylark Panels
- **Creamery**: Highline Creamery
- **Deli**: Azimuth Pickles, Parapet Deli
- **Diner**: Skylark Diner
- **Donuts**: Meridian Doughnuts
- **Exchange**: Gradient Exchange
- **Fabrics**: Gradient Textiles
- **Fish**: Ascent Seafood
- **Furniture**: Meridian Home, Turntable Furniture
- **Garage**: Highline Garage
- **Hair**: Belltop Curls, Meridian Hair, Penthouse Salon, Turntable Salon
- **Hats**: Gradient Millinery
- **Ink**: Penthouse Tattoo, Skylark Needle
- **Ironworks**: Parapet Ironworks
- **Jewels**: Terminus Gems
- **Kites**: Skylark Kite Co.
- **Laundry**: Cable Car Laundry, Cogwheel Laundry, Cogwheel Suds, Summit Washhouse, Tramline Washhouse, Turntable Laundry
- **Models**: Summit Trains
- **Music**: Altitude Music, Cable Car Music, Skylark Pianos, Turntable Music
- **Nails**: Turntable Lacquer
- **Pharmacy**: Mezzanine Pharmacy, Penthouse Remedies
- **Phones**: Azimuth Screens, Grip Line Phones, Highline Phones
- **Photo**: Ascent Photo, Cogwheel Portraits, Gradient Cameras, Terminus Portraits, Tramline Cameras
- **Pigeons**: Uptown Pigeons
- **Pottery**: Skylark Pottery
- **Pub**: Ascent Tavern, Meridian Alehouse, Zenith Arms
- **Records**: Belltop Records
- **Rooms**: Ascent Rooms
- **Shoes**: Ascent Footwear
- **Skate**: Funicular Decks
- **Spices**: Penthouse Pepper, Terminus Pepper
- **Sushi**: Ascent Bento, Pulley Maki, Skyline Bento, Skyline Sushi, Terminus Bento
- **Sweets**: Ascent Sweets
- **Vintage**: Cogwheel Wardrobe
- **Wines**: Uptown Wines

## Old Town (177)

- **Antiques**: Candlewick Curios
- **Arcade**: Founders Games, Printer's Arcade
- **Bait**: Pewter Angling
- **Bakery**: Cornerstone Bakehouse, Cornerstone Bakery, Heritage Bakery, Lantern Bakehouse, Pewter Bakehouse, Turnpike Bakehouse
- **Bank**: Hearth Bank
- **Barbers**: Archway Barbers, Cobble Barbers, Cooper's Shaves, Lantern Barbers, Millwright Barbers, Millwright Cuts, Printer's Cuts
- **Bikes**: Candlewick Cycles
- **Board games**: Apothecary Dice, Apothecary Puzzles, Gaslight Dice, Parchment Boards, Pewter Dice, Steeple Boards
- **Butchers**: Archway Butchers, Cooper's Sausages, Founders Butchers, Founders Sausages, Ironmonger Butchers, Pewter Meats
- **Candles**: Ironmonger Candles
- **Cantina**: Gaslight Taverna, Inkwell Tapas, Pewter Taverna
- **Chandlery**: Pewter Outfitter, Quill Outfitter, Quill Rope, Tannery Outfitter
- **Cinema**: Wagon Yard Cinema
- **Cleaners**: Cornerstone Garment, Heritage Pressing, Inkwell Cleaners, Old Bell Pressing, Quill Garment, Tannery Pressing
- **Clocks**: Almshouse Watches
- **Coffee**: Cobble Roasters
- **Comics**: Apothecary Comics
- **Dance**: Almshouse Dance, Gaslight Tango
- **Deli**: Almshouse Sandwich, Cobble Sandwich, Founders Pickles, Gaslight Sandwich, Heritage Pickles, Inkwell Pickles, Ironmonger Deli, Lantern Deli, Tannery Sandwich
- **Donuts**: Millwright Doughnuts, Old Bell Crullers, Turnpike Donuts, Wagon Yard Doughnuts
- **Exchange**: Cooper's Pawn
- **Fish**: Archway Fish
- **Garage**: Apothecary Garage
- **Hair**: Pewter Curls
- **Hardware**: Pewter Supply, Quill Tools, Tannery Supply
- **Ink**: Founders Tattoo, Parchment Tattoo
- **Ironworks**: Candlewick Ironworks
- **Law**: Candlewick Law, Founders Accounts, Parchment Accounts, Pewter Chambers, Quill Accounts, Quill Law, Tannery Chambers, Turnpike Accounts
- **Locks**: Ironmonger Locks
- **Lofts**: Ironmonger Lofts, Wagon Yard Lofts, Wagon Yard Works
- **Models**: Cobble Models, Cooper's Hobbies
- **Music**: Cobble Pianos, Quill Guitars
- **Nails**: Ironmonger Nails
- **News**: Apothecary News, Heritage News, Inkwell Magazines, Steeple News
- **Noodles**: Almshouse Noodles, Printer's Noodles, Tannery Pho
- **Optical**: Turnpike Optical
- **Paper**: Old Bell Paper, Tannery Pens
- **Pharmacy**: Cobble Remedies, Founders Pharmacy, Lantern Chemist, Printer's Chemist, Wagon Yard Pharmacy
- **Photo**: Hearth Photo, Heritage Cameras
- **Pigeons**: Almshouse Bird Seed, Apothecary Pigeons, Cooper's Feathers, Cornerstone Bird Seed, Heritage Feathers
- **Pizza**: Archway Pizzeria, Candlewick Slices, Cobble Pizzeria, Cooper's Slices, Cornerstone Pizza, Cornerstone Pizzeria, Hearth Pizza, Heritage Pizzeria, Pewter Pizza, Printer's Pizza, Tannery Slices
- **Plants**: Hearth Greenery
- **Pottery**: Cobble Clayworks, Founders Pottery, Millwright Pottery, Quill Clayworks
- **Pub**: Almshouse Alehouse, Cooper's Arms, Founders Alehouse, Inkwell Alehouse, Pewter Alehouse, Printer's Alehouse, Tannery Arms, Turnpike Alehouse
- **Radio**: Founders TV Repair, Heritage Electric
- **Rooms**: Apothecary Lodgings
- **Rugs**: Almshouse Rugs, Cobble Carpets, Cooper's Weavers, Cornerstone Rugs, Steeple Carpets, Wagon Yard Weavers
- **Spices**: Candlewick Saffron, Inkwell Spices, Parchment Pepper
- **Sushi**: Lantern Sushi
- **Tacos**: Cobble Burritos, Gaslight Tacos, Quill Burritos, Quill Tacos
- **Tailors**: Old Bell Suits
- **Thrift**: Almshouse Thrift, Gaslight Bargains, Hearth Thrift, Old Bell Thrift, Printer's Seconds
- **Toys**: Candlewick Toy Box, Cobble Playthings, Millwright Toys, Wagon Yard Toys
- **Travel**: Archway Travel, Candlewick Voyages, Cobble Tours, Old Bell Tours, Parchment Tours, Parchment Voyages, Quill Voyages, Steeple Travel, Tannery Voyages
- **Vintage**: Pewter Wardrobe, Turnpike Retro, Wagon Yard Wardrobe
- **Wines**: Tannery Cellar

## Palm Gardens (118)

- **Antiques**: Fan Palm Auctions
- **Bait**: Flamingo Angling, Oasis Bait
- **Bakery**: Lanai Bread
- **Bank**: Tamarind Savings
- **Barbers**: Mango Cuts
- **Bikes**: Heliconia Wheels
- **Boba**: Jacaranda Tea Bar
- **Books**: Bromeliad Books, Canopy Bookshop, Fan Palm Bookshop, Hibiscus Bookshop, Oasis Pages, Orchid Books, Papaya Books, Plantain Bookshop
- **Burgers**: Flamingo Shakes
- **Butchers**: Coconut Meats, Lagarto Sausages, Orchid Butchers
- **Cantina**: Flamingo Cantina, Shade Cantina
- **Chandlery**: Banyan Rope, Guava Chandlery, Papaya Rope
- **Cinema**: Jacaranda Pictures
- **Cobbler**: Heliconia Cobbler
- **Coffee**: Flamingo Espresso, Tamarind Espresso
- **Creamery**: Canopy Ice Cream, Fan Palm Gelato, Orchid Creamery, Orchid Gelato, Plantain Gelato, Plantain Ice Cream, Veranda Gelato
- **Deli**: Plantain Deli
- **Diner**: Banyan Diner
- **Donuts**: Palmetto Crullers, Tamarind Doughnuts
- **Fabrics**: Frond Textiles, Guava Fabrics, Papaya Yarns
- **Fitness**: Lagarto Boxing, Oasis Fitness
- **Florist**: Bromeliad Blooms, Flamingo Florist, Lanai Florist, Mango Florist, Veranda Flowers
- **Furniture**: Hibiscus Home
- **Garage**: Hammock Auto
- **Grocer**: Frond Grocer, Heliconia Greens
- **Hair**: Papaya Curls
- **Hats**: Palmetto Millinery
- **Ironworks**: Heliconia Metalwork
- **Jewels**: Coconut Jewels, Tamarind Gems
- **Kites**: Lanai Kites, Papaya Kites, Plantain Kite Co.
- **Law**: Canopy Accounts, Hammock Accounts, Jacaranda Law, Lagarto Law, Plantain Chambers
- **Models**: Bromeliad Hobbies, Canopy Hobbies, Flamingo Models, Palmetto Trains, Tamarind Models
- **Optical**: Coconut Optical, Hammock Optical
- **Paper**: Oasis Pens, Veranda Stationer
- **Pets**: Coconut Pets, Veranda Pets
- **Pharmacy**: Coconut Chemist, Flamingo Chemist
- **Pigeons**: Fan Palm Pigeons, Lanai Feathers
- **Plants**: Veranda Ferns
- **Pottery**: Jacaranda Pottery
- **Radio**: Canopy Radio, Fan Palm Radio, Flamingo TV Repair, Lagarto Radio, Plantain Radio
- **Records**: Jacaranda Records, Oasis Discs, Plantain Discs
- **Rooms**: Hibiscus Inn, Lagarto Inn, Macaw Lodgings
- **Rugs**: Lagarto Rugs
- **Shoes**: Bromeliad Shoes, Lagarto Shoes
- **Skate**: Guava Skate, Heliconia Decks, Lagarto Skate, Oasis Boards Co, Shade Skate
- **Spices**: Mango Saffron
- **Sushi**: Heliconia Bento, Mango Maki, Veranda Sushi
- **Tacos**: Coconut Tacos, Lagarto Taqueria, Orchid Taqueria
- **Toys**: Shade Toys, Veranda Playthings
- **Travel**: Lanai Voyages
- **Wines**: Bromeliad Wines, Macaw Cellar, Oasis Cellar, Veranda Cellar
- **Yoga**: Heliconia Yoga

## Scooter Row (123)

- **Antiques**: Sidecar Antiques
- **Arcade**: Dynamo Games, Gearbox Arcade, Handlebar Arcade, Ignition Games, Kickstand Pinball, Moped Games, Sprocket Pinball, Torque Games, Torque Pinball
- **Art**: Dynamo Art, Neon Art, Redline Art
- **Bait**: Chrome Bait, Ignition Bait, Torque Angling
- **Bakery**: Beryl Bakehouse, Gearbox Bread, Handlebar Bakery, Redline Bakehouse, Throttle Bakehouse
- **Bank**: Overdrive Credit
- **Barbers**: Charger Barbers, Freewheel Shaves, Handlebar Cuts, Ignition Barbers
- **Bikes**: Amp Cycles, Charger Bikes, Two-Stroke Bikes, Volt Bikes
- **Board games**: Flywheel Puzzles, Ignition Puzzles, Sprocket Boards, Volt Boards, Volt Dice
- **Cantina**: Halfshaft Cantina, Overdrive Taverna
- **Cheese**: Redline Fromage
- **Cinema**: Sidecar Cinema
- **Cobbler**: Halfshaft Soles
- **Dance**: Amp Dance, Redline Ballet
- **Deli**: Freewheel Pickles
- **Diner**: Sprocket Lunch
- **Fabrics**: Turbo Yarns
- **Fish**: Dynamo Fish, Overdrive Seafood
- **Frames**: Sidecar Gallery
- **Furniture**: Turbo Home
- **Garage**: Throttle Motors
- **Ink**: Freewheel Needle, Kickstand Tattoo, Turbo Needle, Turbo Tattoo
- **Ironworks**: Moped Forge
- **Locks**: Neon Locksmith
- **Lofts**: Moped Studios, Torque Lofts
- **Models**: Torque Hobbies
- **Noodles**: Dynamo Noodles, Ignition Pho, Turbo Ramen, Volt Pho
- **Optical**: Gearbox Eyewear, Kickstand Specs
- **Pharmacy**: Amp Pharmacy, Clutch Chemist
- **Phones**: Throttle Screens
- **Photo**: Turbo Portraits, Two-Stroke Cameras
- **Plants**: Flywheel Greenery, Halfshaft Greenery, Torque Greenery
- **Pottery**: Clutch Pottery, Moped Ceramics, Volt Ceramics
- **Radio**: Beryl Electric
- **Records**: Volt Vinyl
- **Rugs**: Kickstand Rugs, Sidecar Rugs, Turbo Carpets, Turbo Rugs, Volt Carpets
- **Shoes**: Amp Sneakers, Flywheel Shoes, Overdrive Footwear
- **Skate**: Chrome Decks, Redline Decks, Turbo Boards Co
- **Spices**: Handlebar Saffron, Kickstand Spices, Moped Pepper, Turbo Saffron
- **Sushi**: Chrome Bento, Clutch Maki, Dynamo Sushi, Handlebar Bento, Kickstand Sushi, Neon Sushi, Torque Bento, Turbo Sushi
- **Thrift**: Charger Seconds, Ignition Bargains, Moped Thrift, Sprocket Thrift, Torque Seconds
- **Toys**: Charger Toys, Clutch Playthings, Sprocket Playthings
- **Travel**: Neon Tours, Sidecar Travel
- **Vintage**: Gearbox Vintage, Ignition Wardrobe, Moped Vintage, Neon Vintage, Torque Retro
- **Wines**: Amp Wines, Charger Wines, Flywheel Vintners, Ignition Vintners, Ignition Wines, Moped Vintners
- **Yoga**: Turbo Pilates

## Sugar Hill (77)

- **Antiques**: Larkspur Curios
- **Art**: Cane Easel, Honeycomb Art, Larkspur Paints, Sorghum Easel
- **Bakery**: Bramble Bakehouse, Hazel Bread, Hilltop Bakehouse
- **Bank**: Larkspur Savings
- **Barbers**: Cane Cuts
- **Books**: Carousel Books
- **Candles**: Cane Tapers, Caramel Tapers, Larkspur Tapers, Molasses Tapers, Toffee Wax, Treacle Tapers
- **Cantina**: Marzipan Taverna, Taffy Cantina
- **Chandlery**: Hazel Chandlery
- **Cinema**: Marzipan Cinema
- **Cleaners**: Hilltop Cleaners
- **Dance**: Caramel Tango, Ferris Tango
- **Diner**: Plum Lunch
- **Donuts**: Hazel Doughnuts, Orchard Donuts, Toffee Donuts
- **Fitness**: Sorghum Boxing
- **Florist**: Molasses Blooms, Plum Blooms, Plum Florist
- **Furniture**: Marzipan Furniture
- **Garage**: Juniper Motors
- **Grocer**: Saltbox Greens
- **Hair**: Cane Hair, Juniper Hair
- **Ironworks**: Molasses Ironworks
- **Law**: Thistle Accounts, Toffee Chambers
- **Lofts**: Caramel Works
- **Models**: Carousel Hobbies, Hazel Trains, Treacle Hobbies
- **Music**: Hazel Guitars, Larkspur Guitars, Sorghum Guitars, Thistle Music
- **Nails**: Treacle Lacquer
- **Paper**: Honeycomb Pens
- **Photo**: Ferris Photo, Juniper Portraits, Thistle Portraits
- **Plants**: Saltbox Plants
- **Rooms**: Marzipan Rooms, Orchard Lodgings, Saltbox Rooms, Taffy Inn
- **Spices**: Juniper Saffron, Larkspur Spices, Orchard Spices, Toffee Spices
- **Sushi**: Bramble Bento, Maple Bento, Plum Maki, Sorghum Maki, Sorghum Sushi, Toffee Bento
- **Toys**: Plum Playthings, Thistle Toy Box
- **Vintage**: Cane Vintage, Hazel Vintage, Larkspur Vintage, Marzipan Vintage, Molasses Vintage, Plum Vintage, Saltbox Retro

## Sunset Terrace (150)

- **Antiques**: Afterglow Curios
- **Arcade**: Afterglow Arcade, Dusk Arcade, Firefly Pinball, Lamplight Pinball, Rosewater Games, Rosewater Pinball, Saffron Pinball, Sundial Games, Westview Pinball
- **Bait**: Dusk Bait, Firefly Tackle, Lull Bait, Saffron Bait, Sienna Bait
- **Bakery**: Sunflare Bakehouse
- **Bank**: Sundial Credit
- **Barbers**: Topaz Barbers
- **Boba**: Lamplight Bubbles
- **Books**: Ember Pages, Westview Pages
- **Cantina**: Golden Hour Cantina, Sienna Tapas, Sunflare Cantina
- **Chandlery**: Dusk Chandlery, Lamplight Outfitter
- **Cinema**: Ember Pictures
- **Clocks**: Lamplight Clocks
- **Cobbler**: Lull Heels
- **Comics**: Evening Comics, Sienna Comics, Skyglow Heroes, Twilight Panels, Vesper Comics, Westview Comics
- **Dance**: Sunflare Dance
- **Deli**: Dusk Sandwich, Skyglow Deli, Sundial Sandwich, Twilight Pickles
- **Donuts**: Dusk Donuts, Firefly Doughnuts, Horizon Doughnuts
- **Fabrics**: Topaz Textiles
- **Fitness**: Saffron Boxing
- **Florist**: Ember Blooms, Evening Flowers, Horizon Florist, Skyglow Blooms, Sundial Blooms
- **Garage**: Topaz Garage
- **Grocer**: Lull Grocer, Lull Produce, Sienna Grocer, Sunflare Produce
- **Hair**: Sunflare Hair
- **Hats**: Dusk Caps, Dusk Hats, Firefly Caps
- **Ironworks**: Rosewater Ironworks
- **Jewels**: Afterglow Gold, Sundial Jewels
- **Kites**: Ember Kite Co., Ember Kites, Golden Hour Kites, Lamplight Kite Co., Rosewater Flyers
- **Law**: Firefly Law, Lamplight Law, Skyglow Chambers, Sunflare Law
- **Locks**: Sunflare Keys
- **Lofts**: Copper Sky Lofts, Dusk Lofts, Evening Works, Horizon Studios, Rosewater Studios, Sienna Works, Sunflare Works
- **Models**: Horizon Hobbies, Twilight Models, Westview Trains
- **Nails**: Evening Polish, Marigold Lacquer, Topaz Polish
- **News**: Marigold Magazines, Saffron News
- **Noodles**: Golden Hour Noodles, Horizon Pho, Rosewater Ramen
- **Pets**: Apricot Pets, Evening Pets, Firefly Pet Shop, Sundial Aquatics
- **Pharmacy**: Dusk Pharmacy, Horizon Chemist
- **Pigeons**: Copper Sky Bird Seed, Rosewater Bird Seed, Topaz Bird Seed
- **Pizza**: Vesper Pizza
- **Plants**: Amber Greenery, Apricot Greenery
- **Pottery**: Golden Hour Pottery, Twilight Ceramics
- **Pub**: Dusk Arms
- **Radio**: Twilight TV Repair
- **Records**: Afterglow Vinyl, Amber Records, Apricot Vinyl, Golden Hour Records, Lamplight Vinyl, Sunflare Discs, Sunflare Records, Topaz Discs
- **Rugs**: Evening Carpets, Firefly Rugs, Westview Carpets
- **Skate**: Firefly Decks, Lamplight Decks, Sundial Boards Co, Topaz Skate, Vista Boards Co
- **Spices**: Apricot Saffron, Dusk Spices, Golden Hour Pepper, Twilight Pepper
- **Sushi**: Afterglow Maki, Apricot Maki, Dusk Maki, Ember Maki, Evening Maki, Golden Hour Maki, Marigold Sushi, Sundial Maki, Vesper Bento
- **Sweets**: Horizon Candy
- **Thrift**: Marigold Seconds
- **Toys**: Firefly Toy Box, Lamplight Playthings
- **Vintage**: Afterglow Retro, Amber Retro, Marigold Vintage, Sienna Vintage, Skyglow Vintage, Twilight Vintage, Vesper Wardrobe
- **Wines**: Apricot Vintners, Skyglow Wines, Sunflare Vintners, Vista Cellar

## The Bluffs (86)

- **Antiques**: Headwall Auctions
- **Arcade**: Scree Arcade
- **Bait**: Belay Tackle, Cairn Bait, Lichen Angling, Raven Bait, Summerset Bait
- **Bakery**: Falcon Bread
- **Bank**: Cairn Bank
- **Barbers**: Headwall Barbers, Raven Barbers
- **Bikes**: Switchback Cycles
- **Boba**: Timberline Boba
- **Butchers**: Granite Meats, Precipice Sausages
- **Candles**: Lichen Tapers
- **Cantina**: Alder Tapas, Vantage Taverna
- **Chandlery**: Cairn Outfitter
- **Cleaners**: Lichen Pressing
- **Clocks**: Windward Clocks
- **Dance**: Alder Tango, Belay Ballet, Ridge Ballet, Scree Tango, Updraft Ballet
- **Diner**: Alder Grill, Belay Lunch, Cliffside Diner, Lichen Grill
- **Furniture**: Ridge Furniture, Summerset Home
- **Garage**: Scree Motors
- **Law**: Crestline Chambers, High Pine Chambers
- **Models**: Cliffside Models, Eagle's Hobbies, Falcon Hobbies, Raven Trains
- **News**: Falcon Magazines, Headwall Magazines
- **Noodles**: Raven Ramen
- **Optical**: Lichen Eyewear, Scree Optical
- **Paper**: Eagle's Paper
- **Pharmacy**: Ridge Remedies
- **Photo**: Alder Portraits, Basalt Portraits, Headwall Photo, Ladder Cameras, Precipice Portraits, Scree Portraits, Summerset Photo, Timberline Photo, Vantage Portraits
- **Plants**: Eagle's Plants, Ridge Greenery, Scree Plants
- **Pottery**: Alder Clayworks, Falcon Pottery, Ridge Pottery, Scree Ceramics
- **Pub**: Basalt Tavern
- **Radio**: Belay Electric, Lichen TV Repair, Summerset Radio
- **Records**: Belay Vinyl, Cairn Discs, Eagle's Records, Ladder Discs, Summerset Records, Vantage Discs
- **Rooms**: Alder Inn, Belay Rooms
- **Rugs**: Granite Weavers
- **Shoes**: Lichen Shoes, Precipice Footwear
- **Tacos**: Belay Taqueria, Lichen Taqueria, Precipice Tacos, Ridge Burritos, Ridge Taqueria, Windward Burritos
- **Travel**: Precipice Tours
- **Vintage**: Cairn Vintage, Timberline Wardrobe

## University (73)

- **Antiques**: Thesis Auctions
- **Arcade**: Bell Tower Arcade, Chapter Games, Kestrel Games, Laurel Games, Mascot Pinball, Provost Pinball, Quad Games
- **Bait**: Provost Angling
- **Bakery**: Provost Bakery, Seminar Bread
- **Bank**: Bursar Savings
- **Bikes**: Bell Tower Bikes, Freshman Bikes, Laurel Wheels, Varsity Bikes
- **Board games**: Kestrel Boards, Quad Puzzles
- **Books**: Dean's Bookshop, Honors Bookshop, Kestrel Books, Quad Pages, Semester Pages
- **Butchers**: Alumni Sausages
- **Cantina**: Bursar Cantina, Seminar Tapas
- **Cinema**: Footnote Cinema
- **Coffee**: Laurel Roasters, Provost Espresso
- **Comics**: Rector Comics, Semester Heroes
- **Diner**: Footnote Grill
- **Fabrics**: Varsity Yarns
- **Garage**: Quad Garage
- **Hair**: Bell Tower Hair, Chapter Salon
- **Hardware**: Honors Tools
- **Ink**: Campus Tattoo
- **Ironworks**: Campus Forge
- **Jewels**: Chapter Gold, Quad Gems
- **Laundry**: Bursar Laundry, Laurel Suds
- **Models**: Quad Hobbies, Scholars Hobbies, Semester Models, Sophomore Models, Sophomore Trains
- **Paper**: Provost Stationer, Thesis Paper
- **Phones**: Footnote Phones, Scholars Screens
- **Pizza**: Semester Slices
- **Pottery**: Alumni Pottery, Thesis Clayworks
- **Pub**: Semester Arms
- **Radio**: Chapter Radio
- **Records**: Footnote Vinyl, Laurel Vinyl
- **Rugs**: Campus Weavers
- **Skate**: Kestrel Skate, Mascot Boards Co, Seminar Decks
- **Sushi**: Campus Sushi
- **Tailors**: Bursar Suits, Campus Bespoke
- **Thrift**: Alumni Bargains, Ivy Bargains
- **Toys**: Rector Toy Box
- **Travel**: Bell Tower Tours, Chapter Voyages, Lecture Travel
- **Wines**: Sophomore Vintners

## University (boutique block behind Pier Plaza) (33)

- **Candles**: Delacroix Wax, Valmont Wax
- **Clocks**: Castellan Watches, Fontaine Timepiece, Fontaine Watches
- **Fabrics**: Laurent Fabrics, Valmont Fabrics, Valmont Textiles
- **Frames**: Aurelie Prints, Beaumont Gallery, Delacroix Gallery
- **Furniture**: Giordano Furniture, Laurent Interiors
- **Hats**: Beaumont Millinery, Giordano Caps, Valmont Caps
- **Jewels**: Aurelie Gold, Giordano Jewels, Hartwell Gold
- **Optical**: Beaumont Eyewear, Esperanza Specs, Giordano Specs
- **Shoes**: Castellan Sneakers, Delacroix Sneakers, Esperanza Footwear
- **Sweets**: Giordano Candy, Hartwell Candy, Hartwell Fudge
- **Tailors**: Castellan Suits, Esperanza Bespoke
- **Wines**: Delacroix Vintners, Esperanza Vintners, Laurent Cellar

## Warehouse Dist. (14)

- **Cantina**: Night Shift Tapas
- **Chandlery**: Rustwater Rope
- **Cobbler**: Smokestack Cobbler
- **Comics**: Piston Comics
- **Creamery**: Rustwater Ice Cream, Tarpaulin Ice Cream
- **Florist**: Crate Florist
- **Furniture**: Ballast Furniture
- **Lofts**: Gantry Lofts, Rustwater Works
- **Paper**: Dockside Pens
- **Rooms**: Pallet Inn, Piston Inn
- **Tailors**: Smokestack Suits
