(() => {
  "use strict";

  const CURRENCY_RATES = {
    USD: { symbol: "$", rate: 1 },
    EUR: { symbol: "€", rate: 0.92 },
    GBP: { symbol: "£", rate: 0.79 },
    NGN: { symbol: "₦", rate: 1580 },
  };

  const DESIGNER_PALETTES = [
    {
      id: "sunlit-hearth",
      name: "Sunlit Hearth",
      primary: "#d97736",
      secondary: "#2a8c82",
      tint: "#f7efe4",
      surface: "daylight",
      opacity: 34,
    },
    {
      id: "morning-sage",
      name: "Morning Sage",
      primary: "#2f855a",
      secondary: "#d69e2e",
      tint: "#eef5f0",
      surface: "daylight",
      opacity: 36,
    },
    {
      id: "coastal-breeze",
      name: "Coastal Breeze",
      primary: "#0284c7",
      secondary: "#0d9488",
      tint: "#eef6fb",
      surface: "daylight",
      opacity: 36,
    },
    {
      id: "twilight-gold",
      name: "Twilight Gold",
      primary: "#e8b86d",
      secondary: "#4ecdc4",
      tint: "#09131f",
      surface: "night",
      opacity: 54,
    },
    {
      id: "fireside-coral",
      name: "Fireside Coral",
      primary: "#ff7e67",
      secondary: "#ffd166",
      tint: "#19101f",
      surface: "night",
      opacity: 58,
    },
    {
      id: "starry-emerald",
      name: "Starry Emerald",
      primary: "#34d399",
      secondary: "#38bdf8",
      tint: "#061a18",
      surface: "night",
      opacity: 56,
    },
  ];

  const QUICK_SWATCHES = [
    "#e8b86d", "#f59e0b", "#ff7e67", "#ef4444",
    "#ec4899", "#c084fc", "#818cf8", "#38bdf8",
    "#06b6d4", "#4ecdc4", "#34d399", "#10b981",
    "#84cc16", "#eab308", "#c96444", "#f8fafc",
  ];

  const AGENTS = [
    {
      id: "elena",
      name: "Elena Vance",
      initials: "EV",
      role: "Senior Waterfront & Architectural Specialist",
      region: "West Coast",
      rating: "4.98",
      sales: "42",
      response: "~1 min",
      status: "Online Now",
      bio: "Specializes in coastal glass estates and live off-market price negotiations across Seattle and Malibu.",
    },
    {
      id: "marcus",
      name: "Marcus Thorne",
      initials: "MT",
      role: "Luxury Penthouse & Urban Advisor",
      region: "East Coast",
      rating: "4.95",
      sales: "38",
      response: "~2 min",
      status: "Online Now",
      bio: "Expert in high-rise sky residences, harbor townhomes, and same-day private video walkthroughs.",
    },
    {
      id: "soren",
      name: "Soren Lindqvist",
      initials: "SL",
      role: "Alpine & Timber Estate Broker",
      region: "Mountain",
      rating: "4.99",
      sales: "29",
      response: "~2 min",
      status: "Available for Tour",
      bio: "Guides buyers to sustainable Nordic-inspired mountain retreats with full land & inspection insights.",
    },
    {
      id: "maya",
      name: "Maya Lin",
      initials: "ML",
      role: "Modern Villa & Relocation Director",
      region: "West Coast",
      rating: "4.97",
      sales: "51",
      response: "~1 min",
      status: "Online Now",
      bio: "Provides real-time MLS pricing analytics, school district reports, and remote closing support.",
    },
  ];

  const PROPERTIES = [
    {
      id: "fjord-cliff",
      title: "Aurelia Fjord Cliffside Residence",
      type: "Cliffside Residence",
      address: "412 Wing Point Way",
      location: "Bainbridge Overlook, Seattle, WA",
      amenities: ["24/7 Solar Power", "Gated Estate", "Fiber Wi-Fi", "Private Dock"],
      region: "West Coast",
      zip: "98110",
      lat: 47.626,
      lng: -122.521,
      mapX: 19,
      mapY: 26,
      basePrice: 3450000,
      price: 3450000,
      prevTickPrice: 3450000,
      dayOpenPrice: 3458000,
      beds: 5,
      baths: 4.5,
      sqft: 4680,
      year: 2025,
      walkScore: 78,
      image: "./image2.png",
      agentId: "elena",
      description:
        "Signature limestone-and-glass residence cantilevered above calm fjord waters with radiant limestone floors, private deep-water dock, and panoramic twilight views.",
      history: [3468000, 3465000, 3461000, 3459000, 3456000, 3454000, 3450000],
    },
    {
      id: "solana-villa",
      title: "Solana Infinity Concrete Villa",
      type: "Modern Villa",
      address: "28410 Cliffside Dr",
      location: "Point Dume, Malibu, CA",
      amenities: ["Infinity Pool", "24/7 Backup Power", "Private Security", "EV Garage"],
      region: "West Coast",
      zip: "90265",
      lat: 34.002,
      lng: -118.806,
      mapX: 28,
      mapY: 69,
      basePrice: 4180000,
      price: 4180000,
      prevTickPrice: 4180000,
      dayOpenPrice: 4171000,
      beds: 5,
      baths: 5,
      sqft: 5120,
      year: 2024,
      walkScore: 72,
      image: "./house-villa.jpg",
      agentId: "maya",
      description:
        "Sun-drenched architectural concrete villa framed by mature olive trees, zero-edge turquoise infinity pool, and seamless indoor-outdoor courtyard walls.",
      history: [4162000, 4168000, 4170000, 4174000, 4176000, 4178500, 4180000],
    },
    {
      id: "skyline-penthouse",
      title: "Mercer Sky Terrace Penthouse",
      type: "Sky Penthouse",
      address: "88 Mercer St, Penthouse B",
      location: "Tribeca North, New York, NY",
      amenities: ["24/7 Concierge", "Rooftop Garden", "Superfast Fiber", "Fitness Studio"],
      region: "East Coast",
      zip: "10013",
      lat: 40.719,
      lng: -74.008,
      mapX: 81,
      mapY: 38,
      basePrice: 2890000,
      price: 2890000,
      prevTickPrice: 2890000,
      dayOpenPrice: 2899500,
      beds: 3,
      baths: 3.5,
      sqft: 2940,
      year: 2024,
      walkScore: 98,
      image: "./house-penthouse.jpg",
      agentId: "marcus",
      description:
        "Private elevator penthouse featuring travertine hearth, wrap-around landscaped rooftop garden, and unobstructed golden-hour skyline vistas.",
      history: [2904000, 2901000, 2898000, 2896000, 2894000, 2892000, 2890000],
    },
    {
      id: "nordic-cedar",
      title: "Kestrel Cedar & Stone Retreat",
      type: "Forest Retreat",
      address: "119 Ridgeview Trail",
      location: "Red Mountain, Aspen, CO",
      amenities: ["Solar + Generator", "Heated Spa Deck", "Gated Access", "Fiber Wi-Fi"],
      region: "Mountain",
      zip: "81611",
      lat: 39.198,
      lng: -106.819,
      mapX: 48,
      mapY: 46,
      basePrice: 1940000,
      price: 1940000,
      prevTickPrice: 1940000,
      dayOpenPrice: 1934000,
      beds: 4,
      baths: 3.5,
      sqft: 3420,
      year: 2023,
      walkScore: 64,
      image: "./house-forest.jpg",
      agentId: "soren",
      description:
        "Warm Nordic cedar and stacked fieldstone sanctuary nestled among alpine pines with triple-pane acoustic glass, heated spa deck, and ski-trail access.",
      history: [1928000, 1931000, 1933000, 1935000, 1936000, 1938500, 1940000],
    },
    {
      id: "harbor-townhouse",
      title: "Beacon Promenade Harbor Townhouse",
      type: "Harbor Townhouse",
      address: "14 Pier Promenade",
      location: "Seaport Wharf, Boston, MA",
      amenities: ["Smart Access", "Private Garage", "Geothermal HVAC", "Fiber Wi-Fi"],
      region: "East Coast",
      zip: "02210",
      lat: 42.351,
      lng: -71.045,
      mapX: 86,
      mapY: 22,
      basePrice: 1620000,
      price: 1620000,
      prevTickPrice: 1620000,
      dayOpenPrice: 1626500,
      beds: 3,
      baths: 3,
      sqft: 2480,
      year: 2024,
      walkScore: 95,
      image: "./house-townhouse.jpg",
      agentId: "marcus",
      description:
        "Brick-and-glass waterfront townhouse along a serene stone promenade with private garage, harborfront loggia, and smart geothermal climate control.",
      history: [1632000, 1630000, 1628000, 1625000, 1624000, 1621500, 1620000],
    },
    {
      id: "sunridge-modern",
      title: "Verde Canyon Horizon Villa",
      type: "Modern Villa",
      address: "704 Redbud Ridge",
      location: "Westlake Hills, Austin, TX",
      amenities: ["24/7 Solar Battery", "Courtyard Pool", "Gated Security", "EV Ready"],
      region: "Mountain",
      zip: "78746",
      lat: 30.292,
      lng: -97.807,
      mapX: 54,
      mapY: 75,
      basePrice: 1145000,
      price: 1145000,
      prevTickPrice: 1145000,
      dayOpenPrice: 1142000,
      beds: 4,
      baths: 3,
      sqft: 3150,
      year: 2025,
      walkScore: 69,
      image: "./house-villa.jpg",
      agentId: "maya",
      description:
        "Elevated hill-country contemporary home with limestone courtyard pool, solar microgrid battery wall, and unobstructed greenbelt sunset views.",
      history: [1138000, 1139500, 1141000, 1142000, 1143000, 1144000, 1145000],
    },
    {
      id: "courtyard-studio",
      title: "Sunlit Courtyard Studio Apartment",
      type: "Studio Apartment",
      address: "318 E Pine St, Apt 4C",
      location: "Capitol Hill, Seattle, WA",
      amenities: ["24/7 Backup Power", "Fiber Wi-Fi", "Keyless Entry", "Bike Locker"],
      region: "West Coast",
      zip: "98122",
      lat: 47.615,
      lng: -122.327,
      mapX: 16,
      mapY: 42,
      basePrice: 245000,
      price: 245000,
      prevTickPrice: 245000,
      dayOpenPrice: 246250,
      beds: 1,
      baths: 1,
      sqft: 580,
      year: 2024,
      walkScore: 96,
      image: "./interior-living.jpg",
      agentId: "elena",
      description:
        "Cleverly zoned sunlit studio apartment featuring custom fold-away walnut storage wall, Juliet garden balcony, and whisper-quiet acoustic windows.",
      history: [248000, 247500, 247000, 246500, 246000, 245500, 245000],
    },
    {
      id: "maple-flat",
      title: "Maple Courtyard 2BR Apartment",
      type: "City Apartment",
      address: "1409 S Congress Ave, Unit 204",
      location: "South Congress, Austin, TX",
      amenities: ["Gated Courtyard", "Pool & Gym", "Fiber Wi-Fi", "24/7 Power"],
      region: "Mountain",
      zip: "78704",
      lat: 30.249,
      lng: -97.750,
      mapX: 48,
      mapY: 64,
      basePrice: 465000,
      price: 465000,
      prevTickPrice: 465000,
      dayOpenPrice: 463500,
      beds: 2,
      baths: 2,
      sqft: 1120,
      year: 2024,
      walkScore: 89,
      image: "./house-townhouse.jpg",
      agentId: "maya",
      description:
        "Bright two-bedroom garden apartment with open quartz breakfast bar, covered cedar terrace, and dedicated EV parking beneath mature live oaks.",
      history: [459000, 460500, 461500, 462500, 463500, 464250, 465000],
    },
    {
      id: "riverfront-loft",
      title: "Pearl Timber & Brick Loft",
      type: "Urban Loft",
      address: "920 NW Flanders St, Suite 5A",
      location: "Pearl District, Portland, OR",
      amenities: ["24/7 Concierge", "Superfast Fiber", "Rooftop Lounge", "EV Garage"],
      region: "West Coast",
      zip: "97209",
      lat: 45.525,
      lng: -122.680,
      mapX: 25,
      mapY: 54,
      basePrice: 780000,
      price: 780000,
      prevTickPrice: 780000,
      dayOpenPrice: 783000,
      beds: 2,
      baths: 2.5,
      sqft: 1680,
      year: 2023,
      walkScore: 97,
      image: "./house-penthouse.jpg",
      agentId: "elena",
      description:
        "Expansive warehouse-conversion loft with 14-foot Douglas fir beams, arched steel casement windows, and direct elevator foyer entry.",
      history: [786000, 785000, 784000, 782500, 781500, 780500, 780000],
    },
    {
      id: "boulder-bungalow",
      title: "Creekside Sunlit Family Bungalow",
      type: "Family Home",
      address: "612 Mapleton Ave",
      location: "Boulder Creek, Boulder, CO",
      amenities: ["Solar Battery", "Fenced Yard", "Home Office", "Fiber Wi-Fi"],
      region: "Mountain",
      zip: "80302",
      lat: 40.019,
      lng: -105.286,
      mapX: 54,
      mapY: 34,
      basePrice: 940000,
      price: 940000,
      prevTickPrice: 940000,
      dayOpenPrice: 937000,
      beds: 3,
      baths: 2.5,
      sqft: 2150,
      year: 2024,
      walkScore: 84,
      image: "./house-forest.jpg",
      agentId: "soren",
      description:
        "Warm family bungalow steps from creekside bike paths featuring a wrap-around sunlit porch, detached garden studio, and mudroom gear lockers.",
      history: [932000, 933500, 935000, 936500, 938000, 939000, 940000],
    },
  ];

  const INITIAL_REVIEWS = [
    {
      id: "rev-1",
      name: "Hannah Mercer",
      category: "Home Tour",
      subject: "Aurelia Fjord Cliffside Residence",
      rating: 5,
      date: "2 days ago",
      timestamp: Date.now() - 172800000,
      helpful: 14,
      comment:
        "Seeing the daylight courtyard and then switching the preview to night really captured the fjord mood. Elena met us within 20 minutes of requesting a tour.",
    },
    {
      id: "rev-2",
      name: "Julian Brooks",
      category: "Agent Experience",
      subject: "Marcus Thorne (Local Agent)",
      rating: 5,
      date: "4 days ago",
      timestamp: Date.now() - 345600000,
      helpful: 9,
      comment:
        "Marcus walked us through Tribeca comps live on chat while the price ticked down $3,500. Zero pressure, super welcoming, and clear answers on HOA fees.",
    },
    {
      id: "rev-3",
      name: "Nadia Al-Mansoor",
      category: "Neighborhood",
      subject: "Solana Infinity Concrete Villa",
      rating: 5,
      date: "1 week ago",
      timestamp: Date.now() - 604800000,
      helpful: 11,
      comment:
        "The live location radar made comparing Malibu and Westlake distances effortless. Maya sent a neighborhood walkability packet right after our video tour.",
    },
    {
      id: "rev-4",
      name: "Devon Park",
      category: "Home Tour",
      subject: "Kestrel Cedar & Stone Retreat",
      rating: 4,
      date: "2 weeks ago",
      timestamp: Date.now() - 1209600000,
      helpful: 6,
      comment:
        "Warm timber interior felt even cozier in person than in the photos. Soren knew every detail about the radiant floor heating and ski-trail easement.",
    },
  ];

  // App State
  const state = {
    currency: "USD",
    liveFeed: true,
    region: "all",
    searchLocation: "",
    type: "all",
    maxPrice: "all",
    spaceBand: "all",
    tier: "all",
    minBeds: 0,
    sort: "featured",
    savedOnly: false,
    savedIds: new Set(JSON.parse(localStorage.getItem("hearthlight_saved_v1") || "[]")),
    selectedPropertyId: null,
    activeModalPropertyId: null,
    activeRoomIndex: 0,
    activeInsideTab: "space",
    activeAgentId: "elena",
    activeAgentPropertyId: PROPERTIES[0].id,
    userCoords: null,
    chatHistories: {},
    palette: loadPalette(),
    reviews: loadReviews(),
    helpfulVotes: new Set(JSON.parse(localStorage.getItem("hearthlight_helpful_v1") || "[]")),
    reviewCategory: "all",
    reviewSort: "recent",
    selectedReviewRating: 5,
  };

  // DOM References
  const el = {
    livePulseDot: document.getElementById("livePulseDot"),
    liveFeedLabel: document.getElementById("liveFeedLabel"),
    lastTickTime: document.getElementById("lastTickTime"),
    marketTickerTrack: document.getElementById("marketTickerTrack"),
    currencySelect: document.getElementById("currencySelect"),
    toggleLiveFeedBtn: document.getElementById("toggleLiveFeedBtn"),

    openPaletteBtn: document.getElementById("openPaletteBtn"),
    footerPaletteBtn: document.getElementById("footerPaletteBtn"),
    closePaletteBtn: document.getElementById("closePaletteBtn"),
    paletteDrawer: document.getElementById("paletteDrawer"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    presetPaletteGrid: document.getElementById("presetPaletteGrid"),
    pickerPrimary: document.getElementById("pickerPrimary"),
    pickerSecondary: document.getElementById("pickerSecondary"),
    pickerTint: document.getElementById("pickerTint"),
    hexPrimary: document.getElementById("hexPrimary"),
    hexSecondary: document.getElementById("hexSecondary"),
    hexTint: document.getElementById("hexTint"),
    swatchMatrix: document.getElementById("swatchMatrix"),
    overlayOpacitySlider: document.getElementById("overlayOpacitySlider"),
    overlayOpacityVal: document.getElementById("overlayOpacityVal"),
    resetPaletteBtn: document.getElementById("resetPaletteBtn"),

    savedFilterBtn: document.getElementById("savedFilterBtn"),
    savedCount: document.getElementById("savedCount"),
    quickAgentBtn: document.getElementById("quickAgentBtn"),
    btnDaylight: document.getElementById("btnDaylight"),
    btnNight: document.getElementById("btnNight"),
    heroGreetingText: document.getElementById("heroGreetingText"),

    searchForm: document.getElementById("searchForm"),
    locationInput: document.getElementById("locationInput"),
    geoLocateBtn: document.getElementById("geoLocateBtn"),
    typeSelect: document.getElementById("typeSelect"),
    priceSelect: document.getElementById("priceSelect"),
    spaceSelect: document.getElementById("spaceSelect"),
    bedsSelect: document.getElementById("bedsSelect"),
    tierStrip: document.getElementById("tierStrip"),
    sortSelect: document.getElementById("sortSelect"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),

    metricActiveCount: document.getElementById("metricActiveCount"),
    metricAvgPrice: document.getElementById("metricAvgPrice"),
    metricMarketTrend: document.getElementById("metricMarketTrend"),
    metricLocationStatus: document.getElementById("metricLocationStatus"),
    metricLocationSub: document.getElementById("metricLocationSub"),

    mapCoordsReadout: document.getElementById("mapCoordsReadout"),
    mapRegionPills: document.getElementById("mapRegionPills"),
    mapPinsLayer: document.getElementById("mapPinsLayer"),
    mapSpotlight: document.getElementById("mapSpotlight"),
    closeSpotlightBtn: document.getElementById("closeSpotlightBtn"),
    spotlightImg: document.getElementById("spotlightImg"),
    spotlightLoc: document.getElementById("spotlightLoc"),
    spotlightTitle: document.getElementById("spotlightTitle"),
    spotlightPrice: document.getElementById("spotlightPrice"),
    spotlightDelta: document.getElementById("spotlightDelta"),
    spotlightDetailsBtn: document.getElementById("spotlightDetailsBtn"),
    spotlightAgentBtn: document.getElementById("spotlightAgentBtn"),

    resultsCountText: document.getElementById("resultsCountText"),
    listingsGrid: document.getElementById("listingsGrid"),
    emptyState: document.getElementById("emptyState"),
    agentsGrid: document.getElementById("agentsGrid"),

    propertyModal: document.getElementById("propertyModal"),
    closePropertyModal: document.getElementById("closePropertyModal"),
    modalHouseImg: document.getElementById("modalHouseImg"),
    modalHouseType: document.getElementById("modalHouseType"),
    modalHouseLocation: document.getElementById("modalHouseLocation"),
    modalHouseCoords: document.getElementById("modalHouseCoords"),
    modalHouseTitle: document.getElementById("modalHouseTitle"),
    modalHousePrice: document.getElementById("modalHousePrice"),
    modalHouseDelta: document.getElementById("modalHouseDelta"),
    modalHouseSqftPrice: document.getElementById("modalHouseSqftPrice"),
    modalHouseDesc: document.getElementById("modalHouseDesc"),
    modalHouseSpecs: document.getElementById("modalHouseSpecs"),
    modalMonthlyEst: document.getElementById("modalMonthlyEst"),
    modalActiveRoomBadge: document.getElementById("modalActiveRoomBadge"),
    roomPrevBtn: document.getElementById("roomPrevBtn"),
    roomNextBtn: document.getElementById("roomNextBtn"),
    roomThumbs: document.getElementById("roomThumbs"),
    roomSpotlightBox: document.getElementById("roomSpotlightBox"),
    roomSpotlightName: document.getElementById("roomSpotlightName"),
    roomSpotlightDim: document.getElementById("roomSpotlightDim"),
    roomSpotlightNote: document.getElementById("roomSpotlightNote"),
    spaceMetricsGrid: document.getElementById("spaceMetricsGrid"),
    roomDimList: document.getElementById("roomDimList"),
    paintSwatchesGrid: document.getElementById("paintSwatchesGrid"),
    applyHousePaintBtn: document.getElementById("applyHousePaintBtn"),
    microDetailsGrid: document.getElementById("microDetailsGrid"),
    priceTrendSvg: document.getElementById("priceTrendSvg"),
    chartRangeLabel: document.getElementById("chartRangeLabel"),
    modalAgentAvatar: document.getElementById("modalAgentAvatar"),
    modalAgentName: document.getElementById("modalAgentName"),
    modalAgentMeta: document.getElementById("modalAgentMeta"),
    modalLocateBtn: document.getElementById("modalLocateBtn"),
    modalWhatsappLink: document.getElementById("modalWhatsappLink"),
    modalConnectBtn: document.getElementById("modalConnectBtn"),

    agentModal: document.getElementById("agentModal"),
    closeAgentModal: document.getElementById("closeAgentModal"),
    agentModalAvatar: document.getElementById("agentModalAvatar"),
    agentModalName: document.getElementById("agentModalName"),
    agentModalStatus: document.getElementById("agentModalStatus"),
    agentModalWhatsappLink: document.getElementById("agentModalWhatsappLink"),
    agentModalRole: document.getElementById("agentModalRole"),
    agentModalPropertyContext: document.getElementById("agentModalPropertyContext"),
    agentChatPanel: document.getElementById("agentChatPanel"),
    agentTourPanel: document.getElementById("agentTourPanel"),
    chatMessages: document.getElementById("chatMessages"),
    chatForm: document.getElementById("chatForm"),
    chatInput: document.getElementById("chatInput"),
    quickPrompts: document.getElementById("quickPrompts"),
    tourForm: document.getElementById("tourForm"),
    tourDate: document.getElementById("tourDate"),
    tourTime: document.getElementById("tourTime"),
    buyerName: document.getElementById("buyerName"),
    buyerContact: document.getElementById("buyerContact"),
    tourNotes: document.getElementById("tourNotes"),
    tourConfirmation: document.getElementById("tourConfirmation"),
    tourConfirmText: document.getElementById("tourConfirmText"),
    newTourBtn: document.getElementById("newTourBtn"),

    reviewFilterPills: document.getElementById("reviewFilterPills"),
    reviewAvgScore: document.getElementById("reviewAvgScore"),
    reviewAvgStars: document.getElementById("reviewAvgStars"),
    reviewTotalCount: document.getElementById("reviewTotalCount"),
    ratingBars: document.getElementById("ratingBars"),
    reviewForm: document.getElementById("reviewForm"),
    starPicker: document.getElementById("starPicker"),
    starLabelText: document.getElementById("starLabelText"),
    reviewerName: document.getElementById("reviewerName"),
    reviewCategory: document.getElementById("reviewCategory"),
    reviewSubject: document.getElementById("reviewSubject"),
    reviewComment: document.getElementById("reviewComment"),
    reviewsShowingText: document.getElementById("reviewsShowingText"),
    reviewSortSelect: document.getElementById("reviewSortSelect"),
    reviewsGrid: document.getElementById("reviewsGrid"),
    floatingConciergeBtn: document.getElementById("floatingConciergeBtn"),

    toastContainer: document.getElementById("toastContainer"),
  };

  /* ---------------- Utilities ---------------- */

  function hexToRgbString(hex) {
    const clean = hex.replace("#", "");
    const full = clean.length === 3
      ? clean.split("").map((c) => c + c).join("")
      : clean;
    const num = parseInt(full, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `${r}, ${g}, ${b}`;
  }

  function formatPrice(usdAmount, compact = false) {
    const { symbol, rate } = CURRENCY_RATES[state.currency];
    const converted = usdAmount * rate;
    if (compact) {
      if (converted >= 1000000000) {
        return `${symbol}${(converted / 1000000000).toFixed(2)}B`;
      }
      if (converted >= 1000000) {
        return `${symbol}${(converted / 1000000).toFixed(2)}M`;
      }
      return `${symbol}${Math.round(converted / 1000)}K`;
    }
    return `${symbol}${Math.round(converted).toLocaleString("en-US")}`;
  }

  function formatDelta(property) {
    const diff = property.price - property.dayOpenPrice;
    const pct = ((diff / property.dayOpenPrice) * 100).toFixed(2);
    const sign = diff >= 0 ? "+" : "-";
    const arrow = diff >= 0 ? "▲" : "▼";
    return {
      isUp: diff >= 0,
      text: `${arrow} ${sign}${formatPrice(Math.abs(diff))} (${sign}${Math.abs(pct)}%)`,
      shortText: `${arrow} ${sign}${Math.abs(pct)}%`,
    };
  }

  function haversineMiles(lat1, lng1, lat2, lng2) {
    const toRad = (d) => (d * Math.PI) / 180;
    const R = 3958.8;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return Math.round(2 * R * Math.asin(Math.sqrt(a)));
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3400);
  }

  function getAgentById(id) {
    return AGENTS.find((a) => a.id === id) || AGENTS[0];
  }

  function getPropertyById(id) {
    return PROPERTIES.find((p) => p.id === id) || PROPERTIES[0];
  }

  function buildWhatsappUrl(message) {
    return `https://wa.me/15550194820?text=${encodeURIComponent(message)}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "HL";
  }

  function loadReviews() {
    try {
      const raw = localStorage.getItem("hearthlight_reviews_v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) {}
    return [...INITIAL_REVIEWS];
  }

  function saveReviews() {
    try {
      localStorage.setItem("hearthlight_reviews_v1", JSON.stringify(state.reviews));
    } catch (_) {}
  }

  /* ---------------- Colour Palette Engine ---------------- */

  function loadPalette() {
    try {
      const raw = localStorage.getItem("hearthlight_palette_v1");
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { ...DESIGNER_PALETTES[0] };
  }

  function savePalette() {
    try {
      localStorage.setItem("hearthlight_palette_v1", JSON.stringify(state.palette));
    } catch (_) {}
  }

  function switchDayNightMode(mode) {
    const isDaylight = mode === "daylight";
    const nextTint = isDaylight ? "#f7efe4" : "#09131f";
    const nextOpacity = isDaylight ? 34 : 54;
    applyPalette({
      ...state.palette,
      id: "custom",
      surface: mode,
      tint: nextTint,
      opacity: nextOpacity,
    });
    showToast(isDaylight ? "Switched to warm Daylight mode" : "Switched to cozy Night mode");
  }

  function applyPalette(palette) {
    const normalizedSurface =
      palette.surface === "night" || palette.surface === "dark" ? "night" : "daylight";
    state.palette = { ...palette, surface: normalizedSurface };
    const root = document.documentElement;
    root.style.setProperty("--accent", palette.primary);
    root.style.setProperty("--accent-rgb", hexToRgbString(palette.primary));
    root.style.setProperty("--accent-2", palette.secondary);
    root.style.setProperty("--accent-2-rgb", hexToRgbString(palette.secondary));
    root.style.setProperty("--bg-tint", palette.tint);
    root.style.setProperty("--bg-tint-rgb", hexToRgbString(palette.tint));
    root.style.setProperty("--overlay-opacity", (palette.opacity / 100).toFixed(2));
    document.body.setAttribute("data-surface", normalizedSurface);

    el.pickerPrimary.value = palette.primary;
    el.pickerSecondary.value = palette.secondary;
    el.pickerTint.value = palette.tint;
    el.hexPrimary.textContent = palette.primary.toUpperCase();
    el.hexSecondary.textContent = palette.secondary.toUpperCase();
    el.hexTint.textContent = palette.tint.toUpperCase();
    el.overlayOpacitySlider.value = palette.opacity;
    el.overlayOpacityVal.textContent = `${palette.opacity}%`;

    if (el.btnDaylight && el.btnNight) {
      el.btnDaylight.classList.toggle("active", normalizedSurface === "daylight");
      el.btnNight.classList.toggle("active", normalizedSurface === "night");
    }

    if (el.heroGreetingText) {
      el.heroGreetingText.textContent =
        normalizedSurface === "daylight"
          ? "Welcome Home • Sunlit Living Spaces & Direct Agents"
          : "Good Evening • Homes Glowing Tonight & Direct Agents";
    }

    document.querySelectorAll(".preset-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.paletteId === palette.id);
    });
    document.querySelectorAll(".surface-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.surface === normalizedSurface);
    });

    savePalette();
  }

  function initPaletteStudio() {
    el.presetPaletteGrid.innerHTML = DESIGNER_PALETTES.map(
      (p) => `
      <button type="button" class="preset-card" data-palette-id="${p.id}">
        <div class="preset-swatches">
          <span style="background:${p.primary}"></span>
          <span style="background:${p.secondary}"></span>
          <span style="background:${p.tint}"></span>
        </div>
        <strong>${p.name}</strong>
      </button>
    `
    ).join("");

    el.swatchMatrix.innerHTML = QUICK_SWATCHES.map(
      (hex) => `
      <button type="button" class="swatch-chip" data-hex="${hex}" style="background:${hex}" title="Select ${hex} as Primary Accent"></button>
    `
    ).join("");

    el.presetPaletteGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".preset-card");
      if (!btn) return;
      const found = DESIGNER_PALETTES.find((p) => p.id === btn.dataset.paletteId);
      if (found) {
        applyPalette(found);
        showToast(`Colour palette switched to ${found.name}`);
      }
    });

    el.swatchMatrix.addEventListener("click", (e) => {
      const chip = e.target.closest(".swatch-chip");
      if (!chip) return;
      applyPalette({ ...state.palette, id: "custom", primary: chip.dataset.hex });
      showToast(`Accent colour updated to ${chip.dataset.hex.toUpperCase()}`);
    });

    [
      [el.pickerPrimary, "primary"],
      [el.pickerSecondary, "secondary"],
      [el.pickerTint, "tint"],
    ].forEach(([input, key]) => {
      input.addEventListener("input", () => {
        applyPalette({ ...state.palette, id: "custom", [key]: input.value });
      });
    });

    document.querySelectorAll(".surface-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchDayNightMode(btn.dataset.surface);
      });
    });

    if (el.btnDaylight && el.btnNight) {
      el.btnDaylight.addEventListener("click", () => switchDayNightMode("daylight"));
      el.btnNight.addEventListener("click", () => switchDayNightMode("night"));
    }

    el.overlayOpacitySlider.addEventListener("input", () => {
      applyPalette({
        ...state.palette,
        id: "custom",
        opacity: Number(el.overlayOpacitySlider.value),
      });
    });

    el.resetPaletteBtn.addEventListener("click", () => {
      applyPalette(DESIGNER_PALETTES[0]);
      showToast("Palette reset to Sunlit Hearth");
    });

    const toggleDrawer = (open) => {
      el.paletteDrawer.classList.toggle("open", open);
      el.paletteDrawer.setAttribute("aria-hidden", String(!open));
      el.openPaletteBtn.setAttribute("aria-expanded", String(open));
      el.drawerBackdrop.hidden = !open;
    };

    el.openPaletteBtn.addEventListener("click", () => toggleDrawer(true));
    el.footerPaletteBtn.addEventListener("click", () => toggleDrawer(true));
    el.closePaletteBtn.addEventListener("click", () => toggleDrawer(false));
    el.drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

    applyPalette(state.palette);
  }

  /* ---------------- Filtering & Sorting ---------------- */

  function getFilteredProperties() {
    const query = state.searchLocation.trim().toLowerCase();

    let list = PROPERTIES.filter((p) => {
      if (state.savedOnly && !state.savedIds.has(p.id)) return false;
      if (state.region !== "all" && p.region !== state.region) return false;
      if (state.type !== "all" && p.type !== state.type) return false;
      if (state.maxPrice !== "all" && p.price > Number(state.maxPrice)) return false;
      if (state.minBeds > 0 && p.beds < state.minBeds) return false;

      if (state.spaceBand === "compact" && p.sqft >= 1000) return false;
      if (state.spaceBand === "medium" && (p.sqft < 1000 || p.sqft > 2200)) return false;
      if (state.spaceBand === "large" && (p.sqft <= 2200 || p.sqft > 3500)) return false;
      if (state.spaceBand === "estate" && p.sqft <= 3500) return false;

      if (state.tier === "starter" && p.price >= 500000) return false;
      if (state.tier === "mid" && (p.price < 500000 || p.price > 1500000)) return false;
      if (state.tier === "luxury" && p.price <= 1500000) return false;
      if (state.tier === "compact-space" && p.sqft >= 1200) return false;
      if (state.tier === "grand-space" && p.sqft < 3000) return false;

      if (query) {
        const haystack = `${p.title} ${p.address} ${p.location} ${p.region} ${p.zip} ${p.type}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      switch (state.sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "drop":
          return (a.price - a.dayOpenPrice) - (b.price - b.dayOpenPrice);
        case "sqft":
          return b.sqft - a.sqft;
        default:
          return 0;
      }
    });

    return list;
  }

  /* ---------------- Rendering ---------------- */

  function renderTicker() {
    const itemsHtml = PROPERTIES.map((p) => {
      const delta = formatDelta(p);
      return `
        <button type="button" class="ticker-item" data-id="${p.id}">
          <span class="t-loc">${p.location.split(",")[1]?.trim() || p.location}</span>
          <span class="t-price">${formatPrice(p.price)}</span>
          <span class="t-delta ${delta.isUp ? "up" : "down"}">${delta.shortText}</span>
        </button>
      `;
    }).join("");

    el.marketTickerTrack.innerHTML = itemsHtml + itemsHtml;
  }

  function renderMetrics(filtered) {
    el.metricActiveCount.textContent = String(filtered.length);
    const pool = filtered.length ? filtered : PROPERTIES;
    const avg = pool.reduce((sum, p) => sum + p.price, 0) / pool.length;
    el.metricAvgPrice.textContent = formatPrice(avg);

    const netDayDiff = pool.reduce((sum, p) => sum + (p.price - p.dayOpenPrice), 0);
    const trendSign = netDayDiff >= 0 ? "+" : "-";
    el.metricMarketTrend.textContent = `Net live shift: ${trendSign}${formatPrice(Math.abs(netDayDiff))}`;
    el.savedCount.textContent = String(state.savedIds.size);
  }

  function renderMapPins(filtered) {
    const pinsHtml = filtered
      .map((p) => {
        const delta = formatDelta(p);
        const activeClass = state.selectedPropertyId === p.id ? "active" : "";
        const trendClass = delta.isUp ? "trending-up" : "trending-down";
        const sqftLabel = p.sqft >= 1000 ? `${(p.sqft / 1000).toFixed(1)}k` : `${p.sqft}`;
        return `
          <button
            type="button"
            class="map-pin ${trendClass} ${activeClass}"
            data-id="${p.id}"
            style="left:${p.mapX}%; top:${p.mapY}%;"
            title="${p.title} — ${p.location} (${p.sqft.toLocaleString()} sq ft)"
          >
            <span>${formatPrice(p.price, true)}</span>
            <span class="pin-sqft">${sqftLabel} sf</span>
          </button>
        `;
      })
      .join("");

    const userPinHtml = state.userCoords
      ? `<div class="user-pin" style="left:${state.userCoords.mapX}%; top:${state.userCoords.mapY}%;" title="Your Live Location"></div>`
      : "";

    el.mapPinsLayer.innerHTML = pinsHtml + userPinHtml;
  }

  function renderListings(filtered, changedIds = new Set()) {
    el.resultsCountText.textContent = `Showing ${filtered.length} live ${filtered.length === 1 ? "home" : "homes"}`;

    if (filtered.length === 0) {
      el.listingsGrid.innerHTML = "";
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    el.listingsGrid.innerHTML = filtered
      .map((p) => {
        const agent = getAgentById(p.agentId);
        const delta = formatDelta(p);
        const isSaved = state.savedIds.has(p.id);
        const isHighlighted = state.selectedPropertyId === p.id ? "highlighted" : "";

        let flashClass = "";
        if (changedIds.has(p.id)) {
          flashClass = p.price >= p.prevTickPrice ? "flash-up" : "flash-down";
        }

        const distText = state.userCoords
          ? `${haversineMiles(state.userCoords.lat, state.userCoords.lng, p.lat, p.lng).toLocaleString()} mi`
          : `${p.lat.toFixed(2)}°N`;

        return `
          <article class="house-card ${isHighlighted}" data-id="${p.id}">
            <div class="card-media" data-action="details" data-id="${p.id}" style="cursor:pointer" title="Click to step inside ${p.title}">
              <img src="${p.image}" alt="${p.title}" loading="lazy" />
              <div class="card-badges">
                <span class="pill-badge">${p.type}</span>
                <span class="pill-badge live">LIVE • ${p.walkScore} Walk</span>
                <button type="button" class="fav-btn ${isSaved ? "saved" : ""}" data-action="save" data-id="${p.id}" aria-label="Save property">
                  ♥
                </button>
              </div>
            </div>

            <div class="card-body">
              <div class="card-location-row">
                <span>${p.location}</span>
                <span class="distance-tag">${distText}</span>
              </div>
              <h3 class="card-title">${p.title}</h3>
              <p class="card-address">${p.address}</p>
              <p class="card-desc">${p.description}</p>

              <div class="card-price-row ${flashClass}">
                <div>
                  <strong class="card-price">${formatPrice(p.price)}</strong>
                  <small class="price-est-monthly">Est. ${formatPrice(Math.round(p.price * 0.0052))}/mo</small>
                </div>
                <span class="delta-badge ${delta.isUp ? "up" : "down"}">${delta.shortText}</span>
              </div>

              <div class="card-specs">
                <span>${p.beds} Beds</span>
                <span>•</span>
                <span>${p.baths} Baths</span>
                <span>•</span>
                <span>${p.sqft.toLocaleString()} sq ft</span>
              </div>

              <div class="card-amenities">
                ${p.amenities.slice(0, 3).map((a) => `<span class="amenity-pill">${a}</span>`).join("")}
              </div>

              <div class="card-agent-row">
                <div class="agent-mini">
                  <div class="agent-avatar">${agent.initials}</div>
                  <div>
                    <strong>${agent.name}</strong>
                    <small>● ${agent.status}</small>
                  </div>
                </div>
                <div class="card-actions">
                  <button type="button" class="card-btn outline" data-action="details" data-id="${p.id}">Step Inside</button>
                  <button type="button" class="card-btn primary" data-action="agent" data-id="${p.id}">Agent</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAgentsDirectory() {
    el.agentsGrid.innerHTML = AGENTS.map((agent) => {
      const primaryHome = PROPERTIES.find((p) => p.agentId === agent.id) || PROPERTIES[0];
      return `
        <article class="agent-card">
          <div class="agent-card-top">
            <div class="agent-avatar lg">${agent.initials}</div>
            <div>
              <h3>${agent.name}</h3>
              <p>${agent.role}</p>
              <span class="online-pill">● ${agent.status} • ${agent.response}</span>
            </div>
          </div>

          <div class="agent-stats">
            <div><strong>★ ${agent.rating}</strong><span>Client Rating</span></div>
            <div><strong>${agent.sales}</strong><span>Homes Sold</span></div>
            <div><strong>${agent.region}</strong><span>Primary Zone</span></div>
          </div>

          <p class="agent-bio">${agent.bio}</p>

          <div class="agent-card-actions">
            <button type="button" class="ghost-btn" data-agent-chat="${agent.id}" data-prop="${primaryHome.id}">Live Chat</button>
            <button type="button" class="cta-btn" data-agent-tour="${agent.id}" data-prop="${primaryHome.id}">Book Tour</button>
          </div>
        </article>
      `;
    }).join("");
  }

  /* ---------------- Review Panel ---------------- */

  const RATING_LABELS = {
    1: "1 / 5 — Needs Care",
    2: "2 / 5 — Fair Experience",
    3: "3 / 5 — Good Visit",
    4: "4 / 5 — Warm & Welcoming",
    5: "5 / 5 — Felt Like Home",
  };

  function populateReviewSubjects() {
    const homeOpts = PROPERTIES.map(
      (p) => `<option value="${escapeHtml(p.title)}">${escapeHtml(p.title)}</option>`
    ).join("");
    const agentOpts = AGENTS.map(
      (a) => `<option value="${escapeHtml(a.name)} (Local Agent)">${escapeHtml(a.name)} (Local Agent)</option>`
    ).join("");
    el.reviewSubject.innerHTML = `
      <optgroup label="Featured Homes">${homeOpts}</optgroup>
      <optgroup label="Local Agents">${agentOpts}</optgroup>
    `;
  }

  function updateStarPickerUI(rating) {
    state.selectedReviewRating = rating;
    el.starPicker.querySelectorAll(".star-pick-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.rating) <= rating);
    });
    el.starLabelText.textContent = RATING_LABELS[rating] || RATING_LABELS[5];
  }

  function renderReviewSummary() {
    const total = state.reviews.length;
    const avg = total
      ? state.reviews.reduce((sum, r) => sum + Number(r.rating), 0) / total
      : 5;
    const roundedStars = Math.round(avg);

    el.reviewAvgScore.textContent = avg.toFixed(1);
    el.reviewAvgStars.textContent = "★".repeat(roundedStars) + "☆".repeat(5 - roundedStars);
    el.reviewTotalCount.textContent = `Based on ${total} verified ${total === 1 ? "review" : "reviews"}`;

    el.ratingBars.innerHTML = [5, 4, 3, 2, 1]
      .map((star) => {
        const count = state.reviews.filter((r) => Number(r.rating) === star).length;
        const pct = total ? Math.round((count / total) * 100) : 0;
        return `
          <div class="rating-bar-row">
            <span>${star} ★</span>
            <div class="rating-bar-track">
              <div class="rating-bar-fill" style="width:${pct}%"></div>
            </div>
            <span>${count}</span>
          </div>
        `;
      })
      .join("");
  }

  function renderReviews() {
    renderReviewSummary();

    let list = state.reviews.filter(
      (r) => state.reviewCategory === "all" || r.category === state.reviewCategory
    );

    list = [...list].sort((a, b) => {
      if (state.reviewSort === "highest") return b.rating - a.rating || b.timestamp - a.timestamp;
      if (state.reviewSort === "helpful") return b.helpful - a.helpful || b.timestamp - a.timestamp;
      return b.timestamp - a.timestamp;
    });

    el.reviewsShowingText.textContent = `Showing ${list.length} ${list.length === 1 ? "review" : "reviews"}`;

    el.reviewsGrid.innerHTML = list
      .map((r) => {
        const voted = state.helpfulVotes.has(r.id);
        const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
        return `
          <article class="review-card">
            <div class="review-card-head">
              <div class="reviewer-info">
                <div class="agent-avatar">${escapeHtml(getInitials(r.name))}</div>
                <div>
                  <strong>${escapeHtml(r.name)}</strong>
                  <small>Verified Visitor • ${escapeHtml(r.date)}</small>
                </div>
              </div>
              <span class="review-stars-badge" aria-label="${r.rating} out of 5 stars">${stars}</span>
            </div>

            <div class="review-tags">
              <span class="review-tag accent">${escapeHtml(r.category)}</span>
              <span class="review-tag">${escapeHtml(r.subject)}</span>
            </div>

            <p class="review-quote">"${escapeHtml(r.comment)}"</p>

            <div class="review-card-foot">
              <span>Hearthlight Community</span>
              <button type="button" class="helpful-btn ${voted ? "voted" : ""}" data-helpful-id="${escapeHtml(r.id)}">
                ♥ Helpful (${r.helpful})
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAll(changedIds = new Set()) {
    const filtered = getFilteredProperties();
    renderTicker();
    renderMetrics(filtered);
    renderMapPins(filtered);
    renderListings(filtered, changedIds);

    if (state.selectedPropertyId) {
      const selected = PROPERTIES.find((p) => p.id === state.selectedPropertyId);
      if (selected) updateMapSpotlight(selected);
    }
    if (state.activeModalPropertyId && !el.propertyModal.hidden) {
      populatePropertyModal(state.activeModalPropertyId);
    }
  }

  /* ---------------- Map Spotlight & Location ---------------- */

  function updateMapSpotlight(p) {
    const delta = formatDelta(p);
    el.spotlightImg.src = p.image;
    el.spotlightImg.alt = p.title;
    el.spotlightLoc.textContent = `${p.location} • ${p.lat.toFixed(3)}°N, ${Math.abs(p.lng).toFixed(3)}°W`;
    el.spotlightTitle.textContent = p.title;
    el.spotlightPrice.textContent = formatPrice(p.price);
    el.spotlightDelta.textContent = delta.shortText;
    el.spotlightDelta.className = `delta-badge ${delta.isUp ? "up" : "down"}`;
    el.mapCoordsReadout.textContent = `${p.lat.toFixed(4)}° N, ${Math.abs(p.lng).toFixed(4)}° W • ${p.location}`;
    el.mapSpotlight.hidden = false;
  }

  function focusPropertyOnMap(propertyId) {
    state.selectedPropertyId = propertyId;
    const p = getPropertyById(propertyId);
    updateMapSpotlight(p);
    renderAll();

    const card = el.listingsGrid.querySelector(`.house-card[data-id="${propertyId}"]`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function handleGeoLocate() {
    el.metricLocationStatus.textContent = "Locating...";
    const applyCoords = (lat, lng, label) => {
      state.userCoords = {
        lat,
        lng,
        mapX: 34,
        mapY: 50,
      };
      el.metricLocationStatus.textContent = label;
      el.metricLocationSub.textContent = `${lat.toFixed(2)}°N, ${Math.abs(lng).toFixed(2)}°W synced`;
      renderAll();
      showToast(`Live location synced (${label}) — distances updated`);
    };

    if (!navigator.geolocation) {
      applyCoords(47.6062, -122.3321, "Seattle Hub");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => applyCoords(pos.coords.latitude, pos.coords.longitude, "Your GPS"),
      () => applyCoords(37.7749, -122.4194, "Bay Area Hub"),
      { timeout: 3500 }
    );
  }

  /* ---------------- Property Inside Tour, Paint & Micro-Details ---------------- */

  const HOUSE_INSIDE_PROFILES = {
    "fjord-cliff": {
      lot: "0.84 Acres (36,590 sq ft)",
      ceiling: "12.0 ft Vaulted",
      garage: "3-Car Heated + Boat Bay",
      orientation: "West Sunset / Fjord",
      paints: [
        { role: "Living & Hall Walls", name: "Nordic Chalk", finish: "Matte Mineral", hex: "#F2EFE9" },
        { role: "Window & Door Trim", name: "Fjord Slate", finish: "Satin Enamel", hex: "#2C3A47" },
        { role: "Feature Hearth Wall", name: "Warm Limestone", finish: "Limewash", hex: "#D6CFC2" },
        { role: "Kitchen Cabinetry", name: "Smoked White Oak", finish: "Clear Matte Oil", hex: "#7A5C43" },
        { role: "Exterior Cladding", name: "Basalt Charcoal", finish: "Weather Shield", hex: "#353E47" },
        { role: "Ceiling Coat", name: "Pure Alabaster", finish: "Flat Acoustic", hex: "#FAF8F4" },
      ],
      micro: [
        { title: "Doors & Hardware", detail: "Solid-core rift white oak doors, concealed Tectus 3D hinges, unlacquered brushed bronze levers, and magnetic floor stops." },
        { title: "Outlets & Lighting", detail: "Flush matte-slate outlets with 65W USB-C PD, Lutron HomeWorks circadian 2700K–4000K dimmers, and recessed plaster-in LED channels." },
        { title: "Kitchen & Stonework", detail: "Mitered 2.5\" honed Taj Mahal quartzite island, under-mount workstation sink, and shadow-gap dust-free 3/8\" baseboards." },
        { title: "Climate & Acoustic", detail: "Triple-pane low-E argon glazing, STC-54 acoustic interior walls, and 6-zone hydronic radiant limestone floor heating." },
      ],
    },
    "solana-villa": {
      lot: "1.12 Acres (48,780 sq ft)",
      ceiling: "11.5 ft Clear Span",
      garage: "3-Car EV + Courtyard",
      orientation: "South-West Ocean",
      paints: [
        { role: "Interior Gallery Walls", name: "Malibu Sand", finish: "Eggshell Velvet", hex: "#F5EFE6" },
        { role: "Accent Archways", name: "Sunbaked Clay", finish: "Matte Limewash", hex: "#C87D55" },
        { role: "Cabinetry & Millwork", name: "Warm Walnut", finish: "Satin Urethane", hex: "#634632" },
        { role: "Exterior Stucco", name: "Coastal Travertine", finish: "Elastomeric Matte", hex: "#E5DDD0" },
        { role: "Steel Window Mullions", name: "Espresso Bronze", finish: "Powder Coat", hex: "#382E29" },
        { role: "Ceiling Coat", name: "Warm Salt", finish: "Flat Matte", hex: "#FBF9F5" },
      ],
      micro: [
        { title: "Doors & Hardware", detail: "10-ft motorized Vitrocsa glass pocket walls, solid bronze flush pulls, and soft-close concealed pivot entrance door." },
        { title: "Outlets & Lighting", detail: "Baseboard-integrated night guide LEDs, paintable flush drywall outlets, and automated motorized linen solar shades." },
        { title: "Kitchen & Stonework", detail: "Book-matched travertine backsplash, seamless epoxy-grout wet room, and anti-fog heated backlit vanity mirrors." },
        { title: "Climate & Acoustic", detail: "Linear slot concealed HVAC diffusers, dual-stage whole-home HEPA filtration, and cool-roof thermal barrier." },
      ],
    },
    "skyline-penthouse": {
      lot: "1,150 sq ft Sky Terrace",
      ceiling: "10.8 ft Floor-to-Glass",
      garage: "2 Private Valet Bays",
      orientation: "South / Hudson Sunset",
      paints: [
        { role: "Main Living Walls", name: "Gallery Ivory", finish: "Scrubbable Matte", hex: "#F4F1EA" },
        { role: "Library & Study Trim", name: "Deep Graphite", finish: "Satin Lacquer", hex: "#2A2F36" },
        { role: "Kitchen Island Base", name: "Smoked Espresso", finish: "Rift Satin", hex: "#4A3B31" },
        { role: "Terrace Planter Walls", name: "Mineral Concrete", finish: "Exterior Silicate", hex: "#B9B5AC" },
        { role: "Door & Hardware Trim", name: "Champagne Brass", finish: "Brushed PVD", hex: "#C6A46D" },
        { role: "Ceiling Coat", name: "Chalk White", finish: "Dead Flat", hex: "#FFFFFF" },
      ],
      micro: [
        { title: "Doors & Hardware", detail: "Keyed private elevator vestibule, solid brass Baldwin mortise locks, and full-height frameless acoustic pocket doors." },
        { title: "Outlets & Lighting", detail: "Floor-recessed brass power boxes under sofa, art-rail spot track 97 CRI, and Lutron keypad scenes per room." },
        { title: "Kitchen & Stonework", detail: "Honed Calacatta marble waterfall edges, integrated Gaggenau flush induction, and instant 208°F filtered tap." },
        { title: "Climate & Acoustic", detail: "Laminated acoustic city-quiet curtain wall (STC-48), ERV fresh-air exchange, and drip-irrigated terrace planters." },
      ],
    },
    "nordic-cedar": {
      lot: "1.65 Acres (Pine Grove)",
      ceiling: "13.0 ft Timber Ridge",
      garage: "2-Car Heated + Gear Room",
      orientation: "East Morning Sun",
      paints: [
        { role: "Interior Plaster Walls", name: "Alpine Linen", finish: "Clay Matte", hex: "#EFEAE1" },
        { role: "Timber Wall Accent", name: "Honey Cedar", finish: "Natural UV Oil", hex: "#B98350" },
        { role: "Mudroom & Trim", name: "Spruce Pine", finish: "Satin Mineral", hex: "#3E5649" },
        { role: "Kitchen Millwork", name: "Charred Ash", finish: "Brushed Matte", hex: "#393632" },
        { role: "Exterior Siding", name: "Nordic Bark", finish: "Penetrating Stain", hex: "#6F533D" },
        { role: "Ceiling Coat", name: "Snow Birch", finish: "Matte Clear", hex: "#F7F3EC" },
      ],
      micro: [
        { title: "Doors & Hardware", detail: "Hand-rubbed blackened steel latches, heavy mortise ski-lodge entry door, and triple weather-sealed sills." },
        { title: "Outlets & Lighting", detail: "Warm 2400K amber toe-kick path lights, USB-C bedside sconces, and battery-backed smart thermostat sensors." },
        { title: "Kitchen & Stonework", detail: "Honed soapstone perimeter counters, hammered copper prep sink, and heated stone bench inside steam shower." },
        { title: "Climate & Acoustic", detail: "R-44 insulated timber roof, triple-glazed tilt-turn European windows, and snow-melt heated driveway & spa deck." },
      ],
    },
    "harbor-townhouse": {
      lot: "Private Courtyard + Roof Deck",
      ceiling: "10.2 ft Classic Tall",
      garage: "2-Car Integrated Bay",
      orientation: "East Harbor Breeze",
      paints: [
        { role: "Parlor & Stair Walls", name: "Beacon Pearl", finish: "Eggshell", hex: "#F6F3EC" },
        { role: "Wainscoting & Moulding", name: "Harbor Mist", finish: "Semi-Gloss", hex: "#DDE3E6" },
        { role: "Study Built-Ins", name: "Maritime Navy", finish: "Satin Enamel", hex: "#243B53" },
        { role: "Exterior Brick Trim", name: "Heritage Charcoal", finish: "Exterior Satin", hex: "#333940" },
        { role: "Front Entry Door", name: "Warm Brass Oak", finish: "Marine Spar", hex: "#8B6239" },
        { role: "Ceiling Coat", name: "Soft Ivory", finish: "Flat Matte", hex: "#FAF9F6" },
      ],
      micro: [
        { title: "Doors & Hardware", detail: "5-panel solid mahogany interior doors, unlacquered brass mortise knobs, and custom silent ball-bearing hinges." },
        { title: "Outlets & Lighting", detail: "Recessed baseboard outlets in wainscoting, stairwell step lights on motion sensors, and smart dimmer scenes." },
        { title: "Kitchen & Stonework", detail: "Chamfered Carrara marble island, dovetail maple drawer organizers, and concealed under-sink pull-out waste." },
        { title: "Climate & Acoustic", detail: "Closed-loop geothermal heat pump, acoustic double party-wall framing, and whole-house humidity control." },
      ],
    },
    "sunridge-modern": {
      lot: "0.72 Acres (Greenbelt)",
      ceiling: "11.0 ft Open Beam",
      garage: "2-Car EV + Workshop",
      orientation: "South-East Morning Light",
      paints: [
        { role: "Great Room Walls", name: "Limestone Mist", finish: "Matte Velvet", hex: "#F3EFE8" },
        { role: "Feature Alcove", name: "Canyon Terracotta", finish: "Limewash", hex: "#C66B49" },
        { role: "Kitchen Cabinets", name: "Sage Eucalyptus", finish: "Satin Matte", hex: "#6F8578" },
        { role: "Exterior Stucco", name: "Hill Country White", finish: "Elastomeric", hex: "#EDE8DF" },
        { role: "Window Frames", name: "Matte Onyx", finish: "Anodized Alum", hex: "#22252A" },
        { role: "Ceiling Coat", name: "Cloud White", finish: "Flat Matte", hex: "#FAF8F5" },
      ],
      micro: [
        { title: "Doors & Hardware", detail: "Frameless magnetic-latch interior doors, matte black knurled handles, and 9-ft multi-slide patio glass." },
        { title: "Outlets & Lighting", detail: "Solar-monitored smart breaker panel, recessed 40A EV charger, and hidden cove LED valances." },
        { title: "Kitchen & Stonework", detail: "Eased-edge quartz waterfall bar, soft-close pantry pull-outs, and linear zero-threshold shower drain." },
        { title: "Climate & Acoustic", detail: "Spray-foam attic encapsulation, solar-reflective glazing, and dual-zone variable-speed heat pumps." },
      ],
    },
    "courtyard-studio": {
      lot: "Private Juliet Balcony",
      ceiling: "9.8 ft Bright Lofted",
      garage: "Dedicated Bike + Storage Bay",
      orientation: "South Morning Sun",
      paints: [
        { role: "Main Studio Walls", name: "Morning Milk", finish: "Eggshell", hex: "#F7F4EE" },
        { role: "Built-In Murphy Wall", name: "Warm Honey Oak", finish: "Matte Clear", hex: "#A87E55" },
        { role: "Entry & Niche", name: "Sage Leaf", finish: "Velvet Matte", hex: "#7A9483" },
        { role: "Kitchen Cabinets", name: "Soft Pebble", finish: "Satin Enamel", hex: "#D8D4CC" },
        { role: "Window Trim", name: "Warm Charcoal", finish: "Satin", hex: "#373B40" },
        { role: "Ceiling Coat", name: "Crisp Linen", finish: "Flat Matte", hex: "#FAF9F6" },
      ],
      micro: [
        { title: "Space-Saving Millwork", detail: "Counterbalanced walnut Murphy bed with fold-down oak dining table and concealed wardrobe drawers." },
        { title: "Outlets & Lighting", detail: "Dual USB-C PD bed-niche outlets, dimmable 3000K track spotlights, and smart occupancy thermostat." },
        { title: "Kitchen & Bath", detail: "Compact 24\" induction cooktop, quartz micro-island, and frameless walk-in glass shower." },
        { title: "Acoustic Quiet", detail: "Triple-pane street-side windows (STC-45) and solid-core acoustic entry door with drop seal." },
      ],
    },
    "maple-flat": {
      lot: "Covered Courtyard Balcony",
      ceiling: "10.0 ft Open Plan",
      garage: "1 Covered EV Space",
      orientation: "East Courtyard Shade",
      paints: [
        { role: "Living & Dining Walls", name: "Cotton Blossom", finish: "Eggshell", hex: "#F6F2EA" },
        { role: "Bedroom Feature", name: "Dusty Terracotta", finish: "Matte Clay", hex: "#C5785B" },
        { role: "Kitchen Cabinets", name: "Eucalyptus Mist", finish: "Satin Enamel", hex: "#6E8B7D" },
        { role: "Trim & Baseboards", name: "Warm White", finish: "Semi-Gloss", hex: "#FAF7F2" },
        { role: "Balcony Cedar", name: "Natural Teak", finish: "UV Seal", hex: "#9E6D43" },
        { role: "Ceiling Coat", name: "Pure Chalk", finish: "Flat", hex: "#FFFFFF" },
      ],
      micro: [
        { title: "Doors & Hardware", detail: "Brushed champagne nickel levers, soft-close pantry hinges, and keyed courtyard smart lock." },
        { title: "Outlets & Lighting", detail: "2.5G fiber wall jack in study alcove, under-cabinet 2700K strips, and ceiling fan dimmer switches." },
        { title: "Kitchen & Bath", detail: "Pure quartz bullnose counters, deep stainless prep basin, and dual-flush quiet porcelain toilets." },
        { title: "Climate & Efficiency", detail: "Heat-pump dryer laundry closet, solar-tinted sliding balcony glass, and low-VOC zero-odor paints." },
      ],
    },
    "riverfront-loft": {
      lot: "180 sq ft River View Balcony",
      ceiling: "14.0 ft Heavy Timber",
      garage: "1 Underground Heated Bay",
      orientation: "North-West River Light",
      paints: [
        { role: "Plaster Partition Walls", name: "Gallery Putty", finish: "Matte Mineral", hex: "#EDE8DF" },
        { role: "Heritage Brick Seal", name: "Kiln Terracotta", finish: "Breathable Matte", hex: "#A55742" },
        { role: "Steel Casements", name: "Foundry Black", finish: "Satin Powder", hex: "#23272D" },
        { role: "Kitchen Island", name: "Smoked Spruce", finish: "Satin Lacquer", hex: "#384B47" },
        { role: "Ceiling Beams", name: "Douglas Fir", finish: "Clear Beeswax", hex: "#8E623C" },
        { role: "Mezzanine Rail", name: "Brushed Iron", finish: "Matte Wax", hex: "#3B3E44" },
      ],
      micro: [
        { title: "Doors & Hardware", detail: "8-ft steel-framed acoustic glass sliders to study, mortise blackened bronze handles, and heavy barn track." },
        { title: "Outlets & Lighting", detail: "Exposed copper conduit dimmer drops, museum-grade 95 CRI wall washers, and recessed floor power." },
        { title: "Kitchen & Stonework", detail: "Honed slate countertops, brass bridge faucet, and custom pull-out spice & wine storage." },
        { title: "Climate & Acoustic", detail: "Acoustic cork underlayment beneath white oak planks and variable-speed whisper mini-splits." },
      ],
    },
    "boulder-bungalow": {
      lot: "0.28 Acres + Garden Studio",
      ceiling: "9.5 ft Coffered + Porch",
      garage: "1-Car + Detached Workshop",
      orientation: "South Front Porch",
      paints: [
        { role: "Living & Hall Walls", name: "Oatmeal Cream", finish: "Eggshell Velvet", hex: "#F2ECE1" },
        { role: "Porch & Trim", name: "Creekside Sage", finish: "Exterior Satin", hex: "#5F7869" },
        { role: "Built-In Bookcases", name: "Warm Chestnut", finish: "Hand-Rubbed Oil", hex: "#765038" },
        { role: "Mudroom Lockers", name: "Alpine Slate", finish: "Scrubbable Satin", hex: "#43525E" },
        { role: "Exterior Lap Siding", name: "Sunlit Parchment", finish: "Weather Matte", hex: "#E6DFD1" },
        { role: "Ceiling Coat", name: "Beadboard White", finish: "Satin", hex: "#F9F7F2" },
      ],
      micro: [
        { title: "Doors & Hardware", detail: "Craftsman solid fir entry door with bevel glass, oil-rubbed bronze latches, and magnetic screen door." },
        { title: "Outlets & Lighting", detail: "Porch soffit warm evening lanterns, mudroom boot-dryer outlets, and garden studio sub-panel." },
        { title: "Kitchen & Stonework", detail: "Butcher-block island + honed granite perimeter, farmhouse apron sink, and heated bathroom tile." },
        { title: "Climate & Envelope", detail: "8 kW rooftop solar + battery backup, insulated crawlspace, and double-hung wood-clad windows." },
      ],
    },
  };

  function getHouseInsideData(p) {
    const profile = HOUSE_INSIDE_PROFILES[p.id] || HOUSE_INSIDE_PROFILES["fjord-cliff"];
    const scale = p.sqft / 3600;
    const livingSqft = Math.round(440 * scale);
    const kitchenSqft = Math.round(280 * scale);
    const bedroomSqft = Math.round(330 * scale);
    const bathSqft = Math.round(165 * scale);

    const rooms = [
      {
        label: "Exterior",
        name: "Facade & Outdoor Grounds",
        img: p.image,
        dims: profile.lot,
        note: `${p.address} • ${profile.orientation} exposure • ${profile.paints[4].name} (${profile.paints[4].finish}) exterior finish.`,
      },
      {
        label: "Living Room",
        name: "Great Room & Living Area",
        img: p.id === "skyline-penthouse" ? "./house-penthouse.jpg" : "./interior-living.jpg",
        dims: `${Math.round(23 * Math.sqrt(scale))}' × ${Math.round(19 * Math.sqrt(scale))}' (${livingSqft} sq ft)`,
        note: `${profile.ceiling} ceiling • ${profile.paints[0].name} (${profile.paints[0].finish}) walls • Wide-plank white oak flooring & linear LED coves.`,
      },
      {
        label: "Kitchen",
        name: "Chef's Kitchen & Island",
        img: "./interior-kitchen.jpg",
        dims: `${Math.round(19 * Math.sqrt(scale))}' × ${Math.round(15 * Math.sqrt(scale))}' (${kitchenSqft} sq ft)`,
        note: `${profile.paints[3].name} cabinetry • Mitered stone waterfall island, soft-close dovetail drawers & 2700K under-cabinet strips.`,
      },
      {
        label: "Bedroom",
        name: "Primary Bedroom Suite",
        img: "./interior-bedroom.jpg",
        dims: `${Math.round(20 * Math.sqrt(scale))}' × ${Math.round(16 * Math.sqrt(scale))}' (${bedroomSqft} sq ft)`,
        note: `Private balcony glass doors • Recessed blackout shade pockets, bedside USB-C PD outlets & STC-54 acoustic walls.`,
      },
      {
        label: "Spa Bath",
        name: "Primary Spa Bathroom",
        img: "./interior-bath.jpg",
        dims: `${Math.round(15 * Math.sqrt(scale))}' × ${Math.round(11 * Math.sqrt(scale))}' (${bathSqft} sq ft)`,
        note: `Freestanding soaking tub, heated anti-fog mirror, thermostatic rainfall shower & radiant heated stone floor.`,
      },
    ];

    return { profile, rooms };
  }

  function renderActiveRoom(property) {
    const { rooms } = getHouseInsideData(property);
    const idx = Math.max(0, Math.min(state.activeRoomIndex, rooms.length - 1));
    state.activeRoomIndex = idx;
    const room = rooms[idx];

    el.modalHouseImg.src = room.img;
    el.modalHouseImg.alt = `${property.title} — ${room.name}`;
    el.modalActiveRoomBadge.textContent = `${room.label} (${idx + 1}/${rooms.length})`;
    el.roomSpotlightName.textContent = room.name;
    el.roomSpotlightDim.textContent = room.dims;
    el.roomSpotlightNote.textContent = room.note;

    el.roomThumbs.querySelectorAll(".room-thumb-btn").forEach((btn, i) => {
      btn.classList.toggle("active", i === idx);
    });
    el.roomDimList.querySelectorAll(".room-dim-item").forEach((btn, i) => {
      btn.classList.toggle("active", i === idx);
    });
  }

  function switchInsideTab(tabName) {
    state.activeInsideTab = tabName;
    document.querySelectorAll(".inside-tab").forEach((tab) => {
      const active = tab.dataset.insideTab === tabName;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document.getElementById("insidePanelSpace").hidden = tabName !== "space";
    document.getElementById("insidePanelPaint").hidden = tabName !== "paint";
    document.getElementById("insidePanelMicro").hidden = tabName !== "micro";
  }

  function renderPriceChart(property) {
    const pts = property.history;
    const min = Math.min(...pts) * 0.998;
    const max = Math.max(...pts) * 1.002;
    const width = 360;
    const height = 90;
    const pad = 8;

    const coords = pts.map((val, idx) => {
      const x = pad + (idx / (pts.length - 1)) * (width - pad * 2);
      const y = height - pad - ((val - min) / (max - min || 1)) * (height - pad * 2);
      return [x, y];
    });

    const linePath = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    const areaPath = `${linePath} L${coords[coords.length - 1][0].toFixed(1)},${height} L${coords[0][0].toFixed(1)},${height} Z`;
    const last = coords[coords.length - 1];

    el.priceTrendSvg.innerHTML = `
      <defs>
        <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#chartAreaGrad)" />
      <path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="4.5" fill="var(--accent-2)" stroke="#ffffff" stroke-width="1.5" />
    `;
    el.chartRangeLabel.textContent = `${formatPrice(Math.min(...pts))} – ${formatPrice(Math.max(...pts))}`;
  }

  function populatePropertyModal(propertyId, resetGallery = false) {
    const p = getPropertyById(propertyId);
    const agent = getAgentById(p.agentId);
    const delta = formatDelta(p);
    const { profile, rooms } = getHouseInsideData(p);

    if (resetGallery || state.activeModalPropertyId !== propertyId) {
      state.activeRoomIndex = 0;
    }

    state.activeModalPropertyId = propertyId;
    el.modalHouseType.textContent = p.type;
    el.modalHouseLocation.textContent = `${p.address} • ${p.location}`;
    el.modalHouseCoords.textContent = `${p.lat.toFixed(4)}° N, ${Math.abs(p.lng).toFixed(4)}° W`;
    el.modalHouseTitle.textContent = p.title;
    el.modalHousePrice.textContent = formatPrice(p.price);
    el.modalHouseDelta.textContent = delta.text;
    el.modalHouseDelta.className = `delta-badge ${delta.isUp ? "up" : "down"}`;
    el.modalMonthlyEst.textContent = `Est. ${formatPrice(Math.round(p.price * 0.0052))}/mo financing`;
    el.modalHouseSqftPrice.textContent = `${formatPrice(p.price / p.sqft)} / sq ft`;
    el.modalHouseDesc.textContent = p.description;

    el.modalHouseSpecs.innerHTML = `
      <span class="spec-pill">${p.beds} Beds</span>
      <span class="spec-pill">${p.baths} Baths</span>
      <span class="spec-pill">${p.sqft.toLocaleString()} Sq Ft (${Math.round(p.sqft * 0.0929)} m²)</span>
      <span class="spec-pill">Built ${p.year}</span>
      ${p.amenities.map((a) => `<span class="spec-pill">${a}</span>`).join("")}
    `;

    el.roomThumbs.innerHTML = rooms
      .map(
        (r, i) => `
      <button type="button" class="room-thumb-btn ${i === state.activeRoomIndex ? "active" : ""}" data-room-idx="${i}">
        <img src="${r.img}" alt="${r.label}" />
        <span>${r.label}</span>
      </button>
    `
      )
      .join("");

    el.spaceMetricsGrid.innerHTML = `
      <div class="space-stat"><span>Interior Space</span><strong>${p.sqft.toLocaleString()} sq ft (${Math.round(p.sqft * 0.0929)} m²)</strong></div>
      <div class="space-stat"><span>Lot / Grounds</span><strong>${profile.lot}</strong></div>
      <div class="space-stat"><span>Ceiling Height</span><strong>${profile.ceiling}</strong></div>
      <div class="space-stat"><span>Garage &amp; Bay</span><strong>${profile.garage}</strong></div>
      <div class="space-stat"><span>Light Aspect</span><strong>${profile.orientation}</strong></div>
      <div class="space-stat"><span>Walk Score</span><strong>${p.walkScore} / 100</strong></div>
    `;

    el.roomDimList.innerHTML = rooms
      .map(
        (r, i) => `
      <button type="button" class="room-dim-item ${i === state.activeRoomIndex ? "active" : ""}" data-room-idx="${i}">
        <strong>${r.label}</strong>
        <small>${r.dims}</small>
      </button>
    `
      )
      .join("");

    el.paintSwatchesGrid.innerHTML = profile.paints
      .map(
        (coat) => `
      <div class="paint-card">
        <span class="paint-dot" style="background:${coat.hex}"></span>
        <div class="paint-meta">
          <strong>${coat.role}</strong>
          <span>${coat.name} • ${coat.finish}</span>
          <code>${coat.hex}</code>
        </div>
      </div>
    `
      )
      .join("");

    el.microDetailsGrid.innerHTML = profile.micro
      .map(
        (item) => `
      <div class="micro-card">
        <strong>${item.title}</strong>
        <p>${item.detail}</p>
      </div>
    `
      )
      .join("");

    el.modalAgentAvatar.textContent = agent.initials;
    el.modalAgentName.textContent = agent.name;
    el.modalAgentMeta.textContent = `${agent.status} • Replies ${agent.response}`;
    if (el.modalWhatsappLink) {
      el.modalWhatsappLink.href = buildWhatsappUrl(
        `Hi ${agent.name} on Hearthlight! I'm interested in ${p.title} at ${p.address}, ${p.location} (live price ${formatPrice(p.price)}).`
      );
    }

    renderActiveRoom(p);
    switchInsideTab(state.activeInsideTab);
    renderPriceChart(p);
  }

  function openPropertyModal(propertyId) {
    state.activeInsideTab = "space";
    populatePropertyModal(propertyId, true);
    el.propertyModal.hidden = false;
  }

  /* ---------------- Agent Connect Modal (Live Chat & Tour) ---------------- */

  function getChatHistory(agentId, propertyId) {
    const key = `${agentId}:${propertyId}`;
    if (!state.chatHistories[key]) {
      const agent = getAgentById(agentId);
      const prop = getPropertyById(propertyId);
      state.chatHistories[key] = [
        {
          sender: "agent",
          text: `Hi! I'm ${agent.name}. I'm online now for ${prop.title} (${prop.location}), currently listed at ${formatPrice(prop.price)}. Would you like comps, floor plans, or a tour today?`,
          time: "Just now",
        },
      ];
    }
    return state.chatHistories[key];
  }

  function renderChatMessages() {
    const msgs = getChatHistory(state.activeAgentId, state.activeAgentPropertyId);
    el.chatMessages.innerHTML = msgs
      .map(
        (m) => `
      <div class="chat-bubble ${m.sender}">
        <div>${m.text}</div>
        <small>${m.time}</small>
      </div>
    `
      )
      .join("");
    el.chatMessages.scrollTop = el.chatMessages.scrollHeight;
  }

  function switchAgentTab(tabName) {
    document.querySelectorAll(".agent-tab").forEach((tab) => {
      const active = tab.dataset.tab === tabName;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    el.agentChatPanel.hidden = tabName !== "chat";
    el.agentTourPanel.hidden = tabName !== "tour";
  }

  function openAgentModal(agentId, propertyId, initialTab = "chat") {
    const agent = getAgentById(agentId);
    const prop = getPropertyById(propertyId);
    state.activeAgentId = agent.id;
    state.activeAgentPropertyId = prop.id;

    el.agentModalAvatar.textContent = agent.initials;
    el.agentModalName.textContent = agent.name;
    el.agentModalStatus.textContent = `● ${agent.status}`;
    el.agentModalRole.textContent = `${agent.role} • ★ ${agent.rating}`;
    el.agentModalPropertyContext.textContent = `Property: ${prop.title} — ${formatPrice(prop.price)} (${prop.location})`;
    if (el.agentModalWhatsappLink) {
      el.agentModalWhatsappLink.href = buildWhatsappUrl(
        `Hi ${agent.name}! I'm viewing ${prop.title} (${prop.location}) listed at ${formatPrice(prop.price)} on Hearthlight.`
      );
    }

    el.tourConfirmation.hidden = true;
    el.tourForm.hidden = false;
    switchAgentTab(initialTab);
    renderChatMessages();

    el.agentModal.hidden = false;
  }

  function sendAgentUserMessage(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const agent = getAgentById(state.activeAgentId);
    const prop = getPropertyById(state.activeAgentPropertyId);
    const history = getChatHistory(agent.id, prop.id);
    const nowLabel = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    history.push({ sender: "user", text: trimmed, time: nowLabel });
    renderChatMessages();

    const lower = trimmed.toLowerCase();
    let reply = `Thanks for reaching out about ${prop.title}! At ${formatPrice(prop.price)} (${formatPrice(prop.price / prop.sqft)}/sq ft), demand in ${prop.location} is active. I can send the full disclosure packet or lock in a private walkthrough—what time works best for you?`;

    if (lower.includes("price") || lower.includes("negot") || lower.includes("flex")) {
      reply = `Live market telemetry shows ${prop.title} at ${formatPrice(prop.price)}. Based on recent neighborhood comps in ${prop.zip}, the seller is open to reviewing strong offers within ~2–3% when paired with a fast closing.`;
    } else if (lower.includes("tour") || lower.includes("today") || lower.includes("visit") || lower.includes("video")) {
      reply = `I have an opening today at 3:00 PM or 5:30 PM for an in-person tour or HD live video walkthrough of ${prop.title}. Switch to the "Schedule Tour / Call" tab above or tell me your preferred slot!`;
    } else if (lower.includes("neighbor") || lower.includes("walk") || lower.includes("school") || lower.includes("hoa")) {
      reply = `${prop.location} has a Walk Score of ${prop.walkScore}/100, top-rated local schools, and immediate waterfront/park access. HOA & tax breakdown is ${formatPrice(640)}/mo estimated.`;
    }

    setTimeout(() => {
      history.push({
        sender: "agent",
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      });
      if (!el.agentModal.hidden && state.activeAgentId === agent.id) {
        renderChatMessages();
      }
    }, 650);
  }

  /* ---------------- Real-Time Pricing Tick Engine ---------------- */

  function runPriceTick() {
    if (!state.liveFeed) return;

    const changedIds = new Set();
    const countToUpdate = 2;
    const shuffled = [...PROPERTIES].sort(() => Math.random() - 0.5).slice(0, countToUpdate);

    shuffled.forEach((p) => {
      p.prevTickPrice = p.price;
      const pctMove = (Math.random() - 0.48) * 0.0045; // slight organic real-time market tick
      const delta = Math.round((p.price * pctMove) / 250) * 250 || 500;
      p.price = Math.max(450000, p.price + delta);
      p.history = [...p.history.slice(1), p.price];
      changedIds.add(p.id);
    });

    el.lastTickTime.textContent = `Updated ${new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })}`;

    renderAll(changedIds);
  }

  /* ---------------- Event Wiring ---------------- */

  function bindEvents() {
    el.currencySelect.addEventListener("change", () => {
      state.currency = el.currencySelect.value;
      renderAll();
      showToast(`Prices switched to ${state.currency}`);
    });

    el.toggleLiveFeedBtn.addEventListener("click", () => {
      state.liveFeed = !state.liveFeed;
      el.toggleLiveFeedBtn.textContent = state.liveFeed ? "Pause Feed" : "Resume Feed";
      el.liveFeedLabel.textContent = state.liveFeed ? "LIVE MARKET FEED" : "FEED PAUSED";
      el.livePulseDot.classList.toggle("paused", !state.liveFeed);
    });

    el.marketTickerTrack.addEventListener("click", (e) => {
      const item = e.target.closest(".ticker-item");
      if (item) openPropertyModal(item.dataset.id);
    });

    el.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.searchLocation = el.locationInput.value;
      state.type = el.typeSelect.value;
      state.maxPrice = el.priceSelect.value;
      state.spaceBand = el.spaceSelect.value;
      state.minBeds = Number(el.bedsSelect.value);
      renderAll();
      document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
    });

    el.locationInput.addEventListener("input", () => {
      state.searchLocation = el.locationInput.value;
      renderAll();
    });

    [el.typeSelect, el.priceSelect, el.spaceSelect, el.bedsSelect].forEach((sel) => {
      sel.addEventListener("change", () => {
        state.type = el.typeSelect.value;
        state.maxPrice = el.priceSelect.value;
        state.spaceBand = el.spaceSelect.value;
        state.minBeds = Number(el.bedsSelect.value);
        renderAll();
      });
    });

    el.tierStrip.addEventListener("click", (e) => {
      const chip = e.target.closest(".tier-chip");
      if (!chip) return;
      state.tier = chip.dataset.tier;
      el.tierStrip.querySelectorAll(".tier-chip").forEach((c) => {
        c.classList.toggle("active", c === chip);
      });
      renderAll();
    });

    el.sortSelect.addEventListener("change", () => {
      state.sort = el.sortSelect.value;
      renderAll();
    });

    el.geoLocateBtn.addEventListener("click", handleGeoLocate);

    const resetAllFilters = () => {
      state.region = "all";
      state.searchLocation = "";
      state.type = "all";
      state.maxPrice = "all";
      state.spaceBand = "all";
      state.tier = "all";
      state.minBeds = 0;
      state.savedOnly = false;
      state.sort = "featured";

      el.locationInput.value = "";
      el.typeSelect.value = "all";
      el.priceSelect.value = "all";
      el.spaceSelect.value = "all";
      el.bedsSelect.value = "0";
      el.sortSelect.value = "featured";
      el.savedFilterBtn.classList.remove("active");
      el.tierStrip.querySelectorAll(".tier-chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.tier === "all");
      });
      document.querySelectorAll(".region-pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.region === "all");
      });
      renderAll();
    };

    el.resetFiltersBtn.addEventListener("click", resetAllFilters);
    el.emptyResetBtn.addEventListener("click", resetAllFilters);

    el.savedFilterBtn.addEventListener("click", () => {
      state.savedOnly = !state.savedOnly;
      el.savedFilterBtn.classList.toggle("active", state.savedOnly);
      renderAll();
    });

    el.mapRegionPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".region-pill");
      if (!pill) return;
      state.region = pill.dataset.region;
      document.querySelectorAll(".region-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      el.mapSpotlight.hidden = true;
      renderAll();
    });

    el.mapPinsLayer.addEventListener("click", (e) => {
      const pin = e.target.closest(".map-pin");
      if (pin) focusPropertyOnMap(pin.dataset.id);
    });

    el.closeSpotlightBtn.addEventListener("click", () => {
      el.mapSpotlight.hidden = true;
      state.selectedPropertyId = null;
      renderAll();
    });

    el.spotlightDetailsBtn.addEventListener("click", () => {
      if (state.selectedPropertyId) openPropertyModal(state.selectedPropertyId);
    });

    el.spotlightAgentBtn.addEventListener("click", () => {
      if (state.selectedPropertyId) {
        const p = getPropertyById(state.selectedPropertyId);
        openAgentModal(p.agentId, p.id, "chat");
      }
    });

    el.listingsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const id = btn.dataset.id;
      const action = btn.dataset.action;

      if (action === "save") {
        if (state.savedIds.has(id)) {
          state.savedIds.delete(id);
          showToast("Removed from saved homes");
        } else {
          state.savedIds.add(id);
          showToast("Saved to your shortlist");
        }
        localStorage.setItem("hearthlight_saved_v1", JSON.stringify([...state.savedIds]));
        renderAll();
      } else if (action === "details") {
        openPropertyModal(id);
      } else if (action === "agent") {
        const p = getPropertyById(id);
        openAgentModal(p.agentId, p.id, "chat");
      }
    });

    el.agentsGrid.addEventListener("click", (e) => {
      const chatBtn = e.target.closest("[data-agent-chat]");
      const tourBtn = e.target.closest("[data-agent-tour]");
      if (chatBtn) {
        openAgentModal(chatBtn.dataset.agentChat, chatBtn.dataset.prop, "chat");
      } else if (tourBtn) {
        openAgentModal(tourBtn.dataset.agentTour, tourBtn.dataset.prop, "tour");
      }
    });

    const openDefaultAgent = () => {
      const p = getPropertyById(state.selectedPropertyId || PROPERTIES[0].id);
      openAgentModal(p.agentId, p.id, "chat");
    };

    el.quickAgentBtn.addEventListener("click", openDefaultAgent);
    el.floatingConciergeBtn.addEventListener("click", openDefaultAgent);

    // Property Inside Viewer Events
    const stepRoom = (delta) => {
      if (!state.activeModalPropertyId) return;
      const p = getPropertyById(state.activeModalPropertyId);
      const { rooms } = getHouseInsideData(p);
      state.activeRoomIndex = (state.activeRoomIndex + delta + rooms.length) % rooms.length;
      renderActiveRoom(p);
    };

    el.roomPrevBtn.addEventListener("click", () => stepRoom(-1));
    el.roomNextBtn.addEventListener("click", () => stepRoom(1));

    const handleRoomSelect = (e) => {
      const btn = e.target.closest("[data-room-idx]");
      if (!btn || !state.activeModalPropertyId) return;
      state.activeRoomIndex = Number(btn.dataset.roomIdx);
      renderActiveRoom(getPropertyById(state.activeModalPropertyId));
    };

    el.roomThumbs.addEventListener("click", handleRoomSelect);
    el.roomDimList.addEventListener("click", handleRoomSelect);

    document.querySelectorAll(".inside-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchInsideTab(tab.dataset.insideTab));
    });

    el.applyHousePaintBtn.addEventListener("click", () => {
      if (!state.activeModalPropertyId) return;
      const p = getPropertyById(state.activeModalPropertyId);
      const { profile } = getHouseInsideData(p);
      const accentHex = profile.paints[1]?.hex || state.palette.primary;
      const accent2Hex = profile.paints[2]?.hex || state.palette.secondary;
      applyPalette({
        ...state.palette,
        id: "custom",
        primary: accentHex,
        secondary: accent2Hex,
      });
      showToast(`Applied ${p.title}'s paint tones to your palette`);
    });

    el.closePropertyModal.addEventListener("click", () => {
      el.propertyModal.hidden = true;
      state.activeModalPropertyId = null;
    });

    el.propertyModal.addEventListener("click", (e) => {
      if (e.target === el.propertyModal) {
        el.propertyModal.hidden = true;
        state.activeModalPropertyId = null;
      }
    });

    el.modalLocateBtn.addEventListener("click", () => {
      if (!state.activeModalPropertyId) return;
      const id = state.activeModalPropertyId;
      el.propertyModal.hidden = true;
      focusPropertyOnMap(id);
      document.getElementById("live-map").scrollIntoView({ behavior: "smooth" });
    });

    el.modalConnectBtn.addEventListener("click", () => {
      if (!state.activeModalPropertyId) return;
      const p = getPropertyById(state.activeModalPropertyId);
      el.propertyModal.hidden = true;
      openAgentModal(p.agentId, p.id, "chat");
    });

    // Agent Modal Events
    el.closeAgentModal.addEventListener("click", () => {
      el.agentModal.hidden = true;
    });

    el.agentModal.addEventListener("click", (e) => {
      if (e.target === el.agentModal) el.agentModal.hidden = true;
    });

    document.querySelectorAll(".agent-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchAgentTab(tab.dataset.tab));
    });

    el.quickPrompts.addEventListener("click", (e) => {
      const chip = e.target.closest(".quick-chip");
      if (chip) sendAgentUserMessage(chip.dataset.msg);
    });

    el.chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      sendAgentUserMessage(el.chatInput.value);
      el.chatInput.value = "";
    });

    // Set default tour date to tomorrow
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    el.tourDate.value = tomorrow;

    el.tourForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const agent = getAgentById(state.activeAgentId);
      const prop = getPropertyById(state.activeAgentPropertyId);
      const tourType = el.tourForm.querySelector('input[name="tourType"]:checked').value;

      el.tourConfirmText.textContent = `${tourType} for ${prop.title} (${prop.location}) with ${agent.name} on ${el.tourDate.value} at ${el.tourTime.value}. Confirmation sent to ${el.buyerContact.value}.`;
      el.tourForm.hidden = true;
      el.tourConfirmation.hidden = false;
      showToast(`Appointment confirmed with ${agent.name}`);
    });

    el.newTourBtn.addEventListener("click", () => {
      el.tourConfirmation.hidden = true;
      el.tourForm.hidden = false;
    });

    // Review Panel Events
    el.reviewFilterPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".region-pill");
      if (!pill) return;
      state.reviewCategory = pill.dataset.category;
      el.reviewFilterPills.querySelectorAll(".region-pill").forEach((b) => {
        b.classList.toggle("active", b === pill);
      });
      renderReviews();
    });

    el.reviewSortSelect.addEventListener("change", () => {
      state.reviewSort = el.reviewSortSelect.value;
      renderReviews();
    });

    el.starPicker.addEventListener("click", (e) => {
      const btn = e.target.closest(".star-pick-btn");
      if (btn) updateStarPickerUI(Number(btn.dataset.rating));
    });

    el.reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = el.reviewerName.value.trim();
      const comment = el.reviewComment.value.trim();
      if (!name || !comment) return;

      const newReview = {
        id: `rev-${Date.now()}`,
        name,
        category: el.reviewCategory.value,
        subject: el.reviewSubject.value,
        rating: state.selectedReviewRating,
        date: "Just now",
        timestamp: Date.now(),
        helpful: 0,
        comment,
      };

      state.reviews.unshift(newReview);
      saveReviews();
      el.reviewForm.reset();
      updateStarPickerUI(5);
      renderReviews();
      showToast("Thank you! Your Hearthlight review is live.");
    });

    el.reviewsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-helpful-id]");
      if (!btn) return;
      const id = btn.dataset.helpfulId;
      const review = state.reviews.find((r) => r.id === id);
      if (!review) return;

      if (state.helpfulVotes.has(id)) {
        state.helpfulVotes.delete(id);
        review.helpful = Math.max(0, review.helpful - 1);
      } else {
        state.helpfulVotes.add(id);
        review.helpful += 1;
      }

      localStorage.setItem("hearthlight_helpful_v1", JSON.stringify([...state.helpfulVotes]));
      saveReviews();
      renderReviews();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        el.propertyModal.hidden = true;
        el.agentModal.hidden = true;
        el.paletteDrawer.classList.remove("open");
        el.drawerBackdrop.hidden = true;
      }
    });
  }

  /* ---------------- Boot ---------------- */

  function init() {
    initPaletteStudio();
    renderAgentsDirectory();
    populateReviewSubjects();
    updateStarPickerUI(5);
    renderReviews();
    bindEvents();
    el.lastTickTime.textContent = `Synced ${new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })}`;
    renderAll();
    setInterval(runPriceTick, 3500);
  }

  init();
})();
