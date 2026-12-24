
const merryTemplates = [
  { id: "winter-elegance", name: "Winter Elegance", category: "classic", kicker: "SEASON'S GREETINGS", title: "Winter\nWonderland", subtitle: "Wishing you a season filled with warmth and wonder.", bg: "#14251f", text: "#f5ead7", accent: "#c9aa72", style: "classic" },
  { id: "golden-christmas", name: "Golden Christmas", category: "classic", kicker: "A TIME TO CELEBRATE", title: "Merry\nChristmas", subtitle: "May your days be merry and bright.", bg: "#302116", text: "#f8e9c9", accent: "#d9b56e", style: "classic" },
  { id: "holly-and-ivy", name: "Holly & Ivy", category: "classic", kicker: "WITH LOVE", title: "Joy to\nthe World", subtitle: "Sending love and happiness your way.", bg: "#173b2c", text: "#f4ead8", accent: "#d7b77d", style: "classic" },
  { id: "evergreen-wishes", name: "Evergreen Wishes", category: "classic", kicker: "CHRISTMAS COLLECTION", title: "Peace &\nJoy", subtitle: "May peace and joy find their way to you.", bg: "#20362b", text: "#f0e7d4", accent: "#b6c59b", style: "classic" },
  { id: "red-ribbon", name: "Red Ribbon", category: "classic", kicker: "A LITTLE CHRISTMAS MAGIC", title: "Merry\nEverything", subtitle: "Wishing you all the magic of the season.", bg: "#54242a", text: "#fff0dc", accent: "#e4c38c", style: "classic" },
  { id: "midnight-gold", name: "Midnight Gold", category: "classic", kicker: "DECEMBER 25", title: "The Magic\nof Christmas", subtitle: "May your heart be full of light.", bg: "#101a2c", text: "#f5e9cb", accent: "#d5b36c", style: "classic" },

  { id: "modern-merry", name: "Modern Merry", category: "modern", kicker: "HELLO, DECEMBER", title: "MERRY\n& BRIGHT.", subtitle: "Good vibes. Warm hearts. Christmas magic.", bg: "#d7e2d3", text: "#18382d", accent: "#b15b48", style: "modern" },
  { id: "christmas-pop", name: "Christmas Pop", category: "modern", kicker: "THE MOST WONDERFUL TIME", title: "LET IT\nSNOW!", subtitle: "Make memories. Spread happiness.", bg: "#b83c40", text: "#fff5e7", accent: "#f3d18b", style: "modern" },
  { id: "festive-type", name: "Festive Type", category: "modern", kicker: "DECEMBER EDITION", title: "CHRISTMAS\nIS HERE.", subtitle: "A little sparkle goes a long way.", bg: "#f0dcb8", text: "#733c30", accent: "#a24d3e", style: "modern" },
  { id: "green-mood", name: "Green Mood", category: "modern", kicker: "HOLIDAY MODE: ON", title: "FEEL THE\nJOY.", subtitle: "Here's to love, laughter and good times.", bg: "#244c3a", text: "#f4f0d9", accent: "#e0bd77", style: "modern" },
  { id: "candy-cane", name: "Candy Cane", category: "modern", kicker: "SWEET HOLIDAY WISHES", title: "SWEET\nSEASON!", subtitle: "Hope your Christmas is extra sweet.", bg: "#f2e8d9", text: "#a6333b", accent: "#317354", style: "modern" },
  { id: "holiday-club", name: "Holiday Club", category: "modern", kicker: "EST. DECEMBER 25", title: "THE\nHOLIDAY\nCLUB", subtitle: "You are officially invited to celebrate.", bg: "#26334b", text: "#f5e9d3", accent: "#d6a86e", style: "modern" },

  { id: "quiet-christmas", name: "Quiet Christmas", category: "minimal", kicker: "DECEMBER 25", title: "A quiet\nkind of joy", subtitle: "Wishing you warmth, peace and togetherness.", bg: "#e8e1d3", text: "#34463b", accent: "#9c7955", style: "minimal" },
  { id: "simple-wishes", name: "Simple Wishes", category: "minimal", kicker: "WITH WARMTH", title: "Merry\nChristmas.", subtitle: "All my love, this holiday season.", bg: "#eee8dd", text: "#694b3b", accent: "#a68a68", style: "minimal" },
  { id: "snowfall", name: "Soft Snowfall", category: "minimal", kicker: "A WINTER WISH", title: "Let it\nsnow", subtitle: "May the little things bring you joy.", bg: "#dce6e7", text: "#334b57", accent: "#879eaa", style: "minimal" },
  { id: "cream-and-pine", name: "Cream & Pine", category: "minimal", kicker: "SEASON OF GIVING", title: "Peace.\nLove.\nJoy.", subtitle: "The best gifts are the ones we share.", bg: "#e7e2d2", text: "#36513e", accent: "#a88c5e", style: "minimal" },
  { id: "little-star", name: "Little Star", category: "minimal", kicker: "A SPECIAL WISH", title: "Shine on,\nlittle star.", subtitle: "May your holidays be full of light.", bg: "#182438", text: "#f0e8d7", accent: "#d7bd83", style: "minimal" },
  { id: "warm-moments", name: "Warm Moments", category: "minimal", kicker: "FROM MY HEART", title: "Warm\nmoments.", subtitle: "Here's to the memories that matter most.", bg: "#e6d2c0", text: "#694638", accent: "#b17b5d", style: "minimal" },

  { id: "santa-is-coming", name: "Santa Is Coming", category: "festive", kicker: "NORTH POLE EXPRESS", title: "Santa is\ncoming!", subtitle: "Hope your Christmas is full of surprises.", bg: "#812f35", text: "#fff1d8", accent: "#e6c783", style: "festive" },
  { id: "enchanted-forest", name: "Enchanted Forest", category: "festive", kicker: "A WINTER FAIRYTALE", title: "Into the\nEnchanted\nForest", subtitle: "Where every little light tells a story.", bg: "#142d26", text: "#f1e8d1", accent: "#c7a66d", style: "festive" },
  { id: "christmas-lights", name: "Christmas Lights", category: "festive", kicker: "LIGHT UP THE SEASON", title: "Sparkle\nall the way", subtitle: "May your world glow with happiness.", bg: "#1b263c", text: "#fff0d5", accent: "#e6b86d", style: "festive" },
  { id: "gingerbread", name: "Gingerbread House", category: "festive", kicker: "BAKED WITH LOVE", title: "A Sweet\nChristmas", subtitle: "Sending you a little extra sweetness.", bg: "#67412f", text: "#f8e8d0", accent: "#e5bd86", style: "festive" },
  { id: "holly-night", name: "Holly Night", category: "festive", kicker: "UNDER THE STARS", title: "A Very\nMerry Night", subtitle: "May your night be magical and bright.", bg: "#25213d", text: "#f5e8d5", accent: "#c6a7cf", style: "festive" },
  { id: "holiday-cheer", name: "Holiday Cheer", category: "festive", kicker: "SPREAD THE CHEER", title: "Cheers to\nChristmas!", subtitle: "Celebrate the joy of being together.", bg: "#9a4a38", text: "#fff2dc", accent: "#f0d18b", style: "festive" }

  , {
    id: "burgundy-snowflake",
    name: "Burgundy Snowflake",
    category: "classic",
    kicker: "SEASON'S GREETINGS",
    title: "Merry\nChristmas",
    subtitle: "May your holidays be filled with warmth and wonder.",
    bg: "#722b35",
    text: "#fff5e9",
    accent: "#e6c99b",
    style: "classic"
  },
  {
    id: "vintage-postcard",
    name: "Vintage Christmas Postcard",
    category: "classic",
    kicker: "GREETINGS FROM THE NORTH POLE",
    title: "Christmas\nGreetings",
    subtitle: "Sending you love from our little winter wonderland.",
    bg: "#183b2d",
    text: "#f4e9d2",
    accent: "#c9a66b",
    style: "classic"
  },
  {
    id: "classic-christmas",
    name: "Classic Christmas Tree",
    category: "classic",
    kicker: "THE MOST WONDERFUL TIME",
    title: "Merry\nChristmas",
    subtitle: "Wishing you a beautiful Christmas and a happy New Year.",
    bg: "#eee5d4",
    text: "#a52f32",
    accent: "#286044",
    style: "classic"
  },
  {
    id: "midnight-christmas",
    name: "Midnight Christmas Tree",
    category: "festive",
    kicker: "A NIGHT OF MAGIC",
    title: "Christmas\nMagic",
    subtitle: "May your season shine with happiness.",
    bg: "#14223d",
    text: "#fff1d5",
    accent: "#d8ad63",
    style: "festive"
  },
  {
    id: "vintage-holly",
    name: "Vintage Holly & Bow",
    category: "classic",
    kicker: "A CHRISTMAS WISH",
    title: "Joy to\nthe World",
    subtitle: "May love and joy surround you this Christmas.",
    bg: "#f1e6d2",
    text: "#a32f35",
    accent: "#356044",
    style: "classic"
  },
  {
    id: "winter-wonderland",
    name: "Winter Wonderland",
    category: "festive",
    kicker: "A WINTER GREETING",
    title: "Winter\nWonderland",
    subtitle: "Wishing you a peaceful and magical Christmas.",
    bg: "#b9d0dd",
    text: "#18334b",
    accent: "#f7f0df",
    style: "festive"
  },
  {
    id: "christmas-snowglobe",
    name: "Christmas Snow Globe",
    category: "modern",
    kicker: "A LITTLE WORLD OF MAGIC",
    title: "Let it\nSnow!",
    subtitle: "Sending you a snow globe full of Christmas wishes.",
    bg: "#e7d5b7",
    text: "#633c36",
    accent: "#a83e43",
    style: "modern"
  }
];
