import { Message } from "@/types/chat";
import { DirectMessage } from "@/types/dm";
import { Friend, FriendProfile } from "@/types/friend";
import { Server, ServerMember } from "@/types/server";
import { VoiceParticipant } from "@/types/voice-panel";

export const mockMessages: Message[] = [
  {
    id: "m-1",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Morning team! Here's the plan for today.",
    createdAt: new Date("2026-01-29T08:42:00Z"),
  },
  {
    id: "m-1",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Morning team! Here's the plan for today.",
    createdAt: new Date("2026-01-29T08:42:00Z"),
  },
  {
    id: "m-1",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Morning team! Here's the plan for today.",
    createdAt: new Date("2026-01-29T08:42:00Z"),
  },
  {
    id: "m-1",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Morning team! Here's the plan for today.",
    createdAt: new Date("2026-01-29T08:42:00Z"),
  },
  {
    id: "m-2",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "I'll drop the docs link after standup.",
    createdAt: new Date("2026-01-29T08:42:30Z"),
  },
  {
    id: "m-3",
    author: "Ari",
    authorAvatarUrl: "https://github.com/vercel.png",
    content: "Thanks! I can review the chat layout.",
    createdAt: new Date("2026-01-29T08:43:10Z"),
  },
  {
    id: "m-4",
    author: "Milo",
    authorAvatarUrl: "https://github.com/tailwindlabs.png",
    content: "Anyone up for a quick design sync at 10:00?",
    createdAt: new Date("2026-01-29T08:44:02Z"),
  },
  {
    id: "m-5",
    author: "Milo",
    authorAvatarUrl: "https://github.com/tailwindlabs.png",
    content: "I can prep the agenda if needed.",
    createdAt: new Date("2026-01-29T08:44:21Z"),
  },
  {
    id: "m-5",
    author: "Jun",
    authorAvatarUrl: "https://github.com/gaearon.png",
    content: "I'm in. Let's cover sidebar states and avatars.",
    createdAt: new Date("2026-01-29T08:45:05Z"),
  },
  {
    id: "m-6",
    author: "Facoleur",
    authorAvatarUrl: "https://github.com/shadcn.png",
    content: "Perfect. I'll open a checklist thread.",
    createdAt: new Date("2026-01-29T08:46:18Z"),
  },
  {
    id: "m-7",
    author: "Ari",
    authorAvatarUrl: "https://github.com/vercel.png",
    content: "Added UI mock notes to the drive.",
    createdAt: new Date("2026-01-29T08:47:02Z"),
  },
];

export const mockServers = [
  {
    serverId: "server-1",
    serverName: "Concord Labs",
    onlineCount: 28,
    logoUrl: "https://github.com/vercel.png",
  },
  {
    serverId: "server-2",
    serverName: "Design Ops",
    onlineCount: 13,
    logoUrl: "https://github.com/tailwindlabs.png",
  },
  {
    serverId: "server-3",
    serverName: "Frontend Guild",
    onlineCount: 7,
  },
  {
    serverId: "server-4",
    serverName: "Night Owls",
    onlineCount: 3,
  },
];

export const mockServerMembers: ServerMember[] = [
  {
    username: "Facoleur",
    avatarUrl: "https://github.com/shadcn.png",
    status: "online",
    role: "owner",
  },
  {
    username: "Ari",
    avatarUrl: "https://github.com/vercel.png",
    status: "online",
    role: "admin",
  },
  {
    username: "Milo",
    avatarUrl: "https://github.com/tailwindlabs.png",
    status: "offline",
    role: "member",
  },
  {
    username: "Jun",
    avatarUrl: "https://github.com/gaearon.png",
    status: "online",
    role: "member",
  },
];

