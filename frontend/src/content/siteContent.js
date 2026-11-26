export const LANGUAGE_STORAGE_KEY = 'preferredLanguage'

/**
 * Local races shown on the race volunteer info table.
 * Optional `raceZh`: Chinese label for the race name column when UI language is 中文.
 */
export const VOLUNTEER_RACE_ROWS = [
  {
    date: '2026-03-22',
    location: 'Chicago',
    race: 'Shamrock Shuffle',
    website: 'https://www.shamrockshuffle.com/register/8krun/',
    volunteerCellLabel: '',
    photoAlbumId: 'shamrock-shuffle-2026',
  },
  {
    date: '2026-04-04',
    location: 'Chicago',
    race: 'Chi Town Half Marathon',
    website: 'https://allcommunityevents.com/chitownhalfmarathon10k',
  },
  {
    date: '2026-04-19',
    location: 'Naperville',
    race: "Naperville Women's Half Marathon & 5K",
    website: 'https://napervillewomenshalf.events/',
    volunteerCellLabel: '',
  },
  {
    date: '2026-05-03',
    location: 'Elk Grove Village',
    race: 'Chicagoland Spring Marathon & Half Marathon',
    website: 'https://allcommunityevents.com/chicagolandspringmarathon',
  },
  {
    date: '2026-05-17',
    location: 'Chicago',
    race: 'LIFETIME Chicago Spring Half Marathon + 5K',
    website: 'https://www.chicagospringhalf.com/',
    volunteerCellLabel: '',
  },
  {
    date: '2026-05-31',
    location: 'Highland Park',
    race: 'North Shore Classic',
    website: 'https://northshoreclassic.com/',
  },
  {
    date: '2026-06-07',
    location: 'Chicago',
    race: 'Chicago 13.1',
    website: 'https://www.chicago13point1.com/',
  },
  {
    date: '2026-06-27',
    location: 'Hoffman Estates',
    race: 'Stars and Stripes Half Marathon, 10K & 5K',
    website: 'https://allcommunityevents.com/starsandstripesrun',
  },
  {
    date: '2026-10-03',
    location: 'Long Grove',
    race: "Long Grove's Run Fest Oktober Fest 5K",
    website: 'https://allcommunityevents.com/oktoberfest5k',
    volunteerCellLabel: '',
  },
  {
    date: '2026-10-03',
    location: 'Long Grove',
    race: 'Prairie State Half Marathon & 10K Run/Walk',
    website: 'https://allcommunityevents.com/prairiestatehalfmarathon',
  },
  {
    date: '2026-10-08',
    location: 'Chicago',
    race: 'Chicago Marathon Expo Day 1',
  },
  {
    date: '2026-10-09',
    location: 'Chicago',
    race: 'Chicago Marathon Expo Day 2',
  },
  {
    date: '2026-10-09',
    location: 'Rosemont',
    race: 'Chicago Marathon Carb-Loading Dinner',
    raceZh: '芝加哥马拉松加碳会',
  },
  {
    date: '2026-10-10',
    location: 'Chicago',
    race: 'Chicago Marathon Expo Day 3',
  },
  {
    date: '2026-10-11',
    location: 'Chicago',
    race: 'Chicago Marathon',
  },
  {
    date: '2026-10-17',
    location: 'Chicago',
    race:
      'Chicago Fall Classic Run FEST: Half Marathon & 10K and the Hot Cider Hustle 5K',
    website: 'https://allcommunityevents.com/chicagofallclassic',
  },
  {
    date: '2026-11-28',
    location: 'Schaumburg',
    race: 'Schaumburg Turkey Trot Half Marathon / 5K',
    website: 'https://allcommunityevents.com/schaumburgturkeytrot',
  },
]

/**
 * Board members: optional crop tuning (Avatar component):
 * `avatarObjectPosition` (e.g. 'center 35%'), `photoScale`, `photoOffsetX`, `photoOffsetY`.
 */
export const BOARD_MEMBERS = [
  { key: 'kenny', photoUrl: '/photo/kenny.png'},
  { key: 'mark', photoUrl: '/photo/mark.png' },
  { key: 'sherri', photoUrl: '/photo/Sherri.png'},
  { key: 'xiaofeng', photoUrl: '/photo/Xiaofeng.png'},
  { key: 'yuning', photoUrl: '/photo/yuning.png' },
  { key: 'bibo', photoUrl: '/photo/bibo.png' },
  { key: 'hanlin', photoUrl: '/photo/hanlin.png' },
  { key: 'wei', photoUrl: '/photo/wei.png' },
  { key: 'danrey', photoUrl: '/photo/denrey.png' },
]

/** EN/ZH display names for the board page (language toggle picks one line per card). */
export const BOARD_MEMBER_LABELS = {
  kenny: { en: 'Kenny Qin', zh: '风城网事' },
  mark: { en: 'Mark Jiang', zh: '蒋虹亮' },
  sherri: { en: 'Sherri Liang-Zhou', zh: '梁向绍' },
  xiaofeng: { en: 'Xiaofeng Li', zh: '李晓枫' },
  yuning: { en: 'Yuning Zu', zh: '祖玉宁' },
  bibo: { en: 'Bibo Gao', zh: '高碧波' },
  hanlin: { en: 'Hanlin Nie', zh: '聂汉林' },
  wei: { en: 'Wei Chen', zh: '陈玮' },
  danrey: { en: 'Danrey Toth', zh: '丹睿' },
}

