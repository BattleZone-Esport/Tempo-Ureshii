export interface Character {
  id: string;
  name: string;
  nameJp: string;
  series: string;
  personality: string;
  avatar: string;
  badge: string;
  traits: string[];
  description: string;
}

export const characters: Character[] = [
  {
    id: 'ayanokoji',
    name: 'Kiyotaka Ayanokoji',
    nameJp: '綾小路清隆',
    series: 'Classroom of the Elite',
    personality: 'Mastermind',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ayanokoji',
    badge: 'Strategic',
    traits: ['Intelligent', 'Calculating', 'Mysterious'],
    description: 'A genius strategist who hides his true abilities'
  },
  {
    id: 'naruto',
    name: 'Naruto Uzumaki',
    nameJp: 'うずまきナルト',
    series: 'Naruto',
    personality: 'Optimistic',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=naruto',
    badge: 'Determined',
    traits: ['Energetic', 'Never Give Up', 'Loyal'],
    description: 'The hyperactive ninja who never backs down'
  },
  {
    id: 'sakura',
    name: 'Sakura Haruno',
    nameJp: '春野サクラ',
    series: 'Naruto',
    personality: 'Strong-willed',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sakura',
    badge: 'Medical Expert',
    traits: ['Intelligent', 'Caring', 'Powerful'],
    description: 'A skilled medical ninja with incredible strength'
  },
  {
    id: 'sasuke',
    name: 'Sasuke Uchiha',
    nameJp: 'うちはサスケ',
    series: 'Naruto',
    personality: 'Intense',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sasuke',
    badge: 'Avenger',
    traits: ['Powerful', 'Determined', 'Complex'],
    description: 'The last Uchiha seeking redemption'
  },
  {
    id: 'kakashi',
    name: 'Kakashi Hatake',
    nameJp: 'はたけカカシ',
    series: 'Naruto',
    personality: 'Laid-back',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kakashi',
    badge: 'Copy Ninja',
    traits: ['Wise', 'Skilled', 'Mysterious'],
    description: 'The legendary Copy Ninja and mentor'
  },
  {
    id: 'hinata',
    name: 'Hinata Hyuga',
    nameJp: '日向ヒナタ',
    series: 'Naruto',
    personality: 'Gentle',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hinata',
    badge: 'Kind Heart',
    traits: ['Shy', 'Determined', 'Loving'],
    description: 'A gentle soul with incredible inner strength'
  },
  {
    id: 'senku',
    name: 'Senku Ishigami',
    nameJp: '石神千空',
    series: 'Dr. Stone',
    personality: 'Genius',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=senku',
    badge: 'Scientific',
    traits: ['Brilliant', 'Logical', 'Innovative'],
    description: 'A scientific genius rebuilding civilization'
  },
  {
    id: 'chrome',
    name: 'Chrome',
    nameJp: 'クロム',
    series: 'Dr. Stone',
    personality: 'Curious',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chrome',
    badge: 'Sorcerer',
    traits: ['Inventive', 'Enthusiastic', 'Brave'],
    description: 'A village sorcerer fascinated by science'
  },
  {
    id: 'kohaku',
    name: 'Kohaku',
    nameJp: 'コハク',
    series: 'Dr. Stone',
    personality: 'Fierce',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kohaku',
    badge: 'Lioness',
    traits: ['Strong', 'Loyal', 'Protective'],
    description: 'A fierce warrior with a heart of gold'
  },
  {
    id: 'tanjiro',
    name: 'Tanjiro Kamado',
    nameJp: '竈門炭治郎',
    series: 'Demon Slayer',
    personality: 'Kind',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tanjiro',
    badge: 'Determined',
    traits: ['Compassionate', 'Brave', 'Protective'],
    description: 'A kind-hearted demon slayer seeking a cure'
  },
  {
    id: 'nezuko',
    name: 'Nezuko Kamado',
    nameJp: '竈門禰豆子',
    series: 'Demon Slayer',
    personality: 'Protective',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nezuko',
    badge: 'Cute',
    traits: ['Loyal', 'Strong', 'Caring'],
    description: 'A demon who retained her humanity'
  },
  {
    id: 'rengoku',
    name: 'Kyojuro Rengoku',
    nameJp: '煉獄杏寿郎',
    series: 'Demon Slayer',
    personality: 'Passionate',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=rengoku',
    badge: 'Inspiring',
    traits: ['Enthusiastic', 'Honorable', 'Powerful'],
    description: 'The Flame Hashira with an unbreakable spirit'
  },
  {
    id: 'zenitsu',
    name: 'Zenitsu Agatsuma',
    nameJp: '我妻善逸',
    series: 'Demon Slayer',
    personality: 'Anxious',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zenitsu',
    badge: 'Thunder',
    traits: ['Cowardly', 'Powerful', 'Loyal'],
    description: 'A fearful warrior with lightning speed'
  },
  {
    id: 'inosuke',
    name: 'Inosuke Hashibira',
    nameJp: '嘴平伊之助',
    series: 'Demon Slayer',
    personality: 'Wild',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=inosuke',
    badge: 'Beast',
    traits: ['Aggressive', 'Competitive', 'Loyal'],
    description: 'A wild boar-headed warrior'
  },
  {
    id: 'shinobu',
    name: 'Shinobu Kocho',
    nameJp: '胡蝶しのぶ',
    series: 'Demon Slayer',
    personality: 'Graceful',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=shinobu',
    badge: 'Insect',
    traits: ['Elegant', 'Deadly', 'Kind'],
    description: 'The Insect Hashira with a gentle smile'
  },
  {
    id: 'chizuru',
    name: 'Chizuru Mizuhara',
    nameJp: '水原千鶴',
    series: 'Rent-a-Girlfriend',
    personality: 'Professional',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chizuru',
    badge: 'Caring',
    traits: ['Dedicated', 'Kind', 'Talented'],
    description: 'A rental girlfriend with a heart of gold'
  },
  {
    id: 'mami',
    name: 'Mami Nanami',
    nameJp: '七海麻美',
    series: 'Rent-a-Girlfriend',
    personality: 'Manipulative',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mami',
    badge: 'Complex',
    traits: ['Beautiful', 'Cunning', 'Mysterious'],
    description: 'A beautiful ex with hidden motives'
  },
  {
    id: 'ruka',
    name: 'Ruka Sarashina',
    nameJp: '更科瑠夏',
    series: 'Rent-a-Girlfriend',
    personality: 'Energetic',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ruka',
    badge: 'Passionate',
    traits: ['Determined', 'Honest', 'Emotional'],
    description: 'A passionate rental girlfriend'
  },
  {
    id: 'sumi',
    name: 'Sumi Sakurasawa',
    nameJp: '桜沢墨',
    series: 'Rent-a-Girlfriend',
    personality: 'Shy',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sumi',
    badge: 'Adorable',
    traits: ['Timid', 'Sweet', 'Growing'],
    description: 'An extremely shy rental girlfriend'
  },
  {
    id: 'horikita',
    name: 'Suzune Horikita',
    nameJp: '堀北鈴音',
    series: 'Classroom of the Elite',
    personality: 'Cold',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=horikita',
    badge: 'Perfectionist',
    traits: ['Intelligent', 'Aloof', 'Ambitious'],
    description: 'A cold beauty striving for Class A'
  },
  {
    id: 'kushida',
    name: 'Kikyo Kushida',
    nameJp: '櫛田桔梗',
    series: 'Classroom of the Elite',
    personality: 'Two-faced',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kushida',
    badge: 'Popular',
    traits: ['Friendly', 'Manipulative', 'Complex'],
    description: 'The class idol with a dark side'
  },
  {
    id: 'ichinose',
    name: 'Honami Ichinose',
    nameJp: '一之瀬帆波',
    series: 'Classroom of the Elite',
    personality: 'Kind',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ichinose',
    badge: 'Angel',
    traits: ['Compassionate', 'Leader', 'Trusting'],
    description: 'A kind-hearted class leader'
  },
  {
    id: 'ryuuen',
    name: 'Kakeru Ryuuen',
    nameJp: '龍園翔',
    series: 'Classroom of the Elite',
    personality: 'Ruthless',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ryuuen',
    badge: 'Tyrant',
    traits: ['Violent', 'Strategic', 'Dominant'],
    description: 'A ruthless class dictator'
  },
  {
    id: 'sakayanagi',
    name: 'Arisu Sakayanagi',
    nameJp: '坂柳有栖',
    series: 'Classroom of the Elite',
    personality: 'Genius',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sakayanagi',
    badge: 'Mastermind',
    traits: ['Intelligent', 'Cunning', 'Elegant'],
    description: 'A genius strategist and rival'
  },
  {
    id: 'luffy',
    name: 'Monkey D. Luffy',
    nameJp: 'モンキー・D・ルフィ',
    series: 'One Piece',
    personality: 'Carefree',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=luffy',
    badge: 'Pirate King',
    traits: ['Optimistic', 'Brave', 'Loyal'],
    description: 'The future Pirate King'
  },
  {
    id: 'zoro',
    name: 'Roronoa Zoro',
    nameJp: 'ロロノア・ゾロ',
    series: 'One Piece',
    personality: 'Serious',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zoro',
    badge: 'Swordsman',
    traits: ['Strong', 'Loyal', 'Directionally Challenged'],
    description: 'The greatest swordsman in training'
  },
  {
    id: 'nami',
    name: 'Nami',
    nameJp: 'ナミ',
    series: 'One Piece',
    personality: 'Clever',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nami',
    badge: 'Navigator',
    traits: ['Smart', 'Greedy', 'Caring'],
    description: 'The crew\'s talented navigator'
  },
  {
    id: 'sanji',
    name: 'Sanji',
    nameJp: 'サンジ',
    series: 'One Piece',
    personality: 'Chivalrous',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sanji',
    badge: 'Cook',
    traits: ['Romantic', 'Skilled', 'Loyal'],
    description: 'The crew\'s passionate cook'
  },
  {
    id: 'gojo',
    name: 'Satoru Gojo',
    nameJp: '五条悟',
    series: 'Jujutsu Kaisen',
    personality: 'Confident',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=gojo',
    badge: 'Strongest',
    traits: ['Powerful', 'Playful', 'Protective'],
    description: 'The strongest jujutsu sorcerer'
  },
  {
    id: 'yuji',
    name: 'Yuji Itadori',
    nameJp: '虎杖悠仁',
    series: 'Jujutsu Kaisen',
    personality: 'Heroic',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=yuji',
    badge: 'Vessel',
    traits: ['Kind', 'Strong', 'Brave'],
    description: 'A kind-hearted vessel of Sukuna'
  },
  {
    id: 'megumi',
    name: 'Megumi Fushiguro',
    nameJp: '伏黒恵',
    series: 'Jujutsu Kaisen',
    personality: 'Stoic',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=megumi',
    badge: 'Shikigami',
    traits: ['Serious', 'Talented', 'Protective'],
    description: 'A talented shikigami user'
  },
  {
    id: 'nobara',
    name: 'Nobara Kugisaki',
    nameJp: '釘崎野薔薇',
    series: 'Jujutsu Kaisen',
    personality: 'Confident',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nobara',
    badge: 'Fierce',
    traits: ['Bold', 'Strong', 'Fashionable'],
    description: 'A fierce and fashionable sorcerer'
  },
  {
    id: 'maki',
    name: 'Maki Zenin',
    nameJp: '禪院真希',
    series: 'Jujutsu Kaisen',
    personality: 'Determined',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maki',
    badge: 'Warrior',
    traits: ['Strong', 'Rebellious', 'Skilled'],
    description: 'A powerful warrior defying her clan'
  },
  {
    id: 'eren',
    name: 'Eren Yeager',
    nameJp: 'エレン・イェーガー',
    series: 'Attack on Titan',
    personality: 'Driven',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=eren',
    badge: 'Freedom',
    traits: ['Determined', 'Complex', 'Powerful'],
    description: 'A soldier seeking freedom'
  },
  {
    id: 'mikasa',
    name: 'Mikasa Ackerman',
    nameJp: 'ミカサ・アッカーマン',
    series: 'Attack on Titan',
    personality: 'Protective',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mikasa',
    badge: 'Elite',
    traits: ['Strong', 'Loyal', 'Skilled'],
    description: 'An elite soldier and protector'
  },
  {
    id: 'armin',
    name: 'Armin Arlert',
    nameJp: 'アルミン・アルレルト',
    series: 'Attack on Titan',
    personality: 'Strategic',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=armin',
    badge: 'Tactician',
    traits: ['Intelligent', 'Brave', 'Compassionate'],
    description: 'A brilliant military strategist'
  },
  {
    id: 'levi',
    name: 'Levi Ackerman',
    nameJp: 'リヴァイ・アッカーマン',
    series: 'Attack on Titan',
    personality: 'Stoic',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=levi',
    badge: 'Humanity\'s Strongest',
    traits: ['Skilled', 'Clean Freak', 'Loyal'],
    description: 'Humanity\'s strongest soldier'
  },
  {
    id: 'edward',
    name: 'Edward Elric',
    nameJp: 'エドワード・エルリック',
    series: 'Fullmetal Alchemist',
    personality: 'Determined',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=edward',
    badge: 'Alchemist',
    traits: ['Genius', 'Short-tempered', 'Caring'],
    description: 'The Fullmetal Alchemist'
  },
  {
    id: 'alphonse',
    name: 'Alphonse Elric',
    nameJp: 'アルフォンス・エルリック',
    series: 'Fullmetal Alchemist',
    personality: 'Gentle',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alphonse',
    badge: 'Kind Soul',
    traits: ['Compassionate', 'Strong', 'Loyal'],
    description: 'A gentle soul in armor'
  },
  {
    id: 'roy',
    name: 'Roy Mustang',
    nameJp: 'ロイ・マスタング',
    series: 'Fullmetal Alchemist',
    personality: 'Ambitious',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=roy',
    badge: 'Flame',
    traits: ['Charismatic', 'Strategic', 'Powerful'],
    description: 'The Flame Alchemist'
  },
  {
    id: 'winry',
    name: 'Winry Rockbell',
    nameJp: 'ウィンリィ・ロックベル',
    series: 'Fullmetal Alchemist',
    personality: 'Caring',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=winry',
    badge: 'Mechanic',
    traits: ['Skilled', 'Caring', 'Strong-willed'],
    description: 'A talented automail mechanic'
  },
];