export const mockServer: Server = {
  serverId: "alpha-1",
  serverName: "Concord Labs",
  voiceChannels: [
    {
      id: "voice-1",
      name: "Sprint Room",
      users: [
        {
          username: "Facoleur",
          avatarUrl: "https://github.com/shadcn.png",
          status: "online",
          role: "owner",
        },
        {
          username: "Ari",
          avatarUrl: "https://github.com/vercel.png",
          status: "online",
          role: "admin",
        },
      ],
    },
    {
      id: "voice-2",
      name: "Design Corner",
      users: [
        {
          username: "Milo",
          avatarUrl: "https://github.com/tailwindlabs.png",
          status: "offline",
          role: "member",
        },
      ],
    },
    {
      id: "voice-3",
      name: "Lounge",
      users: [],
    },
  ],
  textChannels: [
    {
      id: "text-1",
      name: "announcements",
      users: [],
    },
    {
      id: "text-2",
      name: "general",
      users: [],
    },
    {
      id: "text-3",
      name: "design",
      users: [],
    },
  ],
  members: [
    {
      username: "Facoleur",
      avatarUrl: "https://github.com/shadcn.png",
      status: "online",
      role: "owner",
    },
    {
      username: "Ari",
      avatarUrl: "https://github.com/vercel.png",
      status: "online",
      role: "admin",
    },
    {
      username: "Milo",
      avatarUrl: "https://github.com/tailwindlabs.png",
      status: "offline",
      role: "member",
    },
  ],
};