export const CONTENT = {
  en: {
    brand: 'CHI Running Club/芝加哥驰跑团',
    nav: {
      home: 'Home',
      join: 'JOIN',
      joinUrl: 'https://runsignup.com/MemberOrg/chirunners',
      about: 'About',
      history: 'History',
      boardMembers: 'Board Members',
      marathonWelcome: 'Chicago Marathon',
      checkins: 'CHI Has Been Here',
      chiStore: 'CHI Store',
      raceVolunteer: 'Race & Volunteer',
      menu: 'Menu',
      menuClose: 'Close menu',
    },
    aboutParagraphs: [
      'CHI Running Club (ChiRunners) is a 501(c)(3) nonprofit formed by Chinese American running enthusiasts in the greater Chicago area. As a member of the Road Runners Club of America (RRCA), we promote healthy living through running and build a supportive running community.',
    ],
    homeExplore: {
      sectionTitle: 'Explore',
      checkins: {
        id: 'checkins',
        title: 'CHI Has Been Here',
        description:
          'Click a red flag for check-in photos. The 驰 marker is our Chicago home base.',
        cta: 'Open global check-ins map',
        to: '/chi-has-been-here',
      },
      chiStore: {
        id: 'chi-store',
        title: 'CHI Store',
        description:
          'Running tees, singlets, UV arm sleeves, hats, and more—official CHI Running Club gear.',
        cta: 'Open CHI Store',
        to: '/chi-store',
      },
      raceVolunteer: {
        id: 'race-volunteer',
        title: 'Race & Volunteer Info',
        description:
          'Our running friends are passionate about volunteering at local races and actively supporting the running community.',
        cta: 'View races & volunteer info',
        to: '/race-volunteer-info',
      },
      marathon: {
        id: 'marathon',
        title: 'Chicago Marathon',
        description:
          'Chicago Marathon weekend—guides to participating clubs, the carb-loading dinner, hotel, express bus, course photography, volunteering, and more to help you race with confidence.',
        cta: 'View Chicago Marathon guide',
        to: '/chicagomarathon',
      },
      about: {
        id: 'about',
        title: 'About CHI Running Club',
        description: 'Learn about our history and the volunteers who lead the club.',
        sublinks: [
          { label: 'History', to: '/history' },
          { label: 'Board Members', to: '/board-members' },
        ],
      },
    },
    chiStore: {
      docTitle: 'CHI Store · ChiRunners',
      iframeTitle: 'CHI Running Club store — secure checkout on Zeffy',
    },
    routesTitle: "CHI Running Club's Regular Routes",
    routesParagraph:
      'Our regular routes cover a wide range of scenic paths throughout Chicago and its suburbs, catering to runners of all levels.',
    heatmapPlaceholder: 'Heatmap (placeholder)',
    volunteerParagraph:
      'Our running friends are passionate about volunteering at local races and actively supporting the running community.',
    volunteerRacesTitle: 'Race & Volunteer Info',
    volunteerRacesSubtitle:
      'The table below lists local races. For selected events, the CHI Running Club will organize volunteer opportunities to support the race community. Click the links in the table to view photos.',
    volunteerTable: {
      date: 'Date',
      location: 'Location',
      race: 'Race name',
      website: 'Official website',
      officialSite: 'Official site',
      volunteerColumn: 'Volunteer',
      volunteerCellLabel: 'Yes',
      racePhotoSlideshowAria: (raceName) => `Open photo slideshow for ${raceName}`,
      albumPhotosLoading: 'Loading photos...',
    },
    slideshow: {
      noPhotos: 'No photos found in backend photo folder yet.',
      loadError: 'Could not connect to backend photo API.',
      prev: 'Prev',
      next: 'Next',
      close: 'Close',
      refresh: 'Refresh shared order',
      refreshing: 'Refreshing...',
      counter: (idx, total) => `${idx} / ${total}`,
      failedLoad: (status) => `Failed to load photos (HTTP ${status})`,
      failedRefresh: (status) => `Failed to refresh shared order (HTTP ${status})`,
    },
    footer: (year) => `© ${year} CHI Running Club`,
    footerPhotoCreditLine1:
      'With deep thanks to Chi Running Club members and friends for capturing and sharing these wonderful moments.',
    footerPhotoCreditLine2:
      'Some photos on this website are provided by Kenny Qin, Yun Oldshue, Yansong, and others.',
    stayConnected: {
      socialIntro: 'Follow CHI Running Club on:',
      socialLinks: [
        {
          label: 'WeChat Official Account',
          url: 'https://mp.weixin.qq.com/s/ofM_GvtjPsn8MXm6s8x7qA',
          hint: 'Search “芝加哥驰跑团 ChiRunners” in WeChat to find our official account.',
        },
        {
          label: 'RedNote',
          url: 'https://www.rednote.com/user/profile/608372700000000001002df1',
          hint: 'Open the RedNote app and search for 驰跑团.',
        },
        {
          label: 'Instagram',
          url: 'https://www.instagram.com/chi_runners/',
          hint: 'Search for Chi_Runners on Instagram.',
        },
        {
          label: 'YouTube',
          url: 'https://www.youtube.com/@chirunners1829',
          hint: 'Subscribe to CHI Running Club on YouTube.',
        },
      ],
    },
    homeHeroErrorLoad: 'Failed to load homepage slideshow photos.',
    homeHeroErrorConnect: 'Could not connect to backend for homepage slideshow.',
    checkinsTitle: 'CHI Has Been Here',
    checkinsSubtitle: 'Click a red flag for check-in photos. The 驰 marker is our Chicago home base.',
    checkinsTagline: 'One CHI Flag. One CHI Spirit. Connecting Runners Worldwide.',
    checkinsVideoText:
      'In just nine months (March 1 – November 26, 2026), the CHI Running Club flag has traveled across 6 continents and 24 countries! This video takes you on a journey through check-in photos shared by CHI members around the world—from Boston and the Dolomites to Cape Town and Machu Picchu. Every little red CHI flag carries a story, a connection, and the CHI Spirit—bringing runners together, wherever they are.',
    checkinsVideoLabel: 'CHI Has Been Here video',
    checkinsVideoSoundOn: 'Turn sound on',
    checkinsVideoSoundOff: 'Turn sound off',
    checkinsVideoUrl: 'https://youtu.be/IDYlyTYSKXk',
    checkinsVideoId: 'IDYlyTYSKXk',
    checkinsVideoCover: '/chi-has-been-here/video-cover-en.png',
    checkinsClubBaseTitle: 'CHI Running Club home base',
    checkinsClubBaseBody: 'Greater Chicago area — where ChiRunners is rooted.',
    checkinsLoading: 'Loading map locations...',
    checkinsNoData:
      'No map pins: the API returned no locations. If your database already has city.lat and city.lng, the static site may be calling the wrong backend—rebuild with VITE_API_BASE_URL set to your live API URL, and set CORS_ORIGINS on the API to this site’s origin.',
    checkinsMapError: 'Could not load location data from backend.',
    checkinsPopupLoading: 'Loading photos...',
    checkinsPopupNoPhotos: 'No photos found for this city.',
    checkinsPopupNoSmugNickname:
      'Visits exist but SMUGMUG_NICKNAME is not set on the API (e.g. in Render environment or backend .env).',
    checkinsPopupNoSmugKeys:
      'Visits exist in the database but no SmugMug photo id is stored yet. Set each visit’s smugmug_image_key to the image id from SmugMug (the i-… segment in the photo URL).',
    checkinsPopupNoImageUrl: 'Visits exist but no image URL could be built.',
    checkinsPopupPrev: 'Prev',
    checkinsPopupNext: 'Next',
    checkinsPopupCounter: (idx, total) => `${idx} / ${total}`,
    checkinsPhotoNoRunner: '—',
    checkinsPhotoMetaSep: ' · ',
    checkinsFaqTitle: 'Q&A',
    checkinsFaq: [
      {
        q: 'Who qualifies?',
        a: 'All CHI Running Club members.',
      },
      {
        q: 'How can I get a Chi Runners mini flag?',
        a: 'Pick one up for free from Xiaofeng Li (North / 芝北主场), Xiaomao Wu (Loop / 卢普), Danrey (Busse Woods / 巴西), Haiting (Glenview, Morton Grove), or Sherri Liang.',
      },
      {
        q: 'How do I add my photo to the map?',
        a: 'Post your photo to the CHI Runners WeChat group (芝加哥驰跑团 ChiRunners) with your name in Chinese and English, location, check-in date, and a short caption. Or email the same details to admin@chirunners.org — we will add your flag and photo to the map.',
      },
    ],
    checkinsIntroLines: [
      'Our “CHI Has Been Here Map” is live! Wherever your feet take you next:',
      '🏅 Racing on major event courses',
      '🌅 Fresh morning runs that wake up the city',
      '🧳 Travel runs across the map',
      '⛰️ Trail runs in the hills',
      'Whenever you reach a finish line or pass a city landmark:',
      '📍 Pull out our Chi Runners mini flag!',
      '📸 Take a special check-in photo!',
      "Let's set a goal: by next New Year's Eve countdown, see how many corners of the world our little flags can reach! 🗺️",
      '🔥 Run everywhere, CHI everywhere!',
    ],
    historyTitle: 'History',
    historyMilestones: [
      {
        heading: '2013 · Starting point 🌅',
        body:
          'In Buffalo Grove, Li Shaorun sent an email calling together Huang Haiyan, Lu Lin, Shen Xiang, Tao Ping, and Michael for the first New Year’s Day run. Li Lei joined soon after, downloaded Strava, started the WeChat group, sketched training plans, and helped draft the club’s statement.',
      },
      {
        heading: '2015 · Toward the race course 🏅',
        body:
          'We volunteered at the Chicago Marathon for the first time—and the club stepped onto a bigger stage.',
      },
      {
        heading: '2016 · Photo crew 📸',
        body:
          'The Chicago Marathon photography team formed to capture every struggle and smile through the lens.',
      },
      {
        heading: '2022 · Nonprofit registration 🏛️',
        body:
          'Led by captain Bai Xuefeng, the club formally registered as a nonprofit (501(c)(3)) and entered a more structured chapter of growth.',
      },
      {
        heading: '2024 · Welcoming Chinese runners worldwide 🌍',
        body:
          'The club began hosting large gatherings; each time more than 200 running groups took part, cheering one another on.',
      },
    ],
    boardMembersTitle: 'Board Members',
    marathonWelcome: {
      heroTitle: 'Welcome to the Chicago Marathon',
      heroCourse:
        'The Chicago Marathon course is famously flat and fast, with cheering neighborhoods and a stunning finish in downtown Chicago—one of the Abbott World Marathon Majors.',
      heroClub:
        'CHI Running Club / ChiRunners / 芝加哥驰跑团 welcomes you. We hope race weekend feels smooth, joyful, and full of community support.',
      guidesTitle: 'Race weekend guides',
      cards: {
        participantGuide: {
          title: '2026 Participant Guide',
          description:
            'The official Chicago Marathon Participant Guide—corrals, gear check, course rules, and race-day logistics. We recommend reading it carefully, three times.',
          cta: 'Open guide',
          url: '/documents/2026%20Bank%20of%20America%20Chicago%20Marathon%20Participant%20Guide.pdf',
        },
        carbLoading: {
          title: 'Carb-loading dinner',
          description:
            'Meet other runners, share race-week energy, and enjoy a pre-marathon gathering with the club.',
          cta: 'Open guide',
        },
        hotel: {
          title: 'Hotel',
          description:
            'Hotel near O’Hare, $159: free breakfast | race-day bus to the start',
          cta: 'Open guide',
        },
        bus: {
          title: 'Express bus shuttle',
          description:
            'Race-morning express shuttle from the hotel to the marathon start at Grant Park.',
          cta: 'Open guide',
        },
        transportation: {
          title: 'Chicago Marathon transportation',
          description:
            'Chicago transit at a glance: CTA trains & buses and Ventra tickets',
          cta: 'Open guide',
        },
        volunteer: {
          title: 'Volunteer',
          description:
            'Join our volunteer team to support Chicago Marathon runners and meet fellow club members.',
          cta: 'Open guide',
        },
        photography: {
          title: 'Chicago Marathon photos',
          description:
            'Race, carb-loading dinner and volunteer photos — find yours with face and bib search.',
          cta: 'View photos',
        },
        teams: {
          title: 'Participating running clubs',
          description:
            'Chinese running clubs from around the world taking on the Chicago Marathon — find one near where you’re traveling and join a group run.',
          cta: 'Open guide',
        },
        sharingSessions: {
          title: 'Runner sharing sessions',
          description:
            'Join fellow runners from around the world on Zoom for practical tips and race experience before the marathon.',
          cta: 'Open guide',
        },
      },
      backToHub: '← Back to Chicago Marathon',
      backToHotel: '← Back to Hotel Info',
      wechatGroupTitle: 'Questions? Join our Chicago Marathon WeChat group',
      wechatGroupBody:
        'Our Chicago Marathon WeChat group has passed 300 members, so it can no longer be joined directly by QR code. Please scan to join the “2026 Check-in Point for Chicago Marathon Runners” group first and submit proof of your Chicago Marathon registration. Once approved, we’ll invite you to the runners’ WeChat group.',
      wechatGroupQrAlt: 'Chicago Marathon WeChat group QR code',
      wechatGroupQrSrc: '/api/marathon-welcome/qr/chicago-marathon-hub',
      bookingCtas: {
        carbLoading: 'Book carb-loading ticket',
        hotel: 'Book hotel',
        busShuttle: 'Book bus ticket',
        hotelBookUrl: 'https://www.hyatt.com/events/en-US/group-booking/CHIZO/G-CHI3',
        hotelClosed: false,
        carbLoadingClosed: true,
        busShuttleClosed: true,
      },
      hotelPage: {
        pageTitle: 'Exclusive Hotel Deals for Chicago Marathon Weekend $159',
        pageIntro:
          'Free breakfast | Free airport shuttle | Free cancellation up to 72 hours before check-in | Race-day breakfast from 4:40 AM | race-day bus to the start in about 30 minutes | Blue Line from the airport straight downtown (the Loop), no transfers',
        hotelSectionTitle: '',
        hotelName: 'Hyatt Place Chicago O’Hare Airport',
        hotelAddressLine1: '',
        hotelAddressLine2: '6810 Mannheim Rd, Rosemont, IL 60018',
        hotelPerksTitle: 'Hotel amenities',
        hotelPerksIntro: 'Comfort and confidence for your race weekend—courtesy of the hotel:',
        runnerPerksTitle: 'Exclusive Chicago Marathon runner perks',
        runnerPerksIntro: 'We’ve added a few touches so you can line up feeling your best:',
        runnerPerkRaceDayBreakfast: 'Race Day Breakfast: Starts at 4:40 AM',
        runnerPerkBreakfastBoost:
          'Race-weekend Chinese-style breakfast boost—high-carb favorites(race days)',
        runnerPerkDiningArea: 'Private dining area for CHI Running Club guests',
        runnerPerkLounge: 'Runners’ lounge to relax, connect, and recharge',
        hotelRatesTitle: 'CHI Running Club group rates',
        hotelRates: [
          {
            label: 'King Bed + Sofa Bed',
            value: ['$159.00 / night before tax', '$181.26 / night after tax'],
            photos: ['/api/marathon-welcome/hotel-room-photo/king'],
          },
          {
            label: '2 Queen Beds (no sofa bed)',
            value: ['$169.00 / night before tax', '$192.66 / night after tax'],
            photos: ['/api/marathon-welcome/hotel-room-photo/two-queen'],
          },
          {
            label: '2 Queen Beds + Sofa Bed (sleeps 6)',
            value: ['$219.00 / night before tax', '$249.66 / night after tax'],
            photos: [
              '/api/marathon-welcome/hotel-room-photo/two-queen-sofa-1',
              '/api/marathon-welcome/hotel-room-photo/two-queen-sofa-4',
            ],
          },
        ],
        bookingDeadline: 'Group-rate booking deadline: September 17, 2027',
        bookingExtendTitle: 'About booking dates',
        bookingExtendBody:
          'The booking link currently covers Friday, Oct 8 to Monday, Oct 11, and you can book one night or three nights. To stay beyond those dates, first book within the available dates through the link, then email your Confirmation Number and the check-in and check-out dates you actually need to',
        bookingExtendEmail: 'chizo-dos.dynamic@hyatt.com',
        bookingExtendFollowUp:
          '. Hyatt Place will update your reservation and confirm the new details by email, usually within 24 hours on business days.',
        amenityBreakfast: 'Complimentary breakfast included',
        amenityAirportShuttle: 'Complimentary airport shuttle (tap for live shuttle tracking)',
        amenityOvernightParking: 'Overnight parking: $10/night + tax',
        amenityBlueLine: 'Blue Line from the airport straight downtown (the Loop), no transfers—pay with Apple Pay or buy a 1-Day Pass: $5',
        amenityWifi: 'Complimentary high-speed Wi-Fi',
        amenityGym: 'Complimentary 24-hour fitness center',
        amenityPool: 'Complimentary indoor heated pool',
        amenityMandarin: 'Mandarin-speaking staff at the front desk - easy communication',
        amenityCancellation: 'Free cancellation with full refund up to 72 hours before arrival',
        amenityRaceShuttle: 'Race-morning express shuttle to the marathon start: $25 per person, one way',
        runnerPerkLateCheckout: 'Post-race wind-down: late checkout until 5:00 PM for just $75 + tax',
        ctaBook: 'Book hotel',
        hotelBookUrl: 'https://www.hyatt.com/events/en-US/group-booking/CHIZO/G-CHI3',
        ctaBusTicket: 'Buy shuttle ticket',
        busTicketUrl: 'https://www.zeffy.com/en-US/ticketing/2026-chicago-marathon-bus-copy',
        wechatGroupTitle: 'Questions? Join our Chicago Marathon WeChat group',
        wechatGroupBody: 'Scan to join—ask anything about booking, Chicago Marathon express, and stay details.',
        wechatGroupQrAlt: 'Chicago Marathon WeChat group QR code',
        wechatGroupQrSrc: '/api/marathon-welcome/qr/hotel',
      },
      hotelShuttlePage: {
        docTitle: 'Free Airport Shuttle · CHI Running Club',
        pageTitle: 'Free Airport Shuttle',
        pageIntro:
          'Hyatt Place Chicago O’Hare Airport runs a complimentary 14-seat shuttle to and from O’Hare, seven days a week.',
        photoSrc: '/api/marathon-welcome/hotel-shuttle-photo/shuttle-bus',
        photoAlt: 'Hyatt Place O’Hare complimentary airport shuttle bus',
        quickFactsTitle: 'Quick facts',
        quickFacts: [
          'Seats 14 passengers',
          'Runs 5:00 AM – 10:30 PM, daily',
          'Departs the hotel roughly every 40 minutes',
        ],
        pickupSectionTitle: 'Airport pickup locations',
        pickupBullets: [
          'Domestic flights (Terminal 2): **Lower Level/Arrivals**, Door C, middle lane (limo/shuttle lane)',
          'International flights (Terminal 5): **Lower Level/Arrivals**, Door E',
        ],
        scheduleSectionTitle: 'Shuttle departure times (from the hotel front gate)',
        scheduleNote: 'Monday through Sunday',
        scheduleTimes: [
          '5:00 AM', '5:40 AM', '6:20 AM', '7:00 AM',
          '7:40 AM', '8:20 AM', '9:00 AM', '9:40 AM',
          '10:20 AM', '11:00 AM', '11:40 AM', '12:20 PM',
          '1:00 PM', '2:00 PM', '2:40 PM', '3:20 PM', '4:00 PM',
          '4:40 PM', '5:20 PM', '6:00 PM', '6:40 PM', '7:20 PM',
          '8:00 PM', '8:40 PM', '9:20 PM', '10:00 PM',
        ],
        noticeTitle: 'Good to know',
        noticeBullets: [
          'The last shuttle departs the hotel at 10:00 PM.',
          'The last pickup from the airport is at 10:30 PM.',
          'Please sign up for the shuttle at the hotel front desk.',
        ],
        trackingSectionTitle: 'Track your shuttle',
        trackingBody: 'Call the shuttle line, or use the live tracker to see exactly when it’s arriving.',
        trackingPhone: '224-563-1800',
        trackingUrl: 'https://www.trackmyshuttle.com/a/6810',
        trackingLinkLabel: 'Track my shuttle',
      },
      busPage: {
        docTitle: 'Express Bus Shuttle · CHI Running Club',
        pageTitle: 'Express Bus Shuttle (Hotel → Marathon Start)',
        pageIntro:
          'Race morning is easier with a plan. This paid express, arranged with Hyatt Place O’Hare, runs from the hotel to Grant Park before the race—no need to navigate transit or road closures on your own. The race-morning bus is guaranteed; extra buses and the return bus are arranged based on sign-ups. On race day, CHI Running Club board member Sherri (梁向绍) rides along to help coordinate.',
        shuttleBadge: 'Race weekend',
        shuttleTitle: 'Race-morning express from the hotel ($25 one way)',
        shuttleBullets: [
          'Departure: the bus arrives at the hotel at 5:20 AM Sunday and leaves on time at 5:30 AM from Hyatt Place O’Hare Airport (6810 Mannheim Rd, Rosemont, IL), arriving about 6:00 AM (in 2026 the bus arrived at 6:02 AM, a 32-minute ride; actual times depend on traffic and road closures) at the drop-off on the southwest corner of Ida B. Wells Dr & State St. ‼️ The bus leaves on time—it won’t wait ‼️',
          'Extra race-morning bus: each bus seats 52. If more than 52 people sign up, we’ll add a second bus that leaves a little later, based on runners’ start waves. Early arrivals can wait at a coffee shop near the start.',
          'Return bus (on demand): if you’d like a ride back after the race, add your name to the sign-up list in the WeChat group. Once more than 30 people sign up, we’ll schedule a return bus at 3:30 PM; with more than 52, we can run two buses, and the second can leave at a different time.',
          'The first race-morning bus is guaranteed; the second race-morning bus and the return bus will be confirmed and arranged by September 17 based on sign-ups.',
          'Fare: $25 per person, one way.',
        ],
        timingHighlightTitle: 'Why 5:30 AM? We did the math.',
        timingHighlightBody:
          'Corrals close at 7:20 AM for Wave 1 (Corrals A, B, C, D, E), 7:45 AM for Wave 2 (Corrals F, G, H, J), and 8:10 AM for Wave 3 (Corrals K, L, M, N), and race organizers recommend reaching security about 1.5 hours before your corral closes. Leaving the hotel at 5:30 AM gets you to Grant Park by about 6:00 AM.',
        mapSectionTitle: 'What the drive looks like early Sunday',
        mapSectionBody:
          'At 5:30 AM, the expressways are usually light; the screenshot is a reference only—your arrival time will depend on closures and weather.',
        mapImageAlt: 'Google Maps driving directions from Hyatt Place O’Hare to Chicago Marathon start around 5:30 AM',
        mapImageCaption:
          'Illustrative drive from the hotel to the downtown start around 5:30 AM Sunday—actual time varies with traffic and closures.',
        dropoffSectionTitle: 'Drop-off spot & check-in gate',
        dropoffLocation: 'Drop-off: southwest corner of Ida B. Wells Dr & State St',
        dropoffSectionBody:
          'Below are the 2026 drop-off spot and runner check-in gate.',
        dropoffPhotoSrc: '/api/marathon-welcome/bus-dropoff-photo/dropoff-map',
        dropoffPhotoAlt: 'Map marking the express shuttle drop-off spot and runner check-in gate for the 2026 Chicago Marathon',
        googleMapUrl: 'https://www.google.com/maps/d/u/0/edit?mid=1k2nQJJSKKc0J34XocRm-aCTTqNLjcdQ&usp=sharing',
        googleMapLabel: 'Open interactive map',
        officialClosuresUrl: 'https://www.chicagomarathon.com/event-info/participant-information/course/street-closures/',
        officialClosuresLabel: 'Official 2026 street closures',
        videoSectionTitle: 'The 2026 express bus on video',
        videoSrc: '/api/marathon-welcome/hero-video/bus-2026',
        wechatGroupTitle: 'Questions? Join our Chicago Marathon WeChat group',
        wechatGroupBody: 'Scan to join—ask anything about the express shuttle, pickup details, and booking.',
        wechatGroupQrAlt: 'Chicago Marathon WeChat group QR code',
        wechatGroupQrSrc: '/api/marathon-welcome/qr/bus',
      },
      photoSpotTempPage: {
        docTitle: 'Photo Spot · CHI Running Club',
        pageTitle: '📸 Where to Find Our Photographers | Review Version for Photographers & Assistants',
        showPhotographyHero: true,
        storySections: [
          {
            heading: null,
            paragraphs: [
              'Since 2015, Chicago’s running community has organized a photography team for the Chicago Marathon every year, capturing along the course the fleeting moments worth a lifetime of memories.',
              'Every photo captures not just a marathon, but the story runners and this city write together.',
            ],
          },
          {
            heading: '📸 This year, we’re taking it a step further',
            paragraphs: [
              'Building on last year’s **facial recognition**, this year we’re adding **facial recognition + bib number recognition**, making it easier and more accurate for runners to find their own race photos.',
            ],
          },
        ],
        photoSpotHeading: '📍 Where are our photographers on race day?',
        downloads: {
          heading: '📥 Download the runner’s photo spot guide',
          intro:
            'Every spot on one easy page—distance, which side of the road, landmark, and photographer—plus the flag photos and spot map. Save it to your phone or print it out so you know where to look, and don’t forget to wave and smile as you pass!',
          files: [
            {
              label: 'Miles version',
              href: '/backup-files/photography-2026-10-12/2026-photo-spots-miles.pdf',
              fileName: '2026芝马_驰跑团摄影机位_英里版.pdf',
            },
            {
              label: 'Kilometers version',
              href: '/backup-files/photography-2026-10-12/2026-photo-spots-km.pdf',
              fileName: '2026芝马_驰跑团摄影机位_公里版.pdf',
            },
          ],
          note: 'PDF files you can open or print on any phone or computer. Both versions have the same info—just pick the distance unit you prefer. (The guide is in Chinese.)',
        },
        showPhotographers: true,
        photosAvailability: {
          heading: '🖼️ When will the photos be ready?',
          body: 'Final photos will be available by **Wednesday night after the race**—and we’ll do our best to get them to you even sooner! As soon as they’re ready, we’ll announce it on **RedNote (search 芝加哥驰跑团)** and in the **2026 Chicago Marathon WeChat group**. Stay tuned!',
          linkLabel: '📸 View race photos →',
        },
        pageIntro:
          'Our team photographers will be shooting around the areas below; the mile markers are only a rough guide. With about 55,000 runners on the course and everyone passing by in a flash, spotting any one person in the crowd is genuinely hard. We’ll do our very best to catch you, but we can’t promise a shot of everyone. If you already have a CHI Running Club team shirt, race day is a great day to wear it—it helps our photographers spot you. When you see us, give a wave and smile! (“Left”/“right” means the runner’s left or right.)',
        flagGuide: {
          heading: '🚩 Spot the red flag, find our photographers!',
          intro:
            'On race day, our photographers will carry bright red CHI Running Club flags. When you see one along the course, a photographer is just ahead—get ready to wave and smile for the camera!',
          items: [
            {
              src: 'https://photos.smugmug.com/Website/Photographer/i-MjTw6rB/0/Kvqqb7VCWQJ5ZMh5g4PDCK5BQbwsZFPVKjbSN6XDV/XL/161-XL.jpg',
              alt: 'A photographer wearing a red CHI Runners backpack flag, kneeling at the curb to take photos',
              title: 'Backpack flag (most spots)',
            },
            {
              src: 'https://photos.smugmug.com/Website/Photographer/i-8Dzwg8C/0/KDzkSC5xQLmT5krFv4bfZwrNXDN6w7s33B7xFWsKr/O/flag%203.jpg',
              alt: 'Large red CHI Running Club flag with the 驰 character, “CHI Running Club,” and a Chicago skyline outline',
              title: 'Big flag (some spots)',
            },
          ],
        },
        zoomMapSrc: '/chicago-marathon/photography-spots-map-zoom.jpg',
        zoomMapAlt: 'Close-up map of the course from Lincoln Park to the South Side showing photographer spots 1 through 11 along the marathon course',
        zoomMapCaption: 'Photographer spots, zoomed in (tap to enlarge)',
        spotsSectionTitle: 'Spots & Photographers',
        mapsSectionTitle: 'Maps',
        assistantLabel: 'Assistant: ',
        assistantTbd: 'TBD',
        spots: [
          {
            number: 1,
            location: 'Mile 0.5 (0.8 km), left lane, left side',
            note: 'Columbus Bridge (William P. Fahey Bridge)\nWave 1 A-E 7:30; Wave 2 F-H 8:00',
            team: [
              { name: '风城网事', assistant: '郭萍' },
            ],
          },
          {
            number: 2,
            location: 'Mile 1.4 (2.3 km), right',
            note: 'Dearborn Bridge',
            team: [
              { name: 'Bob', assistant: '新哲' },
              { name: 'Tao' },
            ],
          },
          {
            number: 3,
            location: 'Mile 1.6 (2.6 km), left',
            note: 'Dearborn & Couch',
            team: [
              { name: 'Linda', assistant: 'Sharon' },
            ],
          },
          {
            number: 4,
            location: 'Mile 2.9 (4.7 km), right',
            note: 'LaSalle Bridge',
            team: [
              { name: 'Yansong', assistant: 'Helen' },
            ],
          },
          {
            number: 5,
            location: 'Mile 5.5 (8.9 km), left',
            note: 'Lincoln Park Conservatory entrance',
            team: [
              { name: 'Bai Ruan', assistant: 'Jandy' },
            ],
          },
          {
            number: 6,
            location: 'Mile 10 (16.1 km), left',
            team: [
              { name: 'Yun', assistant: 'Emma (姚晓焱)' },
            ],
          },
          {
            number: 7,
            location: 'Mile 12.8 (20.6 km), direct facing the runners',
            note: 'Wells Bridge',
            team: [
              { name: 'Yansong', assistant: 'Helen' },
              { name: 'Tao' },
            ],
          },
          {
            number: 8,
            location: 'Mile 21.5 (34.6 km)',
            note: 'Chinatown (Wentworth Ave)',
            team: [
              { name: '风城网事', assistant: '郭萍' },
              { name: 'Yansong', assistant: 'Helen' },
              { name: 'Tammy', assistant: 'Cade' },
            ],
          },
          {
            number: 9,
            location: 'Mile 22.3 (35.8 km), both sides',
            note: 'Aid station 17 (Michigan Ave & 26th St)\nMainly photographing volunteers',
            team: [
              { name: '沈中' },
              { name: 'Ruishan Wu (伍瑞珊)' },
            ],
          },
          {
            number: 10,
            location: 'Mile 26.1 (42.0 km), right',
            note: 'Finish Line, in the VIP grandstand',
            team: [
              { name: 'Yansong', assistant: 'Helen' },
            ],
          },
          {
            number: 11,
            location: 'Mile 27 (43.5 km)',
            team: [
              { name: 'Sherri' },
              { name: 'Yange' },
            ],
            photoSrc: '/api/marathon-welcome/photo-spot-photo/spot-6',
            photoAlt: 'Photographer spot in Butler Field, near the post-race party',
          },
        ],
      },
      photography2027Page: {
        docTitle: 'Photo Spot · CHI Running Club',
        pageTitle: '📸 Where to Find Our Photographers | Review Version for Photographers & Assistants',
        showPhotographyHero: true,
        storySections: [
          {
            heading: null,
            paragraphs: [
              'Since 2015, Chicago’s running community has organized a photography team for the Chicago Marathon every year, capturing along the course the fleeting moments worth a lifetime of memories.',
              'Every photo captures not just a marathon, but the story runners and this city write together.',
            ],
          },
          {
            heading: '📸 This year, we’re taking it a step further',
            paragraphs: [
              'Building on last year’s **facial recognition**, this year we’re adding **facial recognition + bib number recognition**, making it easier and more accurate for runners to find their own race photos.',
            ],
          },
        ],
        photoSpotHeading: '📍 Where are our photographers on race day?',
        downloads: {
          heading: '📥 Download the runner’s photo spot guide',
          intro:
            'Every spot on one easy page—distance, which side of the road, landmark, and photographer—plus the flag photos and spot map. Save it to your phone or print it out so you know where to look, and don’t forget to wave and smile as you pass!',
          files: [
            {
              label: 'Miles version',
              href: '/backup-files/photography-2026-10-12/2026-photo-spots-miles.pdf',
              fileName: '2026芝马_驰跑团摄影机位_英里版.pdf',
            },
            {
              label: 'Kilometers version',
              href: '/backup-files/photography-2026-10-12/2026-photo-spots-km.pdf',
              fileName: '2026芝马_驰跑团摄影机位_公里版.pdf',
            },
          ],
          note: 'PDF files you can open or print on any phone or computer. Both versions have the same info—just pick the distance unit you prefer. (The guide is in Chinese.)',
        },
        showPhotographers: true,
        photographersSectionTitle: '2027 芝加哥马拉松 · 镜头下的故事',
        photographers: [
          { name: 'Kenny Qin', photoKey: 'kenny-qin' },
          {
            name: 'Yun Oldshue',
            photoKey: 'yun-oldshue',
            websiteUrl: 'https://yunoldshue-photos.pages.dev/',
          },
          { name: 'Yansong Lin', photoKey: 'yansong-lin' },
          { name: 'Tammy Yang', photoKey: 'tammy-yang', instagramUrl: 'https://www.instagram.com/chi_hatlady_photography/' },
          { name: 'Linda and Bob', photoKey: 'linda-bob' },
          { name: 'Bai Ruan (阮白)', photoKey: 'bai-ruan' },
          { name: 'Yange (言歌)', photoKey: 'yange' },
          { name: 'Tao (涛)', photoKey: 'tao' },
          { name: 'Sherri (梁向绍)', photoKey: 'sherri' },
          { name: 'Ruishan Wu (伍瑞珊)', photoKey: 'ruishan-wu' },
        ],
        photosAvailability: {
          heading: '🖼️ When will the photos be ready?',
          body: 'Final photos will be available by **Wednesday night after the race**—and we’ll do our best to get them to you even sooner! As soon as they’re ready, we’ll announce it on **RedNote (search 芝加哥驰跑团)** and in the **2026 Chicago Marathon WeChat group**. Stay tuned!',
          linkLabel: '📸 View race photos →',
        },
        pageIntro:
          'Our team photographers will be shooting around the areas below; the mile markers are only a rough guide. With about 55,000 runners on the course and everyone passing by in a flash, spotting any one person in the crowd is genuinely hard. We’ll do our very best to catch you, but we can’t promise a shot of everyone. If you already have a CHI Running Club team shirt, race day is a great day to wear it—it helps our photographers spot you. When you see us, give a wave and smile! (“Left”/“right” means the runner’s left or right.)',
        flagGuide: {
          heading: '🚩 Spot the red flag, find our photographers!',
          intro:
            'On race day, our photographers will carry bright red CHI Running Club flags. When you see one along the course, a photographer is just ahead—get ready to wave and smile for the camera!',
          items: [
            {
              src: 'https://photos.smugmug.com/Website/Photographer/i-MjTw6rB/0/Kvqqb7VCWQJ5ZMh5g4PDCK5BQbwsZFPVKjbSN6XDV/XL/161-XL.jpg',
              alt: 'A photographer wearing a red CHI Runners backpack flag, kneeling at the curb to take photos',
              title: 'Backpack flag (most spots)',
            },
            {
              src: 'https://photos.smugmug.com/Website/Photographer/i-8Dzwg8C/0/KDzkSC5xQLmT5krFv4bfZwrNXDN6w7s33B7xFWsKr/O/flag%203.jpg',
              alt: 'Large red CHI Running Club flag with the 驰 character, “CHI Running Club,” and a Chicago skyline outline',
              title: 'Big flag (some spots)',
            },
          ],
        },
        zoomMapSrc: '/chicago-marathon/photography-spots-map-zoom.jpg',
        zoomMapAlt: 'Close-up map of the course from Lincoln Park to the South Side showing photographer spots 1 through 11 along the marathon course',
        zoomMapCaption: 'Photographer spots, zoomed in (tap to enlarge)',
        spotsSectionTitle: 'Spots & Photographers',
        mapsSectionTitle: 'Maps',
        assistantLabel: 'Assistant: ',
        assistantTbd: 'TBD',
        spots: [
          {
            number: 1,
            location: 'Mile 0.5 (0.8 km), left lane, left side',
            note: 'Columbus Bridge (William P. Fahey Bridge)\nWave 1 A-E 7:30; Wave 2 F-H 8:00',
            team: [
              { name: '风城网事', assistant: '郭萍' },
            ],
          },
          {
            number: 2,
            location: 'Mile 1.4 (2.3 km), right',
            note: 'Dearborn Bridge',
            team: [
              { name: 'Bob', assistant: '新哲' },
              { name: 'Tao' },
            ],
          },
          {
            number: 3,
            location: 'Mile 1.6 (2.6 km), left',
            note: 'Dearborn & Couch',
            team: [
              { name: 'Linda', assistant: 'Sharon' },
            ],
          },
          {
            number: 4,
            location: 'Mile 2.9 (4.7 km), right',
            note: 'LaSalle Bridge',
            team: [
              { name: 'Yansong', assistant: 'Helen' },
            ],
          },
          {
            number: 5,
            location: 'Mile 5.5 (8.9 km), left',
            note: 'Lincoln Park Conservatory entrance',
            team: [
              { name: 'Bai Ruan', assistant: 'Jandy' },
            ],
          },
          {
            number: 6,
            location: 'Mile 10 (16.1 km), left',
            team: [
              { name: 'Yun', assistant: 'Emma (姚晓焱)' },
            ],
          },
          {
            number: 7,
            location: 'Mile 12.8 (20.6 km), direct facing the runners',
            note: 'Wells Bridge',
            team: [
              { name: 'Yansong', assistant: 'Helen' },
              { name: 'Tao' },
            ],
          },
          {
            number: 8,
            location: 'Mile 21.5 (34.6 km)',
            note: 'Chinatown (Wentworth Ave)',
            team: [
              { name: '风城网事', assistant: '郭萍' },
              { name: 'Yansong', assistant: 'Helen' },
              { name: 'Tammy', assistant: 'Cade' },
            ],
          },
          {
            number: 9,
            location: 'Mile 22.3 (35.8 km), both sides',
            note: 'Aid station 17 (Michigan Ave & 26th St)\nMainly photographing volunteers',
            team: [
              { name: '沈中' },
              { name: 'Ruishan Wu (伍瑞珊)' },
            ],
          },
          {
            number: 10,
            location: 'Mile 26.1 (42.0 km), right',
            note: 'Finish Line, in the VIP grandstand',
            team: [
              { name: 'Yansong', assistant: 'Helen' },
            ],
          },
          {
            number: 11,
            location: 'Mile 27 (43.5 km)',
            team: [
              { name: 'Sherri' },
              { name: 'Yange' },
            ],
            photoSrc: '/api/marathon-welcome/photo-spot-photo/spot-6',
            photoAlt: 'Photographer spot in Butler Field, near the post-race party',
          },
        ],
      },
      photographerTmpPage: {
        docTitle: 'Chicago Marathon Photos · CHI Running Club',
        pageTitle: 'Congratulations on finishing the 2026 Chicago Marathon!',
        storySections: [
          {
            heading: null,
            paragraphs: [
              'CHI Running Club’s volunteer photographers are delighted to share these moments with runners from around the world. All photos are free to download — keep them as a memento or share them with family and friends.',
            ],
          },
          {
            heading: 'Photo usage',
            bullets: [
              '**Personal use:** You’re welcome to download, save and print the photos, and to share them on WeChat Moments, RedNote, Instagram, Facebook and other social platforms.',
              '**Please credit:** Photo: CHI Running Club Photography Team',
              '**No commercial use:** To use photos commercially, please get written permission from CHI Running Club first.',
            ],
          },
          {
            heading: null,
            paragraphs: [
              'We hope these photos help you hold on to your Chicago Marathon memories! Thank you to every runner, photographer and volunteer for capturing this unforgettable journey together.',
            ],
          },
        ],
        showPhotographers: true,
        photographers: [
          {
            name: 'Kenny Qin',
            photoKey: 'kenny-qin',
            videoUrl: 'https://www.youtube.com/watch?v=jzBSKu0ifK8&t=2s',
            videoLabel: 'Chicago Marathon 2026 Through Kenny’s Lens',
          },
          {
            name: 'Yun Oldshue',
            photoKey: 'yun-oldshue',
            websiteUrl: 'https://yunoldshue-photos.pages.dev/',
          },
          { name: 'Yansong Lin', photoKey: 'yansong-lin' },
          { name: 'Tammy Yang', photoKey: 'tammy-yang', instagramUrl: 'https://www.instagram.com/chi_hatlady_photography/' },
          { name: 'Linda Zhao and Bob Chen', photoKey: 'linda-bob' },
          { name: 'Bai Ruan', photoKey: 'bai-ruan' },
          {
            name: 'Mei Yi',
            photoKey: 'yimei',
            websiteUrl: 'https://yimeisunphoto.com/#/',
          },
          { name: 'Yan Ge', photoKey: 'yange' },
          { name: 'Tao Li', photoKey: 'tao' },
          { name: 'Sherri Liang-Zhou', photoKey: 'sherri' },
          { name: 'Ruishan Wu', photoKey: 'ruishan-wu' },
          { name: 'Jianhua Yan', photoKey: 'yan-jianhua' },
          { name: 'Zhong Shen', photoKey: 'shen-zhong' },
          { name: 'Fang Han', photoKey: 'han-fang' },
        ],
        photosButtonLabel: 'View photos: face search · bib search · instant download →',
        photosButtonSubLabel: 'Race, carb-loading dinner and volunteer photos',
        photosButtonUrl: 'https://chirunners.photohawk.com/galleries/2026chicagomarathon',
        downloadHelp: {
          heading: 'Watch this video to learn how to download full-resolution photos.',
          body: 'If every photo you download is under 1 MB, you’re probably not using the right download option — please follow the steps in the video and download again.',
          video: { type: 'hls', src: 'https://videos.smugmug.com/photos/i-8kHpPGn/0/NLxTFg7j2z7QxccptD8TcWZd67J2JZJLq4PJmmCNF/SMIL/8kHpPGn.smil/master.m3u8' },
        },
      },
      photosPage: {
        pageTitle: '📸 2026 Chicago Marathon Race Photos',
        paragraphs: [
          '**Race photos aren’t available yet.**',
          'Final photos will be available by **Wednesday night after the race**, and we’ll do our best to get them to you even sooner.',
          'As soon as they’re ready, we’ll announce it on **RedNote (search 芝加哥驰跑团)** and in the **2026 Chicago Marathon WeChat group**. Stay tuned!',
        ],
      },
      carbLoadingPage: {
        heroTitleLines: ['2026 Chicago Marathon', 'Carb-Loading Dinner'],
        heroVideoTitle: 'Carb-Loading Dinner Highlights',
        heroPhotoKeys: [
          'carb-loading-1',
          'carb-loading-2',
          'carb-loading-3',
          'carb-loading-4',
          'carb-loading-5',
          'carb-loading-6',
        ],
        benefitsSectionTitle: 'Race Ready · Together',
        benefits: [
          'Connect with Chinese runners from around the world—swap stories and make new friends.',
          'Meet official pacers face-to-face.',
          'Meet our photography team and spot the big red CHI Running Club flag in person—so you’ll know exactly where to look for the cameras on race day.',
          'Multiple rounds of lucky draws throughout the evening—great prizes up for grabs!',
          'A carb-rich buffet to fuel up before race day and support your endurance.',
          'Celebrate together before the big day and capture memories in photos.',
        ],
        pacersSectionTitle: 'Meet Our 2026 Official Pacers',
        pacersIntro:
          'Six Chicago Marathon official pacers have committed to join us at the dinner—come meet them in person before race day.',
        pacers: [
          { name: 'Danrey', photoKey: 'danrui' },
          { name: 'Tian Wang', photoKey: 'tian-wang' },
          { name: 'Hao Li', photoKey: 'li-hao' },
          { name: 'Zhen Zhang', photoKey: 'zhang-zhen' },
          { name: 'Eric Zhang', photoKey: 'eric-zhang' },
          { name: 'Marc Orantes', photoKey: 'marc-orantes' },
        ],
        eventSectionTitle: 'Event details',
        eventInfoRows: [
          {
            icon: 'calendar',
            label: 'Date & time',
            value: 'Friday, October 9, 2026 · 6:00 PM',
          },
          {
            icon: 'mapPin',
            label: 'Venue',
            value: 'Hyatt Place Chicago O’Hare Airport',
          },
          {
            icon: 'mapPin',
            label: 'Address',
            value: '6810 Mannheim Rd, Rosemont, IL 60018',
          },
          {
            icon: 'banknote',
            label: 'Dinner price',
            value: '$30 per person',
          },
          { icon: 'parking', label: 'Parking', value: 'Free parking on-site' },
          { icon: 'calendar', label: 'Registration deadline', value: 'October 3, 2026' },
        ],
        menuSectionTitle: 'Menu',
        menuImageAlt: 'Carb-loading dinner menu',
        menuCateredByLabel: 'Food provided by',
        menuRestaurantName: 'Potsticker House (北国饭店)',
        menuRestaurantUrl: 'https://edspotstickerhouse.com/',
        hotelPromoMain: 'Hyatt Place O’Hare · CHI Running Club rates from $159/night',
        hotelPromoCta: 'View hotel details & book',
        ctaRegister: 'Register now',
        registerUrl:
          'https://www.zeffy.com/en-US/ticketing/2026-chicago-marathon-carb-loading-dinner-and-race-day-bus-transportation',
        sponsorsSectionTitle: 'SPONSORED by',
        sponsors: [
          {
            name: 'The Lerner Group',
            url: 'https://lerner.hightoweradvisors.com/',
            logoSrc: '/marathon-welcome/sponsors/lerner-group.png',
          },
          { name: 'David Chen' },
          { name: 'QINKUNG' },
        ],
        wechatGroupTitle: 'Questions? Join our carb-loading dinner WeChat group',
        wechatGroupBody:
          'Scan to join—ask anything about the dinner, registration, and event details.',
        wechatGroupQrAlt: '2026 Chicago Marathon carb-loading dinner WeChat group QR code',
        wechatGroupQrSrc: '/api/marathon-welcome/qr/carb-loading-dinner',
      },
      volunteerPage: {
        heroTitleLines: ['Chicago Marathon', 'Volunteer Team'],
        heroSubtitle: 'Hosted by CHI Running Club',
        introSectionTitle: 'About our volunteer program',
        introBody:
          'Since 2015, CHI Running Club has organized volunteer service for the Chicago Marathon every year. In 2026 we’re hosting two shifts. Whether you live in Chicago or are visiting for the race or to sightsee, we’d love to have you join our volunteer team!',
        eventSectionTitle: '2026 volunteer shifts',
        shifts: [
          {
            title: 'Expo Packet Distribution',
            rows: [
              {
                icon: 'calendar',
                label: 'Date & time',
                value: 'Saturday, October 10 · 7:15 AM – 12:00 PM',
              },
              { icon: 'mapPin', label: 'Location', value: 'McCormick Place Expo' },
            ],
          },
          {
            title: 'Water Station #17',
            rows: [
              {
                icon: 'calendar',
                label: 'Date & time',
                value: 'Sunday, October 11 (race day) · 6:30 AM – 3:30 PM',
              },
              {
                icon: 'mapPin',
                label: 'Location',
                value: 'Water Station #17 (exact course location TBD)',
              },
            ],
          },
        ],
        signupDeadline: 'Volunteer sign-up deadline: October 2, 2026.',
        wechatGroupTitle: 'Questions? Join our Chicago Marathon volunteer WeChat group',
        wechatGroupBody:
          'Scan to join—ask anything about signing up, shift logistics, and volunteer details.',
        wechatGroupQrAlt: '2026 Chicago Marathon volunteer WeChat group QR code',
        wechatGroupQrSrc: '/api/marathon-welcome/qr/volunteer',
      },
      photographyPage: {
        heroTitleLines: ['Chicago Marathon', 'Photography Team'],
        heroSubtitle: 'Capturing runners’ once-in-a-lifetime moments, one frame at a time',
        sections: [
          {
            heading: null,
            paragraphs: [
              'Since 2015, Chicago’s running community has organized a photography team for the Chicago Marathon every year, capturing along the course the fleeting moments worth a lifetime of memories—**the iconic Chicago Theatre marquee, Chinatown’s “You are the most beautiful” cheer, the smile of running side-by-side with a friend, and every moment of grit, laughter, and connection along the route.**',
              'Every photo captures not just a marathon, but the story runners and this city write together.',
              'We warmly invite photographers **from Chicago and beyond** to join us. Whether you’re a local photographer, a member of Chicago’s running community who loves photography, or a photography enthusiast visiting Chicago for the marathon, we’d love to have you on the team.',
            ],
          },
          {
            heading: '📸 This year, we’re taking it a step further',
            paragraphs: [
              'Building on last year’s **facial recognition**, this year we’re adding **facial recognition + bib number recognition**, making it easier and more accurate for runners to find their own race photos.',
              'We’ll also invite photographers experienced with the Chicago Marathon course to share tips on **where to shoot, when to shoot, and how to capture great marathon photos**.',
              'We hope every photographer who joins the team finds their own angle and tells the story of the Chicago Marathon in their own way.',
            ],
          },
          {
            heading: '🌟 What do photographers get?',
            paragraphs: [
              'Photographers who join the team get a feature spot on the website, including your **portfolio, personal website, and social media links**, helping more runners discover you and your work.',
              'You’re welcome to **attend the Chicago Marathon carb-loading dinner**, meeting runners face-to-face beforehand so shooting on race day feels more natural.',
              'Your photos will also become part of the Chicago Marathon photo archive. We hope to preserve each year’s marathon memories so these moments can be found and shared again for years to come.',
              '**Photo copyright remains with the photographer.**',
              'You’re welcome to watermark your photos, and to use your own work in your portfolio, personal website, and social media.',
              'CHI Running Club will have a license to use photographers’ photos for **non-commercial club activities and promotion**—for example on our website, WeChat official account, social media, and event recaps/promotion.',
            ],
          },
          {
            heading: '❤️ Together, leaving runners with beautiful memories',
            paragraphs: [
              '**Runners get their photos for free, and photographers aren’t paid.**',
              'This is a community project shared by runners, photographers, and Chicago’s running community. We hope to use everyone’s love of **running, photography, and the Chicago Marathon** to leave runners with treasured race memories.',
              'We encourage runners to show appreciation by **following photographers on social media, visiting their websites, and crediting the photographer’s name when sharing photos**.',
              'Anyone who wants to use a photo for **commercial purposes** should contact the photographer directly. Since photo copyright belongs to the photographer, whether to license commercial use—and any related fee—is entirely the photographer’s decision.',
            ],
          },
          {
            heading: '🏃‍♀️ 📸 Become part of the story',
            paragraphs: [
              'Most importantly, we hope you’re joining not just a photography team, but becoming **part of Chicago’s running community**.',
              'Maybe you’ll capture a runner’s brightest smile on the course, or the moment two friends run side by side, or a singular image where the city of Chicago and the marathon come together.',
              'Years from now, when runners look at these photos again, what they’ll see isn’t just a race—it’s **that year, that day, that city, and the people who ran together.**',
              '**Grab your camera, find your spot on the course, capture the moment, and become part of this story.**',
              '📸 **Join the Chicago Marathon photography team—let’s preserve the beautiful moments on the course for the future, together.**',
            ],
          },
        ],
        photographersSectionTitle: '2026 芝加哥马拉松 · 镜头下的故事',
        photographersSectionSubtitle: 'Stories Through Our Lens',
        photographerWebsiteLabel: 'Personal Website',
        photographers: [
          { name: 'Kenny Qin', photoKey: 'kenny-qin' },
          {
            name: 'Yun Oldshue',
            photoKey: 'yun-oldshue',
            websiteUrl: 'https://yunoldshue-photos.pages.dev/',
          },
          { name: 'Yansong Lin', photoKey: 'yansong-lin' },
          { name: 'Tammy Yang', photoKey: 'tammy-yang', instagramUrl: 'https://www.instagram.com/chi_hatlady_photography/' },
          { name: 'Linda and Bob', photoKey: 'linda-bob' },
          { name: 'Bai Ruan (阮白)', photoKey: 'bai-ruan' },
          { name: 'Yange (言歌)', photoKey: 'yange' },
          { name: 'Tao (涛)', photoKey: 'tao' },
          { name: 'Sherri (梁向绍)', photoKey: 'sherri' },
          { name: 'Ruishan Wu (伍瑞珊)', photoKey: 'ruishan-wu' },
        ],
        wechatGroupTitle: 'Questions? Join our Chicago Marathon photography team WeChat group',
        wechatGroupBody:
          'Scan to join—ask anything about joining the team, shooting logistics, and photo delivery.',
        wechatGroupQrAlt: '2026 Chicago Marathon photography team WeChat group QR code',
        wechatGroupQrSrc: '/api/marathon-welcome/qr/photography',
      },
      teams2025Page: {
        heroTitleLines: ['2025 Chicago Marathon', 'Participating Running Clubs'],
        heroSubtitle: 'Chinese running clubs from around the world, together at the start line',
        introParagraphs: [
          'CHI Running Club (ChiRunners) warmly welcomes Chinese running clubs and teams from around the world to join the Chicago Marathon! Running clubs play a vital role in the running community — whether you’re a beginner or a seasoned runner, a club is where you find companionship, encouragement, and growth.',
          'Through this page, we hope to connect Chinese running clubs and runners from around the world, so that wherever your travels take you, you can find a local club here, join their group runs, and experience the local culture. 🌍',
        ],
        groupRunWelcome: 'Group runs welcome!',
        contactLabel: 'Contact',
        emailLabel: 'Email',
        wechatLabel: 'WeChat',
        contactViaLabel: 'Contact via',
        teams: {
          chirunners: {
            name: 'Chicago · CHI Running Club (ChiRunners)',
            contactName: 'Sherri Liang-Zhou',
            locationLines: ['Lincolnshire, IL — Sat & Sun 6:45 AM', 'Busse Woods, IL — Sat & Sun 7:30 AM'],
          },
          ninetyOneCamp: {
            name: 'Toronto · 91 Running Camp (91Camp)',
            contactName: '91 Camp Admin',
            locationLines: ['25 Lanark Rd, Markham, ON L3R 9S1 — Sun 7:00 AM'],
          },
          tokyoRuntime: {
            name: 'Tokyo · Runtime & TOKYO (東跑联)',
            contactName: 'Dongyu Wang (麦扣王)',
            locationLines: ['Imperial Palace, Yoyogi Park, Arakawa River & more — irregular weekend group runs'],
          },
          mistyMountain: {
            name: 'New York · Misty Mountain Runners (岚山)',
            contactName: 'Longchang',
            linkText: 'Group run schedule by chapter',
          },
          zephyrRun: {
            name: 'Singapore · Zephyr Run Club (椰风)',
            linkText: 'Zephyr Run Club website',
          },
          dash: {
            name: 'Dallas · Dash',
            contactName: 'Wendy You',
            locationLines: [
              'Allen, TX — Sat & Sun 7:00 AM',
              'Plano, TX — Sat 7:00 AM',
              'Dallas, TX — Sun 7:00 AM',
            ],
          },
          joyRunners: {
            name: 'Sydney · Joy Runners (悉尼悦跑团)',
            contactName: 'Shiliang Zhao / Lujia Zhao',
            locationLines: ['Newington Marketplace — Sun 6:00 AM', 'Parramatta Parkrun — Sat 7:45 AM'],
          },
          red: {
            name: 'Atlanta · RED (红军)',
          },
          windRunner: {
            name: 'Chicago · WindRunner (追风)',
            linkText: 'WindRunner website',
          },
          mrc: {
            name: 'Melbourne · Mad Rabbit Crew (MRC)',
            linkText: 'MRC Strava',
          },
          laPower: {
            name: 'Vancouver · LaPower (乐跑俱乐部)',
            contactName: 'Irene',
          },
          loveToRun: {
            name: 'New Jersey · Love to Run (爱跑)',
          },
          bergenRunners: {
            name: 'New Jersey · Bergen Runners (百骏)',
            contactName: 'Renny Shih / Amy Ko-Tang',
          },
          su: {
            name: 'Seattle · SU (速)',
            locationLines: ['Whole Foods Market, Redmond, WA 98052 — Sat & Sun 8:00 AM'],
            linkText: 'Xiaohongshu: Seattle United Runners',
          },
          longRunningClub: {
            name: 'Houston · Long Running Club (龙帮)',
            locationLines: ['Katy, TX — Sat & Sun 6:00 AM', 'Sugarland, TX — Sat 8:00 AM'],
            linkText: 'Facebook: Long Running Club',
          },
        },
      },
      // Independent from teams2025Page on purpose: the 2025 page is an archived record and
      // should never change once published, so 2026 (and each future year) gets its own
      // hand-written content block here instead of deriving from the prior year's.
      teams2026Page: {
        heroTitleLines: ['2026 Chicago Marathon', 'Participating Running Clubs'],
        heroSubtitle: 'Chinese running clubs from around the world, together at the start line',
        introParagraphs: [
          'CHI Running Club (ChiRunners) warmly welcomes Chinese running clubs and teams from around the world to join the Chicago Marathon! Running clubs play a vital role in the running community — whether you’re a beginner or a seasoned runner, a club is where you find companionship, encouragement, and growth.',
          'Through this page, we hope to connect Chinese running clubs and runners from around the world, so that wherever your travels take you, you can find a local club here, join their group runs, and experience the local culture. 🌍',
        ],
        updateCallout:
          '📣 In each club’s card, the photo on top is a group shot or photo collage of the club’s runners at the 2026 Chicago Marathon, and the video below is the club’s introduction video.',
        viewPreviousYearLabel: 'See the 2025 participating clubs →',
        legacyPhotoNote: '🎬 This club’s photo is the 2025 version.',
        legacyVideoNote: '🎬 This club’s photo is the 2026 version; their intro video is the 2025 version.',
        legacyPhotoCurrentVideoNote: '🎬 This club’s photo is the 2025 version; their intro video is the 2026 version.',
        legacyBothNote: '🎬 This club’s photo is the 2025 version; their intro video is the 2025 version.',
        currentBothNote: '🎬 This club’s photo is the 2026 version; their intro video is the 2026 version.',
        groupRunWelcome: 'Group runs welcome!',
        contactLabel: 'Contact',
        emailLabel: 'Email',
        wechatLabel: 'WeChat',
        contactViaLabel: 'Contact via',
        mapLinkLabel: 'Map',
        teams: {
          chirunners: {
            name: 'Chicago · CHI Running Club (ChiRunners)',
            locationLines: [
              {
                text: 'North suburbs home run · Mettawa, IL — Sat & Sun',
                mapUrl: 'https://www.google.com/maps?q=42.2191207,-87.9255718',
              },
              {
                text: 'Brazil crew · Elk Grove Village, IL — Sat & Sun',
                mapUrl: 'https://maps.app.goo.gl/qvDs6orBRBSvDthG7',
              },
              {
                text: 'Woods run crew · Morton Grove, IL — Sat & Sun',
                mapUrl: 'https://maps.app.goo.gl/9fM9FMiFwMdqzae4A',
              },
            ],
            linkTexts: ['驰跑团 on RedNote (ID: Chirunners)', '驰跑团 WeChat official account', 'Instagram @chi_runners'],
          },
          bostonBen: {
            name: 'Boston · BEN (犇)',
          },
          stLouis: {
            name: 'St. Louis · St. Louis Chinese Running Club (圣路易斯华人跑步俱乐部)',
          },
          dart: {
            name: 'Virginia · DART (北维乐跑)',
            locationLines: [
              'W&OD group run — Sat 7:00 AM',
              'Start 1: Vienna Train Station, 231 Dominion Rd NE, Vienna, VA 22180',
              'Start 2: YMCA Reston parking lot, 12196 Sunset Hills Rd, Reston, VA 20190',
            ],
          },
          marc: {
            name: 'Maryland · MARC (蒙郡跑吧)',
            locationLines: [
              'Tue & Thu 5:30–7:30 PM — Wootton High School, Rockville, MD',
              'Sat 7:00–10:00 AM — C&O Canal Lock 21, Potomac, MD',
            ],
            linkTexts: ['MARC Facebook group', 'MARC WeChat account'],
          },
          nextLevel: {
            name: 'Michigan · Michigan AA Next Level Running Club (密西根飞越跑团)',
          },
          zhizuChangpao: {
            name: 'Maryland · PAL (知足常跑)',
            locationLines: [
              'Sat 7:00 AM — Columbia Swim Center, 10401 Cross Fox Ln, Columbia, MD 21044',
              'Sun — start any time; 9:00 AM meet-up at the fountain next to Whole Foods, 10269 Little Patuxent Pkwy, Columbia, MD 21044',
            ],
          },
          ninetyOneCamp: {
            name: 'Toronto · 91 Running Camp (91Camp)',
            contactName: '91 Camp Admin',
            locationLines: ['25 Lanark Rd, Markham, ON L3R 9S1 — Sun 7:00 AM'],
          },
          tokyoRuntime: {
            name: 'Tokyo · Runtime & TOKYO (東跑联)',
            contactName: 'Dongyu Wang (麦扣王)',
            locationLines: ['Imperial Palace, Yoyogi Park, Arakawa River & more — irregular weekend group runs'],
          },
          mistyMountain: {
            name: 'New York · Misty Mountain Runners (岚山)',
            contactName: 'Longchang',
            linkText: 'Group run schedule by chapter',
          },
          zephyrRun: {
            name: 'Singapore · Zephyr Run Club (椰风)',
            linkText: 'Zephyr Run Club website',
          },
          dash: {
            name: 'Dallas · Dash',
            contactName: 'Wendy You',
            locationLines: [
              'Allen, TX — Sat & Sun 7:00 AM',
              'Plano, TX — Sat 7:00 AM',
              'Dallas, TX — Sun 7:00 AM',
            ],
          },
          joyRunners: {
            name: 'Sydney · Joy Runners (悉尼悦跑团)',
            contactName: 'Shiliang Zhao / Lujia Zhao',
            locationLines: ['Newington Marketplace — Sun 6:00 AM', 'Parramatta Parkrun — Sat 7:45 AM'],
          },
          red: {
            name: 'Atlanta · RED (红军)',
          },
          windRunner: {
            name: 'Chicago · WindRunner (追风)',
            linkText: 'WindRunner website',
          },
          mrc: {
            name: 'Melbourne · Mad Rabbit Crew (MRC)',
            linkText: 'MRC Strava',
          },
          laPower: {
            name: 'Vancouver · LaPower (乐跑俱乐部)',
            contactName: 'Irene',
          },
          loveToRun: {
            name: 'New Jersey · Love to Run (爱跑)',
          },
          bergenRunners: {
            name: 'New Jersey · Bergen Runners (百骏)',
            contactName: 'Renny Shih / Amy Ko-Tang',
          },
          su: {
            name: 'Seattle · SU (速)',
            locationLines: ['Whole Foods Market, Redmond, WA 98052 — Sat & Sun 8:00 AM'],
            linkText: 'Xiaohongshu: Seattle United Runners',
          },
          longRunningClub: {
            name: 'Houston · Long Running Club (龙帮)',
            locationLines: ['Katy, TX — Sat & Sun 6:00 AM', 'Sugarland, TX — Sat 8:00 AM'],
            linkText: 'Facebook: Long Running Club',
          },
        },
      },
      sharingSessionsPage: {
        heroTitleLines: ['2026 Chicago Marathon', 'Runner Sharing Sessions'],
        heroSubtitle: 'Hosted by CHI Running Club',
        introSectionTitle: 'About the Sharing Sessions',
        introBody:
          'Runners from all over the world are about to gather in Chicago!\n\nTo welcome runners from near and far, CHI Running Club is launching the “2026 Chicago Marathon Runner Sharing Sessions” series — join fellow runners from around the world on Zoom to share practical tips and race experience, and get ready for the Chicago Marathon together!',
        zoomSectionTitle: '💻 Zoom Meeting',
        zoomJoinUrl: 'https://zoom.us/j/92856318737?pwd=dNYbuJe96otsECbNkMGaCpaU0s3N1t.1',
        zoomJoinLabel: 'Join Zoom Meeting',
        zoomInfoRows: [
          { icon: 'video', label: 'Meeting ID', value: '928 5631 8737' },
          { icon: 'key', label: 'Passcode', value: 'chirunners' },
        ],
        scheduleSectionTitle: '⏰ Session Time',
        scheduleRows: [
          { icon: 'clock', label: 'US Central Time', value: 'Saturdays · 8:00 PM' },
          { icon: 'clock', label: 'Beijing Time', value: 'Sundays · 9:00 AM' },
          { icon: 'clock', label: 'Duration', value: '~1 hour per session' },
        ],
        sessionsSectionTitle: '📅 Session Schedule',
        sessionsNote: 'All times below are US Central Time.',
        youtubeLabel: 'Watch Recording',
        slidesLabel: 'View Slides',
        sessions: [
          {
            date: 'Sat, Sep 19 · 8:00 PM',
            title:
              'First Time at the Chicago Marathon: A Safety & Fun Guide for Out-of-Town Runners',
            speakers: [
              {
                name: 'Haiting',
                photoKey: 'haiting',
                bio: 'Having lived in Chicago for 11 years, moving from south to north — from Hyde Park near the University of Chicago, to South Loop downtown, and now the northern suburbs — she has a deep familiarity with the safety and transportation situation across Chicago’s major neighborhoods. She has run the full marathon solo along Lake Michigan multiple times, knows the downtown running routes and landmarks well, and understands which areas and times of day are better suited for running alone. She also enjoys exploring the area by car in her free time. In this session, drawing on her own experience with safe travel, she’ll share practical tips for out-of-town runners — covering transportation, safety, city exploration, and food and fun — during Chicago Marathon weekend.',
                slidesUrl: '/documents/2026芝加哥马拉松_外地跑者指南.pdf',
              },
            ],
            youtubeUrl: 'https://www.youtube.com/watch?v=zrTnT2Ci09o',
          },
          {
            date: 'Sat, Sep 26 · 8:00 PM',
            title: 'Expo, Course Breakdown & Running with the Pacers',
            speakers: [
              {
                name: 'Danrey Toth',
                photoKey: 'danrui',
                bio: 'Danrey is an experienced marathon runner who has completed the World Marathon Majors seven-star journey. With years of racing experience, she has repeatedly served as an official pacer at the Chicago Marathon and has deep, firsthand knowledge of the course. Drawing on that experience, she’ll share practical course strategy and mental-preparation tips to help runners perform at their best on race day.',
                slidesUrl: '/documents/chicago-marathon-expo-course.pdf',
              },
              {
                name: 'Tian Wang',
                photoKey: 'tian-wang',
                bio: 'Tian Wang is an experienced marathon runner who has completed over 100 full marathons, including ten consecutive Boston Marathons. He has served as an official pacer in more than 20 full marathons, including the Chicago Marathon for the past two years.\nIn this session, he’ll share how to choose and follow a pacer to finish the Chicago Marathon and hit your goal time.',
                slidesUrl: '/documents/chicago-marathon-pacer-guider.pdf',
              },
            ],
            youtubeUrl: 'https://youtu.be/4t3NGCWY4e8',
          },
          {
            date: 'Sat, Oct 3 · 8:00 PM',
            title: 'Look Great in Your Race Photos: A Runner’s Guide to the Chicago Marathon',
            speakers: [
              {
                name: 'Yun Oldshue',
                photoKey: 'yun-oldshue',
                bio: 'For years Yun has volunteered as a photographer at community events, including running races, triathlons, basketball games, family celebrations, gatherings with friends, and concerts. Over the past four years, as a member of Purple Photos Group, she has become a professional photographer focused on events, shooting conferences, corporate celebrations, golf outings, graduations, and professional headshots across the Chicagoland area. She has lived in Chicago for 39 years, has been running for many years, and has raced for 18 years. She has photographed the New York City Marathon once and the Chicago Marathon many times.',
                slidesUrl: '/documents/Chicago Marathon zoom_yun.pdf',
              },
            ],
            youtubeUrl: 'https://youtu.be/fXyl0U3d6LU',
          },
        ],
      },
      ticketsPage: {
        docTitle: 'Chicago Marathon Tickets · ChiRunners',
        pageTitle: 'Chicago Marathon tickets',
        pageIntro: 'Purchase carb-loading dinner and race-morning bus shuttle tickets securely on Zeffy.',
        carbLoadingTitle: 'Carb-loading dinner',
        carbLoadingIframeTitle: 'Carb-loading dinner ticket checkout on Zeffy',
        busShuttleTitle: 'Race-morning bus shuttle',
        busShuttleIframeTitle: 'Chicago Marathon bus shuttle ticket checkout on Zeffy',
        stripeFallbackTitle: 'Can’t access Zeffy?',
        stripeFallbackNote:
          'If Zeffy isn’t accessible in your region, pay via Stripe instead (includes a $1.50 processing fee):',
        stripeFallbackCta: '👉 Pay with Stripe',
        stripeFallbackUrl: 'https://buy.stripe.com/5kQdR82V7f0G6K2eqb9AA05',
      },
      transportationPage: {
        docTitle: 'Chicago Marathon transportation · ChiRunners',
        pageTitle: 'Chicago Marathon transportation',
        pageIntro: [
          'Chicago’s trains and buses are run by the CTA. Pay with a Ventra card, the Ventra app, or tap Apple Pay or a contactless card; routes and real-time arrivals are on the CTA website. From O’Hare, the CTA Blue Line runs straight downtown (the Loop) with no transfers. For rides, use Uber or Lyft—check the Uber fare estimate site before you go.',
          'Hyatt Place Chicago O’Hare Airport is CHI Running Club’s recommended Chicago Marathon hotel, from $159/night: free breakfast | free airport shuttle | free cancellation up to 72 hours before check-in | race-day breakfast from 4:40 AM | race-day bus to the start in about 30 minutes | Blue Line from the airport straight downtown (the Loop), no transfers—pay with Apple Pay or buy a 1-Day Pass: $5. Getting downtown is easy too: take the free airport shuttle (or walk about 1.1 km) to the airport, then the CTA Blue Line into the city. We recommend Google Maps: enter any of the addresses below for real-time transit info and arrival times.',
        ],
        jumpNavLabel: 'On this page',
        jumpNav: [
          { href: '#hotel-downtown', label: 'Hotel → downtown' },
          { href: '#airport-hotel', label: 'Airport ↔ hotel' },
          { href: '#hotel-expo', label: 'Hotel ↔ Expo' },
          { href: '#cta-guide', label: 'Taking the CTA' },
          { href: '#race-day', label: 'Race morning tips' },
          { href: '#faq', label: 'FAQ' },
          { href: '#further-reading', label: 'More routes' },
        ],
        addresses: {
          startFinish: {
            label: 'Start & finish (Grant Park)',
            lines: ['337 E Randolph St, Chicago, IL 60601'],
          },
          expo: {
            label: 'Expo (McCormick Place, North Building)',
            lines: ['2301 S Dr Martin Luther King Jr Dr, Chicago, IL 60616'],
          },
          hotel: {
            label: 'Hyatt Place Chicago O’Hare Airport',
            lines: ['6810 Mannheim Rd, Rosemont, IL 60018'],
          },
          ctaBlue: {
            label: 'CTA Blue Line (O’Hare station)',
            lines: ['1000 O’Hare Dr, Chicago, IL 60666'],
          },
          ctaJackson: {
            label: 'CTA Blue Line (Jackson station, downtown)',
            lines: ['230 S Dearborn St, Chicago, IL 60604'],
          },
        },
        images: {
          airportTransit: {
            alt: 'Overhead sign at O’Hare pointing to Airport Transit and rental cars',
            caption:
              'At O’Hare, follow signs for “Airport Transit” toward the rental car center and inter-terminal train.',
          },
          ctaSign: {
            alt: 'O’Hare overhead sign highlighting Trains to City - CTA',
            caption: 'For downtown trains, follow “Trains to City - CTA” to the Blue Line station.',
          },
          walkRental: {
            alt: 'Google Maps walking directions from rental car area to Hyatt Place O’Hare',
            caption:
              'Walking reference: about 0.7 mi (~1.1 km), mostly flat along Mannheim Rd—useful if you return a car nearby.',
          },
        },
        sections: {
          hotelDowntown: {
            title: '1. Hotel to downtown (free airport shuttle + Blue Line to Jackson)',
            steps: [
              'Take the free airport shuttle to O’Hare Airport (**get your shuttle ticket from the front desk in advance**).',
              'Board the Blue Line at O’Hare (the first stop, no transfers). Ride 19 stops, about 45 minutes, and get off at Jackson (230 S Dearborn St), in the Loop downtown.',
            ],
          },
          airportHotel: {
            title: '2. Airport to the hotel (O’Hare ↔ Hyatt Place O’Hare)',
            lead:
              'From O’Hare (ORD) to the hotel, there are two ways:',
            shuttleOptionTitle: 'Take the free airport shuttle',
            signAirportTransitTitle: 'Find “Airport Transit” inside the terminal',
            signAirportTransitBody:
              'Chicago’s airport people mover to terminals and the rental car center is labeled Airport Transit on overhead signs. It connects you toward the Multi-Modal Facility where rental counters are located.',
            signCtaBody:
              'If you plan to ride the Blue Line into the city first, look for “Trains to City - CTA” on overhead signage.',
            walkTitle: 'Airport Transit + walk to the hotel (optional)',
            walkIntro:
              'Ride Airport Transit to the Rental Car Center, then walk about 1.1 km to the hotel.',
            walkHighlightTitle: 'We walked it ourselves',
            walkHighlight:
              'We personally walked from the rental car center down to the hotel so you can picture the route.',
            walkStats: 'About 0.7 mi (~1.1 km), roughly 15–20 minutes of walking on mostly flat sidewalks.',
            walkBullets: [
              'Use maps on your phone; stick to well-lit sidewalks along Mannheim Rd.',
              'Great if you dropped off a rental nearby—otherwise the shuttle is usually easier with luggage.',
            ],
          },
          hotelExpo: {
            title: '3. Hyatt Place O’Hare ↔ Expo (McCormick Place)',
            lead:
              'Packet pickup is at McCormick Place North Building. From the O’Hare area, the CTA is cost-effective; allow extra time Thursday–Saturday when the Expo is busy.',
            tipTitle: 'Tip',
            tipBody:
              'Buy transit passes a day early if you can. The Expo often hosts a CTA booth where you can pick up Ventra products.',
            ctaRouteTitle: 'CTA route (reference)',
            ctaRouteSteps: [
              'Take the Blue Line and transfer at Clark/Lake to the Green Line toward Ashland/63rd or Cottage Grove (check the station displays).',
              'Exit at Cermak–McCormick Place and follow signs into McCormick Place.',
            ],
            ctaRouteTime: 'Typical ride about 1 hour 20 minutes—add buffer for waits.',
          },
          cta: {
            title: '4. How to ride the CTA',
            lead:
              'Chicago’s trains and buses are branded CTA. Stations are well signed, and on marathon weekend you will see plenty of other runners on the trains.',
            faresTitle: 'Typical fares',
            fares: [
              'Blue Line from O’Hare: higher airport fare (about $5 for a single ride).',
              'Other “L” trains: about $3 per ride; buses about $2.25.',
              '1-day pass about $5; 3-day pass about $15—great if you will ride multiple times.',
            ],
            buyTitle: 'How to pay',
            buySteps: [
              'Ticket machines at stations sell paper Ventra tickets.',
              'Ventra app: buy mobile tickets and tap your phone at the turnstile.',
              'Contactless: Apple Pay, Google Pay, or tap-to-pay cards at readers for pay-as-you-go.',
              'Useful links: Ventra app (buy and reload tickets) | CTA website (routes and real-time arrivals) | Blue Line timetable',
            ],
            googleMapsTitle: 'We recommend Google Maps',
            googleMapsBody:
              'Plan each trip in Google Maps with the transit option: it shows real-time arrival times, transfers, and walking directions. To get downtown from O’Hare, ride the Blue Line and get off at Jackson.',
            toExpoTitle: 'From O’Hare to the Expo by train',
            toExpoSteps: [
              'Take the Blue Line, transfer at Clark/Lake to the Green Line toward Ashland/63rd or Cottage Grove (check the station displays), and get off at Cermak–McCormick Place, right by the Expo.',
            ],
            toExpoTime: 'Plan about 1 hour 20 minutes including transfers.',
            beginnerTitle: 'First time in Chicago?',
            beginnerBody:
              'Download the Ventra app before you land, screenshot your hotel address, and keep a paper backup of your CTA pass. Stations have maps at every entrance—match line color and direction of travel.',
          },
          raceDay: {
            title: '5. Race morning checklist',
            busTitle: 'Getting to the start: we strongly recommend the bus',
            busBody:
              'On race morning, ride the CHI Running Club bus straight from the hotel to the Grant Park start—no early trains, transfers, or finding your way on foot.',
            busLinkLabel: 'See bus details →',
            tips: [
              'Leave buffer time: security, bathrooms, and corrals take longer than you expect.',
              'Carry a light throwaway layer—pre-dawn can be chilly even if the afternoon warms up.',
              'If you ride the bus, confirm the meeting spot the night before.',
              'Screenshot your bib QR and emergency contacts offline.',
            ],
          },
        },
        faqTitle: '6. Frequently asked questions',
        faq: [
          {
            q: 'Is public transit reliable on marathon weekend?',
            a: 'Yes, but trains near the Loop get crowded—allow extra time and check real-time arrivals in Google Maps. To get to the start on race morning, we strongly recommend the bus.',
          },
          {
            q: 'How do I get from Midway Airport to the Expo or start?',
            a: 'Orange Line toward the Loop → transfer to the Green Line toward Ashland/63rd → Cermak–McCormick Place for the Expo. To Grant Park, continue on Orange to the Roosevelt area and walk or transfer per your map app—budget about an hour.',
          },
          {
            q: 'Taxi or Uber from the airports?',
            a: 'Ballpark $40–50+ depending on traffic and surge. Often 30–60 minutes. Good when traveling with family or heavy bags.',
          },
          {
            q: 'Can I walk from the Expo to Chinatown?',
            a: 'About 1.2 miles in daylight—go with a buddy if you walk. Ride-share is simpler; there is no single direct train hop.',
          },
        ],
        furtherReadingTitle: 'Further reading: Chinatown & downtown hops',
        furtherReading: [
          {
            title: 'Downtown to Chinatown',
            body: 'Red Line to Cermak–Chinatown. Ride-share from downtown is commonly about $5–20 and 10–30 minutes depending on time of day.',
          },
          {
            title: 'Expo to Chinatown',
            body: 'Less than 2 km by foot in daylight—pair up for safety. Uber/Lyft is straightforward.',
          },
        ],
        disclaimer:
          'Information is for general guidance from CHI Running Club volunteers and may change. Fares, schedules, shuttle times, and road closures are controlled by CTA, the City of Chicago, the marathon, and the hotel—always confirm the latest details before you travel.',
      },
    },
    kennyTribute: {
      docTitle: 'For Kenny · CHI Running Club',
      heroKicker: 'For the Runners, Through the Lens',
      titleLines: ['He Captured Us,', 'We Remember Him.'],
      nameCredit: 'For Kenny',
      leadBody:
        'He is a marathoner too. But in so many races and events, he chose to pick up his camera instead — standing trackside, turning the lens toward the Chinese runners around him.',
      heroPhotoLabel: 'Photo coming soon',
      roleKicker: 'Not Just the Person Behind the Lens',
      roleBody:
        'What he’s given CHI Running Club goes far beyond photography.\nSince the club became a nonprofit, he’s served on the board the entire time, helping organize and drive the club forward.\nCHI Running Club has four local group runs across Chicago, and he’s captained the Loop group for years — organizing training runs and leading us out on the road.\nSo much of what he’s given us never showed up in a photo at all.',
      roleLine: 'And on top of all that, he found one more way to stay with us all these years — through his camera.',
      section1Kicker: 'He Has Always Been Beside Us',
      section1Body:
        'Wherever there’s a race, we often find him there. The Chicago Marathon, half marathons, 5Ks, group runs, training sessions, gatherings — so many of CHI Running Club’s biggest moments have passed through his lens.',
      section1Line: 'He is a runner. He is also our chronicler.',
      section2Title: 'He Runs, Too',
      section2Body:
        'He loves running, just like the rest of us. He races marathons himself. He knows the nerves at the start line, the exhaustion in the back half, and the release and joy of crossing the finish line. Maybe it’s exactly because he’s a runner himself that he understands what those fleeting moments mean to someone mid-race. So in so many races, he chose not to just be a participant. He picked up his camera — to capture everyone else.',
      section3Title: 'The Lens Finds Us First',
      section3Body:
        'On courses that bring together runners from all over the world, he always keeps an eye out for the familiar faces. Chinese runners. CHI Running Club teammates. Whether it’s a race in Chicago or somewhere else entirely, he does his best to find us — so that even while we’re running, someone is there to remember the moment for us.',
      section3GalleryLabel: 'Photos coming soon',
      section4Title: 'Behind Every Photo, Hours We Never See',
      section4Body:
        'We see a photo. He sees the whole process. Before the race even starts, he’s already scouting his spot. While the race is underway, he’s watching, waiting, tracking the faces he knows. We flash past the lens in a second — he might stand trackside for hours. After the race, while we’re off celebrating, he’s still sorting through photo after photo. What we get is one picture. What he gives is an entire race day.',
      section5Kicker: 'Through His Lens',
      section5Title: 'The Roads We’ve Run',
      categories: [
        'Chicago Marathon',
        'Other Marathons',
        'Half Marathons & 5Ks',
        'CHI Running Club Events',
        'Training Runs',
        'Picnics & Gatherings',
      ],
      years: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
      section6Kicker: 'Not Goodbye — See You in Chicago',
      section6Body:
        'This year, he’s leaving Chicago. We don’t know if we’ll get to see him raise his camera at a race again the way we have all these years. We don’t know which race he’ll next appear behind the lens at. But his family and friends are still here in Chicago — and so is a whole group of runners still out there running. So we hope this isn’t goodbye. Whenever he comes back to Chicago, we hope he’ll bring his camera. There will be more races. We’ll still be running.',
      closingKicker: 'A Place for Him, Trackside — Always',
      closingBody:
        'He’s photographed us for all these years. This time, let us remember him. We’re grateful for the years he’s spent capturing CHI Running Club, capturing Chinese runners, and capturing the years we ran together. When he comes back, we’ll still be here. Camera in hand — we’ll see him trackside.',
      closingTagline: 'He captured our moments. We remember him.',
      futureTitle: 'Have You Been Photographed by Him?',
      futureBody:
        'This page will grow into something we build together — a shared memory archive of CHI Running Club, our photographer, and the Chinese runners he’s captured over the years. A way to share your own photo and story is coming soon.',
    },
  },
  zh: {
    brand: 'CHI Running Club/芝加哥驰跑团',
    nav: {
      home: '首页',
      join: '加入',
      joinUrl: 'https://runsignup.com/MemberOrg/chirunners',
      about: '关于我们',
      history: '历史',
      boardMembers: '董事会',
      marathonWelcome: '芝加哥马拉松',
      checkins: '全球打卡',
      chiStore: '驰多多',
      raceVolunteer: '比赛 & 义工',
      menu: '菜单',
      menuClose: '关闭菜单',
    },
    aboutParagraphs: [
      '驰跑团（ CHI Running Club / ChiRunners ）是由大芝加哥地区华人跑步爱好者组成的501(c)(3) 非营利组织。作为美国路跑俱乐部协会（RRCA）的成员，我们致力于通过跑步促进健康的生活方式，建立一个互相支持的跑步社区。',
    ],
    homeExplore: {
      sectionTitle: '探索',
      checkins: {
        id: 'checkins',
        title: '全球打卡',
        description: 'CHI Flag · 走遍世界的跑者打卡瞬间',
        cta: '打开全球打卡地图',
        to: '/chi-has-been-here',
      },
      chiStore: {
        id: 'chi-store',
        title: '驰多多',
        description: '跑步短袖、背心、防晒袖套、帽子等驰跑团官方装备，欢迎选购。',
        cta: '进入驰多多',
        to: '/chi-store',
      },
      raceVolunteer: {
        id: 'race-volunteer',
        title: '比赛 & 义工信息',
        description: '我们的跑友积极参与本地赛事志愿服务，持续支持跑步社区发展。',
        cta: '查看比赛与义工信息',
        to: '/race-volunteer-info',
      },
      marathon: {
        id: 'marathon',
        title: '芝加哥马拉松',
        description: '芝加哥马拉松周末——参赛团队，加碳会、酒店、直通大巴，赛道摄影以及义工等指南，助您从容参赛。',
        cta: '查看芝马指南',
        to: '/chicagomarathon',
      },
      about: {
        id: 'about',
        title: '关于驰跑团',
        description: '了解我们的历史与理事会成员。',
        sublinks: [
          { label: '历史', to: '/history' },
          { label: '董事会', to: '/board-members' },
        ],
      },
    },
    chiStore: {
      docTitle: '驰多多 · 驰跑团',
      iframeTitle: '驰跑团商店 — Zeffy 安全支付',
    },
    routesTitle: '驰跑团常规路线',
    routesParagraph:
      '驰跑团常规路线覆盖芝加哥及周边多个风景路线，适合不同水平跑者参与。',
    heatmapPlaceholder: '热力图（占位）',
    volunteerParagraph: '我们的跑友积极参与本地赛事志愿服务，持续支持跑步社区发展。',
    volunteerRacesTitle: '比赛 & 义工信息',
    volunteerRacesSubtitle:
      '下表列出了本地赛事，驰跑团也将在部分赛事中组织义工参与，支持跑步社区。点击表格中的链接可查看活动照片。',
    volunteerTable: {
      date: '日期',
      location: '地点',
      race: '赛事名称',
      website: '官网链接',
      officialSite: '官网',
      volunteerColumn: '义工招募',
      volunteerCellLabel: 'Yes',
      racePhotoSlideshowAria: (raceName) => `打开「${raceName}」照片幻灯片`,
      albumPhotosLoading: '正在加载照片...',
    },
    slideshow: {
      noPhotos: '后台照片文件夹中暂未找到图片。',
      loadError: '无法连接后端照片接口。',
      prev: '上一张',
      next: '下一张',
      close: '关闭',
      refresh: '刷新全局顺序',
      refreshing: '刷新中...',
      counter: (idx, total) => `${idx} / ${total}`,
      failedLoad: (status) => `加载照片失败（HTTP ${status}）`,
      failedRefresh: (status) => `刷新全局顺序失败（HTTP ${status}）`,
    },
    footer: (year) => `© ${year} CHI Running Club`,
    footerPhotoCreditLine1: '特别感谢驰跑团成员及朋友记录和分享美好瞬间。',
    footerPhotoCreditLine2: '网站部分照片有风城网事，章运，燕松等提供。',
    stayConnected: {
      socialIntro: '关注驰跑团：',
      socialLinks: [
        {
          label: '微信公众号',
          url: 'https://mp.weixin.qq.com/s/ofM_GvtjPsn8MXm6s8x7qA',
          hint: '请在微信中搜索「芝加哥驰跑团」或「ChiRunners」关注公众号。',
        },
        {
          label: '小红书',
          url: 'https://www.rednote.com/user/profile/608372700000000001002df1',
          hint: '打开小红书 App，搜索「芝加哥驰跑团」或「ChiRunners」关注。',
        },
        {
          label: 'Instagram',
          url: 'https://www.instagram.com/chi_runners/',
          hint: '在 Instagram 也可搜索「ChiRunners」或「芝加哥驰跑团」。',
        },
        {
          label: 'YouTube',
          url: 'https://www.youtube.com/@chirunners1829',
          hint: '在 YouTube 关注驰跑团频道。',
        },
      ],
    },
    homeHeroErrorLoad: '加载首页轮播图失败。',
    homeHeroErrorConnect: '无法连接后端首页轮播接口。',
    checkinsTitle: '全球打卡',
    checkinsSubtitle: '点击红色旗标查看打卡照片；芝加哥是驰跑团大本营。',
    checkinsTagline: '一面驰旗，一份驰跑精神，连接世界跑友。',
    checkinsVideoText:
      '芝加哥驰跑团的旗帜，在短短的9个月里（2026年3月1日 - 2026年11月26日），已经走过六大洲、24 个国家。这支视频带你看遍驰跑团成员在世界各地的打卡照：从波士顿、多洛米蒂山到开普敦、马丘比丘，每一面小驰旗，都是一份驰跑情。',
    checkinsVideoLabel: '驰跑团全球打卡视频',
    checkinsVideoSoundOn: '开启声音',
    checkinsVideoSoundOff: '关闭声音',
    checkinsVideoUrl: 'https://youtu.be/YmFgwiuNKsU',
    checkinsVideoId: 'YmFgwiuNKsU',
    checkinsVideoCover: '/chi-has-been-here/video-cover-zh.png',
    checkinsClubBaseTitle: '驰跑团大本营',
    checkinsClubBaseBody: '大芝加哥地区 — 驰跑团的家。',
    checkinsLoading: '正在加载地图点位...',
    checkinsNoData:
      '地图上没有打点：接口返回的地点列表为空。若数据库里 city 已有经纬度，多半是静态站构建时未带上正确的 API 地址—请用 VITE_API_BASE_URL 指向线上 API 并重新部署；同时在 API 服务上把 CORS_ORIGINS 设为当前站点来源。',
    checkinsMapError: '无法从后端加载地图数据。',
    checkinsPopupLoading: '正在加载照片...',
    checkinsPopupNoPhotos: '该城市暂无照片。',
    checkinsPopupNoSmugNickname:
      '有打卡记录，但 API 未配置 SMUGMUG_NICKNAME（请在 Render 环境变量或后端 .env 中设置）。',
    checkinsPopupNoSmugKeys:
      '数据库中有打卡记录，但尚未写入 SmugMug 图片 id。请将每条 visit 的 smugmug_image_key 设为照片链接里的 i-… 片段。',
    checkinsPopupNoImageUrl: '有打卡记录，但无法生成图片链接。',
    checkinsPopupPrev: '上一张',
    checkinsPopupNext: '下一张',
    checkinsPopupCounter: (idx, total) => `${idx} / ${total}`,
    checkinsPhotoNoRunner: '—',
    checkinsPhotoMetaSep: ' · ',
    checkinsFaqTitle: '常见问题',
    checkinsFaq: [
      {
        q: '谁可以参与？',
        a: [
          '所有驰跑团成员。',
          '',
          '无论您走到哪里，无论是跑步、旅行，还是探索户外，都欢迎带上咱们驰跑团的小红旗，留下属于自己的足迹！',
          '',
          '🏅 挑战各大赛事，感受赛场激情',
          '🏃 参加当地跑团活动，结识世界各地的跑友',
          '🌍 走遍城市街头与世界各地，探索风景，打卡地标',
          '⛰️ 走进山野自然，享受户外的乐趣',
          '',
          '参与方式很简单：',
          '',
          '📍 带上驰跑团的小红旗，来到您想记录的地方！',
          '📸 拍下一张打卡照，留下您和驰旗的合影！',
          '',
          '让我们一起定个小目标：等到2027年春晚倒计时，看看咱们驰跑团的小旗子，能不能插遍全世界的每一个角落！🗺️',
          '',
          '🔥 跑到哪儿，驰到哪儿！走到哪儿，旗到哪儿！',
        ].join('\n'),
      },
      {
        q: '怎么可以拿到驰队小旗？',
        a: '到李晓枫（芝北主场/North）、吴小茂（卢普/Loop）、丹睿（巴西/Busse Woods）、海听（Glenview，Morton Grove）、梁向绍（Sherri）处免费领。',
      },
      {
        q: '怎么把照片放在地图上？',
        a: '可以将照片发到驰跑团微信群（群名：芝加哥驰跑团 ChiRunners）里，注明中英文名字、地点、打卡日期和您想表达的一句话。或者把以上信息发到 admin@chirunners.org，收到信息以后，我们会把小旗子和您的照片放到地图上去。',
      },
    ],
    checkinsIntroLines: [
      '驰跑团“全球打卡地图”正式上线啦！无论您的脚步迈向何方：',
      '🏅 挑战各大赛事的激情赛道',
      '🌅 唤醒城市的清爽晨跑',
      '🧳 丈量世界的旅行跑',
      '⛰️ 探索山野的 Trail Run',
      '只要您抵达 比赛终点，或路过 城市地标（Landmark）：',
      '📍 掏出咱们驰跑团的小旗子！',
      '📸 拍下一张专属打卡照！',
      '让我们一起定个小目标：等到2027年春晚倒计时，看看咱们驰跑团的小旗子，能不能插遍全世界的每一个角落！🗺️',
      '🔥 跑到哪儿，驰到哪儿！',
    ],
    historyTitle: '历史沿革',
    historyMilestones: [
      {
        heading: '2013 · 起点 🌅',
        body:
          '在芝加哥牛村（Buffalo Grove），因为李绍润发出 E-mail 召集，黄海燕、卢琳、沈翔、陶平、Michael 开启了第一次元旦首跑。李磊随后加入，下载 Strava，组建微信群，制定训练计划，撰写宣言。',
      },
      {
        heading: '2015 · 迈向赛道 🏅',
        body: '首次参与 Chicago Marathon 义工服务，驰跑团开始走向更大的舞台。',
      },
      {
        heading: '2016 · 摄影队 📸',
        body: '芝加哥马拉松摄影队成立，用镜头记录每一次奋斗与欢笑。',
      },
      {
        heading: '2022 · 非营利注册 🏛️',
        body:
          '驰跑团在队长白雪峰的带领下，正式注册为非营利组织（501(c)(3)），进入规范发展阶段。',
      },
      {
        heading: '2024 · 接待全球华人跑者 🌍',
        body:
          '驰跑团开始举办加碳会，每一次超过200跑友参加，大家相互鼓劲加油。',
      },
    ],
    boardMembersTitle: '董事会成员',
    marathonWelcome: {
      heroTitle: '欢迎来到芝加哥马拉松',
      heroCourse:
        '芝加哥马拉松赛道以平坦、快速著称，沿途社区氛围热烈，始终点位于芝加哥市中心，也是世界马拉松大满贯赛事之一。',
      heroClub:
        '驰跑团 (CHI Running Club / Chirunners) 欢迎您的到来， 我们在这里为您加油！愿您度过一个顺利、开心、充满力量的马拉松周末。',
      guidesTitle: '赛事周末指南',
      cards: {
        participantGuide: {
          title: '2026芝加哥马拉松参赛者指南',
          description: '2026 Bank of America Chicago Marathon Participant Guide (2026芝加哥马拉松参赛者指南）——  起跑区、寄存、赛道规则、比赛日流程等重要信息。',
          cta: '中文指南',
          url: '/documents/2026%20美国银行芝加哥马拉松参赛者指南_中文版_final.pdf',
          secondaryCta: 'English',
          secondaryUrl: '/documents/2026%20Bank%20of%20America%20Chicago%20Marathon%20Participant%20Guide.pdf',
        },
        carbLoading: {
          title: '加碳会',
          description: '赛前聚餐、认识跑友、感受社区氛围，为比赛日储备好心情与能量。',
          cta: '查看详情',
        },
        hotel: {
          title: '住宿',
          description: '机场附近酒店 $159：免费早餐｜比赛日直达大巴',
          cta: '查看详情',
        },
        bus: {
          title: '直达大巴',
          description: '比赛日直通车，约半小时从机场酒店直达起点。',
          cta: '查看详情',
        },
        transportation: {
          title: '芝加哥马拉松交通',
          description:
            '芝加哥交通一页看懂：CTA 地铁公交与 Ventra 购票',
          cta: '查看指南',
        },
        volunteer: {
          title: '义工团队',
          description: '加入义工团队，为芝加哥马拉松跑者助力，认识更多跑友。',
          cta: '查看详情',
        },
        photography: {
          title: '芝马照片',
          description: '比赛、加碳会和义工照片，人脸 + Bib 号码识别快速找到你的照片。',
          cta: '查看照片',
        },
        teams: {
          title: '参赛跑团',
          description: '来自世界各地的华人跑团相聚芝加哥马拉松——当您旅行时，也能在这里找到当地跑团，参加群跑。',
          cta: '查看详情',
        },
        sharingSessions: {
          title: '跑者分享会',
          description: '通过 Zoom 与全球跑者云端相聚，分享实用信息和参赛经验，一起备战芝加哥马拉松。',
          cta: '查看详情',
        },
      },
      backToHub: '← 返回芝加哥马拉松',
      backToHotel: '← 返回酒店信息',
      wechatGroupTitle: '🏃‍♀️ 芝马相约，一路同行！',
      wechatGroupBody:
        '芝加哥马拉松微信群已超过300人，暂时无法直接扫码入群。请先扫码进入 「2026芝马跑友报到处」，提交您的芝加哥马拉松参赛证明。审核通过后，我们会邀请您加入2026芝加哥马拉松微信群。',
      wechatGroupQrAlt: '芝加哥马拉松微信群二维码',
      wechatGroupQrSrc: '/api/marathon-welcome/qr/chicago-marathon-hub',
      bookingCtas: {
        carbLoading: '购买加碳会门票',
        hotel: '预订酒店',
        busShuttle: '购买直达车票',
        hotelBookUrl: 'https://www.hyatt.com/events/en-US/group-booking/CHIZO/G-CHI3',
        hotelClosed: false,
        carbLoadingClosed: true,
        busShuttleClosed: true,
      },
      hotelPage: {
        pageTitle: '芝马酒店超值价 $159',
        pageIntro:
          '免费早餐｜免费机场Shuttle｜入住前72小时免费取消｜比赛日早餐4:40am｜比赛日大巴约30分钟直达起点｜机场Blueline直达市中心（Loop）无需换乘',
        hotelSectionTitle: '芝加哥奥黑尔机场凯悦嘉轩酒店 $159起',
        hotelName: 'Hyatt Place Chicago O’Hare Airport',
        hotelAddressLine1: '机场附近',
        hotelAddressLine2: '6810 Mannheim Rd, Rosemont, IL 60018',
        hotelPerksTitle: '酒店礼遇',
        hotelPerksIntro: '为您的比赛之旅提供舒适保障：',
        runnerPerksTitle: '马拉松跑者专属礼遇',
        runnerPerksIntro: '为帮助您发挥最佳状态，我们特别准备：',
        runnerPerkRaceDayBreakfast: '比赛日早餐：上午 4:40 开始',
        runnerPerkBreakfastBoost: '中式能量早餐（比赛专供）、高碳水补给（面食等）',
        runnerPerkDiningArea: '专属就餐区域',
        runnerPerkLounge: '跑者休息厅',
        hotelRatesTitle: '驰跑团专属优惠价',
        hotelRates: [
          {
            label: 'King Bed + Sofa Bed（一张特大床 + 沙发床）',
            value: ['税前 $159.00 / 晚', '税后 $181.26 / 晚'],
            photos: ['/api/marathon-welcome/hotel-room-photo/king'],
          },
          {
            label: '2 Queen Beds（两张大床，无沙发床）',
            value: ['税前 $169.00 / 晚', '税后 $192.66 / 晚'],
            photos: ['/api/marathon-welcome/hotel-room-photo/two-queen'],
          },
          {
            label: '2 Queen Beds + Sofa Bed（两张大床 + 沙发床，可住6人）',
            value: ['税前 $219.00 / 晚', '税后 $249.66 / 晚'],
            photos: [
              '/api/marathon-welcome/hotel-room-photo/two-queen-sofa-1',
              '/api/marathon-welcome/hotel-room-photo/two-queen-sofa-4',
            ],
          },
        ],
        bookingDeadline: '团队价预订截止日期：2027年9月17日',
        bookingExtendTitle: '预订日期说明',
        bookingExtendBody:
          '目前预订链接开放的入住日期为 10月8日（周五）至 10月11日（周一），可预订一晚或三晚。如需在此日期之外延长住宿，请先通过预订链接在可选日期内完成预订，然后将 Confirmation Number（确认号）和您实际需要的入住、退房日期发送至',
        bookingExtendEmail: 'chizo-dos.dynamic@hyatt.com',
        bookingExtendFollowUp:
          '。Hyatt Place 会为您更新预订，并通过邮件确认新的预订信息。工作日 24 小时内回复。',
        amenityBreakfast: '含免费早餐',
        amenityAirportShuttle: '免费机场Shuttle（点击查看实时跟踪班车）',
        amenityOvernightParking: '夜间停车：$10/晚 + 税',
        amenityBlueLine: '机场Blueline直达市中心（Loop）无需换乘，可使用Apple Pay，或购买单日通票Day Pass：$5',
        amenityWifi: '免费高速Wi-Fi',
        amenityGym: '免费24小时健身中心',
        amenityPool: '免费室内恒温游泳池',
        amenityMandarin: '前台提供中文（普通话）服务 - 沟通无障碍',
        amenityCancellation: '入住前 72 小时可免费取消，全额退款',
        amenityRaceShuttle: '比赛当天提供前往马拉松起点直通车：$25（单程）',
        runnerPerkLateCheckout: '赛后休整：延迟退房至下午5点（仅 $75 + Tax）',
        ctaBook: '预订酒店',
        hotelBookUrl: 'https://www.hyatt.com/events/en-US/group-booking/CHIZO/G-CHI3',
        ctaBusTicket: '购买直达车票',
        busTicketUrl: 'https://www.zeffy.com/en-US/ticketing/2026-chicago-marathon-bus-copy',
        wechatGroupTitle: '有问题？加入芝马酒店微信群',
        wechatGroupBody: '扫码进群，订房、芝马直通车、入住细节等问题都可以在群里问。',
        wechatGroupQrAlt: '芝马酒店微信群二维码',
        wechatGroupQrSrc: '/api/marathon-welcome/qr/hotel',
      },
      hotelShuttlePage: {
        docTitle: '免费机场班车 · 驰跑团',
        pageTitle: '免费机场班车',
        pageIntro: 'Hyatt Place 芝加哥奥黑尔机场酒店提供往返机场的免费机场Shuttle，可容纳14人，每周七天运营。',
        photoSrc: '/api/marathon-welcome/hotel-shuttle-photo/shuttle-bus',
        photoAlt: 'Hyatt Place 奥黑尔免费机场Shuttle',
        quickFactsTitle: '基本信息',
        quickFacts: [
          '可容纳14名乘客',
          '运营时间：每天早上5:00至晚上10:30',
          '从酒店出发，大约每40分钟一班',
        ],
        pickupSectionTitle: '机场接送地点',
        pickupBullets: [
          '美国国内航班（Terminal 2）：**Lower Level/Arrival**，Door# 2C，中间车道（Limo/Shuttle 车道）',
          '国际航班（Terminal 5）：**Lower Level/Arrival**，Door# 5E',
        ],
        scheduleSectionTitle: '班车发车时间表（从酒店大门出发）',
        scheduleNote: '周一至周日',
        scheduleTimes: [
          '5:00 AM', '5:40 AM', '6:20 AM', '7:00 AM',
          '7:40 AM', '8:20 AM', '9:00 AM', '9:40 AM',
          '10:20 AM', '11:00 AM', '11:40 AM', '12:20 PM',
          '1:00 PM', '2:00 PM', '2:40 PM', '3:20 PM', '4:00 PM',
          '4:40 PM', '5:20 PM', '6:00 PM', '6:40 PM', '7:20 PM',
          '8:00 PM', '8:40 PM', '9:20 PM', '10:00 PM',
        ],
        noticeTitle: '温馨提示',
        noticeBullets: [
          '末班车从酒店出发时间为晚上10:00。',
          '从机场出发的末班接送时间为晚上10:30。',
        ],
        noticeHighlight: '请提前在酒店前台登记班车服务。',
        trackingSectionTitle: '班车实时追踪',
        trackingBody: '您可以致电班车热线，或通过实时追踪网站查看班车到达时间。',
        trackingPhone: '224-563-1800',
        trackingUrl: 'https://www.trackmyshuttle.com/a/6810',
        trackingLinkLabel: '实时追踪班车',
      },
      busPage: {
        docTitle: '直达大巴 · 驰跑团',
        pageTitle: '直达大巴（机场酒店直达比赛起点）',
        pageIntro:
          '比赛日清晨节奏很紧：驰跑团安排的直通车，赛前从机场Hyatt Place酒店直达 Grant Park，不用自己操心交通。去程大巴确定发车，加开车次和返程大巴根据报名人数按需安排。比赛当天，驰跑团董事Sherri（梁向绍）将全程随车，协助现场协调。',
        shuttleBadge: '比赛日',
        shuttleTitle: '驰跑团安排的酒店直通车（$25 单程）',
        shuttleBullets: [
          '去程发车：周日早晨5:20大巴到达酒店，5:30准时从酒店（Hyatt Place O’Hare Airport - 6810 Mannheim Rd, Rosemont, IL）出发，约 6:00 抵达（2026年实际 6:02 到达，车程 32 分钟；实际时间受当天路况和封路影响），下车地点为Ida B. Wells Dr 与 State St 路口西南角。‼️准时发车，准时发车，准时发车， 人等车，车不等人‼️',
          '加开去程大巴：每辆大巴可坐 52 人。如果报名超过 52 人，我们会加开第二辆大巴，并根据跑者的出发 Wave 安排稍晚发车。早到的跑者可以先到起点附近的咖啡馆休息等候。',
          '赛后返程（按需安排）：需要返程大巴的跑者请在微信群里接龙。接龙超过 30 人，我们就安排返程大巴，下午 3:30 发车；超过 52 人可安排两辆，第二辆可另选发车时间。',
          '去程第一辆大巴确定发车；加开的第二辆去程大巴和返程大巴，将在 9月17日 前根据报名人数确定并安排。',
          '费用：$25/人（单程）。',
        ],
        timingHighlightTitle: '为什么是 5:30 出发？',
        timingHighlightBody:
          'Wave 1（Corrals A, B, C, D, E）起跑区 7:20 关闭，Wave 2（Corrals F, G, H, J）起跑区 7:45 关闭，Wave 3（Corrals K, L, M, N）起跑区 8:10 关闭。建议在关闭时间前 1.5 小时到达安检口。5:30 从酒店出发，约 6:00 到 Grant Park。',
        mapSectionTitle: '比赛日清晨：车程示意（参考）',
        mapSectionBody:
          '下图是清晨约 5:30 从酒店驱车前往起点附近的谷歌地图示意。',
        mapImageAlt: '谷歌地图显示比赛日清晨从凯悦嘉轩奥黑尔驱车前往芝马起点',
        mapImageCaption:
          '比赛日清晨约 5:30 从酒店出发驾车的路线示意（约 19.7 mi / 约 31.7 km，路况好时约 22–30 分钟级）。截图日期仅为示例，请以比赛当日封路与实时导航为准。',
        dropoffSectionTitle: '下车点与签到入口',
        dropoffLocation: '下车地点：Ida B. Wells Dr 与 State St 路口西南角',
        dropoffSectionBody:
          '下图为2026年下车地点和跑者签到入口。',
        dropoffPhotoSrc: '/api/marathon-welcome/bus-dropoff-photo/dropoff-map',
        dropoffPhotoAlt: '2026芝加哥马拉松直通车下车点与跑者签到入口标注地图',
        googleMapUrl: 'https://www.google.com/maps/d/u/0/edit?mid=1k2nQJJSKKc0J34XocRm-aCTTqNLjcdQ&usp=sharing',
        googleMapLabel: '查看互动谷歌地图',
        officialClosuresUrl: 'https://www.chicagomarathon.com/event-info/participant-information/course/street-closures/',
        officialClosuresLabel: '官方2026封路信息',
        videoSectionTitle: '2026年直达大巴实拍视频',
        videoSrc: '/api/marathon-welcome/hero-video/bus-2026',
        wechatGroupTitle: '有问题？加入大巴微信群',
        wechatGroupBody: '扫码进群，直通车发车时间、上车点、购票等问题都可以在群里问。',
        wechatGroupQrAlt: '芝加哥马拉松微信群二维码',
        wechatGroupQrSrc: '/api/marathon-welcome/qr/bus',
      },
      photoSpotTempPage: {
        docTitle: '拍摄机位推荐 · 驰跑团',
        pageTitle: '📸 摄影师机位分布｜摄影师及助手 review 版',
        showPhotographyHero: true,
        storySections: [
          {
            heading: null,
            paragraphs: [
              '自2015年以来，芝加哥跑团每年都会组织芝加哥马拉松摄影队，沿着赛道为跑者捕捉那些稍纵即逝、却值得一生珍藏的瞬间。',
              '一张张照片，记录的不只是一场马拉松，更是跑者与这座城市共同留下的故事。',
            ],
          },
          {
            heading: '📸 今年，我们又向前迈了一步',
            paragraphs: [
              '在去年的**人脸识别**基础上，今年我们进一步加入了**人脸识别 + Bib 号码识别**，帮助跑者更加方便、准确地找到属于自己的比赛照片。',
            ],
          },
        ],
        photoSpotHeading: '📍 比赛日摄影师在哪里？',
        downloads: {
          heading: '📥 下载跑者版机位表',
          intro:
            '把所有机位、距离、跑者哪一侧、地点和摄影师整理成一份简明的跑者版，附旗帜照片和机位地图。下载到手机或打印出来，比赛时心里有数，经过机位时别忘了挥手微笑！',
          files: [
            {
              label: '英里版（Miles）下载',
              href: '/backup-files/photography-2026-10-12/2026-photo-spots-miles.pdf',
              fileName: '2026芝马_驰跑团摄影机位_英里版.pdf',
            },
            {
              label: '公里版（km）下载',
              href: '/backup-files/photography-2026-10-12/2026-photo-spots-km.pdf',
              fileName: '2026芝马_驰跑团摄影机位_公里版.pdf',
            },
          ],
          note: 'PDF 文件，手机和电脑都可以直接打开或打印。两个版本内容相同，只是距离单位不同，选择你习惯的即可。',
        },
        showPhotographers: true,
        photosAvailability: {
          heading: '🖼️ 什么时候可以看到照片？',
          body: '最终照片将于**比赛后的周三晚上**之前上线，我们会尽最大努力让大家更快看到！照片上线后，我们会在**小红书（搜索「芝加哥驰跑团」）**和 **2026 芝加哥马拉松微信群**第一时间通知大家，敬请期待！',
          linkLabel: '📸 查看比赛照片 →',
        },
        pageIntro:
          '我们的团队摄影师会在以下区域为大家拍照，里程数仅供参考。芝加哥马拉松约有 5.5 万名跑者，大家往往一跑而过，要在人群中认出某一位跑者真的不容易。我们会尽最大努力捕捉到你，但无法保证拍到每一位。如果你已经有驰跑团队服，比赛当天不妨穿上，摄影师会更容易认出你。路过时记得挥手、对镜头微笑！（"左侧""右侧"是指跑者的左侧或右侧。）',
        flagGuide: {
          heading: '🚩 看到红旗，就是我们的摄影师！',
          intro:
            '比赛当天，驰跑团摄影师会带着醒目的红色驰跑团旗帜。在赛道上看到这面红旗，说明我们的摄影师就在前方——准备好挥手、对镜头微笑吧！',
          items: [
            {
              src: 'https://photos.smugmug.com/Website/Photographer/i-MjTw6rB/0/Kvqqb7VCWQJ5ZMh5g4PDCK5BQbwsZFPVKjbSN6XDV/XL/161-XL.jpg',
              alt: '摄影师背着红色驰跑团背包旗，蹲在赛道边拍照',
              title: '背包旗（大多数机位）',
            },
            {
              src: 'https://photos.smugmug.com/Website/Photographer/i-8Dzwg8C/0/KDzkSC5xQLmT5krFv4bfZwrNXDN6w7s33B7xFWsKr/O/flag%203.jpg',
              alt: '红色驰跑团大旗，印有「驰」字、CHI Running Club 字样和芝加哥天际线图案',
              title: '大旗（部分机位）',
            },
          ],
        },
        zoomMapSrc: '/chicago-marathon/photography-spots-map-zoom.jpg',
        zoomMapAlt: '林肯公园至南区赛道局部放大地图，标注了1到11号摄影机位',
        zoomMapCaption: '机位局部放大图（点击查看大图）',
        spotsSectionTitle: '拍摄点与摄影师',
        mapsSectionTitle: '地图',
        assistantLabel: '助手：',
        assistantTbd: '待定',
        spots: [
          {
            number: 1,
            location: '0.5 迈，0.8 公里，左赛道，左侧',
            note: 'Columbus Bridge（William P. Fahey Bridge）\nWave 1 A-E 7:30；Wave 2 F-H 8:00',
            team: [
              { name: '风城网事', assistant: '郭萍' },
            ],
          },
          {
            number: 2,
            location: '1.4 迈，2.3 公里，右侧',
            note: 'Dearborn Bridge',
            team: [
              { name: 'Bob', assistant: '新哲' },
              { name: '涛' },
            ],
          },
          {
            number: 3,
            location: '1.6 迈，2.6 公里，左侧',
            note: 'Dearborn & Couch',
            team: [
              { name: 'Linda', assistant: 'Sharon' },
            ],
          },
          {
            number: 4,
            location: '2.9 迈，4.7 公里，右侧',
            note: 'LaSalle Bridge',
            team: [
              { name: '燕松', assistant: 'Helen' },
            ],
          },
          {
            number: 5,
            location: '5.5 迈，8.9 公里，左侧',
            note: 'Lincoln Park Conservatory 门口',
            team: [
              { name: '阮白', assistant: 'Jandy' },
            ],
          },
          {
            number: 6,
            location: '10 迈，16.1 公里，左侧',
            team: [
              { name: '章运', assistant: '姚晓焱（Emma）' },
            ],
          },
          {
            number: 7,
            location: '12.8 迈，20.6 公里，Direct Facing 面对跑者',
            note: 'Wells Bridge',
            team: [
              { name: '燕松', assistant: 'Helen' },
              { name: '涛' },
            ],
          },
          {
            number: 8,
            location: '21.5 迈，34.6 公里',
            note: '中国城（Wentworth Ave）',
            team: [
              { name: '风城网事 - 你很美丽 - 右侧', assistant: '郭萍' },
              { name: '燕松 左侧', assistant: 'Helen' },
              { name: '芝城帽姐 - 你很美丽 - 左侧', assistant: 'Cade' },
            ],
          },
          {
            number: 9,
            location: '22.3 迈，35.8 公里，两侧',
            note: '17 水站（Michigan Ave & 26th St）\n为义工照相为主',
            team: [
              { name: '沈中' },
              { name: '伍瑞珊' },
            ],
          },
          {
            number: 10,
            location: '26.1 迈，42.0 公里，右侧',
            note: 'Finish Line，在VIP的看台上',
            team: [
              { name: '燕松', assistant: 'Helen' },
            ],
          },
          {
            number: 11,
            location: '27 迈，赛后派对/跑者团聚点',
            team: [
              { name: 'Sherri' },
              { name: '言歌' },
            ],
            photoSrc: '/api/marathon-welcome/photo-spot-photo/spot-6',
            photoAlt: 'Butler Field 机位实景，赛后派对附近',
          },
        ],
      },
      photography2027Page: {
        docTitle: '拍摄机位推荐 · 驰跑团',
        pageTitle: '📸 摄影师机位分布｜摄影师及助手 review 版',
        showPhotographyHero: true,
        storySections: [
          {
            heading: null,
            paragraphs: [
              '自2015年以来，芝加哥跑团每年都会组织芝加哥马拉松摄影队，沿着赛道为跑者捕捉那些稍纵即逝、却值得一生珍藏的瞬间。',
              '一张张照片，记录的不只是一场马拉松，更是跑者与这座城市共同留下的故事。',
            ],
          },
          {
            heading: '📸 今年，我们又向前迈了一步',
            paragraphs: [
              '在去年的**人脸识别**基础上，今年我们进一步加入了**人脸识别 + Bib 号码识别**，帮助跑者更加方便、准确地找到属于自己的比赛照片。',
            ],
          },
        ],
        photoSpotHeading: '📍 比赛日摄影师在哪里？',
        downloads: {
          heading: '📥 下载跑者版机位表',
          intro:
            '把所有机位、距离、跑者哪一侧、地点和摄影师整理成一份简明的跑者版，附旗帜照片和机位地图。下载到手机或打印出来，比赛时心里有数，经过机位时别忘了挥手微笑！',
          files: [
            {
              label: '英里版（Miles）下载',
              href: '/backup-files/photography-2026-10-12/2026-photo-spots-miles.pdf',
              fileName: '2026芝马_驰跑团摄影机位_英里版.pdf',
            },
            {
              label: '公里版（km）下载',
              href: '/backup-files/photography-2026-10-12/2026-photo-spots-km.pdf',
              fileName: '2026芝马_驰跑团摄影机位_公里版.pdf',
            },
          ],
          note: 'PDF 文件，手机和电脑都可以直接打开或打印。两个版本内容相同，只是距离单位不同，选择你习惯的即可。',
        },
        showPhotographers: true,
        photographersSectionTitle: '2027 芝加哥马拉松 · 镜头下的故事',
        photographers: [
          { name: '风城网事', photoKey: 'kenny-qin' },
          {
            name: '章运',
            photoKey: 'yun-oldshue',
            websiteUrl: 'https://yunoldshue-photos.pages.dev/',
          },
          { name: '林燕松', photoKey: 'yansong-lin' },
          { name: 'Tammy(芝城帽姐)', photoKey: 'tammy-yang', instagramUrl: 'https://www.instagram.com/chi_hatlady_photography/' },
          { name: 'Linda（赵凌清）and Bob（陈子英）', photoKey: 'linda-bob' },
          { name: '阮白', photoKey: 'bai-ruan' },
          { name: '言歌', photoKey: 'yange' },
          { name: '涛', photoKey: 'tao' },
          { name: 'Sherri(梁向绍）', photoKey: 'sherri' },
          { name: '伍瑞珊', photoKey: 'ruishan-wu' },
        ],
        photosAvailability: {
          heading: '🖼️ 什么时候可以看到照片？',
          body: '最终照片将于**比赛后的周三晚上**之前上线，我们会尽最大努力让大家更快看到！照片上线后，我们会在**小红书（搜索「芝加哥驰跑团」）**和 **2026 芝加哥马拉松微信群**第一时间通知大家，敬请期待！',
          linkLabel: '📸 查看比赛照片 →',
        },
        pageIntro:
          '我们的团队摄影师会在以下区域为大家拍照，里程数仅供参考。芝加哥马拉松约有 5.5 万名跑者，大家往往一跑而过，要在人群中认出某一位跑者真的不容易。我们会尽最大努力捕捉到你，但无法保证拍到每一位。如果你已经有驰跑团队服，比赛当天不妨穿上，摄影师会更容易认出你。路过时记得挥手、对镜头微笑！（"左侧""右侧"是指跑者的左侧或右侧。）',
        flagGuide: {
          heading: '🚩 看到红旗，就是我们的摄影师！',
          intro:
            '比赛当天，驰跑团摄影师会带着醒目的红色驰跑团旗帜。在赛道上看到这面红旗，说明我们的摄影师就在前方——准备好挥手、对镜头微笑吧！',
          items: [
            {
              src: 'https://photos.smugmug.com/Website/Photographer/i-MjTw6rB/0/Kvqqb7VCWQJ5ZMh5g4PDCK5BQbwsZFPVKjbSN6XDV/XL/161-XL.jpg',
              alt: '摄影师背着红色驰跑团背包旗，蹲在赛道边拍照',
              title: '背包旗（大多数机位）',
            },
            {
              src: 'https://photos.smugmug.com/Website/Photographer/i-8Dzwg8C/0/KDzkSC5xQLmT5krFv4bfZwrNXDN6w7s33B7xFWsKr/O/flag%203.jpg',
              alt: '红色驰跑团大旗，印有「驰」字、CHI Running Club 字样和芝加哥天际线图案',
              title: '大旗（部分机位）',
            },
          ],
        },
        zoomMapSrc: '/chicago-marathon/photography-spots-map-zoom.jpg',
        zoomMapAlt: '林肯公园至南区赛道局部放大地图，标注了1到11号摄影机位',
        zoomMapCaption: '机位局部放大图（点击查看大图）',
        spotsSectionTitle: '拍摄点与摄影师',
        mapsSectionTitle: '地图',
        assistantLabel: '助手：',
        assistantTbd: '待定',
        spots: [
          {
            number: 1,
            location: '0.5 迈，0.8 公里，左赛道，左侧',
            note: 'Columbus Bridge（William P. Fahey Bridge）\nWave 1 A-E 7:30；Wave 2 F-H 8:00',
            team: [
              { name: '风城网事', assistant: '郭萍' },
            ],
          },
          {
            number: 2,
            location: '1.4 迈，2.3 公里，右侧',
            note: 'Dearborn Bridge',
            team: [
              { name: 'Bob', assistant: '新哲' },
              { name: '涛' },
            ],
          },
          {
            number: 3,
            location: '1.6 迈，2.6 公里，左侧',
            note: 'Dearborn & Couch',
            team: [
              { name: 'Linda', assistant: 'Sharon' },
            ],
          },
          {
            number: 4,
            location: '2.9 迈，4.7 公里，右侧',
            note: 'LaSalle Bridge',
            team: [
              { name: '燕松', assistant: 'Helen' },
            ],
          },
          {
            number: 5,
            location: '5.5 迈，8.9 公里，左侧',
            note: 'Lincoln Park Conservatory 门口',
            team: [
              { name: '阮白', assistant: 'Jandy' },
            ],
          },
          {
            number: 6,
            location: '10 迈，16.1 公里，左侧',
            team: [
              { name: '章运', assistant: '姚晓焱（Emma）' },
            ],
          },
          {
            number: 7,
            location: '12.8 迈，20.6 公里，Direct Facing 面对跑者',
            note: 'Wells Bridge',
            team: [
              { name: '燕松', assistant: 'Helen' },
              { name: '涛' },
            ],
          },
          {
            number: 8,
            location: '21.5 迈，34.6 公里',
            note: '中国城（Wentworth Ave）',
            team: [
              { name: '风城网事 - 你很美丽 - 右侧', assistant: '郭萍' },
              { name: '燕松 左侧', assistant: 'Helen' },
              { name: '芝城帽姐 - 你很美丽 - 左侧', assistant: 'Cade' },
            ],
          },
          {
            number: 9,
            location: '22.3 迈，35.8 公里，两侧',
            note: '17 水站（Michigan Ave & 26th St）\n为义工照相为主',
            team: [
              { name: '沈中' },
              { name: '伍瑞珊' },
            ],
          },
          {
            number: 10,
            location: '26.1 迈，42.0 公里，右侧',
            note: 'Finish Line，在VIP的看台上',
            team: [
              { name: '燕松', assistant: 'Helen' },
            ],
          },
          {
            number: 11,
            location: '27 迈，赛后派对/跑者团聚点',
            team: [
              { name: 'Sherri' },
              { name: '言歌' },
            ],
            photoSrc: '/api/marathon-welcome/photo-spot-photo/spot-6',
            photoAlt: 'Butler Field 机位实景，赛后派对附近',
          },
        ],
      },
      photographerTmpPage: {
        docTitle: '芝马照片 · 驰跑团',
        pageTitle: '恭喜您顺利完成 2026年芝加哥马拉松!',
        storySections: [
          {
            heading: null,
            paragraphs: [
              '驰跑团的志愿摄影师很高兴与来自世界各地的跑者分享这些珍贵瞬间。所有照片均可免费下载，留作纪念或与亲朋好友分享。',
            ],
          },
          {
            heading: '照片使用说明',
            bullets: [
              '**个人使用：** 欢迎下载、保存、打印照片，也欢迎分享到微信朋友圈、小红书、Instagram、Facebook 等社交平台。',
              '**请注明出处：** 图片来源：芝加哥驰跑团摄影队',
              '**禁止商业用途：** 如需将照片用于商业用途，请事先获得驰跑团的书面许可。',
            ],
          },
          {
            heading: null,
            paragraphs: [
              '希望这些照片能为您留住芝加哥马拉松的美好回忆！感谢每一位跑者、摄影师和志愿者，让我们共同记录这段难忘的旅程。',
            ],
          },
        ],
        showPhotographers: true,
        photographers: [
          {
            name: '风城网事',
            photoKey: 'kenny-qin',
            videoUrl: 'https://www.youtube.com/watch?v=jzBSKu0ifK8&t=2s',
            videoLabel: '镜头里的芝马2026',
          },
          {
            name: '章运',
            photoKey: 'yun-oldshue',
            websiteUrl: 'https://yunoldshue-photos.pages.dev/',
          },
          { name: '林燕松', photoKey: 'yansong-lin' },
          { name: 'Tammy(芝城帽姐)', photoKey: 'tammy-yang', instagramUrl: 'https://www.instagram.com/chi_hatlady_photography/' },
          { name: 'Linda（赵凌清）and Bob（陈子英）', photoKey: 'linda-bob' },
          { name: '阮白', photoKey: 'bai-ruan' },
          {
            name: '毅梅',
            photoKey: 'yimei',
            websiteUrl: 'https://yimeisunphoto.com/#/',
          },
          { name: '言歌', photoKey: 'yange' },
          { name: '李涛', photoKey: 'tao' },
          { name: 'Sherri(梁向绍）', photoKey: 'sherri' },
          { name: '伍瑞珊', photoKey: 'ruishan-wu' },
          { name: '颜建华', photoKey: 'yan-jianhua' },
          { name: '沈中', photoKey: 'shen-zhong' },
          { name: '韩放', photoKey: 'han-fang' },
        ],
        photosButtonLabel: '查看照片：人脸识别 · Bib 号码识别 · 即刻下载 →',
        photosButtonSubLabel: '比赛、加碳会、义工照片',
        photosButtonUrl: 'https://chirunners.photohawk.com/galleries/2026chicagomarathon',
        downloadHelp: {
          heading: '请观看以下视频，了解如何下载高清原图。',
          body: '如果您下载的照片文件大小都在 1 MB 以下，说明您可能没有使用正确的下载方式，请参考视频中的操作步骤重新下载。',
          video: { type: 'hls', src: 'https://videos.smugmug.com/photos/i-4J6SBCZ/0/MRFmdGKLrqhsMCTfqGDxZsMZk4r2rDLzBb4pnstbW/SMIL/4J6SBCZ.smil/master.m3u8' },
        },
      },
      photosPage: {
        pageTitle: '📸 2026 芝加哥马拉松比赛照片',
        paragraphs: [
          '**比赛照片尚未上线。**',
          '最终照片将于**比赛后的周三晚上**之前上线，我们会尽最大努力让大家更快看到。',
          '照片上线后，我们会在**小红书（搜索「芝加哥驰跑团」）**和 **2026 芝加哥马拉松微信群**第一时间通知大家，敬请期待！',
        ],
      },
      carbLoadingPage: {
        heroTitleLines: ['芝加哥马拉松加碳会'],
        heroVideoTitle: '加碳会精彩回顾视频',
        heroPhotoKeys: [
          'carb-loading-1',
          'carb-loading-2',
          'carb-loading-3',
          'carb-loading-4',
          'carb-loading-5',
          'carb-loading-6',
        ],
        benefitsSectionTitle: '赛前相聚 · 能量集结',
        benefits: [
          '全球华人跑者相聚，交流分享，结交友谊',
          '和官方 Pacer 面对面',
          '与摄影师团队见面，现场认准驰跑团红色大旗，比赛日一眼就能找到镜头',
          '多轮幸运抽奖，惊喜好礼等你来拿',
          '高碳水美食自助餐，赛前补给，提升耐力',
          '挑战前欢聚一堂，摄影留念，记录瞬间',
        ],
        pacersSectionTitle: '2026官方配速员见面会',
        pacersIntro: '已有6位芝加哥马拉松官方配速员确认出席加碳会——比赛前，和他们面对面交流吧！',
        pacers: [
          { name: '丹睿', photoKey: 'danrui' },
          { name: '王天', photoKey: 'tian-wang' },
          { name: '李浩', photoKey: 'li-hao' },
          { name: '张震', photoKey: 'zhang-zhen' },
          { name: 'Eric Zhang', photoKey: 'eric-zhang' },
          { name: 'Marc Orantes', photoKey: 'marc-orantes' },
        ],
        eventSectionTitle: '活动信息',
        eventInfoRows: [
          {
            icon: 'calendar',
            label: '时间',
            value: '2026 年 10 月 9 日（周五）晚上 6:00',
          },
          {
            icon: 'mapPin',
            label: '地点',
            value: 'Hyatt Place Chicago O’Hare Airport（机场附近）',
          },
          {
            icon: 'mapPin',
            label: '地址',
            value: '6810 Mannheim Rd, Rosemont, IL 60018',
          },
          { icon: 'banknote', label: '费用', value: '$30 / 人' },
          { icon: 'parking', label: '停车', value: '免费停车' },
          { icon: 'calendar', label: '报名截止', value: '2026 年 10 月 3 日' },
        ],
        menuSectionTitle: '菜单',
        menuImageAlt: '加碳会菜单',
        menuCateredByLabel: '本次晚餐食物由',
        menuRestaurantName: '北国饭店（Potsticker House）',
        menuCateredBySuffix: '提供',
        menuRestaurantUrl: 'https://edspotstickerhouse.com/',
        hotelPromoMain: '芝马酒店超值价 $159起',
        hotelPromoCta: '查看详情与预订',
        ctaRegister: '立即报名（加碳会）',
        registerUrl:
          'https://www.zeffy.com/en-US/ticketing/2026-chicago-marathon-carb-loading-dinner-and-race-day-bus-transportation',
        sponsorsSectionTitle: '鸣谢赞助商',
        sponsors: [
          {
            name: '莱纳财富',
            url: 'https://lerner.hightoweradvisors.com/',
            logoSrc: '/marathon-welcome/sponsors/lerner-group.png',
          },
          { name: '陈德巧' },
          { name: '轻功' },
        ],
        wechatGroupTitle: '🍝 加入加碳会，和跑友们一起吃、一起聊、一起期待芝马！',
        wechatGroupBody: '扫码加入加碳会微信群，与跑友交流，了解活动安排及最新消息。',
        wechatGroupQrAlt: '2026芝加哥马拉松加碳会微信群二维码',
        wechatGroupQrSrc: '/api/marathon-welcome/qr/carb-loading-dinner',
      },
      volunteerPage: {
        heroTitleLines: ['芝加哥马拉松义工团队'],
        heroSubtitle: '芝加哥驰跑团主办',
        introSectionTitle: '关于我们的义工服务',
        introBody:
          '一场马拉松，不只有跑者。\n\n自2015年起，驰跑团每年都会组织志愿者参与芝加哥马拉松相关服务。从 Expo 物资发放，到比赛日的水站，我们用自己的时间和热情，为来自世界各地的跑者加油、送水、提供帮助。\n\n无论您是芝加哥本地的朋友，还是专程从外地来到芝加哥观看马拉松的朋友，我们都欢迎您加入志愿者团队。尤其对于外地来的朋友，和本地跑友一起做义工，不仅可以认识新朋友，还能从当地人的视角了解芝加哥的文化、城市故事和许多有趣的事情，体验一个不一样的芝加哥。\n\n只要年满14岁，无论您是第一次参加马拉松志愿服务，还是曾经多年服务过的老朋友，都欢迎加入我们。\n\n比赛当天，当您站在17号水站，为跑者递上一杯水、送上一声加油时，您也成为了这场马拉松的一部分。\n\n2026年，我们期待120位志愿者加入我们，用一杯水、一声加油、一份热情，为奔跑中的每一个人加油！',
        eventSectionTitle: '2026 义工场次',
        shifts: [
          {
            title: 'Expo 物资发放',
            rows: [
              { icon: 'calendar', label: '时间', value: '10月10日（周六）上午 7:15 - 12:00' },
              { icon: 'mapPin', label: '地点', value: 'McCormick Place Expo 展会中心' },
            ],
          },
          {
            title: '17号水站',
            rows: [
              {
                icon: 'calendar',
                label: '时间',
                value: '10月11日（周日，比赛日）上午 6:30 - 下午 3:30',
              },
              { icon: 'mapPin', label: '地点', value: '17号水站（具体赛道位置待定）' },
            ],
          },
        ],
        signupDeadline: '义工报名截止日期：2026年10月2日。',
        wechatGroupTitle: '加入我们，成为志愿者团队的一员 ❤️',
        wechatGroupBody: '扫码加入义工微信群，和大家一起交流、认识新朋友，及时了解义工安排、活动信息和最新通知。',
        wechatGroupQrAlt: '2026芝加哥马拉松义工微信群二维码',
        wechatGroupQrSrc: '/api/marathon-welcome/qr/volunteer',
      },
      photographyPage: {
        heroTitleLines: ['芝加哥马拉松摄影队'],
        heroSubtitle: '用镜头记录那些跑者一生难忘的瞬间',
        sections: [
          {
            heading: null,
            paragraphs: [
              '自2015年以来，芝加哥跑团每年都会组织芝加哥马拉松摄影队，沿着赛道为跑者捕捉那些稍纵即逝、却值得一生珍藏的瞬间——**Chicago Theatre 竖立的经典霓虹招牌、中国城那句"您最美丽"、和朋友并肩奔跑时的笑容，以及赛道上一个个坚持、欢笑、相遇的瞬间。**',
              '一张张照片，记录的不只是一场马拉松，更是跑者与这座城市共同留下的故事。',
              '我们诚挚邀请来自**芝加哥本地以及外地的摄影师**加入我们。无论您是本地摄影师、喜欢摄影的芝加哥跑团成员，还是专程来到芝加哥观看和感受马拉松的摄影爱好者，我们都欢迎您成为摄影队的一员。',
            ],
          },
          {
            heading: '📸 今年，我们又向前迈了一步',
            paragraphs: [
              '在去年的**人脸识别**基础上，今年我们进一步加入了**人脸识别 + Bib 号码识别**，帮助跑者更加方便、准确地找到属于自己的比赛照片。',
              '同时，我们还会邀请熟悉芝加哥马拉松、拥有丰富赛道拍摄经验的摄影师，与大家分享**在哪里拍、什么时候拍，以及如何拍出精彩的马拉松照片**。',
              '我们希望每一位加入摄影队的摄影师，都能找到属于自己的拍摄角度，用自己的方式讲述芝加哥马拉松的故事。',
            ],
          },
          {
            heading: '🌟 摄影师可以获得什么？',
            paragraphs: [
              '加入芝加哥马拉松摄影队后，我们会在网站上为摄影师提供展示空间，包括您的**摄影作品、个人网站以及社交媒体链接**，帮助更多跑者认识您和您的作品。',
              '您可以**参加芝加哥马拉松加碳会**，提前和跑者面对面交流、熟悉彼此，比赛日拍摄起来也更有默契。',
              '您的照片也将成为芝加哥马拉松摄影档案的一部分。我们希望把每一年的马拉松记忆保存下来，让这些精彩瞬间在多年以后依然可以被找回、被分享。',
              '**照片版权归摄影师本人所有。**',
              '您可以在照片上添加自己的水印，也可以将自己的作品用于个人摄影作品集、个人网站和社交媒体展示。',
              '驰跑团会获得使用摄影师照片进行**非商业性跑团活动和宣传**的许可，例如用于网站、微信公众号、社交媒体以及与赛事相关的活动回顾和宣传。',
            ],
          },
          {
            heading: '❤️ 我们一起，为跑者留下美好回忆',
            paragraphs: [
              '**跑者免费获得照片，摄影师也不收取费用。**',
              '这是一个由跑者、摄影师和芝加哥跑团共同参与的社区项目。我们希望用大家对**跑步、摄影以及芝加哥马拉松的热爱**，为跑者留下珍贵的比赛记忆。',
              '我们也会鼓励跑者通过**关注摄影师的社交媒体、访问摄影师的网站，以及在分享照片时注明摄影师姓名**来表达感谢和支持。',
              '如果有人希望将照片用于**商业用途**，则需要直接联系照片的摄影师。由于照片版权属于摄影师本人，是否授权商业使用以及相关费用，由摄影师自行决定。',
            ],
          },
          {
            heading: '🏃‍♀️ 📸 成为故事的一部分',
            paragraphs: [
              '最重要的是，我们希望您加入的不只是一个摄影团队，而是成为**芝加哥跑步社区的一员**。',
              '也许您会记录一个跑者在赛道上的灿烂笑容，也许会捕捉朋友并肩奔跑的那一刻，也许会拍下芝加哥城市与马拉松交织在一起的独特画面。',
              '多年以后，当跑者再次看到这些照片，他们看到的不只是一场比赛，而是**那一年、那一天、那个城市，以及一起奔跑的人。**',
              '**带上您的相机，找到属于您的拍摄位置，捕捉精彩瞬间，成为这个故事的一部分。**',
              '📸 **加入芝加哥马拉松摄影队，让我们一起把赛道上的美好瞬间，留给未来。**',
            ],
          },
        ],
        photographersSectionTitle: '2026 芝加哥马拉松 · 镜头下的故事',
        photographersSectionSubtitle: 'Stories Through Our Lens',
        photographerWebsiteLabel: '个人网站',
        photographers: [
          { name: '风城网事', photoKey: 'kenny-qin' },
          {
            name: '章运（运姐）',
            photoKey: 'yun-oldshue',
            websiteUrl: 'https://yunoldshue-photos.pages.dev/',
          },
          { name: '林燕松', photoKey: 'yansong-lin' },
          { name: 'Tammy(芝城帽姐)', photoKey: 'tammy-yang', instagramUrl: 'https://www.instagram.com/chi_hatlady_photography/' },
          { name: 'Linda and Bob', photoKey: 'linda-bob' },
          { name: '阮白', photoKey: 'bai-ruan' },
          { name: '言歌', photoKey: 'yange' },
          { name: '涛', photoKey: 'tao' },
          { name: 'Sherri(梁向绍）', photoKey: 'sherri' },
          { name: '伍瑞珊', photoKey: 'ruishan-wu' },
        ],
        wechatGroupTitle: '📸 带上您的相机，加入我们！',
        wechatGroupBody: '扫码加入摄影队微信群，和摄影师伙伴们一起交流、分享，了解拍摄安排、照片上传及相关信息。',
        wechatGroupQrAlt: '2026芝加哥马拉松摄影队微信群二维码',
        wechatGroupQrSrc: '/api/marathon-welcome/qr/photography',
      },
      teams2025Page: {
        heroTitleLines: ['2025年芝加哥马拉松', '参赛跑团'],
        heroSubtitle: '来自世界各地的华人跑团，一起奔向起点线',
        introParagraphs: [
          '🏃‍♂️🏃‍♀️ 驰跑团（ChiRunners ｜ CHI Running Club）诚挚欢迎全世界的华人跑团参加芝加哥马拉松！跑团在跑步社区中起着非常重要的作用——无论新手还是资深跑者，都能在跑团里找到陪伴、鼓励和成长。',
          '通过这个页面，我们希望把全世界的华人跑团/跑者联系在一起：当大家旅行的时候，可以在这里找到当地跑团，参加群跑，了解当地的风土人情🌍。',
        ],
        groupRunWelcome: '欢迎参加群跑',
        contactLabel: '联系人',
        emailLabel: 'Email',
        wechatLabel: 'WeChat',
        contactViaLabel: '通过',
        teams: {
          chirunners: {
            name: '芝加哥 驰跑团（ChiRunners ｜ CHI Running Club）',
            contactName: 'Sherri Liang-Zhou',
            locationLines: ['Lincolnshire, IL — 每周六日 6:45AM', 'Busse woods, IL — 每周六日 7:30AM'],
          },
          ninetyOneCamp: {
            name: '多伦多 91Camp（91 Running Camp）',
            contactName: '91 Camp Admin',
            locationLines: ['25 Lanark Rd, Markham, ON L3R 9S1 — 每周日 7am'],
          },
          tokyoRuntime: {
            name: '东京 東跑联（Runtime & TOKYO）',
            contactName: '麦扣王 (王冬宇)',
            locationLines: ['东京皇居，代代木公园，荒川等等 — 周末不定期聚跑'],
          },
          mistyMountain: {
            name: '纽约 岚山（Misty Mountain Runners）',
            contactName: '龙昌',
            linkText: '岚山各分部群跑信息',
          },
          zephyrRun: {
            name: '新加坡 椰风（Singapore Zephyr Run）',
            linkText: '椰风网站',
          },
          dash: {
            name: '达拉斯（Dash）',
            contactName: 'Wendy You',
            locationLines: [
              'Allen, TX — 每周六日 7:00AM',
              'Plano, TX — 每周六 7:00AM',
              'Dallas, TX — 每周日 7:00AM',
            ],
          },
          joyRunners: {
            name: '悉尼悦跑团（Joy Runners）',
            contactName: 'Shiliang Zhao/ Lujia Zhao',
            locationLines: ['Newington Marketplace — 周日 6:00AM', 'Parramatta Parkrun — 周六 7:45AM'],
          },
          red: {
            name: '亚特兰大 红军（RED）',
          },
          windRunner: {
            name: '芝加哥 追风（WindRunner）',
            linkText: '追风网站',
          },
          mrc: {
            name: '墨尔本MRC（Mad Rabbit Crew）',
            linkText: 'MRC Strava',
          },
          laPower: {
            name: '温哥华 乐跑俱乐部（LaPower）',
            contactName: 'Irene',
          },
          loveToRun: {
            name: '新泽西 爱跑(Love to Run)',
          },
          bergenRunners: {
            name: '新泽西 百骏（Bergen Runners）',
            contactName: 'Renny Shih/Amy Ko-Tang',
          },
          su: {
            name: '西雅图 速（SU）',
            locationLines: ['Whole Food Market, Redmond, WA 98052 — 每周六日 8:00AM'],
            linkText: '小红书@Seattle United Runners',
          },
          longRunningClub: {
            name: '休斯顿 龙帮（Long Running Club）',
            locationLines: ['Katy, TX — 每周日六 6:00AM', 'Sugarland, TX — 每周六 8:00AM'],
            linkText: 'facebook@Long Running Club',
          },
        },
      },
      // 与 teams2025Page 完全独立：2025 页面是历史存档，发布后不应再改动，因此 2026 年
      // （以及未来每一年）都在这里单独维护自己的内容，而不是从上一年的内容派生。
      teams2026Page: {
        heroTitleLines: ['2026年芝加哥马拉松', '参赛跑团'],
        heroSubtitle: '来自世界各地的华人跑团，一起奔向起点线',
        introParagraphs: [
          '🏃‍♂️🏃‍♀️ 驰跑团（ChiRunners ｜ CHI Running Club）诚挚欢迎全世界的华人跑团参加芝加哥马拉松！跑团在跑步社区中起着非常重要的作用——无论新手还是资深跑者，都能在跑团里找到陪伴、鼓励和成长。',
          '通过这个页面，我们希望把全世界的华人跑团/跑者联系在一起：当大家旅行的时候，可以在这里找到当地跑团，参加群跑，了解当地的风土人情🌍。',
        ],
        updateCallout:
          '📣 每个跑团卡片上方是该跑团 2026 年芝加哥马拉松跑者的合影或照片拼贴，下方是跑团介绍视频。',
        viewPreviousYearLabel: '查看2025参赛团队 →',
        legacyPhotoNote: '🎬 该跑团照片为2025版本。',
        legacyVideoNote: '🎬 该跑团照片为2026版本，跑团介绍视频为2025年版本。',
        legacyPhotoCurrentVideoNote: '🎬 该跑团照片为2025版本，跑团介绍视频为2026年版本。',
        legacyBothNote: '🎬 该跑团照片为2025版本，跑团介绍视频为2025年版本。',
        currentBothNote: '🎬 该跑团照片为2026版本，跑团介绍视频为2026年版本。',
        groupRunWelcome: '欢迎参加群跑',
        contactLabel: '联系人',
        emailLabel: 'Email',
        wechatLabel: 'WeChat',
        contactViaLabel: '通过',
        mapLinkLabel: '导航',
        teams: {
          chirunners: {
            name: '芝加哥 驰跑团（ChiRunners ｜ CHI Running Club）',
            locationLines: [
              {
                text: '北郊主场 · Mettawa, IL — 每周六日',
                mapUrl: 'https://www.google.com/maps?q=42.2191207,-87.9255718',
              },
              {
                text: '巴西小分队 · Elk Grove Village, IL — 每周六日',
                mapUrl: 'https://maps.app.goo.gl/qvDs6orBRBSvDthG7',
              },
              {
                text: '一起树林跑步吧小分队 · Morton Grove, IL — 每周六日',
                mapUrl: 'https://maps.app.goo.gl/9fM9FMiFwMdqzae4A',
              },
            ],
            linkTexts: ['驰跑团 小红书（ID：Chirunners）', '驰跑团 微信公众号', 'Instagram @chi_runners'],
          },
          bostonBen: {
            name: '波士顿 犇（BEN）',
          },
          stLouis: {
            name: '圣路易斯 圣路易斯华人跑步俱乐部（St. Louis Chinese Running Club）',
          },
          dart: {
            name: '维吉尼亚 北维乐跑（DART）',
            locationLines: [
              'W&OD 群跑 — 周六早 7:00AM',
              '起点1：Vienna Train Station，231 Dominion Rd NE, Vienna, VA 22180',
              '起点2：YMCA Reston 停车场，12196 Sunset Hills Rd, Reston, VA 20190',
            ],
          },
          marc: {
            name: '马里兰 蒙郡跑吧（MARC）',
            locationLines: [
              '周二、周四 5:30PM–7:30PM — Wootton High School, Rockville, MD',
              '周六 7:00AM–10:00AM — C&O Canal Lock 21, Potomac, MD',
            ],
            linkTexts: ['MARC Facebook', 'MARC 微信公众号'],
          },
          nextLevel: {
            name: '密西根 密西根飞越跑团（Michigan AA Next Level Running Club）',
          },
          zhizuChangpao: {
            name: '马里兰 知足常跑（PAL）',
            locationLines: [
              '周六早上 7:00 — Columbia Swim Center，10401 Cross Fox Ln, Columbia, MD 21044',
              '周日早上任何时间开始，9:00 集合 — Whole Foods 旁边喷泉，10269 Little Patuxent Pkwy, Columbia, MD 21044',
            ],
          },
          ninetyOneCamp: {
            name: '多伦多 91Camp（91 Running Camp）',
            contactName: '91 Camp Admin',
            locationLines: ['25 Lanark Rd, Markham, ON L3R 9S1 — 每周日 7am'],
          },
          tokyoRuntime: {
            name: '东京 東跑联（Runtime & TOKYO）',
            contactName: '麦扣王 (王冬宇)',
            locationLines: ['东京皇居，代代木公园，荒川等等 — 周末不定期聚跑'],
          },
          mistyMountain: {
            name: '纽约 岚山（Misty Mountain Runners）',
            contactName: '龙昌',
            linkText: '岚山各分部群跑信息',
          },
          zephyrRun: {
            name: '新加坡 椰风（Singapore Zephyr Run）',
            linkText: '椰风网站',
          },
          dash: {
            name: '达拉斯（Dash）',
            contactName: 'Wendy You',
            locationLines: [
              'Allen, TX — 每周六日 7:00AM',
              'Plano, TX — 每周六 7:00AM',
              'Dallas, TX — 每周日 7:00AM',
            ],
          },
          joyRunners: {
            name: '悉尼悦跑团（Joy Runners）',
            contactName: 'Shiliang Zhao/ Lujia Zhao',
            locationLines: ['Newington Marketplace — 周日 6:00AM', 'Parramatta Parkrun — 周六 7:45AM'],
          },
          red: {
            name: '亚特兰大 红军（RED）',
          },
          windRunner: {
            name: '芝加哥 追风（WindRunner）',
            linkText: '追风网站',
          },
          mrc: {
            name: '墨尔本MRC（Mad Rabbit Crew）',
            linkText: 'MRC Strava',
          },
          laPower: {
            name: '温哥华 乐跑俱乐部（LaPower）',
            contactName: 'Irene',
          },
          loveToRun: {
            name: '新泽西 爱跑(Love to Run)',
          },
          bergenRunners: {
            name: '新泽西 百骏（Bergen Runners）',
            contactName: 'Renny Shih/Amy Ko-Tang',
          },
          su: {
            name: '西雅图 速（SU）',
            locationLines: ['Whole Food Market, Redmond, WA 98052 — 每周六日 8:00AM'],
            linkText: '小红书@Seattle United Runners',
          },
          longRunningClub: {
            name: '休斯顿 龙帮（Long Running Club）',
            locationLines: ['Katy, TX — 每周日六 6:00AM', 'Sugarland, TX — 每周六 8:00AM'],
            linkText: 'facebook@Long Running Club',
          },
        },
      },
      sharingSessionsPage: {
        heroTitleLines: ['2026芝马跑者分享会'],
        heroSubtitle: '芝加哥驰跑团主办',
        introSectionTitle: '关于分享会',
        introBody:
          '来自世界各地的跑者，即将相聚芝加哥！\n\n为了欢迎各地跑友，芝加哥驰跑团特别推出「2026芝马跑者分享会」系列，通过 Zoom 与全球跑者云端相聚，分享实用信息和参赛经验，一起轻松备战芝加哥马拉松！',
        zoomSectionTitle: '💻 Zoom Meeting',
        zoomJoinUrl: 'https://zoom.us/j/92856318737?pwd=dNYbuJe96otsECbNkMGaCpaU0s3N1t.1',
        zoomJoinLabel: '加入 Zoom 会议',
        zoomInfoRows: [
          { icon: 'video', label: 'Meeting ID', value: '928 5631 8737' },
          { icon: 'key', label: 'Passcode', value: 'chirunners' },
        ],
        scheduleSectionTitle: '⏰ Zoom 时间',
        scheduleRows: [
          { icon: 'clock', label: '美国中部时间', value: '周六晚 8:00' },
          { icon: 'clock', label: '北京时间', value: '周日上午 9:00' },
          { icon: 'clock', label: '每场时长', value: '约1小时' },
        ],
        sessionsSectionTitle: '📅 分享会日程',
        sessionsNote: '以下时间均为美国中部时间',
        youtubeLabel: '观看回放',
        slidesLabel: '查看 PPT',
        sessions: [
          {
            date: '9/19（周六）晚 8:00',
            title: '《2026芝马初体验：外地跑者安全出行与玩乐指南》',
            speakers: [
              {
                name: '海听',
                photoKey: 'haiting',
                bio: '定居芝加哥11年，跑步7年，从南到北辗转居住，先后住过芝大海德公园、市中心South Loop，再到北郊，对芝加哥主要片区的治安状况和出行方式相当熟悉；一人多次沿密歇根湖跑全马，熟悉市中心的跑步路线和沿途地标，也清楚哪些区域、哪些时段更适合独自出行；平时也喜欢开车在周边探索。本次讲座，她将从外地跑者的实际需求出发，结合自己的安全出行经验，分享芝马期间的出行、安全、城市探索以及吃喝玩乐经验。',
                slidesUrl: '/documents/2026芝加哥马拉松_外地跑者指南.pdf',
              },
            ],
            youtubeUrl: 'https://www.youtube.com/watch?v=zrTnT2Ci09o',
          },
          {
            date: '9/26（周六）晚 8:00',
            title: '《Expo、赛道解析 & 跟兔子跑到目标》',
            speakers: [
              {
                name: '丹睿',
                photoKey: 'danrui',
                bio: '资深马拉松跑者，已成功完成全球七大马拉松赛事，而且连续十年波士顿马拉松。她拥有多年的比赛经验，多次在芝马做官兔，对芝马赛道有着深入的了解。在此次分享中，她结合自己的实战经验，为跑者带来实用的赛道攻略与心理准备技巧，帮助大家在芝马赛场上发挥出最佳状态。',
                slidesUrl: '/documents/chicago-marathon-expo-course.pdf',
              },
              {
                name: '王天',
                photoKey: 'tian-wang',
                bio: '资深马拉松跑者。已完成一百多场全程马拉松比赛，其中连续十年波士顿马拉松。在20多场全马比赛中担任官方pacer并完成任务，包括过去两年的芝马pacer。\n此次分享如何选择并跟随pacer，顺利完赛芝马达成目标。',
                slidesUrl: '/documents/chicago-marathon-pacer-guider.pdf',
              },
            ],
            youtubeUrl: 'https://youtu.be/4t3NGCWY4e8',
          },
          {
            date: '10/3（周六）晚 8:00',
            title: '《芝马跑者上镜指南：如何在赛道上留下好照片》',
            speakers: [
              {
                name: '章运',
                photoKey: 'yun-oldshue',
                bio: '多年来一直以志愿摄影师的身份记录社区活动，包括路跑比赛、铁人三项、篮球赛、家庭庆典、朋友聚会和音乐会。近四年，她作为 Purple Photos Group 的成员成为专业摄影师，专注活动摄影，在芝加哥地区拍摄过会议、企业庆典、高尔夫活动、毕业典礼和职业形象照。定居芝加哥39年，跑步多年，跑赛18年，为纽约马（一次）和芝马（很多次）拍过照。',
                slidesUrl: '/documents/Chicago Marathon zoom_yun.pdf',
              },
            ],
            youtubeUrl: 'https://youtu.be/fXyl0U3d6LU',
          },
        ],
      },
      ticketsPage: {
        docTitle: '芝马购票 · 驰跑团',
        pageTitle: '2026芝加哥马拉松购票',
        carbLoadingTitle: '加碳会门票',
        carbLoadingIframeTitle: '加碳会门票购买 — Zeffy 安全支付',
        busShuttleTitle: '比赛日直通车票',
        busShuttleIframeTitle: '芝马直通车票购买 — Zeffy 安全支付',
        stripeFallbackTitle: '无法使用 Zeffy？',
        stripeFallbackNote: '如果您所在地区无法使用 Zeffy，请使用 Stripe 平台付费（含 $1.5 手续费）：',
        stripeFallbackCta: '👉 使用 Stripe 付款',
        stripeFallbackUrl: 'https://buy.stripe.com/5kQdR82V7f0G6K2eqb9AA05',
      },
      transportationPage: {
        docTitle: '芝加哥马拉松交通 · 驰跑团',
        pageTitle: '芝加哥马拉松交通',
        pageIntro: [
          '芝加哥的地铁和公交统称 CTA，可以用 Ventra 卡、Ventra App 或 Apple Pay／信用卡直接刷卡乘车，线路和实时到站信息可查看 CTA 官网。从奥黑尔机场坐 CTA 蓝线（Blue Line）可直达市中心（Loop），无需换乘。打车可以用 Uber 或 Lyft，出发前可以用 Uber 车费估算网站预估费用。',
          'Hyatt Place Chicago O’Hare Airport（凯悦嘉轩奥黑尔）是驰跑团推荐的芝加哥马拉松酒店，$159/晚起：免费早餐｜免费机场Shuttle｜入住前72小时免费取消｜比赛日早餐4:40am｜比赛日大巴约30分钟直达起点｜机场Blueline直达市中心（Loop）无需换乘，可使用Apple Pay，或购买单日通票Day Pass：$5。平时进城也很方便：坐免费机场Shuttle（或步行约 1.1 公里）到机场，再坐 CTA 蓝线直达市中心。推荐使用 Google 地图（Google Maps）：输入下面的地址，即可查看实时交通信息和到站时间。',
        ],
        jumpNavLabel: '本页导航',
        jumpNav: [
          { href: '#hotel-downtown', label: '酒店 → 市中心' },
          { href: '#airport-hotel', label: '机场 ↔ 酒店' },
          { href: '#hotel-expo', label: '酒店 ↔ Expo' },
          { href: '#cta-guide', label: '如何乘坐 CTA' },
          { href: '#race-day', label: '比赛日提示' },
          { href: '#faq', label: '常见问题' },
          { href: '#further-reading', label: '延伸阅读' },
        ],
        addresses: {
          startFinish: {
            label: '比赛起终点（Grant Park）',
            lines: ['337 E Randolph St, Chicago, IL 60601'],
          },
          expo: {
            label: 'Expo（McCormick Place 北馆）',
            lines: ['2301 S Dr Martin Luther King Jr Dr, Chicago, IL 60616'],
          },
          hotel: {
            label: 'Hyatt Place Chicago O’Hare Airport',
            lines: ['6810 Mannheim Rd, Rosemont, IL 60018'],
          },
          ctaBlue: {
            label: 'CTA 蓝线 O’Hare 站',
            lines: ['1000 O’Hare Dr, Chicago, IL 60666'],
          },
          ctaJackson: {
            label: 'CTA 蓝线 Jackson 站（进市中心 Downtown）',
            lines: ['230 S Dearborn St, Chicago, IL 60604'],
          },
        },
        images: {
          airportTransit: {
            alt: '奥黑尔航站楼内指示牌，标有 Airport Transit 与租车方向',
            caption:
              '在航站楼里寻找英文标识 “Airport Transit”（机场内部捷运），可前往租车中心（Rental Car Center）等枢纽。',
          },
          ctaSign: {
            alt: '奥黑尔指示牌标有 Trains to City - CTA',
            caption: '要坐进城的地铁，请认准 “Trains to City - CTA”，前往 CTA 蓝线车站。',
          },
          walkRental: {
            alt: '手机地图显示从租车区步行至凯悦嘉轩奥黑尔酒店',
            caption:
              '步行参考：约 0.7 mi（约 1.1 km），沿 Mannheim Rd 以平地为主；适合还车后顺路回酒店，大件行李更建议班车。',
          },
        },
        sections: {
          hotelDowntown: {
            title: '1. 从酒店到市中心（免费机场Shuttle + 蓝线到 Jackson 站）',
            steps: [
              '在酒店门口乘坐免费机场Shuttle到奥黑尔机场（**请提前向前台取票**）。',
              '在 O’Hare 站坐蓝线（起点站，无需换乘），坐 19 站、约 45 分钟，到 Jackson 站下车（230 S Dearborn St），即到市中心 Loop。',
            ],
          },
          airportHotel: {
            title: '2. 从机场到酒店（奥黑尔 ↔ Hyatt Place O’Hare）',
            lead:
              '从奥黑尔机场（ORD）到酒店，有两种方式：',
            shuttleOptionTitle: '乘坐免费机场Shuttle',
            signAirportTransitTitle: '先认识标识：Airport Transit',
            signAirportTransitBody:
              '奥黑尔航站楼内的机场捷运在指示牌上写作 Airport Transit，用于连接各航站楼与租车中心等区域。跟着标识走，就不容易绕远路。',
            signCtaBody:
              '请寻找 “Trains to City - CTA” 标识，前往 CTA 蓝线（Blue Line）车站。',
            walkTitle: '坐机场捷运 + 步行到酒店（可选）',
            walkIntro:
              '坐机场捷运（Airport Transit）到租车中心（Rental Car Center），再步行约 1.1 公里到酒店。',
            walkHighlightTitle: '实地走过，放心参考',
            walkHighlight:
              '我们专门实地走了一次：从 Rental Car Center 下来，沿人行道步行到酒店，一路以平地为主。',
            walkStats: '约 0.7 mi（约 1.1 km），步行大约 15–20 分钟（视行李与红绿灯而定）。',
            walkBullets: [
              '建议打开手机地图导航，尽量走人行道与照明较好的路段。',
              '若行李多或深夜抵达，优先选酒店班车或网约车，更安全省力。',
            ],
          },
          hotelExpo: {
            title: '3. Hyatt Place O’Hare ↔ Expo（领物）',
            lead:
              '领物在 McCormick Place 北馆。周四到周六人流大，建议预留排队与安检时间。从奥黑尔一侧出发，坐地铁通常比开车找车位更省心。',
            tipTitle: '小贴士',
            tipBody:
              '尽量提前一两天买好交通卡或电子票；Expo 现场常有 CTA 展位可咨询购票。',
            ctaRouteTitle: '地铁路线（参考）',
            ctaRouteSteps: [
              '乘坐蓝线（Blue Line），在 Clark/Lake 站换乘绿线（Green Line）Ashland/63rd 或 Cottage Grove 方向（以站内电子屏为准）。',
              '在 Cermak–McCormick Place 站下车，按指示牌进入 McCormick Place。',
            ],
            ctaRouteTime: '全程约 1 小时 20 分钟，建议多留 15–30 分钟缓冲。',
          },
          cta: {
            title: '4. 如何乘坐 CTA',
            lead:
              '芝加哥的地铁与公交系统统称 CTA。周末赛事期间车厢里会遇到很多去跑马的人，跟着大流也不容易坐错方向。',
            faresTitle: '常见票价',
            fares: [
              '从奥黑尔搭乘蓝线：机场段单程票价较高（约 $5）。',
              '其他地铁线路单程约 $3；公交车单程约 $2.25。',
              'CTA 1 日通票约 $5；3 日通票约 $15——若多次往返市区很划算。',
            ],
            buyTitle: '购票与刷卡方式',
            buySteps: [
              '车站自助机可购买纸质 Ventra 票。',
              '下载 Ventra App 购买电子票，进站时刷手机。',
              '闸机支持 Apple Pay、Google Pay 或非接触式信用卡按次扣费。',
              '常用链接：Ventra App（购票、充值）｜CTA 官网（线路与实时到站）｜蓝线（Blue Line）时刻表',
            ],
            googleMapsTitle: '推荐使用 Google 地图（Google Maps）',
            googleMapsBody:
              '出发前用 Google 地图查路线，选择「公共交通」，即可看到实时到站时间、换乘站和步行路线。从奥黑尔坐蓝线进市中心（Downtown），在 Jackson 站下车即可。',
            toExpoTitle: '从奥黑尔机场到 Expo',
            toExpoSteps: [
              '乘坐蓝线（Blue Line），在 Clark/Lake 站换乘绿线（Green Line）Ashland/63rd 或 Cottage Grove 方向（以站内电子屏为准），到 Cermak–McCormick Place 站下车即到展区附近。',
            ],
            toExpoTime: '约 1 小时 20 分钟（含换乘等待）。',
            beginnerTitle: '第一次用 CTA 的小提示',
            beginnerBody:
              '进站前先看柱子上的线路颜色与终点站方向；不确定就问工作人员或其他跑友。建议提前下载离线地图，并把酒店地址截屏保存。',
          },
          raceDay: {
            title: '5. Race Day 注意事项',
            busTitle: '比赛日去起点：强烈建议乘坐直通大巴',
            busBody:
              '比赛日清晨请乘坐驰跑团安排的直通大巴，从酒店直达 Grant Park 起点，不用赶早班地铁、换乘和步行找路。',
            busLinkLabel: '查看直通大巴详情 →',
            tips: [
              '比计划再早 20–30 分钟出门：安检、厕所、存包与进入分区都可能排队。',
              '清晨气温偏低，可穿一件便宜外套，起跑前丢掉（赛道边常有慈善捐衣）。',
              '乘坐直通车的跑友，前一晚确认集合地点与发车时间（封路可能导致调整）。',
              '将号码布二维码、紧急联系人等信息保存在手机相册并尽量离线可阅。',
            ],
          },
        },
        faqTitle: '6. 常见问题 FAQ',
        faq: [
          {
            q: '马拉松周末坐地铁靠谱吗？',
            a: '整体靠谱，但赛事周末人多，请预留等车与步行时间，并用 Google 地图查看实时到站时间。比赛日去起点，强烈建议乘坐直通大巴。',
          },
          {
            q: '从 Midway 机场怎么去 Expo 或起点？',
            a: '可乘橙线（Orange Line）进城，在 Roosevelt 等站换乘绿线到 Cermak–McCormick Place（Expo）。到 Grant Park 也可继续换乘或结合步行，整体约 1 小时量级，视换乘等待而定。',
          },
          {
            q: '从机场打车大概多少钱？',
            a: '从奥黑尔或 Midway 进市区，出租车或 Uber/Lyft 常见约 $40–$50 起（浮动大），车程常需 30 分钟–1 小时。',
          },
          {
            q: 'Expo 到中国城怎么走？',
            a: '直线距离不到 2 公里，白天可步行，建议结伴。网约车最直接；公共交通没有「一站直达」的单一方案。',
          },
        ],
        furtherReadingTitle: '延伸阅读：中国城与城里短途',
        furtherReading: [
          {
            title: '从城里到中国城',
            body: '地铁红线到 Cermak–Chinatown 站下车即到核心区。网约车视时段与起点，常见约 $5–$20、10–30 分钟。',
          },
          {
            title: '从 Expo 到中国城',
            body: '白天可步行约 2 公里内，建议结伴；或使用 Uber/Taxi，更省心。',
          },
        ],
        disclaimer:
          '本页由芝加哥驰跑团志愿者整理，仅供出行参考。地铁票价、班次、酒店班车与赛事封路等信息可能随时调整，请以 CTA、酒店、赛事官方及市政府的最新公告为准。',
      },
    },
    kennyTribute: {
      docTitle: '致谢 Kenny · 驰跑团',
      heroKicker: 'For the Runners, Through the Lens',
      titleLines: ['他拍下我们，', '我们记住他。'],
      leadBody:
        '风城网事是一名马拉松跑者。\n但在很多比赛和活动中，他选择拿起相机，站在赛道旁，把镜头留给身边的华人跑者。',
      heroPhotoLabel: '照片即将上线',
      roleKicker: '不只是镜头后的人',
      roleBody:
        '风城网事为驰跑团付出的，远不止摄影。\n自驰跑团成立非盈利组织以来，他就一直是董事会成员，参与和推动驰跑团的各项事务。\n驰跑团在芝加哥有四个本地跑步小组，他是芝加哥城中（Loop）跑区的队长，多年来组织训练、带领大家一起跑。\n很多时候，他的付出并不在镜头前，而是在这些默默投入的地方。',
      roleLine: '而在这一切之外，他还选择用另一种方式，陪我们跑过了这么多年——用镜头。',
      section1Kicker: '他一直在我们身边',
      section1Body:
        '有比赛的地方，常常能看到他的身影。\n芝加哥马拉松、半马、5K、团跑、训练、聚会……\n很多驰跑团的重要时刻，都曾经出现在他的镜头里。',
      section1Line: '他是跑者，也是记录者。',
      section2Title: '他也是跑者',
      section2Body:
        '风城网事和我们一样，喜欢跑。他自己也跑马拉松。他知道站在起跑线上的紧张，知道跑到后半程的疲惫，也知道冲过终点时那一瞬间的释然和喜悦。也许正因为自己也是跑者，他知道那些稍纵即逝的瞬间，对一个跑者意味着什么。所以，在很多比赛里，他没有选择只做一个参赛者。他拿起相机，去记录更多的人。',
      section3Title: '镜头首先留给华人跑者',
      section3Body:
        '在一个汇聚世界各地跑者的赛道上，他总会特别留意那些熟悉的面孔。中国人、华人跑者、驰跑团的队友……不管是在芝加哥的赛道，还是其他比赛和活动，他总会尽可能找到我们。让我们在奔跑的时候，也有人替我们记住这一刻。',
      section3GalleryLabel: '照片即将上线',
      section4Title: '一张照片背后，是很多时间',
      section4Body:
        '我们看到照片，他看到的是整个过程。比赛开始之前，他已经在寻找位置。比赛进行的时候，他不断等待、观察、追踪熟悉的身影。我们从镜头前一闪而过，他却可能在赛道旁站了几个小时。比赛结束后，我们去庆祝，他还要整理一张又一张照片。我们得到的是一张照片，他付出的是一个比赛日。',
      section5Kicker: 'Through His Lens',
      section5Title: '那些年，我们跑过的路',
      categories: ['芝加哥马拉松', '其他马拉松', '半马 · 5K', '驰跑团活动', '训练 · 团跑', '聚会 · 团建'],
      years: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
      section6Kicker: '不是告别，是"芝加哥见"',
      section6Body:
        '今年，风城网事要离开芝加哥。我们不知道以后还能不能像过去这些年一样，在比赛现场看到他举起相机。也不知道下一次他会在哪一场比赛，再次出现在我们的镜头后面。但芝加哥依然有他的家人、朋友，也有一群跑者在这里继续奔跑。所以，我们希望这不是告别。哪一天他回到芝加哥，希望他记得带上相机。比赛还会有，我们也还会跑。',
      closingKicker: '赛道边，永远给他留一个位置',
      closingBody:
        '风城网事拍了我们这么多年，这一次，换我们来记住他。谢谢他用镜头，记录驰跑团，记录华人跑者，也记录我们一起奔跑过的岁月。他回来，我们还在。相机带上，赛道边见。',
      closingTagline: '他拍下我们，我们记住他。',
      futureTitle: '你有没有被他拍到过？',
      futureBody:
        '这个页面会慢慢成为我们共同的记忆库——驰跑团、摄影师和华人跑者一起写下的故事。上传你自己的照片和故事的功能，即将上线。',
    },
  },
}

export function resolveInitialLanguage() {
  const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
  if (saved === 'en' || saved === 'zh') {
    return saved
  }

  const browserLang = (window.navigator.language || '').toLowerCase()
  return browserLang.startsWith('zh') ? 'zh' : 'en'
}
