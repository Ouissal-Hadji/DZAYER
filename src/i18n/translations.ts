export type TranslationSet = {
  brand: { name: string; slogan: string; vision: string };
  nav: {
    home: string;
    destinations: string;
    planner: string;
    guides: string;
    stayEat: string;
    events: string;
    favourites: string;
    contact: string;
    menu: string;
    close: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    exploreBtn: string;
    planBtn: string;
    photoCredit: string;
  };
  home: {
    discoveryTitle: string;
    discoverySubtitle: string;
    searchPlaceholder: string;
    filterAll: string;
    filterCoastal: string;
    filterHistorical: string;
    filterNature: string;
    filterCultural: string;
    filterDesert: string;
    filterModern: string;
    exploreAction: string;
    mvpBadge: string;
    introBadge: string;
    noDestinationsMatch: string;
    resetFilters: string;
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    cultureTitle: string;
    cultureSubtitle: string;
    cultureCard1Title: string;
    cultureCard1Desc: string;
    cultureCard1Cta: string;
    cultureCard2Title: string;
    cultureCard2Desc: string;
    cultureCard2Cta: string;
    cultureCard3Title: string;
    cultureCard3Desc: string;
    cultureCard3Cta: string;
    finalCtaTitle: string;
    finalCtaDesc: string;
    finalCtaBtn: string;
  };
  destinations: {
    pageTitle: string;
    switchCity: string;
    richMvpNote: string;
    introDatasetNote: string;
    overviewTab: string;
    historyLabel: string;
    identityLabel: string;
    traditionsLabel: string;
    foodLabel: string;
    bestTimeLabel: string;
    transportLabel: string;
    attractionsTitle: string;
    searchAttractions: string;
    domainAll: string;
    domainHeritage: string;
    domainModern: string;
    domainNature: string;
    categoryAll: string;
    entryAll: string;
    entryFree: string;
    entryPaid: string;
    entryCheck: string;
    maxBudgetLabel: string;
    listView: string;
    mapView: string;
    mapDisclaimer: string;
    viewDetails: string;
    addFav: string;
    removeFav: string;
    noAttractions: string;
    openingHoursLabel: string;
    priceLabel: string;
    locationLabel: string;
    significanceLabel: string;
    sourceLabel: string;
    imageCreditLabel: string;
    planCityBtn: string;
  };
  planner: {
    pageTitle: string;
    pageSubtitle: string;
    stepProgress: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    step4Title: string;
    qDestination: string;
    qDays: string;
    qTravelers: string;
    qGroupType: string;
    groupSolo: string;
    groupFriends: string;
    groupFamily: string;
    qBudget: string;
    budgetHelper: string;
    presetEconomical: string;
    presetMedium: string;
    presetComfort: string;
    budgetError: string;
    qInterests: string;
    qExperienceFocus: string;
    focusBalanced: string;
    focusHeritage: string;
    focusModern: string;
    focusNature: string;
    qWantGuide: string;
    yesGuide: string;
    noGuide: string;
    qGuideLanguage: string;
    qTransport: string;
    transportPublic: string;
    transportTaxi: string;
    transportPrivate: string;
    transportWalking: string;
    qAccommodation: string;
    backBtn: string;
    nextBtn: string;
    generateBtn: string;
    generating: string;
    editPreferences: string;
    itineraryTitle: string;
    budgetSummaryTitle: string;
    budgetStay: string;
    budgetFood: string;
    budgetTransport: string;
    budgetActivities: string;
    budgetGuide: string;
    budgetTotal: string;
    budgetEntered: string;
    budgetRemaining: string;
    budgetOverBy: string;
    withinBudgetMsg: string;
    overBudgetWarning: string;
    applySavingsBtn: string;
    savingsAppliedNote: string;
    suggestedGuideTitle: string;
    suggestedStayTitle: string;
    transportAdviceTitle: string;
    dayLabel: string;
    slotMorning: string;
    slotLunch: string;
    slotAfternoon: string;
    slotEvening: string;
    whyMatches: string;
    removeItem: string;
    addSavedTitle: string;
    addToDayBtn: string;
    aiBriefingTitle: string;
    aiSourceGroq: string;
    aiSourceFallback: string;
    slotsEmpty: string;
  };
  guides: {
    pageTitle: string;
    demoBannerTitle: string;
    demoBannerDesc: string;
    filterDestination: string;
    filterLanguage: string;
    filterSpecialization: string;
    filterMaxRate: string;
    allDestinations: string;
    allLanguages: string;
    allSpecializations: string;
    specHistorical: string;
    specCultural: string;
    specFood: string;
    specNature: string;
    specFamily: string;
    sampleBadge: string;
    rateUnit: string;
    noRatingsNote: string;
    requestBtn: string;
    noGuides: string;
    modalTitle: string;
    modalGuideLabel: string;
    visitorName: string;
    preferredDate: string;
    peopleCount: string;
    optionalMessage: string;
    submitRequest: string;
    demoConfirmation: string;
  };
  stayEat: {
    pageTitle: string;
    pageSubtitle: string;
    jumpStay: string;
    jumpFood: string;
    jumpCrafts: string;
    jumpEvents: string;
    stayFilterType: string;
    stayFilterGuests: string;
    stayFilterBudget: string;
    stayAllTypes: string;
    typeHotel: string;
    typeGuesthouse: string;
    typeTraditional: string;
    typeHomestay: string;
    typeApartment: string;
    wifiLabel: string;
    breakfastLabel: string;
    parkingLabel: string;
    familyLabel: string;
    perNightIndicative: string;
    requestStayBtn: string;
    noStays: string;
    foodOrigin: string;
    foodCultural: string;
    foodWhere: string;
    workshopBtn: string;
    workshopModalTitle: string;
    workshopConfirm: string;
    eventsDisclaimer: string;
    eventCategoryAll: string;
    eventMusic: string;
    eventHeritage: string;
    eventCrafts: string;
    eventDesert: string;
  };
  assistant: {
    buttonLabel: string;
    title: string;
    statusGroq: string;
    statusFallback: string;
    introMessage: string;
    placeholder: string;
    send: string;
    thinking: string;
    errorFallbackNotice: string;
    quickPrompts: readonly string[];
  };
  contact: {
    modalTitle: string;
    modalSubtitle: string;
    nameLabel: string;
    emailLabel: string;
    topicLabel: string;
    topicGeneral: string;
    topicGuide: string;
    topicFeedback: string;
    messageLabel: string;
    sendBtn: string;
    confirmMsg: string;
  };
  favourites: {
    drawerTitle: string;
    empty: string;
    clearAll: string;
    goPlanner: string;
  };
  common: {
    dzd: string;
    days: string;
    people: string;
    close: string;
    cancel: string;
    all: string;
    required: string;
  };
  interests: {
    historical_heritage: string;
    traditional_culture: string;
    modern_lifestyle: string;
    nature_adventure: string;
    local_food: string;
    festivals_events: string;
    shopping: string;
    photography: string;
    family_activities: string;
    traditional_crafts: string;
  };
};