export const mockFriends: Friend[] = [
  {
    id: 1,
    displayName: "Marline",
    username: "mjacmard0",
    avatarUrl: "http://pen.io/suspendisse/potenti/cras.jpg",
  },
  {
    id: 2,
    displayName: "Feodor",
    username: "fmcclancy1",
    avatarUrl: "https://wikipedia.org/risus/auctor/sed/tristique/in.xml",
  },
  {
    id: 3,
    displayName: "Lindie",
    username: "lburress2",
    avatarUrl: "http://salon.com/nulla/ac/enim/in/tempor.png",
  },
  {
    id: 4,
    displayName: "Angela",
    username: "ajankin3",
    avatarUrl: "https://google.co.jp/etiam/faucibus.jpg",
  },
  {
    id: 5,
    displayName: "Malva",
    username: "mtomini4",
    avatarUrl: "https://wisc.edu/mi/pede/malesuada/in.jsp",
  },
  {
    id: 6,
    displayName: "Mal",
    username: "mlawlee5",
    avatarUrl: "https://bizjournals.com/vel/est/donec/odio.xml",
  },
  {
    id: 7,
    displayName: "Vivien",
    username: "vmatley6",
    avatarUrl: "https://discuz.net/erat/curabitur/gravida/nisi/at.jpg",
  },
  {
    id: 8,
    displayName: "Brittany",
    username: "bgartery7",
    avatarUrl: "http://edublogs.org/non/lectus/aliquam/sit/amet/diam/in.jsp",
  },
  {
    id: 9,
    displayName: "Marion",
    username: "mmallender8",
    avatarUrl: "https://theatlantic.com/elit/ac/nulla/sed/vel/enim/sit.jsp",
  },
  {
    id: 10,
    displayName: "Tasia",
    username: "tcoulson9",
    avatarUrl:
      "https://hugedomains.com/placerat/praesent/blandit/nam/nulla/integer/pede.js",
  },
  {
    id: 11,
    displayName: "Florette",
    username: "fstollia",
    avatarUrl: "https://japanpost.jp/proin/leo.xml",
  },
  {
    id: 12,
    displayName: "Arabel",
    username: "azorenerb",
    avatarUrl: "https://goo.ne.jp/potenti/in/eleifend/quam/a/odio.png",
  },
  {
    id: 13,
    displayName: "Fidel",
    username: "fwybrewc",
    avatarUrl: "https://dailymotion.com/auctor.xml",
  },
  {
    id: 14,
    displayName: "Sargent",
    username: "sbenningtond",
    avatarUrl: "http://lycos.com/molestie/lorem/quisque/ut.jsp",
  },
  {
    id: 15,
    displayName: "Freddy",
    username: "fchasneye",
    avatarUrl: "https://discuz.net/diam/id/ornare/imperdiet/sapien.js",
  },
  {
    id: 16,
    displayName: "Rollin",
    username: "rcoynef",
    avatarUrl: "http://joomla.org/ultrices.png",
  },
  {
    id: 17,
    displayName: "Jaine",
    username: "jfarnorthg",
    avatarUrl: "http://sfgate.com/aliquam/non/mauris/morbi.js",
  },
  {
    id: 18,
    displayName: "Isac",
    username: "itedorenkoh",
    avatarUrl: "http://msn.com/amet/consectetuer.json",
  },
  {
    id: 19,
    displayName: "Ethelyn",
    username: "eleatherborrowi",
    avatarUrl: "http://tmall.com/morbi/non.jsp",
  },
  {
    id: 20,
    displayName: "Marie-ann",
    username: "mheffernanj",
    avatarUrl: "https://flickr.com/id/consequat/in.json",
  },
  {
    id: 21,
    displayName: "Blayne",
    username: "bfoxtonk",
    avatarUrl: "https://miitbeian.gov.cn/sapien/quis.js",
  },
  {
    id: 22,
    displayName: "Leupold",
    username: "lmaddinonl",
    avatarUrl: "https://psu.edu/et/ultrices/posuere/cubilia/curae.html",
  },
  {
    id: 23,
    displayName: "Cchaddie",
    username: "cdyersonm",
    avatarUrl: "http://webmd.com/luctus/ultricies/eu/nibh/quisque/id.html",
  },
  {
    id: 24,
    displayName: "Hillyer",
    username: "hguyn",
    avatarUrl:
      "https://sakura.ne.jp/volutpat/erat/quisque/erat/eros/viverra/eget.png",
  },
  {
    id: 25,
    displayName: "Carita",
    username: "ccandyo",
    avatarUrl:
      "https://vinaora.com/ut/erat/id/mauris/vulputate/elementum/nullam.aspx",
  },
  {
    id: 26,
    displayName: "Kaja",
    username: "khalladayp",
    avatarUrl: "https://ask.com/habitasse/platea/dictumst/aliquam.jpg",
  },
  {
    id: 27,
    displayName: "Yorke",
    username: "yangeloq",
    avatarUrl: "http://twitter.com/eros/viverra/eget/congue.jpg",
  },
  {
    id: 28,
    displayName: "Mellisa",
    username: "mpeasgoodr",
    avatarUrl: "https://gmpg.org/proin/risus/praesent/lectus/vestibulum.jsp",
  },
  {
    id: 29,
    displayName: "Nollie",
    username: "ntrahears",
    avatarUrl: "https://blogspot.com/phasellus/in/felis/donec.jpg",
  },
  {
    id: 30,
    displayName: "Obediah",
    username: "ohughesdont",
    avatarUrl: "https://wufoo.com/dis/parturient.js",
  },
  {
    id: 31,
    displayName: "Toddie",
    username: "twackleyu",
    avatarUrl: "http://netvibes.com/ipsum/aliquam.jpg",
  },
  {
    id: 32,
    displayName: "Jodee",
    username: "jhallittv",
    avatarUrl: "http://businessinsider.com/purus/eu.xml",
  },
  {
    id: 33,
    displayName: "Porty",
    username: "pvallackw",
    avatarUrl: "http://sfgate.com/id/sapien/in.aspx",
  },
  {
    id: 34,
    displayName: "Frankie",
    username: "froderighix",
    avatarUrl: "https://ning.com/dolor/sit.jpg",
  },
  {
    id: 35,
    displayName: "Danica",
    username: "dkornouseky",
    avatarUrl: "https://usda.gov/volutpat/convallis.aspx",
  },
  {
    id: 36,
    displayName: "Noelani",
    username: "ngruszczakz",
    avatarUrl: "https://github.io/libero/convallis/eget/eleifend.html",
  },
  {
    id: 37,
    displayName: "Ramsay",
    username: "rcosgrive10",
    avatarUrl: "http://about.com/vestibulum/ante/ipsum.aspx",
  },
  {
    id: 38,
    displayName: "Sileas",
    username: "shadwick11",
    avatarUrl: "http://live.com/aliquet/maecenas/leo/odio.xml",
  },
  {
    id: 39,
    displayName: "Johanna",
    username: "jwimpress12",
    avatarUrl: "https://mit.edu/mauris/sit.jpg",
  },
  {
    id: 40,
    displayName: "Oren",
    username: "ogreener13",
    avatarUrl:
      "https://go.com/pellentesque/at/nulla/suspendisse/potenti/cras/in.jsp",
  },
  {
    id: 41,
    displayName: "Gwenette",
    username: "gdoring14",
    avatarUrl: "https://cloudflare.com/dapibus/duis/at/velit/eu/est.js",
  },
  {
    id: 42,
    displayName: "Enid",
    username: "emaxstead15",
    avatarUrl: "https://cisco.com/mauris/ullamcorper/purus/sit.png",
  },
  {
    id: 43,
    displayName: "Zaneta",
    username: "zretchless16",
    avatarUrl: "http://weibo.com/suspendisse/accumsan/tortor/quis.aspx",
  },
  {
    id: 44,
    displayName: "Lorain",
    username: "lsantarelli17",
    avatarUrl: "http://china.com.cn/nulla/facilisi/cras/non/velit/nec.js",
  },
  {
    id: 45,
    displayName: "Hank",
    username: "hdeverose18",
    avatarUrl:
      "https://feedburner.com/mattis/egestas/metus/aenean/fermentum/donec/ut.html",
  },
  {
    id: 46,
    displayName: "Eveline",
    username: "equincey19",
    avatarUrl: "http://irs.gov/neque/libero.html",
  },
  {
    id: 47,
    displayName: "Antony",
    username: "acolyer1a",
    avatarUrl: "https://omniture.com/elit/proin/interdum/mauris/non/ligula.js",
  },
  {
    id: 48,
    displayName: "Grover",
    username: "gmcveagh1b",
    avatarUrl: "http://unesco.org/faucibus/cursus/urna.js",
  },
  {
    id: 49,
    displayName: "Robert",
    username: "rsellor1c",
    avatarUrl: "https://si.edu/justo.json",
  },
  {
    id: 50,
    displayName: "Dulci",
    username: "despine1d",
    avatarUrl: "https://nydailynews.com/at/velit.png",
  },
  {
    id: 51,
    displayName: "Kassandra",
    username: "kpote1e",
    avatarUrl: "http://networksolutions.com/nullam.jsp",
  },
  {
    id: 52,
    displayName: "Alanson",
    username: "acornelisse1f",
    avatarUrl: "https://blogs.com/lorem/ipsum.jpg",
  },
  {
    id: 53,
    displayName: "Happy",
    username: "hdaggett1g",
    avatarUrl: "https://skyrock.com/consectetuer/eget/rutrum/at.js",
  },
  {
    id: 54,
    displayName: "Noelle",
    username: "nkiendl1h",
    avatarUrl: "http://sbwire.com/dignissim/vestibulum/vestibulum/ante.html",
  },
  {
    id: 55,
    displayName: "Gilburt",
    username: "ggoodhall1i",
    avatarUrl: "https://blog.com/in/faucibus/orci/luctus/et/ultrices.png",
  },
  {
    id: 56,
    displayName: "Claudette",
    username: "ckinglake1j",
    avatarUrl: "https://wp.com/libero/rutrum/ac/lobortis/vel.jsp",
  },
  {
    id: 57,
    displayName: "Romeo",
    username: "rpudsall1k",
    avatarUrl: "https://noaa.gov/dapibus/duis/at/velit.png",
  },
  {
    id: 58,
    displayName: "Harman",
    username: "heffaunt1l",
    avatarUrl: "https://gnu.org/nulla/integer.js",
  },
  {
    id: 59,
    displayName: "Rodie",
    username: "rwebbe1m",
    avatarUrl:
      "https://surveymonkey.com/posuere/cubilia/curae/donec/pharetra/magna/vestibulum.xml",
  },
  {
    id: 60,
    displayName: "Doralynne",
    username: "dbuckell1n",
    avatarUrl: "http://facebook.com/condimentum/curabitur.json",
  },
  {
    id: 61,
    displayName: "Uri",
    username: "uparker1o",
    avatarUrl:
      "https://army.mil/orci/luctus/et/ultrices/posuere/cubilia/curae.aspx",
  },
  {
    id: 62,
    displayName: "Elfreda",
    username: "eowttrim1p",
    avatarUrl:
      "http://godaddy.com/eu/tincidunt/in/leo/maecenas/pulvinar/lobortis.jsp",
  },
  {
    id: 63,
    displayName: "Helsa",
    username: "hyakebowitch1q",
    avatarUrl: "https://freewebs.com/nulla/tempus/vivamus.json",
  },
  {
    id: 64,
    displayName: "Hyacinthia",
    username: "hbeachamp1r",
    avatarUrl: "http://shareasale.com/lorem/ipsum/dolor/sit/amet.xml",
  },
  {
    id: 65,
    displayName: "Ado",
    username: "aattwell1s",
    avatarUrl: "https://huffingtonpost.com/non/interdum.jpg",
  },
  {
    id: 66,
    displayName: "Mart",
    username: "mredmire1t",
    avatarUrl: "https://about.me/cras/mi/pede/malesuada/in.aspx",
  },
  {
    id: 67,
    displayName: "Doro",
    username: "dcharlotte1u",
    avatarUrl: "http://prnewswire.com/orci/luctus.js",
  },
  {
    id: 68,
    displayName: "Tobe",
    username: "tyashnov1v",
    avatarUrl: "https://bandcamp.com/odio/donec/vitae/nisi/nam/ultrices.js",
  },
  {
    id: 69,
    displayName: "Terra",
    username: "tpuckham1w",
    avatarUrl: "https://photobucket.com/cum/sociis/natoque/penatibus/et.js",
  },
  {
    id: 70,
    displayName: "Nobe",
    username: "nmcmurray1x",
    avatarUrl: "http://hud.gov/molestie/sed/justo/pellentesque/viverra.jsp",
  },
  {
    id: 71,
    displayName: "Linette",
    username: "lstrooband1y",
    avatarUrl: "http://fastcompany.com/phasellus/sit/amet/erat.aspx",
  },
  {
    id: 72,
    displayName: "Con",
    username: "ccantos1z",
    avatarUrl: "https://cnn.com/justo/eu/massa.jpg",
  },
  {
    id: 73,
    displayName: "Oswald",
    username: "odellabbate20",
    avatarUrl:
      "http://chicagotribune.com/augue/vestibulum/rutrum/rutrum/neque/aenean/auctor.js",
  },
  {
    id: 74,
    displayName: "Bonni",
    username: "bgroveham21",
    avatarUrl: "http://amazon.de/non.xml",
  },
  {
    id: 75,
    displayName: "Brandais",
    username: "bmarzellano22",
    avatarUrl: "http://census.gov/id.jpg",
  },
  {
    id: 76,
    displayName: "Herbie",
    username: "hbeagley23",
    avatarUrl: "https://w3.org/tincidunt/ante/vel/ipsum/praesent.jsp",
  },
  {
    id: 77,
    displayName: "Conney",
    username: "cipsley24",
    avatarUrl: "https://go.com/in.jpg",
  },
  {
    id: 78,
    displayName: "Monique",
    username: "mlugg25",
    avatarUrl:
      "https://ask.com/ultrices/erat/tortor/sollicitudin/mi/sit/amet.xml",
  },
  {
    id: 79,
    displayName: "Opaline",
    username: "oscurrer26",
    avatarUrl:
      "http://is.gd/consequat/dui/nec/nisi/volutpat/eleifend/donec.jsp",
  },
  {
    id: 80,
    displayName: "Eveline",
    username: "emoyser27",
    avatarUrl: "https://people.com.cn/sed.xml",
  },
  {
    id: 81,
    displayName: "Jaquelin",
    username: "jtamplin28",
    avatarUrl: "https://facebook.com/ornare/consequat/lectus/in/est.aspx",
  },
  {
    id: 82,
    displayName: "Phaedra",
    username: "ptallman29",
    avatarUrl: "https://weather.com/curabitur/in.jpg",
  },
  {
    id: 83,
    displayName: "Mile",
    username: "mtooher2a",
    avatarUrl: "http://washingtonpost.com/quis.jpg",
  },
  {
    id: 84,
    displayName: "Lowrance",
    username: "llippitt2b",
    avatarUrl: "http://vistaprint.com/interdum/mauris/ullamcorper.json",
  },
  {
    id: 85,
    displayName: "Ingar",
    username: "iellum2c",
    avatarUrl:
      "https://1688.com/magna/vestibulum/aliquet/ultrices/erat/tortor/sollicitudin.json",
  },
  {
    id: 86,
    displayName: "Marcy",
    username: "mmepham2d",
    avatarUrl:
      "http://themeforest.net/integer/aliquet/massa/id/lobortis/convallis/tortor.json",
  },
  {
    id: 87,
    displayName: "Dacy",
    username: "dmcgrowther2e",
    avatarUrl:
      "http://marketwatch.com/massa/id/nisl/venenatis/lacinia/aenean.aspx",
  },
  {
    id: 88,
    displayName: "Augusta",
    username: "agoolding2f",
    avatarUrl: "http://ihg.com/sed/tincidunt/eu/felis/fusce.png",
  },
  {
    id: 89,
    displayName: "Dougie",
    username: "drosenzwig2g",
    avatarUrl: "https://apple.com/cubilia/curae/nulla/dapibus/dolor/vel.json",
  },
  {
    id: 90,
    displayName: "Amalle",
    username: "adimsdale2h",
    avatarUrl: "http://over-blog.com/ante/vestibulum/ante.aspx",
  },
  {
    id: 91,
    displayName: "Frannie",
    username: "fwalkey2i",
    avatarUrl: "https://soup.io/nulla/eget.html",
  },
  {
    id: 92,
    displayName: "Pattie",
    username: "psmullen2j",
    avatarUrl: "http://google.nl/pellentesque.html",
  },
  {
    id: 93,
    displayName: "Kathrine",
    username: "krolley2k",
    avatarUrl: "http://columbia.edu/eu.xml",
  },
  {
    id: 94,
    displayName: "Con",
    username: "ccorradi2l",
    avatarUrl: "http://newsvine.com/nisi/at/nibh/in/hac/habitasse/platea.jsp",
  },
  {
    id: 95,
    displayName: "Aindrea",
    username: "ahindenberger2m",
    avatarUrl:
      "https://vkontakte.ru/sollicitudin/ut/suscipit/a/feugiat/et/eros.json",
  },
  {
    id: 96,
    displayName: "Mariellen",
    username: "mduester2n",
    avatarUrl: "https://gov.uk/ac/consequat/metus.html",
  },
  {
    id: 97,
    displayName: "Moria",
    username: "mnoddle2o",
    avatarUrl: "http://upenn.edu/tristique/est/et.js",
  },
  {
    id: 98,
    displayName: "Page",
    username: "pandrelli2p",
    avatarUrl: "http://is.gd/pede/posuere/nonummy/integer/non/velit.aspx",
  },
  {
    id: 99,
    displayName: "Sigfried",
    username: "smcelvine2q",
    avatarUrl: "http://answers.com/mus/vivamus.json",
  },
  {
    id: 100,
    displayName: "Banky",
    username: "bgussie2r",
    avatarUrl: "http://rambler.ru/interdum/eu.aspx",
  },
  {
    id: 101,
    displayName: "Jennifer",
    username: "jhattrick2s",
    avatarUrl: "https://thetimes.co.uk/dolor/morbi/vel/lectus/in.json",
  },
  {
    id: 102,
    displayName: "Phyllys",
    username: "pkerley2t",
    avatarUrl:
      "http://wikimedia.org/vestibulum/rutrum/rutrum/neque/aenean/auctor/gravida.html",
  },
  {
    id: 103,
    displayName: "Randall",
    username: "rbamell2u",
    avatarUrl:
      "https://oaic.gov.au/nam/ultrices/libero/non/mattis/pulvinar.png",
  },
  {
    id: 104,
    displayName: "Dannye",
    username: "dmcilvenna2v",
    avatarUrl: "https://theguardian.com/proin.xml",
  },
  {
    id: 105,
    displayName: "Matthew",
    username: "mdimont2w",
    avatarUrl: "http://w3.org/morbi/non/quam/nec.xml",
  },
  {
    id: 106,
    displayName: "Edith",
    username: "esteuart2x",
    avatarUrl: "https://tinyurl.com/augue/a/suscipit/nulla/elit.xml",
  },
  {
    id: 107,
    displayName: "Jelene",
    username: "jerasmus2y",
    avatarUrl: "https://google.it/felis/eu/sapien/cursus/vestibulum/proin.png",
  },
  {
    id: 108,
    displayName: "Minor",
    username: "mcrank2z",
    avatarUrl: "https://last.fm/varius/ut/blandit/non/interdum/in.jsp",
  },
  {
    id: 109,
    displayName: "Arly",
    username: "asaggs30",
    avatarUrl: "http://github.io/dictumst/aliquam/augue.json",
  },
  {
    id: 110,
    displayName: "Pascale",
    username: "pbilverstone31",
    avatarUrl: "https://de.vu/praesent/blandit.html",
  },
  {
    id: 111,
    displayName: "Seymour",
    username: "sgreenless32",
    avatarUrl:
      "https://ted.com/aliquam/augue/quam/sollicitudin/vitae/consectetuer/eget.aspx",
  },
  {
    id: 112,
    displayName: "Deva",
    username: "ddurward33",
    avatarUrl: "http://cbsnews.com/amet.png",
  },
  {
    id: 113,
    displayName: "Geri",
    username: "glenchenko34",
    avatarUrl: "https://eepurl.com/proin/at/turpis/a/pede.js",
  },
  {
    id: 114,
    displayName: "Darryl",
    username: "dneward35",
    avatarUrl: "https://a8.net/in/magna/bibendum.xml",
  },
  {
    id: 115,
    displayName: "Karola",
    username: "ksacchetti36",
    avatarUrl: "https://archive.org/sit/amet/diam.xml",
  },
  {
    id: 116,
    displayName: "Cesaro",
    username: "cguilford37",
    avatarUrl:
      "http://networkadvertising.org/sed/interdum/venenatis/turpis.html",
  },
  {
    id: 117,
    displayName: "Lauree",
    username: "lwasling38",
    avatarUrl: "http://yellowpages.com/praesent.html",
  },
  {
    id: 118,
    displayName: "Karylin",
    username: "kharfleet39",
    avatarUrl: "http://nasa.gov/aliquam/lacus/morbi/quis/tortor/id/nulla.js",
  },
  {
    id: 119,
    displayName: "Nessie",
    username: "nbrickwood3a",
    avatarUrl: "https://ning.com/dictumst/morbi.js",
  },
  {
    id: 120,
    displayName: "Celestine",
    username: "cheselwood3b",
    avatarUrl: "http://webmd.com/risus.png",
  },
  {
    id: 121,
    displayName: "Bard",
    username: "braggett3c",
    avatarUrl: "http://qq.com/pede.xml",
  },
  {
    id: 122,
    displayName: "Arleyne",
    username: "awoodger3d",
    avatarUrl: "http://intel.com/sapien/placerat/ante/nulla/justo.png",
  },
  {
    id: 123,
    displayName: "Juana",
    username: "jnottle3e",
    avatarUrl: "https://nationalgeographic.com/in.aspx",
  },
  {
    id: 124,
    displayName: "Suzann",
    username: "sknoles3f",
    avatarUrl: "http://flavors.me/quam/turpis/adipiscing/lorem/vitae.html",
  },
  {
    id: 125,
    displayName: "Marabel",
    username: "mshurrock3g",
    avatarUrl: "http://rambler.ru/cras.aspx",
  },
  {
    id: 126,
    displayName: "Katina",
    username: "kedmead3h",
    avatarUrl:
      "https://slideshare.net/integer/non/velit/donec/diam/neque/vestibulum.xml",
  },
  {
    id: 127,
    displayName: "Charmain",
    username: "csamett3i",
    avatarUrl: "http://plala.or.jp/ut/suscipit/a/feugiat.js",
  },
  {
    id: 128,
    displayName: "Barnett",
    username: "bchatain3j",
    avatarUrl: "https://people.com.cn/orci.html",
  },
  {
    id: 129,
    displayName: "Benjamen",
    username: "barens3k",
    avatarUrl: "https://amazon.co.uk/augue/vestibulum/rutrum.jsp",
  },
  {
    id: 130,
    displayName: "Georg",
    username: "gdelmonti3l",
    avatarUrl: "https://so-net.ne.jp/donec/quis/orci/eget/orci/vehicula.aspx",
  },
  {
    id: 131,
    displayName: "Patience",
    username: "pcanty3m",
    avatarUrl: "https://weibo.com/donec/pharetra/magna/vestibulum/aliquet.html",
  },
  {
    id: 132,
    displayName: "Gabie",
    username: "gdrayton3n",
    avatarUrl:
      "https://purevolume.com/in/felis/eu/sapien/cursus/vestibulum/proin.xml",
  },
  {
    id: 133,
    displayName: "Aurelie",
    username: "alumm3o",
    avatarUrl:
      "http://baidu.com/duis/bibendum/felis/sed/interdum/venenatis/turpis.jpg",
  },
  {
    id: 134,
    displayName: "Abdel",
    username: "agregoli3p",
    avatarUrl: "http://sakura.ne.jp/lectus/pellentesque/eget/nunc.xml",
  },
  {
    id: 135,
    displayName: "Carolyne",
    username: "ccantle3q",
    avatarUrl: "https://drupal.org/turpis/nec.jsp",
  },
  {
    id: 136,
    displayName: "Rosene",
    username: "rmatthiesen3r",
    avatarUrl: "http://creativecommons.org/leo/odio.html",
  },
  {
    id: 137,
    displayName: "Kelby",
    username: "kteissier3s",
    avatarUrl: "http://plala.or.jp/sit/amet/eros/suspendisse/accumsan.js",
  },
  {
    id: 138,
    displayName: "Katherina",
    username: "kbish3t",
    avatarUrl: "https://paginegialle.it/integer/non.html",
  },
  {
    id: 139,
    displayName: "Berti",
    username: "bazemar3u",
    avatarUrl: "https://marketwatch.com/ipsum.aspx",
  },
  {
    id: 140,
    displayName: "Riobard",
    username: "rdurward3v",
    avatarUrl: "http://fc2.com/sed/interdum/venenatis/turpis/enim/blandit.jsp",
  },
  {
    id: 141,
    displayName: "Cass",
    username: "chensmans3w",
    avatarUrl: "http://whitehouse.gov/sed/vestibulum/sit.json",
  },
  {
    id: 142,
    displayName: "Guthrie",
    username: "gdoche3x",
    avatarUrl:
      "https://mayoclinic.com/eu/interdum/eu/tincidunt/in/leo/maecenas.js",
  },
  {
    id: 143,
    displayName: "Lexy",
    username: "lneagle3y",
    avatarUrl: "https://nydailynews.com/quam.json",
  },
  {
    id: 144,
    displayName: "Devin",
    username: "dseddon3z",
    avatarUrl: "https://cdbaby.com/aliquet/pulvinar/sed/nisl/nunc/rhoncus.json",
  },
  {
    id: 145,
    displayName: "Rudolfo",
    username: "rdilks40",
    avatarUrl: "https://free.fr/in/consequat/ut/nulla/sed/accumsan.png",
  },
  {
    id: 146,
    displayName: "Essie",
    username: "eszymonowicz41",
    avatarUrl: "https://dell.com/rutrum/nulla/tellus.xml",
  },
  {
    id: 147,
    displayName: "Kate",
    username: "koehme42",
    avatarUrl:
      "https://comsenz.com/nulla/justo/aliquam/quis/turpis/eget/elit.png",
  },
  {
    id: 148,
    displayName: "Lurline",
    username: "lgeary43",
    avatarUrl: "http://adobe.com/in/tempus.json",
  },
  {
    id: 149,
    displayName: "Ruthe",
    username: "rramshay44",
    avatarUrl: "http://shinystat.com/amet.jpg",
  },
  {
    id: 150,
    displayName: "Desiri",
    username: "dpordall45",
    avatarUrl:
      "http://addtoany.com/platea/dictumst/etiam/faucibus/cursus/urna/ut.jsp",
  },
];

