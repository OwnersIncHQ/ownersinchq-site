/* Owners Inc. chat helper, canned answers only. No generated text.
   Bookkeeping prices/terms are the approved wording from
   /bookkeeping-services/ verbatim. Store mode never lists products or
   prices in chat, it links to the store page, where the checked card
   price and check date live. Every non-root node automatically gets a
   "Main menu" button from chat.js. The daily website-quality rail
   re-checks this file for freshness. */
window.OI_ANSWERS = {
config: {
  endpoint: "https://formsubmit.co/ajax/hello@ownersinchq.com",
  subject: "New bookkeeping lead - Owners Inc. website chat",
  phoneDisplay: "(651) 314-9387",
  phoneHref: "tel:+16513149387",
  email: "hello@ownersinchq.com"
},
lead: {
  rootSay: "Hi, this is the Owners Inc. helper, an automated helper (not a person). I can answer the common questions about our bookkeeping and take your info for the free review. Please don't share bank details, account numbers, or passwords here, we'll never ask for them in chat. What can I help with?",
  rootButtons: [
    { label: "What does cleanup cost?", go: "cost" },
    { label: "What's in the free review?", go: "freereview" },
    { label: "I'm behind, where do I start?", go: "behind" },
    { label: "Do you do taxes?", go: "taxes" },
    { label: "Build my whole business setup", go: "launch" },
    { label: "Talk to a person", go: "person" }
  ],
  nodes: {
    cost: {
      say: "Cleanup is a one-time paid job, priced by how far behind the books are: up to 6 months behind, $1,200–$1,500 · 7–12 months behind, $3,500–$5,000 · more than 12 months behind, from $5,000. The exact price is quoted in writing after the free 30-minute books review, before any work starts and before you pay anything. After a completed cleanup, ongoing bookkeeping is from $300/month. Add-ons at flat published prices: sales-tax filing $90/month · payroll management from $120/month · 1099 prep from $150/year · each extra account $35/month.",
      links: [{ label: "See the pricing section", href: "/bookkeeping-services/#pricing" }],
      buttons: [
        { label: "What's in the free review?", go: "freereview" },
        { label: "Request the free review", go: "FORM" }
      ]
    },
    freereview: {
      say: "The free 30-minute books review looks at how far behind your books are. You get the cleanup price in writing, no work and no charges before you approve it. One fence, stated plainly: the first month of ongoing bookkeeping is free only after a completed paid cleanup and a committed ongoing term. The cleanup itself is not free.",
      buttons: [
        { label: "What's included?", go: "included" },
        { label: "How fast do we start?", go: "howfast" },
        { label: "Request the free review", go: "FORM" }
      ]
    },
    included: {
      say: "Your records organized, invoices and receipts sorted as part of the monthly books, and tidy monthly books you can hand straight to your tax preparer, kept current month after month, by phone and online.",
      buttons: [
        { label: "Request the free review", go: "FORM" },
        { label: "What does cleanup cost?", go: "cost" }
      ]
    },
    howfast: {
      say: "It starts with a short call or text, then the free 30-minute books review. You get the cleanup price in writing, and the cleanup begins once you approve the quote, no work and no charges before that.",
      buttons: [
        { label: "Request the free review", go: "FORM" },
        { label: "Talk to a person", go: "person" }
      ]
    },
    behind: {
      say: "That's exactly who this is for, there's no cutoff; the price just follows how far behind you are. Want me to take your info for the free review?",
      buttons: [
        { label: "Yes, take my info", go: "FORM" },
        { label: "What does cleanup cost?", go: "cost" }
      ]
    },
    taxes: {
      say: "Bookkeeping only, not tax filing, tax advice, or CPA services. We keep the monthly books tidy so your tax preparer gets clean books to work from.",
      buttons: [
        { label: "What's in the free review?", go: "freereview" },
        { label: "Request the free review", go: "FORM" }
      ]
    },
    launch: {
      say: "Beyond bookkeeping, we build whole business setups for other companies, the same build we did for ourselves. Three packages: Merch Only $349 (your logo on merch, print-on-demand, no inventory) · Store Launch $849 (merch plus your online store) · Full Business Launch $1,299 (the whole setup). Optional managed service is $99/month on the first two, $199/month on the full launch. You own your store and keep 100% of your product margin, our money is the setup fee. To talk it over, call or text (651) 314-9387 or email hello@ownersinchq.com.",
      buttons: [
        { label: "Talk to a person", go: "person" },
        { label: "What does cleanup cost?", go: "cost" }
      ]
    },
    person: {
      say: "This helper is automated, so nobody is watching this chat live. To reach a person: call or text (651) 314-9387, or email hello@ownersinchq.com. We reply within one business day. Or leave your info here and we'll reach out:",
      links: [{ label: "Call or text (651) 314-9387", href: "tel:+16513149387" }],
      buttons: [
        { label: "Leave my info", go: "FORM" },
        { label: "Is there an office?", go: "office" }
      ]
    },
    office: {
      say: "We're phone and online only for Hastings-area businesses, there's no walk-in office. Call or text (651) 314-9387.",
      buttons: [
        { label: "Request the free review", go: "FORM" },
        { label: "Talk to a person", go: "person" }
      ]
    },
    thanks: {
      say: "You're welcome, glad to help. Anything else about the bookkeeping?",
      buttons: [
        { label: "What does cleanup cost?", go: "cost" },
        { label: "Request the free review", go: "FORM" }
      ]
    }
  },
  form: {
    askName: "First, what's your name?",
    namePlaceholder: "Your name",
    askContact: "Thanks. What's the best phone number or email to reach you?",
    contactPlaceholder: "Phone or email",
    askBehind: "How far behind are your books?",
    behindOptions: ["Not behind, just want monthly help", "Up to 6 months", "7–12 months", "More than 12 months", "Not sure"],
    privacy: "We only use this to reply about your free review, nothing else. And a reminder: never share bank details, account numbers, or passwords here.",
    askConsent: "Is it okay to contact you about the free review?",
    consentYes: "Yes, contact me about the free review",
    consentNo: "Not now",
    declined: "No problem, nothing was sent. If you'd rather reach out yourself, call or text (651) 314-9387 or email hello@ownersinchq.com.",
    summaryIntro: "Here's what I'll send:",
    sendLabel: "Request my free review",
    startOver: "Start over",
    sending: "Sending…",
    success: "Got it, thanks. We'll reach out to set up your free 30-minute review. We reply within one business day. Need us sooner? Call or text (651) 314-9387.",
    error: "Something went wrong and your info was not sent. Please call or text (651) 314-9387, or email hello@ownersinchq.com, or tap below to try again.",
    retry: "Try sending again",
    badContact: "That phone or email looks incomplete, mind checking it and typing it once more?"
  },
  keywords: [
    { words: ["launch", "merch", "my own store", "store setup", "build my business", "website for my business"], go: "launch" },
    { words: ["how long"], go: "howfast" },
    { words: ["cost", "price", "pricing", "charge", "expensive", " fee ", "fees", "payroll", "payrol", "sales tax", "cleanup", "how much", "monthly"], go: "cost" },
    { words: ["1099 prep", "1099s"], go: "cost" },
    { words: ["tax", "cpa", "1099", "file", "irs", "audit"], go: "taxes" },
    { words: ["free", "review", "sign up", "sign-up", "signup"], go: "freereview" },
    { words: ["behind", "catch up", "messy", "mess", "backlog"], go: "behind" },
    { words: ["include", "cover", "quickbooks", "accountant", "bookkeeping", "bookkeeper", "receipt", "software", "excel", "freshbooks", "xero", "invoic", "bill pay", "bokkeeping", "bokeping", "bokkeepng", "bokeeping", "acounting", "reconcil", "accounts payable", "accounts receivable", "balance sheet", "profit and loss", "chart of accounts", "year end", "year-end", "quarterly", "restaurant", "construction", "nonprofit", "ecommerce", "e-commerce", "shopify", "salon", "dental", "retail", "contractor"], go: "included" },
    { words: ["fast", "start", "begin", "soon", "how long"], go: "howfast" },
    { words: ["human", "person", "call", "phone", "talk", "email", "hours"], go: "person" },
    { words: ["office", "located", "location", " where ", "address", "visit", "hastings", "minnesota", "twin cities", "remote", "remotely", "online"], go: "office" },
    { words: ["thank", "thanks", "thx"], go: "thanks" }
  ]
},
store: {
  rootSay: "Looking for something? I can point you to the right page. What are you shopping for?",
  rootButtons: [
    { label: "Gifts & holidays", go: "gifts" },
    { label: "Gift guides by person", go: "giftguides" },
    { label: "Home & kitchen", go: "home" },
    { label: "Tools & outdoors", go: "tools" },
    { label: "TVs, tech & gaming", go: "tech" },
    { label: "Kids & family", go: "kids" },
    { label: "Our own products", go: "products" },
    { label: "Sleep Club", go: "sleepclub" },
    { label: "More stores", go: "more" },
    { label: "About Owners Inc.", go: "about" }
  ],
  nodes: {
    gifts: {
      say: "Gift shopping, start with these pages:",
      links: [
        { label: "Gift Guides, shop by who it's for", href: "/gift-guides/" },
        { label: "Christmas Finds", href: "/christmas-finds/" },
        { label: "Black Friday", href: "/black-friday/" },
        { label: "Family Gift Finds", href: "/family-gift-finds/" },
        { label: "Faith Finds", href: "/faith-finds/" },
        { label: "Jordan Finds", href: "/jordan-finds/" },
        { label: "Pop Culture Merch", href: "/pop-culture-merch/" }
      ]
    },
    home: {
      say: "For the home, pick a department:",
      links: [
        { label: "Home & Kitchen Finds", href: "/home-kitchen-finds/" },
        { label: "Furniture Finds", href: "/furniture-finds/" },
        { label: "Cleaning Supplies", href: "/cleaning-supplies/" },
        { label: "Home Security Finds", href: "/home-security-finds/" },
        { label: "Smart Home Finds", href: "/smart-home-finds/" }
      ],
      buttons: [{ label: "Appliances", go: "appliances" }]
    },
    appliances: {
      say: "Appliances, each page has prices checked at the retailer:",
      links: [
        { label: "Refrigerators", href: "/refrigerators/" },
        { label: "Freezers", href: "/freezers/" },
        { label: "Ovens & Ranges", href: "/ovens-and-ranges/" },
        { label: "Washers & Dryers", href: "/washers-and-dryers/" },
        { label: "Heating & Cooling", href: "/heating-and-cooling/" }
      ]
    },
    tools: {
      say: "Tools and the outdoors, pick a lane:",
      links: [
        { label: "Tools", href: "/tools/" },
        { label: "Work Safety hub", href: "/safety-equipment-finds/" }
      ],
      buttons: [
        { label: "Deck & yard", go: "deck" },
        { label: "Outdoors", go: "outdoors" }
      ]
    },
    deck: {
      say: "Deck and yard:",
      links: [
        { label: "Deck Supplies", href: "/deck-supplies/" },
        { label: "Landscaping Supplies", href: "/landscaping-supplies/" }
      ]
    },
    outdoors: {
      say: "Outdoors:",
      links: [
        { label: "Sports & Outdoors", href: "/sports-outdoors/" },
        { label: "Fishing", href: "/fishing/" },
        { label: "Ice Fishing", href: "/ice-fishing/" },
        { label: "Golf Finds", href: "/golf-finds/" },
        { label: "E-Bikes", href: "/e-bikes/" },
        { label: "Winter Finds", href: "/winter-finds/" },
        { label: "Farm & Animal Finds", href: "/farm-animal-finds/" }
      ]
    },
    farm: {
      say: "Feed, tack, fencing, dairy, poultry, beekeeping and the rest of the working-animal catalog, checked the same way as everything else here:",
      links: [{ label: "Farm & Animal Finds", href: "/farm-animal-finds/" }]
    },
    products: {
      say: "Besides the finds, we make our own digital products, sold on our Ko-fi shop: Clean Up Your Own Books, our bookkeeping workbook, $37 · Bookkeeping Templates Pack $19 · the Workbook + Templates bundle $47 · Landlord Starter Pack $24 · and our newest, the Train Your Muse Starter Kit, $37, plus its Trades Edition, $37. Plus made-for-you portraits and stories (next button). Every price there is ours, so what you see is what you pay.",
      links: [{ label: "Our Ko-fi shop", href: "https://ko-fi.com/ownersinchq/shop" }],
      buttons: [
        { label: "Portraits & Santa videos", go: "portraits" },
        { label: "Owners Inc. hats & beanie", go: "merch" },
        { label: "Sleep Club", go: "sleepclub" }
      ]
    },
    portraits: {
      say: "Made from your own photo, delivered digitally: AI Doll Portraits, 3 portraits, $12 · AI Pet Portraits $15 · Couples Portraits $20 · Family Cartoon Portraits $25 · Memorial Pet Portraits $20 · a Personalized Bedtime Story for your kid, $18. And through Christmas: a personalized Santa video message, $19.99 standard or $29.99 deluxe, order by December 20 for Christmas delivery.",
      links: [{ label: "Order on our Ko-fi shop", href: "https://ko-fi.com/ownersinchq/shop" }],
      buttons: [{ label: "Our own products", go: "products" }]
    },
    sleepclub: {
      say: "Sleep Club is our members' podcast feed, $5 a month on Ko-fi. Members get the Premium Library (10 full sleep episodes, 10 hours 44 minutes, on a podcast feed for the first time), 8-hour All-Night rain and ocean cuts. It works in the podcast app you already use, join, and the welcome post gives you a private feed link to add. Nothing that's free now is ever taken away.",
      links: [{ label: "Sleep Club on Ko-fi", href: "https://ko-fi.com/ownersinchq/tiers" }],
      buttons: [{ label: "Our own products", go: "products" }]
    },
    merch: {
      say: "Our own merch store is open: Owners Inc. snapback hats are $29.99 and the striped knit beanie is $39.99, printed when you order (no inventory sitting around). Those prices are ours, set in our own shop:",
      links: [
        { label: "Shop Owners Inc. merch", href: "https://owners-inc-shop.fourthwall.com" },
        { label: "Gift guides, shop by person", href: "/gift-guides/" }
      ],
      buttons: [{ label: "Gift guides by person", go: "giftguides" }]
    },
    giftguides: {
      say: "Gift guides, organized by who the gift is for. Tap a person to jump straight to their section:",
      links: [
        { label: "Gifts for Mom", href: "/gift-guides/#for-mom" },
        { label: "Gifts for Dad", href: "/gift-guides/#for-dad" },
        { label: "Gifts for Grandma", href: "/gift-guides/#for-grandma" },
        { label: "Gifts for Grandpa", href: "/family-gift-finds/" },
        { label: "Gifts for Kids", href: "/gift-guides/#for-kids" },
        { label: "Gifts for Grandkids", href: "/gift-guides/#for-grandkids" },
        { label: "Gifts for Teens & Gamers", href: "/gift-guides/#for-teens-gamers" },
        { label: "Gifts for a New Home", href: "/gift-guides/#for-new-home" },
        { label: "Gifts Under $25", href: "/gift-guides/#under-25" },
        { label: "Gifts Under $50", href: "/gift-guides/#under-50" }
      ],
      buttons: [{ label: "Owners Inc. hats & beanie", go: "merch" }]
    },
    launch: {
      say: "Own a business? We sell the whole setup we built for ourselves: Merch Only $349 (your logo on merch, print-on-demand) · Store Launch $849 · Full Business Launch $1,299, with optional managed service from $99/month. You own your store and keep 100% of your product margin. Call or text (651) 314-9387 or email hello@ownersinchq.com and we'll walk you through it.",
      buttons: [{ label: "Bookkeeping instead", go: "bk" }]
    },
    resources: {
      say: "Our free Resources page lists help around Hastings and the Twin Cities, housing and shelter help, recovery resources, and crisis lines, for people in sober houses, shelters, or a hard spot. If it's an emergency, call 911. In a crisis, call or text 988 any time.",
      links: [{ label: "Resources, free help page", href: "/resources/" }]
    },
    referrals: {
      say: "Run a contracting business? We pay referral fees, 5–10% of the paid job, by trade, when a customer you send us hires a contractor through us. The full terms and disclosure are on the Referrals page:",
      links: [{ label: "Referrals", href: "/referrals/" }]
    },
    privacy: {
      say: "Our privacy policy is on its own page, what we collect, what we never collect, and how to reach us about it:",
      links: [{ label: "Privacy policy", href: "/privacy/" }]
    },
    dealsemail: {
      say: "The best finds by email, free, no spam, unsubscribe any time. The sign-up is on the homepage:",
      links: [{ label: "Get the best finds by email", href: "/#deals-email" }]
    },
    tech: {
      say: "Tech, pick a page:",
      links: [
        { label: "TVs", href: "/tvs/" },
        { label: "Electronics", href: "/electronics/" },
        { label: "Gaming", href: "/gaming/" }
      ]
    },
    kids: {
      say: "Kids and family:",
      links: [
        { label: "Kids Toys", href: "/kids-toys/" },
        { label: "Baby Finds", href: "/baby-finds/" },
        { label: "Pet Finds", href: "/pet-finds/" },
        { label: "Clothing & Shoes", href: "/clothing-shoes/" },
        { label: "Mobility Finds", href: "/mobility-finds/" }
      ]
    },
    more: {
      say: "More stores, pick a lane:",
      links: [{ label: "Tax Prep", href: "/tax-prep/" }],
      buttons: [
        { label: "Beauty & health", go: "beauty" },
        { label: "Everyday", go: "everyday" }
      ]
    },
    beauty: {
      say: "Beauty and health:",
      links: [
        { label: "Beauty Finds", href: "/beauty-finds/" },
        { label: "Health Finds", href: "/health-finds/" },
        { label: "Fitness Finds", href: "/fitness-finds/" }
      ]
    },
    everyday: {
      say: "Everyday stores:",
      links: [
        { label: "Office Supplies", href: "/office-supplies/" },
        { label: "Preparedness", href: "/preparedness/" },
        { label: "Walmart Finds", href: "/walmart-finds/" },
        { label: "Temu Finds", href: "/temu-finds/" },
        { label: "Ammunition", href: "/ammunition/" },
        { label: "Finance Finds", href: "/finance-finds/" }
      ]
    },
    about: {
      say: "Owners Inc. is a family-owned finds business in Hastings, Minnesota. We check deals by hand at the retailer and post the ones that hold up. We also do bookkeeping for Hastings-area businesses, by phone and online. Questions? Call (651) 314-9387 or email hello@ownersinchq.com. Enjoying the finds? Tip jar, never required: ko-fi.com/ownersinchq",
      buttons: [
        { label: "How do prices work?", go: "price" },
        { label: "Do you ship?", go: "shipping" },
        { label: "Is it a good deal?", go: "buy" },
        { label: "Our own products", go: "products" },
        { label: "Bookkeeping", go: "bk" }
      ]
    },
    bk: {
      say: "We do bookkeeping for Hastings-area businesses, paid cleanups priced by how far behind the books are, then tidy monthly books. It starts with a free 30-minute books review. The details are on the bookkeeping page:",
      links: [{ label: "Bookkeeping Services", href: "/bookkeeping-services/" }]
    },
    price: {
      say: "Prices change fast, so we don't quote them in chat, the card on each page shows the price we last checked at the retailer, with the check date. Tap through to the store page to see today's price at the retailer.",
      buttons: [{ label: "See everything", go: "everything" }]
    },
    shipping: {
      say: "We don't ship anything ourselves, the retailer ships it. Free-shipping notes and their conditions are printed on each card. Some retailers also offer local pickup on their own product pages, the card links straight there."
    },
    returns: {
      say: "For finds bought at a retailer, returns and refunds go through that retailer, check the policy on the retailer's product page. For our own digital products on Ko-fi: if a file arrives broken or it's the wrong item, we fix it or refund you.",
      buttons: [{ label: "Our own products", go: "products" }]
    },
    travel: {
      say: "Travel, trip gear, bags and on-the-road finds:",
      links: [{ label: "Travel Finds", href: "/travel-finds/" }]
    },
    buy: {
      say: "We don't push anyone to buy through our links, the page shows what we verified (the price we checked, the retailer, and the date) so you can judge for yourself. Here's where to look:",
      buttons: [{ label: "See everything", go: "everything" }]
    },
    everything: {
      say: "Every find, in one place:",
      links: [{ label: "Browse the whole store →", href: "/store/" }]
    },
    contact: {
      say: "This helper is automated, so nobody is watching this chat live. To reach a person: call or text (651) 314-9387, or email hello@ownersinchq.com.",
      links: [{ label: "Call or text (651) 314-9387", href: "tel:+16513149387" }]
    },
    pay: {
      say: "We don't take payment on this site or in chat. Finds check out at the retailer the card links to, and our own digital products check out on Ko-fi, each checkout shows its own payment options before you pay.",
      buttons: [{ label: "Our own products", go: "products" }]
    },
    thanks: {
      say: "You're welcome, glad to help. Anything else you're looking for?",
      buttons: [{ label: "See everything", go: "everything" }]
    }
  },
  keywords: [
    { words: ["pet portrait", "portrait", "doll", "santa", "bedtime story"], go: "portraits" },
    { words: ["costume", "costumes"], go: "everything" },
    { words: ["price match"], go: "price" },
    { words: ["warranty", "guarantee"], go: "returns" },
    { words: ["privacy"], go: "privacy" },
    { words: ["hiring", "careers", "employment", "jobs", "job opening"], go: "contact" },
    { words: ["sell my products"], go: "launch" },
    { words: ["wholesale", "bulk order"], go: "contact" },
    { words: ["sleeping bag"], go: "outdoors" },
    { words: ["sleeping pad"], go: "outdoors" },
    { words: ["security camera", "doorbell camera", "video doorbell"], go: "home" },
    { words: ["scam", "legit", "who runs", "who owns", "affiliate"], go: "about" },
    { words: ["socks", "jacket", "coat", "underwear"], go: "kids" },
    { words: ["good morning", "good afternoon", "good evening", "goodbye", "bye"], go: "thanks" },
    { words: ["sleep club", "sleep", "sleap", "slep", "podcast feed", "podcast", "membership"], go: "sleepclub" },
    { words: ["workbook", "ko-fi", "kofi", "your products", "own products", "digital product", "templates pack", "landlord"], go: "products" },
    { words: ["launch", "my business", "store setup", "merch store", "sell my logo"], go: "launch" },
    { words: ["merch", "hats", "beanie", "shirt", "hoodie", "mug", "t-shirt", "tshirt", "tee", "tees", "cap", "caps", "sweatshirt", "apparel", "clothing"], go: "merch" },
    { words: ["farm", "horse", "livestock", "saddle", "feed store", "chicken", "tractor"], go: "farm" },
    { words: ["shelter", "homeless", "sober", "recovery", "crisis", "988"], go: "resources" },
    { words: ["referral", "refer a", "referrals"], go: "referrals" },
    { words: ["newsletter", "email list", "sign up", "deals by email", "alerts", "unsubscribe"], go: "dealsemail" },
    { words: ["bookkeeping cost", "bookkeeping price", "cleanup cost", "cleanup price", "how much is bookkeeping", "how much does bookkeeping", "bookkeeping fees"], go: "bk" },
    { words: ["tax prep", "tax return", "do my taxes"], go: "more" },
    { words: ["refund", "refnd", "refun", "refumd", "retuns", "refound", "return", "money back", "exchange", "cancel"], go: "returns" },
    { words: ["order status", "tracking", "track my", "where is my order", "my package"], go: "shipping" },
    { words: ["coupon", "promo", "discount code", "voucher", "discount"], go: "buy" },
    { words: ["board game", "board games", "puzzle", "mattress"], go: "everything" },
    { words: ["paypal", "payment method", "credit card", "debit card", "how do i pay", "pay for"], go: "pay" },
    { words: ["shipping cost", "how much is shipping", "shipping fee", "free shipping", "shiping cost", "shiping fee", "shiping"], go: "shipping" },
    { words: ["price", "cost", "how much", "expensive", "cheap"], go: "price" },
    { words: ["ship", "deliver", "pickup", "pick-up"], go: "shipping" },
    { words: ["gift guide", "gift guides", "gift for mom", "gift for dad", "gift for grandma", "gift for grandpa", "gifts for mom", "gifts for dad", "gifts for grandma", "gifts for grandpa", "gifts for kids", "gifts for teens", "who it's for", "shop by person", "under $25", "under $50"], go: "giftguides" },
    { words: ["gift", "christmas", "present", "holiday", "holidy", "wedding", "wrapping paper", "stocking stuffer"], go: "gifts" },
    { words: ["fishing", "golf", "hunting", "camping", "e-bike", "ebike", "grill", "pool", "kayak", "snowboard", "paddleboard", "tent", "bike", "bicycle", "skateboard", "baseball", "lantern", "cooler", "water bottle", "paddle board", "hammock", "fire pit"], go: "outdoors" },
    { words: ["beauty", "makeup", "skincare", "skin care", "cosmetic", "treadmill", "exercise", "vitamin", "supplement", "fitness", "workout", "dumbbell", "yoga", "hearing aid", "hearing aids"], go: "beauty" },
    { words: ["office", "walmart", "temu", "generator"], go: "everyday" },
    { words: ["tool", "drill", "safety", "snow", "winter", "lawn", "mower", "chainsaw", "paint", "ladder", "hammer", "flashlight", "circular saw", "wrench", "screwdriver", "leaf blower", "weed eater", "hedge trimmer", "garden", "wheelbarrow", "hard hat"], go: "tools" },
    { words: ["tv", "television", "gaming", "game", "electronics", "xbox", "playstation", "laptop", "computer", "phone case", "headphone", "earbud", "printer", "drone", "microphone", "earphone", "speaker", "soundbar", "keyboard", "webcam", "camera", "nintendo", "turntable", "charger", "power bank", "hdmi", "smart watch", "smartwatch", "airpod", "batteries"], go: "tech" },
    { words: ["travel", "vacation", "luggage", "suitcase", "backpack"], go: "travel" },
    { words: ["carpet", "vacuum"], go: "home" },
    { words: ["located", "location", "address", "where are you"], go: "about" },
    { words: ["toy", "kid", "baby", "pet", "dog", "cat", "lego", "shoes", "sneakers", "boots", "sunglasses", "diaper", "diapers", "wheelchair", "walker", "crib", "litter box"], go: "kids" },
    { words: ["kitchen", "kitchn", "furniture", "appliance", "fridge", "washer", "coffee", "air conditioner", "air conditioning", "heater", "furnace", "air fryer", "microwave", "toaster", "blender", "sofa", "couch", "recliner", "refrigerator", "security camera", "doorbell camera", "air purifier", "espresso", "mixer", "knife", "humidifier", "ceiling fan", "curtain", "faucet", "shower head", "lamp", "mop", "storage bin", "instant pot", "rice cooker", "water filter", "standing desk"], go: "home" },
    { words: ["bookkeep", "bokkeeping", "bookeeping", "bokkeepng", "bokkeepin", "bokeping", "bokeeper", "bookeeper", "tax chaos", "books", "accounting"], go: "bk" },
    { words: ["buy", "deal", "worth"], go: "buy" },
    { words: ["human", "person", "call", "phone", "contact", "email", "talk", "hours"], go: "contact" },
    { words: ["thank", "thanks", "thx"], go: "thanks" },
    { words: ["trampoline", "party", "balloon", "jewelry", "necklace", "earring", "wrist watch", "guitar", "cookbook", "bible", "car battery", "windshield", "fish tank", "bird seed", "easter", "first aid", "telescope", "binoculars", "aquarium", "seeds", "pokemon", "trading card", "cards"], go: "everything" },
    { words: ["everything", "all stores", "browse"], go: "everything" }
  ]
},
shared: {
  hello: ["hi", "hello", "hey"],
  sensitive: "Stop there, please don't share that here. We never ask for bank details, account numbers, passwords, or Social Security numbers in chat, and nothing you type here needs them. If you were trying to reach us about your books or an order, call or text (651) 314-9387 instead.",
  fallback1: "I can't find that item in what I can look up here, I only answer from a short list, and I don't want to guess wrong. The whole store is searchable on one page, try the store search:\nOr pick a topic:",
  fallback2: "Still not one I can answer, I don't want to guess and give you something wrong. The fastest route to a person is call or text (651) 314-9387, or email hello@ownersinchq.com. Or pick a topic:",
  inputPlaceholder: "Or type a word…",
  sendLabel: "Send"
}
};