export const TRANSLATIONS: Record<'en' | 'fr' | 'ar', TranslationSet> = {
  en: {
    brand: {
      name: 'DZAYAR',
      slogan: 'Discover Algeria. Experience Its Culture. Live Its Beauty.',
      vision: 'Discover Algeria. Your Journey, Your Culture, Your DZAYAR.',
    },
    nav: {
      home: 'Home',
      destinations: 'Destinations',
      planner: 'Trip Planner',
      guides: 'Local Guides',
      stayEat: 'Stay & Eat',
      events: 'Cultural Events',
      favourites: 'Favourites',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
    },
    hero: {
      headline: 'Discover Algeria Beyond the Ordinary.',
      subtitle:
        'Explore breathtaking destinations, discover authentic traditions, and create your own personalised Algerian journey.',
      exploreBtn: 'Explore Destinations',
      planBtn: 'Plan My Trip',
      photoCredit: 'Sidi M’Cid Suspension Bridge, Constantine',
    },
    home: {
      discoveryTitle: 'Featured Algerian Destinations',
      discoverySubtitle:
        'Begin with Constantine, our complete MVP showcase, or explore Algiers, Tlemcen, Oran, Ghardaïa, and Djanet.',
      searchPlaceholder: 'Search destinations, highlights, or wilayas...',
      filterAll: 'All destinations',
      filterCoastal: 'Coastal',
      filterHistorical: 'Historical heritage',
      filterNature: 'Nature',
      filterCultural: 'Cultural attractions',
      filterDesert: 'Desert',
      filterModern: 'Modern urban',
      exploreAction: 'Explore',
      mvpBadge: 'Complete MVP Guide',
      introBadge: 'Curated Intro Guide',
      noDestinationsMatch: 'No destinations match your current search or filter.',
      resetFilters: 'Clear filters',
      howItWorksTitle: 'How DZAYAR Plans Your Journey',
      howItWorksSubtitle:
        'Three practical steps grounded in real Algerian destinations and transparent DZD estimates.',
      step1Title: '1. Choose your destination',
      step1Desc:
        'Select Constantine or five other distinctive Algerian cities, from Mediterranean bays to Saharan plateaus.',
      step2Title: '2. Select your interests and budget',
      step2Desc:
        'Enter your exact budget in DZD, trip length, travel companions, and preferred heritage, food, or nature experiences.',
      step3Title: '3. Discover personalized itineraries',
      step3Desc:
        'Review a day-by-day plan divided into Morning, Lunch, Afternoon, and Evening with itemized cost control.',
      cultureTitle: 'Culture, Cuisine & Architecture',
      cultureSubtitle:
        'Every region in Algeria carries distinct building traditions, music, crafts, and table hospitality.',
      cultureCard1Title: 'Historic Architecture & Crafts',
      cultureCard1Desc:
        'From Constantine’s Ottoman palaces and stone bridges to M’Zab earthen ksour and brass engraving workshops.',
      cultureCard1Cta: 'Explore Constantine',
      cultureCard2Title: 'Regional Algerian Gastronomy',
      cultureCard2Desc:
        'Taste Chakhchoukha, Rechta, Trida, Chorba Frik, Couscous, Mhadjeb, and honeyed date pastries.',
      cultureCard2Cta: 'Discover Algerian Cuisine',
      cultureCard3Title: 'Guided Local Hospitality',
      cultureCard3Desc:
        'Browse sample guide profiles by spoken language, stay in traditional courtyard houses, and explore cultural seasons.',
      cultureCard3Cta: 'View Local Guides',
      finalCtaTitle: 'Ready to design your Algerian route?',
      finalCtaDesc:
        'Build an editable, budget-aware itinerary grounded in real Algerian landmarks, food, and local hospitality.',
      finalCtaBtn: 'Start the Trip Planner',
    },
    destinations: {
      pageTitle: 'Explore Destinations',
      switchCity: 'Select destination',
      richMvpNote:
        'Constantine features DZAYAR’s richest and most complete attraction, dining, stay, and cultural dataset in this MVP.',
      introDatasetNote:
        'Curated introductory overview with verified landmarks. Constantine holds the deepest attraction dataset in this MVP.',
      overviewTab: 'City Profile',
      historyLabel: 'Historical Background',
      identityLabel: 'Cultural Identity',
      traditionsLabel: 'Local Traditions',
      foodLabel: 'Traditional Food',
      bestTimeLabel: 'Best Time to Visit',
      transportLabel: 'Getting Around',
      attractionsTitle: 'Attractions & Discovery',
      searchAttractions: 'Search attractions, neighborhoods, tags...',
      domainAll: 'All experiences',
      domainHeritage: 'Heritage & Culture',
      domainModern: 'Modern & Urban',
      domainNature: 'Nature',
      categoryAll: 'All categories',
      entryAll: 'All entry types',
      entryFree: 'Free entry',
      entryPaid: 'Ticketed / Indicative',
      entryCheck: 'Contact locally',
      maxBudgetLabel: 'Max entry price (DZD)',
      listView: 'Card List',
      mapView: 'District Map',
      mapDisclaimer:
        'Schematic district overview (relative neighborhood layout without live GPS or external map tiles).',
      viewDetails: 'View Details',
      addFav: 'Save to Favourites',
      removeFav: 'Saved',
      noAttractions: 'No attractions match these filters. Try resetting your price or category filters.',
      openingHoursLabel: 'Opening hours',
      priceLabel: 'Entry estimate',
      locationLabel: 'Location',
      significanceLabel: 'Cultural significance',
      sourceLabel: 'Information source',
      imageCreditLabel: 'Photo attribution',
      planCityBtn: 'Plan a Trip Here',
    },
    planner: {
      pageTitle: 'Personalized Trip Planner',
      pageSubtitle:
        'Answer four short steps to generate an editable itinerary grounded in DZAYAR’s dataset with strict DZD budget control.',
      stepProgress: 'Step {current} of {total}',
      step1Title: 'Destination & Travel Group',
      step2Title: 'Exact Budget in DZD',
      step3Title: 'Interests & Attraction Focus',
      step4Title: 'Guide, Transport & Accommodation',
      qDestination: 'Which destination would you like to explore?',
      qDays: 'How many days will you stay?',
      qTravelers: 'How many people are travelling?',
      qGroupType: 'Who are you travelling with?',
      groupSolo: 'Travelling alone',
      groupFriends: 'With friends',
      groupFamily: 'With family',
      qBudget: 'What is your exact total travel budget in DZD?',
      budgetHelper:
        'Enter any exact amount in Algerian Dinars (e.g. 5000, 15000, 50000). Optional quick presets fill this field for convenience.',
      presetEconomical: 'Economical (15,000 DZD)',
      presetMedium: 'Medium (45,000 DZD)',
      presetComfort: 'Comfort (90,000 DZD)',
      budgetError: 'Please enter a valid budget above 0 DZD.',
      qInterests: 'What interests you most? (Select all that apply)',
      qExperienceFocus: 'Which type of attractions do you prefer most?',
      focusBalanced: 'Balanced mix',
      focusHeritage: 'Historical & Cultural',
      focusModern: 'Modern & Urban',
      focusNature: 'Nature & Outdoors',
      qWantGuide: 'Would you like a local guide?',
      yesGuide: 'Yes, include a local guide',
      noGuide: 'No, explore independently',
      qGuideLanguage: 'What language should your guide speak? (Independent of site language)',
      qTransport: 'Which transportation do you prefer?',
      transportPublic: 'Public transit & Tramway',
      transportTaxi: 'Local Taxi / VTC',
      transportPrivate: 'Private driver / 4x4',
      transportWalking: 'Mostly walking',
      qAccommodation: 'What accommodation type do you prefer?',
      backBtn: 'Back',
      nextBtn: 'Next',
      generateBtn: 'Generate My Itinerary',
      generating: 'Preparing itinerary...',
      editPreferences: 'Edit Preferences',
      itineraryTitle: 'Your Personalized Itinerary',
      budgetSummaryTitle: 'Indicative DZD Budget Breakdown',
      budgetStay: 'Accommodation estimate',
      budgetFood: 'Food estimate',
      budgetTransport: 'Transportation estimate',
      budgetActivities: 'Activities & entries estimate',
      budgetGuide: 'Local guide estimate',
      budgetTotal: 'Total estimated cost',
      budgetEntered: 'Your entered budget',
      budgetRemaining: 'Remaining budget',
      budgetOverBy: 'Exceeds your budget by',
      withinBudgetMsg: 'Estimated indicative costs fit within your entered DZD budget.',
      overBudgetWarning:
        'Notice: Based on indicative local estimates, this plan exceeds your entered budget. Review the alternatives below.',
      applySavingsBtn: 'Apply Budget-Saving Alternatives',
      savingsAppliedNote:
        'Adjusted to more economical transport, homestay/guesthouse, or independent exploration to respect your budget.',
      suggestedGuideTitle: 'Matched Sample Guide Profile',
      suggestedStayTitle: 'Suggested Stay Category',
      transportAdviceTitle: 'Transportation Guidance',
      dayLabel: 'Day',
      slotMorning: 'Morning',
      slotLunch: 'Lunch',
      slotAfternoon: 'Afternoon',
      slotEvening: 'Evening',
      whyMatches: 'Why this matches:',
      removeItem: 'Remove',
      addSavedTitle: 'Add from Favourites or Dataset',
      addToDayBtn: 'Add to Day',
      aiBriefingTitle: 'AI Travel Briefing',
      aiSourceGroq: 'Generated via Groq AI',
      aiSourceFallback: 'Generated via Local Dataset Planner',
      slotsEmpty: 'No items remaining in this day. Add an attraction below.',
    },
    guides: {
      pageTitle: 'Local Tourist Guides',
      demoBannerTitle: 'Demonstration Directory',
      demoBannerDesc:
        'Profiles shown here are clearly labeled sample demonstration profiles. They illustrate language matching and regional specialties without claiming live guide availability or verified star ratings.',
      filterDestination: 'Destination',
      filterLanguage: 'Guide Spoken Language',
      filterSpecialization: 'Specialization',
      filterMaxRate: 'Max daily rate (DZD)',
      allDestinations: 'All destinations',
      allLanguages: 'All spoken languages',
      allSpecializations: 'All specializations',
      specHistorical: 'Historical',
      specCultural: 'Cultural',
      specFood: 'Food experiences',
      specNature: 'Nature',
      specFamily: 'Family-friendly',
      sampleBadge: 'Sample Demo Profile',
      rateUnit: 'DZD / day (indicative)',
      noRatingsNote: 'No live ratings (demo profile)',
      requestBtn: 'Request a Guide',
      noGuides: 'No sample guides match your selected filters.',
      modalTitle: 'Simulated Guide Request',
      modalGuideLabel: 'Selected sample guide',
      visitorName: 'Your full name',
      preferredDate: 'Preferred date',
      peopleCount: 'Number of people',
      optionalMessage: 'Message or special interests (optional)',
      submitRequest: 'Send Demo Request',
      demoConfirmation:
        'Demonstration request recorded locally. No actual booking, payment, or message transmission has occurred.',
    },
    stayEat: {
      pageTitle: 'Stay, Eat & Cultural Events',
      pageSubtitle:
        'Explore indicative accommodation styles, authentic Algerian dishes, traditional artisan crafts, and regional cultural seasons.',
      jumpStay: 'Accommodation',
      jumpFood: 'Local Food',
      jumpCrafts: 'Artisan Experiences',
      jumpEvents: 'Cultural Events',
      stayFilterType: 'Accommodation type',
      stayFilterGuests: 'Min guests',
      stayFilterBudget: 'Max nightly budget (DZD)',
      stayAllTypes: 'All types',
      typeHotel: 'Hotel',
      typeGuesthouse: 'Guesthouse',
      typeTraditional: 'Traditional house',
      typeHomestay: 'Homestay',
      typeApartment: 'Rental apartment',
      wifiLabel: 'Wi-Fi',
      breakfastLabel: 'Breakfast',
      parkingLabel: 'Parking',
      familyLabel: 'Family-friendly',
      perNightIndicative: 'DZD / night (indicative)',
      requestStayBtn: 'Request Stay Info',
      noStays: 'No accommodation matches these filters.',
      foodOrigin: 'Origin',
      foodCultural: 'Cultural background',
      foodWhere: 'Where to try',
      workshopBtn: 'Request a Workshop',
      workshopModalTitle: 'Simulated Artisan Workshop Request',
      workshopConfirm:
        'Demonstration workshop inquiry submitted. No live reservation has been created; contact local artisan chambers to schedule in person.',
      eventsDisclaimer:
        'DZAYAR does not invent upcoming calendar dates. Below are authentic Algerian cultural traditions with verified seasonal context.',
      eventCategoryAll: 'All categories',
      eventMusic: 'Music',
      eventHeritage: 'Heritage',
      eventCrafts: 'Crafts',
      eventDesert: 'Desert tradition',
    },
    assistant: {
      buttonLabel: 'Travel Assistant',
      title: 'DZAYAR Travel Companion',
      statusGroq: 'Groq AI Connected',
      statusFallback: 'Local Dataset Mode',
      introMessage:
        'Ask about Constantine, traditional Algerian dishes, monuments, budget planning, or getting around. Responses follow DZAYAR’s dataset and never invent opening hours or prices.',
      placeholder: 'Ask about destinations, food, or DZD budgets...',
      send: 'Send',
      thinking: 'Checking DZAYAR tourism guide...',
      errorFallbackNotice:
        'Live Groq API is not configured or unreachable in this environment. Answering with the local dataset assistant instead.',
      quickPrompts: [
        'What should I visit in Constantine?',
        'Which traditional dishes should I try?',
        'What is the history of Ahmed Bey Palace?',
        'Can you plan a day within my budget?',
        'What transportation options should I consider?',
      ],
    },
    contact: {
      modalTitle: 'Contact & Inquiry (Demo)',
      modalSubtitle:
        'Have a question about travelling in Algeria or partnering with DZAYAR? Submit a demonstration inquiry below.',
      nameLabel: 'Your name',
      emailLabel: 'Email address',
      topicLabel: 'Topic',
      topicGeneral: 'General travel question',
      topicGuide: 'Guide or artisan partnership',
      topicFeedback: 'Dataset feedback',
      messageLabel: 'Message',
      sendBtn: 'Send Inquiry',
      confirmMsg:
        'Your demonstration inquiry was received locally. DZAYAR MVP operates without user accounts or live transactions.',
    },
    favourites: {
      drawerTitle: 'Saved Favourites',
      empty: 'You have not saved any attractions yet. Click "Save to Favourites" on any attraction card.',
      clearAll: 'Clear all',
      goPlanner: 'Use in Trip Planner',
    },
    common: {
      dzd: 'DZD',
      days: 'days',
      people: 'travellers',
      close: 'Close',
      cancel: 'Cancel',
      all: 'All',
      required: 'Required',
    },
    interests: {
      historical_heritage: 'Historical heritage',
      traditional_culture: 'Traditional culture',
      modern_lifestyle: 'Modern lifestyle',
      nature_adventure: 'Nature and adventure',
      local_food: 'Local food',
      festivals_events: 'Festivals and events',
      shopping: 'Shopping',
      photography: 'Photography',
      family_activities: 'Family activities',
      traditional_crafts: 'Traditional crafts',
    },
  },
  fr: {
    brand: {
      name: 'DZAYAR',
      slogan: 'Découvrez l’Algérie. Vivez sa culture. Admirez sa beauté.',
      vision: 'Découvrez l’Algérie. Votre voyage, votre culture, votre DZAYAR.',
    },
    nav: {
      home: 'Accueil',
      destinations: 'Destinations',
      planner: 'Planificateur',
      guides: 'Guides locaux',
      stayEat: 'Séjour & Saveurs',
      events: 'Événements culturels',
      favourites: 'Favoris',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Fermer',
    },
    hero: {
      headline: 'Découvrez l’Algérie autrement.',
      subtitle:
        'Explorez des destinations remarquables, découvrez des traditions authentiques et composez votre voyage algérien sur mesure.',
      exploreBtn: 'Explorer les destinations',
      planBtn: 'Planifier mon voyage',
      photoCredit: 'Pont suspendu de Sidi M’Cid, Constantine',
    },
    home: {
      discoveryTitle: 'Destinations algériennes à la une',
      discoverySubtitle:
        'Commencez par Constantine, notre guide MVP le plus complet, ou parcourez Alger, Tlemcen, Oran, Ghardaïa et Djanet.',
      searchPlaceholder: 'Rechercher une destination, une wilaya ou un site...',
      filterAll: 'Toutes',
      filterCoastal: 'Littoral',
      filterHistorical: 'Patrimoine historique',
      filterNature: 'Nature',
      filterCultural: 'Culture',
      filterDesert: 'Sahara',
      filterModern: 'Urbain moderne',
      exploreAction: 'Explorer',
      mvpBadge: 'Guide MVP complet',
      introBadge: 'Aperçu documenté',
      noDestinationsMatch: 'Aucune destination ne correspond à votre recherche.',
      resetFilters: 'Réinitialiser les filtres',
      howItWorksTitle: 'Comment DZAYAR organise votre séjour',
      howItWorksSubtitle:
        'Trois étapes simples appuyées sur des données algériennes réelles et des estimations transparentes en DZD.',
      step1Title: '1. Choisissez votre destination',
      step1Desc:
        'Sélectionnez Constantine ou cinq autres villes emblématiques, des côtes méditerranéennes aux plateaux sahariens.',
      step2Title: '2. Précisez vos envies et votre budget',
      step2Desc:
        'Saisissez votre budget exact en DZD, la durée, le nombre de voyageurs et vos centres d’intérêt.',
      step3Title: '3. Obtenez un itinéraire personnalisé',
      step3Desc:
        'Consultez un programme jour par jour (Matin, Déjeuner, Après-midi, Soirée) avec suivi détaillé des coûts.',
      cultureTitle: 'Culture, gastronomie et architecture',
      cultureSubtitle:
        'Chaque région algérienne cultive un art de bâtir, une musique, un artisanat et une cuisine propres.',
      cultureCard1Title: 'Architecture et savoir-faire',
      cultureCard1Desc:
        'Des palais ottomans et ponts de Constantine aux ksour du M’Zab et ateliers de dinanderie.',
      cultureCard1Cta: 'Explorer Constantine',
      cultureCard2Title: 'Gastronomie régionale algérienne',
      cultureCard2Desc:
        'Savourez chakhchoukha, rechta, trida, chorba frik, couscous, mhadjeb et pâtisseries traditionnelles.',
      cultureCard2Cta: 'Découvrir la cuisine',
      cultureCard3Title: 'Accueil local et guides',
      cultureCard3Desc:
        'Consultez des profils de guides exemples selon la langue parlée, les hébergements et les saisons culturelles.',
      cultureCard3Cta: 'Voir les guides locaux',
      finalCtaTitle: 'Prêt à préparer votre itinéraire en Algérie ?',
      finalCtaDesc:
        'Créez un programme modifiable adapté à votre budget à partir de lieux et traditions vérifiés.',
      finalCtaBtn: 'Ouvrir le planificateur',
    },
    destinations: {
      pageTitle: 'Explorer les destinations',
      switchCity: 'Choisir une destination',
      richMvpNote:
        'Constantine bénéficie du jeu de données le plus complet de ce MVP (sites historiques, modernes, naturels, cuisine et séjours).',
      introDatasetNote:
        'Présentation introductive documentée. Constantine dispose de l’inventaire le plus approfondi dans cette version MVP.',
      overviewTab: 'Présentation',
      historyLabel: 'Repères historiques',
      identityLabel: 'Identité culturelle',
      traditionsLabel: 'Traditions locales',
      foodLabel: 'Cuisine traditionnelle',
      bestTimeLabel: 'Meilleure période',
      transportLabel: 'Transports sur place',
      attractionsTitle: 'Lieux et sites à découvrir',
      searchAttractions: 'Rechercher un site, un quartier, un mot-clé...',
      domainAll: 'Toutes catégories',
      domainHeritage: 'Patrimoine & Culture',
      domainModern: 'Moderne & Urbain',
      domainNature: 'Nature',
      categoryAll: 'Tous types',
      entryAll: 'Tous tarifs',
      entryFree: 'Accès gratuit',
      entryPaid: 'Billet / Indicatif',
      entryCheck: 'Vérifier sur place',
      maxBudgetLabel: 'Entrée max (DZD)',
      listView: 'Liste',
      mapView: 'Plan par quartiers',
      mapDisclaimer:
        'Plan schématique par quartiers (repères relatifs sans GPS ni cartographie externe).',
      viewDetails: 'Voir les détails',
      addFav: 'Ajouter aux favoris',
      removeFav: 'Enregistré',
      noAttractions: 'Aucun lieu ne correspond aux filtres sélectionnés.',
      openingHoursLabel: 'Horaires',
      priceLabel: 'Tarif d’entrée',
      locationLabel: 'Localisation',
      significanceLabel: 'Intérêt culturel',
      sourceLabel: 'Source d’information',
      imageCreditLabel: 'Crédit photo',
      planCityBtn: 'Planifier ici',
    },
    planner: {
      pageTitle: 'Planificateur de voyage personnalisé',
      pageSubtitle:
        'Répondez en quatre étapes pour générer un itinéraire modifiable basé sur nos données et votre budget exact en DZD.',
      stepProgress: 'Étape {current} sur {total}',
      step1Title: 'Destination et voyageurs',
      step2Title: 'Budget exact en DZD',
      step3Title: 'Centres d’intérêt et style',
      step4Title: 'Guide, transport et hébergement',
      qDestination: 'Quelle destination souhaitez-vous explorer ?',
      qDays: 'Combien de jours dure votre séjour ?',
      qTravelers: 'Combien de personnes voyagent ?',
      qGroupType: 'Avec qui voyagez-vous ?',
      groupSolo: 'Voyageur solo',
      groupFriends: 'Entre amis',
      groupFamily: 'En famille',
      qBudget: 'Quel est votre budget total exact en DZD ?',
      budgetHelper:
        'Saisissez n’importe quel montant exact en dinars algériens (ex. 5000, 15000, 50000). Les raccourcis sont facultatifs.',
      presetEconomical: 'Économique (15 000 DZD)',
      presetMedium: 'Moyen (45 000 DZD)',
      presetComfort: 'Confort (90 000 DZD)',
      budgetError: 'Veuillez saisir un budget supérieur à 0 DZD.',
      qInterests: 'Quels sont vos centres d’intérêt ? (Choix multiples)',
      qExperienceFocus: 'Quel type de sites privilégiez-vous ?',
      focusBalanced: 'Équilibre complet',
      focusHeritage: 'Historique & Culturel',
      focusModern: 'Moderne & Urbain',
      focusNature: 'Nature & Plein air',
      qWantGuide: 'Souhaitez-vous un guide local ?',
      yesGuide: 'Oui, inclure un guide',
      noGuide: 'Non, visite autonome',
      qGuideLanguage: 'Langue parlée par le guide (indépendante de la langue du site)',
      qTransport: 'Quel mode de transport préférez-vous ?',
      transportPublic: 'Transports publics & Tramway',
      transportTaxi: 'Taxi local / VTC',
      transportPrivate: 'Chauffeur privé / 4x4',
      transportWalking: 'Principalement à pied',
      qAccommodation: 'Quel type d’hébergement préférez-vous ?',
      backBtn: 'Retour',
      nextBtn: 'Suivant',
      generateBtn: 'Générer mon itinéraire',
      generating: 'Génération en cours...',
      editPreferences: 'Modifier mes critères',
      itineraryTitle: 'Votre itinéraire personnalisé',
      budgetSummaryTitle: 'Estimation indicative du budget (DZD)',
      budgetStay: 'Hébergement (indicatif)',
      budgetFood: 'Restauration (indicatif)',
      budgetTransport: 'Transports (indicatif)',
      budgetActivities: 'Visites et activités',
      budgetGuide: 'Guide local (indicatif)',
      budgetTotal: 'Coût total estimé',
      budgetEntered: 'Votre budget saisi',
      budgetRemaining: 'Budget restant',
      budgetOverBy: 'Dépassement de',
      withinBudgetMsg: 'Les estimations indicatives restent dans votre budget saisi.',
      overBudgetWarning:
        'Attention : selon les estimations indicatives, ce programme dépasse votre budget. Consultez les alternatives ci-dessous.',
      applySavingsBtn: 'Appliquer des alternatives économiques',
      savingsAppliedNote:
        'Plan ajusté avec transport économique, hébergement abordable ou visite autonome pour respecter votre budget.',
      suggestedGuideTitle: 'Profil guide exemple compatible',
      suggestedStayTitle: 'Hébergement indicatif suggéré',
      transportAdviceTitle: 'Conseils de transport',
      dayLabel: 'Jour',
      slotMorning: 'Matin',
      slotLunch: 'Déjeuner',
      slotAfternoon: 'Après-midi',
      slotEvening: 'Soirée',
      whyMatches: 'Pourquoi ce choix :',
      removeItem: 'Retirer',
      addSavedTitle: 'Ajouter depuis vos favoris ou le catalogue',
      addToDayBtn: 'Ajouter au jour',
      aiBriefingTitle: 'Note de voyage IA',
      aiSourceGroq: 'Généré via Groq AI',
      aiSourceFallback: 'Généré via le moteur local DZAYAR',
      slotsEmpty: 'Aucune étape restante pour ce jour. Ajoutez un lieu ci-dessous.',
    },
    guides: {
      pageTitle: 'Guides touristiques locaux',
      demoBannerTitle: 'Répertoire de démonstration',
      demoBannerDesc:
        'Les profils ci-dessous sont des profils exemples clairement identifiés à des fins de démonstration. Ils n’indiquent ni disponibilité en direct ni notes vérifiées.',
      filterDestination: 'Destination',
      filterLanguage: 'Langue du guide',
      filterSpecialization: 'Spécialité',
      filterMaxRate: 'Tarif max / jour (DZD)',
      allDestinations: 'Toutes destinations',
      allLanguages: 'Toutes langues',
      allSpecializations: 'Toutes spécialités',
      specHistorical: 'Historique',
      specCultural: 'Culturel',
      specFood: 'Gastronomie',
      specNature: 'Nature',
      specFamily: 'Famille',
      sampleBadge: 'Profil Exemple (Démo)',
      rateUnit: 'DZD / jour (indicatif)',
      noRatingsNote: 'Aucune note en direct (profil exemple)',
      requestBtn: 'Demander un guide',
      noGuides: 'Aucun profil exemple ne correspond à vos filtres.',
      modalTitle: 'Demande de guide (Simulation)',
      modalGuideLabel: 'Guide exemple sélectionné',
      visitorName: 'Votre nom complet',
      preferredDate: 'Date souhaitée',
      peopleCount: 'Nombre de personnes',
      optionalMessage: 'Message ou attentes particulières (facultatif)',
      submitRequest: 'Envoyer la demande démo',
      demoConfirmation:
        'Demande de démonstration enregistrée localement. Aucune réservation réelle ni paiement n’a été effectué.',
    },
    stayEat: {
      pageTitle: 'Séjour, gastronomie et événements culturels',
      pageSubtitle:
        'Explorez les types d’hébergement, la cuisine algérienne authentique, les ateliers d’artisanat et les traditions culturelles.',
      jumpStay: 'Hébergements',
      jumpFood: 'Cuisine locale',
      jumpCrafts: 'Artisanat',
      jumpEvents: 'Événements culturels',
      stayFilterType: 'Type d’hébergement',
      stayFilterGuests: 'Voyageurs min.',
      stayFilterBudget: 'Budget max / nuit (DZD)',
      stayAllTypes: 'Tous types',
      typeHotel: 'Hôtel',
      typeGuesthouse: 'Maison d’hôtes',
      typeTraditional: 'Maison traditionnelle',
      typeHomestay: 'Chez l’habitant',
      typeApartment: 'Appartement meublé',
      wifiLabel: 'Wi-Fi',
      breakfastLabel: 'Petit-déjeuner',
      parkingLabel: 'Parking',
      familyLabel: 'Adapté aux familles',
      perNightIndicative: 'DZD / nuit (indicatif)',
      requestStayBtn: 'Demander des infos',
      noStays: 'Aucun hébergement ne correspond à ces critères.',
      foodOrigin: 'Origine',
      foodCultural: 'Histoire culinaire',
      foodWhere: 'Où déguster',
      workshopBtn: 'Demander un atelier',
      workshopModalTitle: 'Demande d’atelier artisanal (Simulation)',
      workshopConfirm:
        'Demande d’atelier enregistrée à titre de démonstration. Contactez les chambres d’artisanat locales pour convenir d’un créneau.',
      eventsDisclaimer:
        'DZAYAR n’invente aucune date de calendrier. Voici les grandes traditions culturelles algériennes avec leur contexte saisonnier.',
      eventCategoryAll: 'Toutes catégories',
      eventMusic: 'Musique',
      eventHeritage: 'Patrimoine',
      eventCrafts: 'Artisanat',
      eventDesert: 'Tradition saharienne',
    },
    assistant: {
      buttonLabel: 'Assistant voyage',
      title: 'Compagnon de voyage DZAYAR',
      statusGroq: 'Groq AI connecté',
      statusFallback: 'Mode données locales',
      introMessage:
        'Posez vos questions sur Constantine, les plats algériens, l’histoire des monuments ou votre budget. Les réponses s’appuient sur la base DZAYAR sans inventer d’horaires ni de tarifs.',
      placeholder: 'Votre question sur l’Algérie ou votre budget...',
      send: 'Envoyer',
      thinking: 'Consultation du guide DZAYAR...',
      errorFallbackNotice:
        'L’API Groq n’est pas configurée dans cet environnement. Réponse fournie par l’assistant local DZAYAR.',
      quickPrompts: [
        'Que visiter à Constantine ?',
        'Quels plats traditionnels goûter ?',
        'Quelle est l’histoire du palais d’Ahmed Bey ?',
        'Peux-tu planifier une journée selon mon budget ?',
        'Quels moyens de transport privilégier ?',
      ],
    },
    contact: {
      modalTitle: 'Contact (Démonstration)',
      modalSubtitle:
        'Une question sur un séjour en Algérie ou sur la plateforme DZAYAR ? Envoyez un message de démonstration.',
      nameLabel: 'Votre nom',
      emailLabel: 'Adresse e-mail',
      topicLabel: 'Sujet',
      topicGeneral: 'Question voyage générale',
      topicGuide: 'Partenariat guide ou artisan',
      topicFeedback: 'Retour sur les données',
      messageLabel: 'Message',
      sendBtn: 'Envoyer le message',
      confirmMsg:
        'Votre message de démonstration a bien été enregistré localement. Aucun compte ni transaction réelle n’est utilisé.',
    },
    favourites: {
      drawerTitle: 'Favoris enregistrés',
      empty: 'Aucun site enregistré pour le moment. Cliquez sur « Ajouter aux favoris » sur une fiche.',
      clearAll: 'Tout effacer',
      goPlanner: 'Utiliser dans le planificateur',
    },
    common: {
      dzd: 'DZD',
      days: 'jours',
      people: 'voyageurs',
      close: 'Fermer',
      cancel: 'Annuler',
      all: 'Tous',
      required: 'Requis',
    },
    interests: {
      historical_heritage: 'Patrimoine historique',
      traditional_culture: 'Culture traditionnelle',
      modern_lifestyle: 'Vie moderne',
      nature_adventure: 'Nature et aventure',
      local_food: 'Cuisine locale',
      festivals_events: 'Festivals et événements',
      shopping: 'Shopping et souks',
      photography: 'Photographie',
      family_activities: 'Activités en famille',
      traditional_crafts: 'Artisanat traditionnel',
    },
  },
  ar: {
    brand: {
      name: 'دزاير',
      slogan: 'اكتشف الجزائر. عش ثقافتها. واستمتع بجمالها.',
      vision: 'اكتشف الجزائر. رحلتك، ثقافتك، منصتك دزاير.',
    },
    nav: {
      home: 'الرئيسية',
      destinations: 'الوجهات',
      planner: 'مخطط الرحلة',
      guides: 'المرشدون المحليون',
      stayEat: 'الإقامة والمطبخ',
      events: 'الفعاليات الثقافية',
      favourites: 'المفضلة',
      contact: 'اتصل بنا',
      menu: 'القائمة',
      close: 'إغلاق',
    },
    hero: {
      headline: 'اكتشف الجزائر بروح جديدة.',
      subtitle:
        'استكشف وجهات استثنائية، وتعرف على التقاليد الأصيلة، وصمم رحلتك السياحية الخاصة في الجزائر.',
      exploreBtn: 'استكشف الوجهات',
      planBtn: 'خطط لرحلتك',
      photoCredit: 'جسر سيدي مسيد المعلق، قسنطينة',
    },
    home: {
      discoveryTitle: 'وجهات جزائرية مختارة',
      discoverySubtitle:
        'ابدأ من قسنطينة، الوجهة الأكثر اكتمالاً في هذه النسخة، أو تصفح الجزائر العاصمة وتلمسان ووهران وغرداية وجانت.',
      searchPlaceholder: 'ابحث عن وجهة أو ولاية أو معلم...',
      filterAll: 'جميع الوجهات',
      filterCoastal: 'ساحلية',
      filterHistorical: 'تراث تاريخي',
      filterNature: 'طبيعة',
      filterCultural: 'ثقافية',
      filterDesert: 'صحراوية',
      filterModern: 'حضرية حديثة',
      exploreAction: 'استكشف',
      mvpBadge: 'الدليل الكامل',
      introBadge: 'ملف تعريفي',
      noDestinationsMatch: 'لا توجد وجهات مطابقة لبحثك أو الفلتر المحدد.',
      resetFilters: 'إعادة ضبط الفلاتر',
      howItWorksTitle: 'كيف تنظم منصة دزاير رحلتك',
      howItWorksSubtitle:
        'ثلاث خطوات واضحة تعتمد على معطيات سياحية جزائرية حقيقية وتقديرات شفافة بالدينار الجزائري.',
      step1Title: '1. اختر وجهتك',
      step1Desc:
        'اختر قسنطينة أو إحدى المدن الجزائرية الخمس الأخرى من السواحل المتوسطية إلى واحات الصحراء.',
      step2Title: '2. حدد اهتماماتك وميزانيتك',
      step2Desc:
        'أدخل ميزانيتك الدقيقة بالدينار الجزائري وعدد الأيام والمسافرين والأنشطة التي تفضلها.',
      step3Title: '3. احصل على برنامج مخصص',
      step3Desc:
        'تصفح برنامجاً يومياً مقسماً إلى الصباح والغداء وبعد الظهر والمساء مع حساب دقيق للتكاليف التقديرية.',
      cultureTitle: 'الثقافة والمطبخ والعمارة الجزائرية',
      cultureSubtitle:
        'تحمل كل منطقة في الجزائر طابعها الخاص في العمران والموسيقى والحرف التقليدية وكرم الضيافة.',
      cultureCard1Title: 'العمارة التاريخية والحرف',
      cultureCard1Desc:
        'من قصور قسنطينة العثمانية وجسورها المعلقة إلى قصور وادي مزاب وورشات نقش النحاس.',
      cultureCard1Cta: 'استكشف قسنطينة',
      cultureCard2Title: 'الأطباق الجزائرية الأصيلة',
      cultureCard2Desc:
        'تذوق الشخشوخة والرشتة والتريدة وشربة الفريك والكسكس والمحاجب والحلويات التقليدية.',
      cultureCard2Cta: 'اكتشف المطبخ الجزائري',
      cultureCard3Title: 'المرشدون والضيافة المحلية',
      cultureCard3Desc:
        'ابحث عن ملفات المرشدين التجريبية حسب اللغة، وتعرف على الإقامات التقليدية والمواسم الثقافية.',
      cultureCard3Cta: 'تصفح المرشدين المحليين',
      finalCtaTitle: 'هل أنت مستعد لتصميم رحلتك في الجزائر؟',
      finalCtaDesc:
        'أنشئ برنامجاً قابلاً للتعديل ومضبوطاً حسب ميزانيتك استناداً إلى معالم ووجهات حقيقية.',
      finalCtaBtn: 'ابدأ تخطيط الرحلة',
    },
    destinations: {
      pageTitle: 'استكشاف الوجهات',
      switchCity: 'اختر الوجهة',
      richMvpNote:
        'تحتوي قسنطينة على أغنى وأشمل قاعدة بيانات في هذا النموذج الأولي عبر المعالم التاريخية والحديثة والطبيعية والمأكولات.',
      introDatasetNote:
        'نظرة تعريفية موثقة بأبرز المعالم. تتضمن قسنطينة أوسع قاعدة بيانات تفصيلية في هذه النسخة.',
      overviewTab: 'ملف المدينة',
      historyLabel: 'الخلفية التاريخية',
      identityLabel: 'الهوية الثقافية',
      traditionsLabel: 'التقاليد المحلية',
      foodLabel: 'الأطباق التقليدية',
      bestTimeLabel: 'أفضل وقت للزيارة',
      transportLabel: 'التنقل داخل المدينة',
      attractionsTitle: 'المعالم ونقاط الجذب',
      searchAttractions: 'ابحث عن معلم أو حي أو تصنيف...',
      domainAll: 'كل التجارب',
      domainHeritage: 'التراث والثقافة',
      domainModern: 'الحديثة والحضرية',
      domainNature: 'الطبيعة',
      categoryAll: 'كل الفئات',
      entryAll: 'كل الأسعار',
      entryFree: 'دخول مجاني',
      entryPaid: 'بتذكرة / تقديري',
      entryCheck: 'يُؤكد محلياً',
      maxBudgetLabel: 'الحد الأقصى للدخول (دج)',
      listView: 'قائمة البطاقات',
      mapView: 'خريطة الأحياء',
      mapDisclaimer:
        'مخطط تقريبي لتوزع الأحياء داخل المدينة دون تتبع GPS أو خرائط خارجية.',
      viewDetails: 'عرض التفاصيل',
      addFav: 'أضف إلى المفضلة',
      removeFav: 'في المفضلة',
      noAttractions: 'لا توجد معالم مطابقة للفلاتر المختارة.',
      openingHoursLabel: 'أوقات الزيارة',
      priceLabel: 'رسوم الدخول',
      locationLabel: 'الموقع',
      significanceLabel: 'الأهمية الثقافية',
      sourceLabel: 'مصدر المعلومات',
      imageCreditLabel: 'مصدر الصورة',
      planCityBtn: 'خطط لرحلة هنا',
    },
    planner: {
      pageTitle: 'مخطط الرحلة الشخصي',
      pageSubtitle:
        'أجب عن أربع خطوات سريعة للحصول على برنامج يومي قابل للتعديل يستند إلى بيانات دزاير وميزانيتك الدقيقة بالدينار.',
      stepProgress: 'الخطوة {current} من {total}',
      step1Title: 'الوجهة وعدد المسافرين',
      step2Title: 'الميزانية الدقيقة بالدينار',
      step3Title: 'الاهتمامات ونمط المعالم',
      step4Title: 'المرشد والتنقل والإقامة',
      qDestination: 'ما هي الوجهة التي ترغب في استكشافها؟',
      qDays: 'كم يوماً ستستمر إقامتك؟',
      qTravelers: 'كم عدد المسافرين؟',
      qGroupType: 'ما طبيعة المجموعة المسافرة؟',
      groupSolo: 'مسافر منفرد',
      groupFriends: 'مع الأصدقاء',
      groupFamily: 'مع العائلة',
      qBudget: 'ما هي ميزانيتك الإجمالية الدقيقة بالدينار الجزائري؟',
      budgetHelper:
        'أدخل أي مبلغ دقيق بالدينار الجزائري (مثل 5000 أو 15000 أو 50000). الأزرار السريعة اختيارية للتسهيل فقط.',
      presetEconomical: 'اقتصادية (15,000 دج)',
      presetMedium: 'متوسطة (45,000 دج)',
      presetComfort: 'مريحة (90,000 دج)',
      budgetError: 'يرجى إدخال ميزانية صحيحة أكبر من 0 دج.',
      qInterests: 'ما الذي يثير اهتمامك أكثر؟ (يمكن اختيار أكثر من عنصر)',
      qExperienceFocus: 'أي نوع من المعالم تفضل؟',
      focusBalanced: 'مزيج متوازن',
      focusHeritage: 'تاريخي وثقافي',
      focusModern: 'حديث وحضري',
      focusNature: 'طبيعي ومفتوح',
      qWantGuide: 'هل ترغب في مرافقة مرشد محلي؟',
      yesGuide: 'نعم، مع مرشد محلي',
      noGuide: 'لا، جولة مستقلة',
      qGuideLanguage: 'ما اللغة التي يفضل أن يتحدثها المرشد؟ (مستقلة عن لغة الموقع)',
      qTransport: 'ما وسيلة التنقل المفضلة؟',
      transportPublic: 'النقل العمومي والترامواي',
      transportTaxi: 'سيارة أجرة',
      transportPrivate: 'سائق خاص / دفع رباعي',
      transportWalking: 'المشي أساساً',
      qAccommodation: 'ما نوع الإقامة المفضل لديك؟',
      backBtn: 'السابق',
      nextBtn: 'التالي',
      generateBtn: 'إنشاء برنامج الرحلة',
      generating: 'جاري إعداد البرنامج...',
      editPreferences: 'تعديل التفضيلات',
      itineraryTitle: 'برنامج رحلتك المخصص',
      budgetSummaryTitle: 'تقدير الميزانية التفصيلي (دج)',
      budgetStay: 'تقدير الإقامة',
      budgetFood: 'تقدير الطعام',
      budgetTransport: 'تقدير التنقل',
      budgetActivities: 'تقدير الأنشطة والدخول',
      budgetGuide: 'تقدير المرشد المحلي',
      budgetTotal: 'التكلفة الإجمالية التقديرية',
      budgetEntered: 'الميزانية المدخلة',
      budgetRemaining: 'المبلغ المتبقي',
      budgetOverBy: 'يتجاوز الميزانية بمقدار',
      withinBudgetMsg: 'التقديرات الأولية تتماشى مع الميزانية التي أدخلتها.',
      overBudgetWarning:
        'تنبيه: استناداً إلى التقديرات المتوفرة، تتجاوز هذه الخطة ميزانيتك المحددة. راجع البدائل أدناه.',
      applySavingsBtn: 'تطبيق بدائل موفرة للميزانية',
      savingsAppliedNote:
        'تم تعديل النقل والإقامة أو الاستكشاف الذاتي ليتناسب مع ميزانيتك.',
      suggestedGuideTitle: 'مرشد تجريبي مقترح',
      suggestedStayTitle: 'خيار إقامة مقترح',
      transportAdviceTitle: 'إرشادات التنقل',
      dayLabel: 'اليوم',
      slotMorning: 'الصباح',
      slotLunch: 'الغداء',
      slotAfternoon: 'بعد الظهر',
      slotEvening: 'المساء',
      whyMatches: 'سبب التوافق:',
      removeItem: 'إزالة',
      addSavedTitle: 'إضافة من المفضلة أو دليل المعالم',
      addToDayBtn: 'إضافة لليوم',
      aiBriefingTitle: 'ملخص المساعد الذكي للرحلة',
      aiSourceGroq: 'مُنشأ عبر Groq AI',
      aiSourceFallback: 'مُنشأ عبر المخطط المحلي',
      slotsEmpty: 'لا توجد أنشطة متبقية لهذا اليوم. أضف معلماً من القائمة أدناه.',
    },
    guides: {
      pageTitle: 'المرشدون السياحيون المحليون',
      demoBannerTitle: 'دليل تجريبي للعرض',
      demoBannerDesc:
        'الملفات المعروضة هنا هي نماذج تجريبية واضحة لتوضيح البحث حسب اللغة والتخصص، ولا تمثل توفراً فورياً أو تقييمات حية.',
      filterDestination: 'الوجهة',
      filterLanguage: 'لغة المرشد',
      filterSpecialization: 'التخصص',
      filterMaxRate: 'الحد الأقصى للتسعيرة اليومية (دج)',
      allDestinations: 'جميع الوجهات',
      allLanguages: 'جميع اللغات',
      allSpecializations: 'جميع التخصصات',
      specHistorical: 'تاريخي',
      specCultural: 'ثقافي',
      specFood: 'تجارب الطبخ',
      specNature: 'طبيعة',
      specFamily: 'مناسب للعائلة',
      sampleBadge: 'ملف تجريبي للعرض',
      rateUnit: 'دج / يوم (تقديري)',
      noRatingsNote: 'لا توجد تقييمات حية (ملف تجريبي)',
      requestBtn: 'طلب مرشد',
      noGuides: 'لا توجد ملفات مطابقة للفلاتر المحددة.',
      modalTitle: 'طلب مرشد سياحي (محاكاة)',
      modalGuideLabel: 'المرشد المختار',
      visitorName: 'الاسم الكامل',
      preferredDate: 'التاريخ المفضل',
      peopleCount: 'عدد الأشخاص',
      optionalMessage: 'رسالة أو ملاحظات إضافية (اختياري)',
      submitRequest: 'إرسال الطلب التجريبي',
      demoConfirmation:
        'تم تسجيل الطلب التجريبي محلياً للعرض فقط. لم يتم إجراء أي حجز فعلي أو معاملة مالية.',
    },
    stayEat: {
      pageTitle: 'الإقامة والمطبخ والفعاليات الثقافية',
      pageSubtitle:
        'تعرف على خيارات الإقامة التقديرية والأطباق الجزائرية الأصيلة وورشات الحرف التقليدية والمواسم الثقافية.',
      jumpStay: 'الإقامة',
      jumpFood: 'المطبخ المحلي',
      jumpCrafts: 'تجارب الحرفيين',
      jumpEvents: 'الفعاليات الثقافية',
      stayFilterType: 'نوع الإقامة',
      stayFilterGuests: 'الحد الأدنى للضيوف',
      stayFilterBudget: 'السقف الليلي (دج)',
      stayAllTypes: 'كل الأنواع',
      typeHotel: 'فندق',
      typeGuesthouse: 'دار ضيافة',
      typeTraditional: 'دار تقليدية',
      typeHomestay: 'إقامة لدى عائلة',
      typeApartment: 'شقة مفروشة',
      wifiLabel: 'واي فاي',
      breakfastLabel: 'فطور الصباح',
      parkingLabel: 'موقف سيارات',
      familyLabel: 'مناسب للعائلة',
      perNightIndicative: 'دج / ليلة (تقديري)',
      requestStayBtn: 'طلب معلومات الإقامة',
      noStays: 'لا توجد خيارات إقامة مطابقة لهذه الفلاتر.',
      foodOrigin: 'الأصل الجهوي',
      foodCultural: 'الخلفية الثقافية',
      foodWhere: 'أين تجده',
      workshopBtn: 'طلب ورشة حرفية',
      workshopModalTitle: 'طلب ورشة حرفية (محاكاة)',
      workshopConfirm:
        'تم تسجيل طلب الورشة التجريبي. يُنصح بالتنسيق مع غرف الصناعة التقليدية المحلية لحجز المواعيد الحقيقية.',
      eventsDisclaimer:
        'لا تقوم منصة دزاير باختلاق تواريخ قادمة. فيما يلي أبرز التقاليد والمواسم الثقافية الجزائرية الموثقة.',
      eventCategoryAll: 'كل الفئات',
      eventMusic: 'موسيقى',
      eventHeritage: 'تراث',
      eventCrafts: 'حرف تقليدية',
      eventDesert: 'تراث صحراوي',
    },
    assistant: {
      buttonLabel: 'مساعد السفر',
      title: 'رفيق السفر من دزاير',
      statusGroq: 'متصل بـ Groq AI',
      statusFallback: 'وضع البيانات المحلية',
      introMessage:
        'اسألني عن قسنطينة والأطباق الجزائرية والمعالم التاريخية والميزانية أو التنقل. أعتمد على قاعدة بيانات دزاير دون اختلاق أسعار أو مواقيت.',
      placeholder: 'اكتب سؤالك حول الجزائر أو ميزانيتك...',
      send: 'إرسال',
      thinking: 'جاري مراجعة دليل دزاير...',
      errorFallbackNotice:
        'خدمة Groq غير مفعلة في هذه البيئة حالياً. يتم الرد باستخدام المساعد المحلي المعتمد على بيانات دزاير.',
      quickPrompts: [
        'ماذا أزور في قسنطينة؟',
        'ما هي الأطباق التقليدية التي ينصح بتجربتها؟',
        'ما تاريخ قصر أحمد باي؟',
        'هل يمكنك تخطيط يوم ضمن ميزانيتي؟',
        'ما خيارات التنقل المتاحة؟',
      ],
    },
    contact: {
      modalTitle: 'اتصل بنا (نموذج تجريبي)',
      modalSubtitle:
        'هل لديك استفسار حول السياحة في الجزائر أو منصة دزاير؟ أرسل رسالة تجريبية أدناه.',
      nameLabel: 'الاسم الكامل',
      emailLabel: 'البريد الإلكتروني',
      topicLabel: 'الموضوع',
      topicGeneral: 'استفسار سياحي عام',
      topicGuide: 'شراكة مرشد أو حرفي',
      topicFeedback: 'ملاحظات حول المحتوى',
      messageLabel: 'الرسالة',
      sendBtn: 'إرسال الاستفسار',
      confirmMsg:
        'تم حفظ رسالتك التجريبية محلياً. يعمل النموذج الأولي دون حسابات مستخدمين أو معاملات فعلية.',
    },
    favourites: {
      drawerTitle: 'المعالم المحفوظة',
      empty: 'لم تحفظ أي معلم بعد. اضغط على «أضف إلى المفضلة» داخل أي بطاقة معلم.',
      clearAll: 'مسح الكل',
      goPlanner: 'استخدام في المخطط',
    },
    common: {
      dzd: 'دج',
      days: 'أيام',
      people: 'مسافرين',
      close: 'إغلاق',
      cancel: 'إلغاء',
      all: 'الكل',
      required: 'مطلوب',
    },
    interests: {
      historical_heritage: 'التراث التاريخي',
      traditional_culture: 'الثقافة التقليدية',
      modern_lifestyle: 'نمط الحياة العصري',
      nature_adventure: 'الطبيعة والمغامرة',
      local_food: 'المطبخ المحلي',
      festivals_events: 'المهرجانات والفعاليات',
      shopping: 'التسوق والأسواق',
      photography: 'التصوير الفوتوغرافي',
      family_activities: 'أنشطة عائلية',
      traditional_crafts: 'الحرف التقليدية',
    },
  },
};