export const mockFriendProfile: FriendProfile = {
  username: "facoleur",
  avatarUrl: "https://github.com/shadcn.png",
  status: "online",
  displayName: "Facoleur",
  bio: "I am a software engineer",
};

export const mockVoiceParticipants: VoiceParticipant[] = [
  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },
  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },

  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },

  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },

  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },

  {
    username: "facoleur!",
    avatarUrl: "https://github.com/shadcn.png",
    isSpeaking: true,
  },
];

export const mockDms: DirectMessage[] = [
  {
    id: "dm-1",
    recipientId: 1,
    recipientDisplayName: "Marline",
    recipientUsername: "mjacmard0",
    recipientAvatarUrl: "https://github.com/vercel.png",
    recipientStatus: "online",
    lastMessagePreview: "Hey! How's the project going?",
    lastMessageAt: new Date("2026-01-30T14:30:00Z"),
    unreadCount: 2,
  },
  {
    id: "dm-2",
    recipientId: 2,
    recipientDisplayName: "Feodor",
    recipientUsername: "fmcclancy1",
    recipientAvatarUrl: "https://github.com/tailwindlabs.png",
    recipientStatus: "offline",
    lastMessagePreview: "Let me know when you're free",
    lastMessageAt: new Date("2026-01-30T10:15:00Z"),
  },
  {
    id: "dm-3",
    recipientId: 3,
    recipientDisplayName: "Lindie",
    recipientUsername: "lburress2",
    recipientAvatarUrl: "https://github.com/gaearon.png",
    recipientStatus: "online",
    lastMessagePreview: "Thanks for the help!",
    lastMessageAt: new Date("2026-01-29T18:45:00Z"),
  },
  {
    id: "dm-4",
    recipientId: 4,
    recipientDisplayName: "Angela",
    recipientUsername: "ajankin3",
    recipientAvatarUrl: "https://github.com/shadcn.png",
    recipientStatus: "online",
  },
  {
    id: "dm-5",
    recipientId: 5,
    recipientDisplayName: "Malva",
    recipientUsername: "mtomini4",
    recipientAvatarUrl: "https://github.com/kentcdodds.png",
    recipientStatus: "offline",
    lastMessagePreview: "See you tomorrow!",
    lastMessageAt: new Date("2026-01-28T09:00:00Z"),
  },
];
