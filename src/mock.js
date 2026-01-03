// Mock data for Fakebook

export const FAKE_POSTS = [
  {
    id: 1,
    author: "Elon Tusk",
    avatar: "https://i.pravatar.cc/150?img=12",
    timestamp: "2 hours ago",
    content: "Just bought Twitter for $44 billion in Monopoly money. They accepted it. Business is easy! 💰",
    likes: 42069,
    comments: 1337,
    shares: 999,
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600"
  },
  {
    id: 2,
    author: "Karen McComplain",
    avatar: "https://i.pravatar.cc/150?img=45",
    timestamp: "5 minutes ago",
    content: "I DEMAND to speak to the manager of the Internet! This is unacceptable! My post only got 3 likes!",
    likes: 666,
    comments: 420,
    shares: 69
  },
  {
    id: 3,
    author: "Dr. Fake News PhD",
    avatar: "https://i.pravatar.cc/150?img=33",
    timestamp: "1 day ago",
    content: "BREAKING: Scientists discover that 100% of people who drink water eventually die. Stay safe, avoid H2O! 🚫💧",
    likes: 9999,
    comments: 8888,
    shares: 7777,
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600"
  },
  {
    id: 4,
    author: "Billionaire Mindset",
    avatar: "https://i.pravatar.cc/150?img=68",
    timestamp: "3 hours ago",
    content: "Woke up at 3 AM, did 500 pushups, read 47 books, started 3 companies, and it's only 3:05 AM. You're just not hustling hard enough! 💪 #GrindNeverStops",
    likes: 15000,
    comments: 2500,
    shares: 1200
  },
  {
    id: 5,
    author: "Definitely Not A Robot",
    avatar: "https://i.pravatar.cc/150?img=52",
    timestamp: "10 minutes ago",
    content: "Hello fellow humans! I too enjoy consuming nutrients and performing recreational activities. Let us engage in human conversation! 🤖❌ I mean... 😊✅",
    likes: 404,
    comments: 500,
    shares: 100
  }
];

export const FAKE_MARKETPLACE_ITEMS = [
  {
    id: 1,
    title: "Invisible Clothes",
    price: "$999",
    description: "Emperor's New Clothes - Premium Edition! You can't see them because they're THAT exclusive!",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=300",
    category: "get-scammed"
  },
  {
    id: 2,
    title: "Cryptocurrency Made of Chocolate",
    price: "$0.0001",
    description: "It's melting! Buy now before it's gone! (Literally)",
    image: "https://images.unsplash.com/photo-1511911063855-2bf39afa5b2e?w=300",
    category: "get-scammed"
  },
  {
    id: 3,
    title: "WiFi Seeds",
    price: "$50/pack",
    description: "Plant these and grow your own internet! 100% organic WiFi! 📡🌱",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=300",
    category: "scam-others"
  },
  {
    id: 4,
    title: "Pre-Owned Air",
    price: "$5/jar",
    description: "Breathed by celebrities! Collector's edition air from 2019!",
    image: "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?w=300",
    category: "scam-others"
  },
  {
    id: 5,
    title: "Dehydrated Water",
    price: "$20",
    description: "Just add water! Perfect for camping and emergencies!",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300",
    category: "get-scammed"
  },
  {
    id: 6,
    title: "Diet Water",
    price: "$15",
    description: "50% less water than regular water! Lose weight instantly!",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300",
    category: "scam-others"
  }
];

export const FAKE_NOTIFICATIONS = [
  {
    id: 1,
    type: "like",
    message: "Nobody liked your post. Not even your mom.",
    time: "Just now",
    read: false
  },
  {
    id: 2,
    type: "comment",
    message: "Karen McComplain wants to speak to your manager about your post",
    time: "5 minutes ago",
    read: false
  },
  {
    id: 3,
    type: "friend",
    message: "Your ex started following you. Hide your good photos!",
    time: "1 hour ago",
    read: false
  },
  {
    id: 4,
    type: "tag",
    message: "You were tagged in a photo that makes you look terrible",
    time: "2 hours ago",
    read: true
  },
  {
    id: 5,
    type: "memory",
    message: "Remember when you posted that cringe thing 5 years ago? We do.",
    time: "1 day ago",
    read: true
  }
];

export const SAVAGE_LOGIN_MESSAGES = [
  "Wait... did you actually think this was real? LOL go in anyway 😂",
  "Congrats! You just logged into a fake social network. Your life choices though... 🤔",
  "Did you actually type a password? Bro, this is FAKEBOOK 💀",
  "Successfully logged in to nowhere! Welcome to the void! 🎭",
  "Your data is now secure in our imaginary servers! Proceed! 🤡",
  "Login successful! Your fake credentials have been fake-verified! 🎪"
];

export const getRandomSavageMessage = () => {
  return SAVAGE_LOGIN_MESSAGES[Math.floor(Math.random() * SAVAGE_LOGIN_MESSAGES.length)];
};