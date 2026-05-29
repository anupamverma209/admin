import { Verified } from "lucide-react";




export const demoOrders = [
  {
    id: "O123",
    user: "Amar Sharma",
    products: ["Handmade Wooden Bowl", "Brass Decorative Lamp"],
    total: 1898,
    status: "Pending",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-08" }
    ]
  },
  {
    id: "O124",
    user: "Riya Jain",
    products: ["Bamboo Fruit Basket"],
    total: 349,
    status: "Shipped",
    paymentStatus: "Unpaid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-07" },
      { status: "Shipped", date: "2025-07-08" }
    ]
  },
  {
    id: "O125",
    user: "Arjun Mehta",
    products: ["Brass Decorative Lamp", "Bamboo Fruit Basket"],
    total: 1648,
    status: "Delivered",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-06" },
      { status: "Shipped", date: "2025-07-07" },
      { status: "Delivered", date: "2025-07-09" }
    ]
  },
  {
    id: "O126",
    user: "Neha Verma",
    products: ["Handmade Wooden Bowl"],
    total: 599,
    status: "Cancelled",
    paymentStatus: "Refunded",
    refunded: true,
    refund: { amount: 599, date: "2025-07-09" },
    statusHistory: [
      { status: "Pending", date: "2025-07-07" },
      { status: "Cancelled", date: "2025-07-08" }
    ]
  },
  {
    id: "O127",
    user: "Nikita Thakur",
    products: ["Wooden Tray"],
    total: 799,
    status: "Delivered",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-04" },
      { status: "Shipped", date: "2025-07-05" },
      { status: "Delivered", date: "2025-07-06" }
    ]
  },
  {
    id: "O128",
    user: "Mohit Garg",
    products: ["Bamboo Coasters", "Decorative Plate"],
    total: 1249,
    status: "Shipped",
    paymentStatus: "Unpaid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-08" },
      { status: "Shipped", date: "2025-07-09" }
    ]
  },
  {
    id: "O129",
    user: "Poonam Yadav",
    products: ["Handcrafted Photo Frame"],
    total: 699,
    status: "Cancelled",
    paymentStatus: "Refunded",
    refunded: true,
    refund: { amount: 699, date: "2025-07-10" },
    statusHistory: [
      { status: "Pending", date: "2025-07-08" },
      { status: "Cancelled", date: "2025-07-09" }
    ]
  },
  {
    id: "O130",
    user: "Ajay Chauhan",
    products: ["Clay Mug", "Wooden Pen Holder"],
    total: 1120,
    status: "Delivered",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-07" },
      { status: "Shipped", date: "2025-07-08" },
      { status: "Delivered", date: "2025-07-10" }
    ]
  },
  {
    id: "O131",
    user: "Swati Bansal",
    products: ["Woven Basket"],
    total: 499,
    status: "Pending",
    paymentStatus: "Unpaid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-09" }
    ]
  },
  {
    id: "O132",
    user: "Aditya Singh",
    products: ["Copper Water Bottle"],
    total: 1349,
    status: "Shipped",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-08" },
      { status: "Shipped", date: "2025-07-09" }
    ]
  },
  {
    id: "O133",
    user: "Kritika Mehra",
    products: ["Handmade Rug"],
    total: 2499,
    status: "Delivered",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-05" },
      { status: "Shipped", date: "2025-07-06" },
      { status: "Delivered", date: "2025-07-08" }
    ]
  },
  {
    id: "O134",
    user: "Dhruv Jain",
    products: ["Terracotta Vase"],
    total: 899,
    status: "Cancelled",
    paymentStatus: "Refunded",
    refunded: true,
    refund: { amount: 899, date: "2025-07-09" },
    statusHistory: [
      { status: "Pending", date: "2025-07-07" },
      { status: "Cancelled", date: "2025-07-08" }
    ]
  },
  {
    id: "O135",
    user: "Tina Kapoor",
    products: ["Brass Tray", "Handwoven Mat"],
    total: 1999,
    status: "Delivered",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-06" },
      { status: "Shipped", date: "2025-07-07" },
      { status: "Delivered", date: "2025-07-09" }
    ]
  },
  {
    id: "O136",
    user: "Ramesh Thakur",
    products: ["Wooden Wall Clock"],
    total: 1290,
    status: "Pending",
    paymentStatus: "Unpaid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-09" }
    ]
  },
  {
    id: "O137",
    user: "Divya Joshi",
    products: ["Ceramic Plate Set"],
    total: 1799,
    status: "Shipped",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-08" },
      { status: "Shipped", date: "2025-07-09" }
    ]
  },
  {
    id: "O138",
    user: "Ravi Khandelwal",
    products: ["Bamboo Wind Chime"],
    total: 399,
    status: "Delivered",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-07" },
      { status: "Shipped", date: "2025-07-08" },
      { status: "Delivered", date: "2025-07-09" }
    ]
  },
  {
    id: "O139",
    user: "Sonal Verma",
    products: ["Handwoven Basket"],
    total: 599,
    status: "Cancelled",
    paymentStatus: "Refunded",
    refunded: true,
    refund: { amount: 599, date: "2025-07-10" },
    statusHistory: [
      { status: "Pending", date: "2025-07-08" },
      { status: "Cancelled", date: "2025-07-09" }
    ]
  },
  {
    id: "O140",
    user: "Manish Agarwal",
    products: ["Copper Glass Set"],
    total: 1599,
    status: "Delivered",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-05" },
      { status: "Shipped", date: "2025-07-06" },
      { status: "Delivered", date: "2025-07-08" }
    ]
  },
  {
    id: "O141",
    user: "Preeti Sinha",
    products: ["Terracotta Sculpture"],
    total: 2199,
    status: "Pending",
    paymentStatus: "Unpaid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-09" }
    ]
  },
  {
    id: "O142",
    user: "Kunal Batra",
    products: ["Clay Flower Pot"],
    total: 749,
    status: "Shipped",
    paymentStatus: "Paid",
    refunded: false,
    statusHistory: [
      { status: "Pending", date: "2025-07-08" },
      { status: "Shipped", date: "2025-07-09" }
    ]
  }
];



export const demoUsers = [
  { id: "U1", name: "Riya Jain", email: "riya@email.com", phone: "9876543210", status: "active", verified: true, blocked: false },
  { id: "U2", name: "Arjun Mehta", email: "arjun@email.com", phone: "9876543211", status: "active", verified: true, blocked: false },
  { id: "U3", name: "Neha Verma", email: "neha@email.com", phone: "9876543212", status: "blocked", verified: false, blocked: true },
  { id: "U4", name: "Amit Singh", email: "amit@email.com", phone: "9876543213", status: "active", verified: true, blocked: false },
  { id: "U5", name: "Priya Kumari", email: "priya@email.com", phone: "9876543214", status: "active", verified: false, blocked: false },
  { id: "U6", name: "Karan Patel", email: "karan@email.com", phone: "9876543215", status: "blocked", verified: true, blocked: true },
  { id: "U7", name: "Sneha Reddy", email: "sneha@email.com", phone: "9876543216", status: "active", verified: true, blocked: false },
  { id: "U8", name: "Rohit Yadav", email: "rohit@email.com", phone: "9876543217", status: "active", verified: false, blocked: false },
  { id: "U9", name: "Divya Sharma", email: "divya@email.com", phone: "9876543218", status: "blocked", verified: false, blocked: true },
  { id: "U10", name: "Harshit Chauhan", email: "harshit@email.com", phone: "9876543219", status: "active", verified: false, blocked: false },
  { id: "U11", name: "Meera Joshi", email: "meera@email.com", phone: "9876543220", status: "active", verified: true, blocked: false },
  { id: "U12", name: "Nikhil Bansal", email: "nikhil@email.com", phone: "9876543221", status: "active", verified: true, blocked: false },
  { id: "U13", name: "Tanvi Gupta", email: "tanvi@email.com", phone: "9876543222", status: "active", verified: true, blocked: false },
  { id: "U14", name: "Sameer Khan", email: "sameer@email.com", phone: "9876543223", status: "active", verified: false, blocked: false },
  { id: "U15", name: "Aarav Kapoor", email: "aarav@email.com", phone: "9876543224", status: "blocked", verified: true, blocked: true },
  { id: "U16", name: "Simran Kaur", email: "simran@email.com", phone: "9876543225", status: "active", verified: true, blocked: false },
  { id: "U17", name: "Vikram Raj", email: "vikram@email.com", phone: "9876543226", status: "active", verified: false, blocked: false },
  { id: "U18", name: "Jaya Desai", email: "jaya@email.com", phone: "9876543227", status: "active", verified: true, blocked: false },
  { id: "U19", name: "Deepak Sinha", email: "deepak@email.com", phone: "9876543228", status: "blocked", verified: false, blocked: true },
  { id: "U20", name: "Ishita Modi", email: "ishita@email.com", phone: "9876543229", status: "active", verified: true, blocked: false },
  { id: "U21", name: "Yash Malhotra", email: "yash@email.com", phone: "9876543230", status: "active", verified: false, blocked: false },
  { id: "U22", name: "Tanya Rao", email: "tanya@email.com", phone: "9876543231", status: "active", verified: false, blocked: false },
  { id: "U23", name: "Mohit Goel", email: "mohit@email.com", phone: "9876543232", status: "blocked", verified: true, blocked: true },
  { id: "U24", name: "Pooja Nair", email: "pooja@email.com", phone: "9876543233", status: "active", verified: true, blocked: false },
];



export const demoReviews = [
  { id: "R1", product: "Handmade Wooden Bowl", user: "Riya", text: "Nice and sturdy!" },
  { id: "R2", product: "Brass Decorative Lamp", user: "Arjun", text: "Looks premium!" },
  { id: "R3", product: "Bamboo Fruit Basket", user: "Neha", text: "Very handy and lightweight." },
  { id: "R4", product: "Handmade Wooden Bowl", user: "Amit", text: "Perfect for snacks!" },
  { id: "R5", product: "Brass Decorative Lamp", user: "Priya", text: "Beautiful design and quality." },
  { id: "R6", product: "Bamboo Fruit Basket", user: "Karan", text: "Great for kitchen use!" },
  { id: "R7", product: "Handmade Wooden Bowl", user: "Sneha", text: "Authentic and well made." },
  { id: "R8", product: "Brass Decorative Lamp", user: "Rohit", text: "Adds charm to my living room." },
  { id: "R9", product: "Bamboo Fruit Basket", user: "Divya", text: "Eco-friendly and stylish." },
  { id: "R10", product: "Handmade Wooden Bowl", user: "Harshit", text: "Good size and polish." },
  { id: "R11", product: "Brass Decorative Lamp", user: "Meera", text: "Perfect for festivals!" },
  { id: "R12", product: "Bamboo Fruit Basket", user: "Nikhil", text: "Spacious and light." },
  { id: "R13", product: "Handmade Wooden Bowl", user: "Tanvi", text: "Loved the rustic look." },
  { id: "R14", product: "Brass Decorative Lamp", user: "Sameer", text: "Works well as a showpiece." },
  { id: "R15", product: "Bamboo Fruit Basket", user: "Aarav", text: "Better than expected." },
  { id: "R16", product: "Handmade Wooden Bowl", user: "Simran", text: "Very smooth and solid." },
  { id: "R17", product: "Brass Decorative Lamp", user: "Vikram", text: "Bright and elegant." },
  { id: "R18", product: "Bamboo Fruit Basket", user: "Jaya", text: "Beautiful craftsmanship!" },
  { id: "R19", product: "Handmade Wooden Bowl", user: "Deepak", text: "Highly recommended." },
  { id: "R20", product: "Brass Decorative Lamp", user: "Ishita", text: "Stunning antique vibe." },
  { id: "R21", product: "Bamboo Fruit Basket", user: "Yash", text: "Natural and sturdy." },
  { id: "R22", product: "Handmade Wooden Bowl", user: "Tanya", text: "Traditional and useful." },
  { id: "R23", product: "Brass Decorative Lamp", user: "Mohit", text: "Exactly what I needed!" },
  { id: "R24", product: "Bamboo Fruit Basket", user: "Pooja", text: "Nice weave and finish." }
];

export const demoRevenueTrend = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 17000 },
  { month: "Mar", revenue: 14500 },
  { month: "Apr", revenue: 19000 },
  { month: "May", revenue: 21000 },
  { month: "Jun", revenue: 25000 },
];

export const demoOrderStatus = [
  { name: "Pending", value: 25 },
  { name: "Processing", value: 40 },
  { name: "Shipped", value: 20 },
  { name: "Delivered", value: 50 },
  { name: "Cancelled", value: 5 },
];

export const demoTopProducts = [
  { name: "Lamp", sales: 120 },
  { name: "Bag", sales: 98 },
  { name: "Clock", sales: 86 },
  { name: "Decor", sales: 65 },
  { name: "Vase", sales: 45 },
];
 export const demoNewUsers = [
  { id: "U1", name: "Riya Jain", email: "riya@email.com", createdAt: "2025-07-05" },
  { id: "U2", name: "Arjun Mehta", email: "arjun@email.com", createdAt: "2025-06-20" },
  { id: "U3", name: "Neha Verma", email: "neha@email.com", createdAt: "2025-07-09" },
  { id: "U4", name: "Amit Sharma", email: "amit@email.com", createdAt: "2025-07-10" },
  { id: "U5", name: "Pooja Singh", email: "pooja@email.com", createdAt: "2025-07-08" },
  { id: "U6", name: "Raj Patel", email: "raj@email.com", createdAt: "2025-07-04" },
  { id: "U7", name: "Sneha Rao", email: "sneha@email.com", createdAt: "2025-07-01" },
  { id: "U8", name: "Mohit Bansal", email: "mohit@email.com", createdAt: "2025-07-03" },
  { id: "U9", name: "Alok Joshi", email: "alok@email.com", createdAt: "2025-06-30" },
  { id: "U10", name: "Divya Kapoor", email: "divya@email.com", createdAt: "2025-07-06" },
  { id: "U11", name: "Karan Malhotra", email: "karan@email.com", createdAt: "2025-07-07" },
  { id: "U12", name: "Isha Thakur", email: "isha@email.com", createdAt: "2025-06-28" },
  { id: "U13", name: "Rohit Saini", email: "rohit@email.com", createdAt: "2025-07-02" },
  { id: "U14", name: "Anjali Desai", email: "anjali@email.com", createdAt: "2025-07-08" },
  { id: "U15", name: "Yash Bhatt", email: "yash@email.com", createdAt: "2025-06-29" },
  { id: "U16", name: "Meena Kaur", email: "meena@email.com", createdAt: "2025-07-09" },
  { id: "U17", name: "Deepak Arora", email: "deepak@email.com", createdAt: "2025-07-10" },
  { id: "U18", name: "Sara Khan", email: "sara@email.com", createdAt: "2025-07-06" },
  { id: "U19", name: "Vinay Chauhan", email: "vinay@email.com", createdAt: "2025-06-27" },
  { id: "U20", name: "Nikita Rao", email: "nikita@email.com", createdAt: "2025-07-05" },
  { id: "U21", name: "Arnav Singh", email: "arnav@email.com", createdAt: "2025-07-01" },
  { id: "U22", name: "Harshita Mishra", email: "harshita@email.com", createdAt: "2025-07-03" },
  { id: "U23", name: "Jatin Nair", email: "jatin@email.com", createdAt: "2025-07-02" },
  { id: "U24", name: "Tanya Dutta", email: "tanya@email.com", createdAt: "2025-07-07" },
  { id: "U25", name: "Kabir Saxena", email: "kabir@email.com", createdAt: "2025-07-04" },
  { id: "U26", name: "Lavanya Iyer", email: "lavanya@email.com", createdAt: "2025-06-26" },
  { id: "U27", name: "Gaurav Pandey", email: "gaurav@email.com", createdAt: "2025-06-25" },
  { id: "U28", name: "Preeti Agarwal", email: "preeti@email.com", createdAt: "2025-07-05" },
  { id: "U29", name: "Manoj Das", email: "manoj@email.com", createdAt: "2025-07-09" },
  { id: "U30", name: "Bhavna Joshi", email: "bhavna@email.com", createdAt: "2025-07-08" },
  { id: "U31", name: "Ashish Reddy", email: "ashish@email.com", createdAt: "2025-06-24" },
  { id: "U32", name: "Simran Khatri", email: "simran@email.com", createdAt: "2025-07-06" },
  { id: "U33", name: "Aditya Rawat", email: "aditya@email.com", createdAt: "2025-07-10" },
  { id: "U34", name: "Kritika Sharma", email: "kritika@email.com", createdAt: "2025-06-23" },
  { id: "U35", name: "Sahil Ansari", email: "sahil@email.com", createdAt: "2025-07-03" },
  { id: "U36", name: "Tanvi Kohli", email: "tanvi@email.com", createdAt: "2025-07-07" },
];

export const subcategory = [
  { _id: "1", name: "Wall Hanging", categoryName: "Wooden Craft", icon: "/icons/wall-hanging.png", published: true },
  { _id: "2", name: "Embroidery", categoryName: "Textile", icon: "/icons/embroidery.png", published: true },
  { _id: "3", name: "Wooden Sculpture", categoryName: "Wooden Craft", icon: "/icons/wooden-sculpture.png", published: true },
  { _id: "4", name: "Block Printing", categoryName: "Textile", icon: "/icons/block-printing.png", published: true },
  { _id: "5", name: "Brass Statues", categoryName: "Metal Craft", icon: "/icons/brass-statues.png", published: true },
  { _id: "6", name: "Terracotta Pots", categoryName: "Clay Craft", icon: "/icons/terracotta-pots.png", published: true },
  { _id: "7", name: "Handwoven Rugs", categoryName: "Textile", icon: "/icons/handwoven-rugs.png", published: true },
  { _id: "8", name: "Macramé", categoryName: "Textile", icon: "/icons/macrame.png", published: false },
  { _id: "9", name: "Wooden Toys", categoryName: "Wooden Craft", icon: "/icons/wooden-toys.png", published: true },
  { _id: "10", name: "Copper Utensils", categoryName: "Metal Craft", icon: "/icons/copper-utensils.png", published: true },
  { _id: "11", name: "Meenakari Art", categoryName: "Metal Craft", icon: "/icons/meenakari.png", published: false },
  { _id: "12", name: "Blue Pottery", categoryName: "Ceramic Craft", icon: "/icons/blue-pottery.png", published: true },
  { _id: "13", name: "Stone Carving", categoryName: "Stone Craft", icon: "/icons/stone-carving.png", published: true },
  { _id: "14", name: "Paper Mâché", categoryName: "Paper Craft", icon: "/icons/paper-mache.png", published: false },
  { _id: "15", name: "Bamboo Basket", categoryName: "Bamboo Craft", icon: "/icons/bamboo-basket.png", published: true },
  { _id: "16", name: "Jute Bags", categoryName: "Textile", icon: "/icons/jute-bags.png", published: true },
  { _id: "17", name: "Lippan Art", categoryName: "Mud Art", icon: "/icons/lippan-art.png", published: true },
  { _id: "18", name: "Phulkari", categoryName: "Textile", icon: "/icons/phulkari.png", published: false },
  { _id: "19", name: "Zardozi", categoryName: "Textile", icon: "/icons/zardozi.png", published: true },
  { _id: "20", name: "Beadwork", categoryName: "Jewelry Craft", icon: "/icons/beadwork.png", published: true },
  { _id: "21", name: "Mirror Work", categoryName: "Textile", icon: "/icons/mirror-work.png", published: true },
  { _id: "22", name: "Hand-painted Lamps", categoryName: "Home Decor", icon: "/icons/hand-lamps.png", published: true },
  { _id: "23", name: "Hand-painted Trays", categoryName: "Home Decor", icon: "/icons/hand-trays.png", published: true },
  { _id: "24", name: "Batik Art", categoryName: "Textile", icon: "/icons/batik-art.png", published: false },
  { _id: "25", name: "Dhokra Figurines", categoryName: "Metal Craft", icon: "/icons/dhokra.png", published: true },
  { _id: "26", name: "Kalamkari Painting", categoryName: "Textile", icon: "/icons/kalamkari.png", published: true },
  { _id: "27", name: "Tanjore Painting", categoryName: "Painting", icon: "/icons/tanjore.png", published: true },
  { _id: "28", name: "Madhubani Painting", categoryName: "Painting", icon: "/icons/madhubani.png", published: true },
  { _id: "29", name: "Warli Art", categoryName: "Painting", icon: "/icons/warli.png", published: true },
  { _id: "30", name: "Miniature Painting", categoryName: "Painting", icon: "/icons/miniature.png", published: false },
  { _id: "31", name: "Jewelry Boxes", categoryName: "Wooden Craft", icon: "/icons/jewelry-boxes.png", published: true },
  { _id: "32", name: "Lac Bangles", categoryName: "Jewelry Craft", icon: "/icons/lac-bangles.png", published: true },
  { _id: "33", name: "Shell Craft", categoryName: "Natural Craft", icon: "/icons/shell-craft.png", published: false },
  { _id: "34", name: "Coir Mats", categoryName: "Natural Craft", icon: "/icons/coir-mats.png", published: true },
  { _id: "35", name: "Leather Puppets", categoryName: "Leather Craft", icon: "/icons/leather-puppets.png", published: true },
  { _id: "36", name: "Metal Wall Panels", categoryName: "Metal Craft", icon: "/icons/metal-wall.png", published: true },
  { _id: "37", name: "Patchwork Quilts", categoryName: "Textile", icon: "/icons/patchwork.png", published: false },
  { _id: "38", name: "Tie and Dye", categoryName: "Textile", icon: "/icons/tie-dye.png", published: true },
  { _id: "39", name: "Glass Painting", categoryName: "Painting", icon: "/icons/glass.png", published: true },
  { _id: "40", name: "Wood Inlay Art", categoryName: "Wooden Craft", icon: "/icons/wood-inlay.png", published: true },
  { _id: "41", name: "Stone Jewelry", categoryName: "Jewelry Craft", icon: "/icons/stone-jewelry.png", published: true },
  { _id: "42", name: "Terracotta Jewelry", categoryName: "Jewelry Craft", icon: "/icons/terracotta-jewelry.png", published: true },
  { _id: "43", name: "Cane Furniture", categoryName: "Bamboo Craft", icon: "/icons/cane.png", published: true },
  { _id: "44", name: "Palm Leaf Engraving", categoryName: "Natural Craft", icon: "/icons/palm-leaf.png", published: true },
  { _id: "45", name: "Wrought Iron Decor", categoryName: "Metal Craft", icon: "/icons/wrought-iron.png", published: true },
  { _id: "46", name: "Chikankari", categoryName: "Textile", icon: "/icons/chikankari.png", published: true },
  { _id: "47", name: "Banarasi Weaves", categoryName: "Textile", icon: "/icons/banarasi.png", published: true },
  { _id: "48", name: "Kantha Stitch", categoryName: "Textile", icon: "/icons/kantha.png", published: true },
  { _id: "49", name: "Silk Painting", categoryName: "Painting", icon: "/icons/silk.png", published: false },
  { _id: "50", name: "Applique Work", categoryName: "Textile", icon: "/icons/applique.png", published: true },
  { _id: "51", name: "Wood Burned Art", categoryName: "Wooden Craft", icon: "/icons/wood-burned.png", published: true },
  { _id: "52", name: "RO+UV", categoryName: "Water Filter", icon: "/icons/water-filter.png", published: true },
  { _id: "53", name: "HEPA", categoryName: "Air Purifier", icon: "/icons/air-purifier.png", published: true },
  { _id: "54", name: "LED", categoryName: "Lighting", icon: "/icons/led.png", published: true },
  { _id: "55", name: "Sensor", categoryName: "Appliances", icon: "/icons/sensor.png", published: true },
  { _id: "56", name: "Ceiling", categoryName: "Appliances", icon: "/icons/ceiling.png", published: true },
  { _id: "57", name: "Lighting", categoryName: "Appliances", icon: "/icons/lighting.png", published: true },

];


export const category = [
  { _id: "cat1", name: "Wooden Craft", icon: "/icons/wood.png", published: true },
  { _id: "cat2", name: "Textile", icon: "/icons/textile.png", published: true },
  { _id: "cat3", name: "Metal Craft", icon: "/icons/metal.png", published: true },
  { _id: "cat4", name: "Clay Craft", icon: "/icons/clay.png", published: true },
  { _id: "cat5", name: "Ceramic Craft", icon: "/icons/ceramic.png", published: true },
  { _id: "cat6", name: "Stone Craft", icon: "/icons/stone.png", published: true },
  { _id: "cat7", name: "Paper Craft", icon: "/icons/paper.png", published: true },
  { _id: "cat8", name: "Bamboo Craft", icon: "/icons/bamboo.png", published: true },
  { _id: "cat9", name: "Jute Craft", icon: "/icons/jute.png", published: true },
  { _id: "cat10", name: "Natural Craft", icon: "/icons/natural.png", published: true },
  { _id: "cat11", name: "Mud Art", icon: "/icons/mud.png", published: true },
  { _id: "cat12", name: "Jewelry Craft", icon: "/icons/jewelry.png", published: true },
  { _id: "cat13", name: "Painting", icon: "/icons/painting.png", published: true },
  { _id: "cat14", name: "Leather Craft", icon: "/icons/leather.png", published: true },
  { _id: "cat15", name: "Home Decor", icon: "/icons/home-decor.png", published: true },
  { _id: "cat16", name: "Tribal Art", icon: "/icons/tribal.png", published: true },
  { _id: "cat17", name: "Folk Art", icon: "/icons/folk.png", published: true },
  { _id: "cat18", name: "Weaving", icon: "/icons/weaving.png", published: true },
  { _id: "cat19", name: "Embroidery", icon: "/icons/embroidery.png", published: true },
  { _id: "cat20", name: "Handmade Toys", icon: "/icons/toys.png", published: true },
  { _id: "cat21", name: "Cane Craft", icon: "/icons/cane.png", published: true },
  { _id: "cat22", name: "Recycled Craft", icon: "/icons/recycled.png", published: true },
  { _id: "cat23", name: "Organic Craft", icon: "/icons/organic.png", published: true },
  { _id: "cat24", name: "Wool Craft", icon: "/icons/wool.png", published: true },
  { _id: "cat25", name: "Shell Craft", icon: "/icons/shell.png", published: true },
  { _id: "cat26", name: "Glass Craft", icon: "/icons/glass.png", published: true },
  { _id: "cat27", name: "Terracotta", icon: "/icons/terracotta.png", published: true },
  { _id: "cat28", name: "Handbags & Purses", icon: "/icons/bag.png", published: true },
  { _id: "cat29", name: "Festive Decor", icon: "/icons/festive.png", published: true },
  { _id: "cat30", name: "Wall Art", icon: "/icons/wallart.png", published: true },
  { _id: "cat31", name: "Handloom", icon: "/icons/handloom.png", published: true },
  { _id: "cat32", name: "Knitting & Crochet", icon: "/icons/knitting.png", published: true },
  { _id: "cat33", name: "Macramé", icon: "/icons/macrame.png", published: true },
  { _id: "cat34", name: "Quilting", icon: "/icons/quilting.png", published: true },
  { _id: "cat35", name: "Batik", icon: "/icons/batik.png", published: true },
  { _id: "cat36", name: "Block Printing", icon: "/icons/block.png", published: true },
  { _id: "cat37", name: "Tie-Dye", icon: "/icons/tiedye.png", published: true },
  { _id: "cat38", name: "Zari Work", icon: "/icons/zari.png", published: true },
  { _id: "cat39", name: "Hand-painted Items", icon: "/icons/handpainted.png", published: true },
  { _id: "cat40", name: "Kitchenware", icon: "/icons/kitchen.png", published: true },
  { _id: "cat41", name: "Spiritual Decor", icon: "/icons/spiritual.png", published: true },
  { _id: "cat42", name: "Eco-Friendly Products", icon: "/icons/eco.png", published: true },
  { _id: "cat43", name: "Stationery", icon: "/icons/stationery.png", published: true },
  { _id: "cat44", name: "Kids Craft", icon: "/icons/kids.png", published: true },
  { _id: "cat45", name: "Rural Art", icon: "/icons/rural.png", published: true },
  { _id: "cat46", name: "Antique Reproductions", icon: "/icons/antique.png", published: true },
  { _id: "cat47", name: "Miniatures", icon: "/icons/miniature.png", published: true },
  { _id: "cat48", name: "Garden Decor", icon: "/icons/garden.png", published: true },
  { _id: "cat49", name: "Fashion Accessories", icon: "/icons/fashion.png", published: true },
  { _id: "cat50", name: "Upcycled Products", icon: "/icons/upcycled.png", published: true },
  { _id: "cat51", name: "Lamps & Lighting", icon: "/icons/lamps.png", published: true },
  { _id: "cat52", name: "DIY Craft Kits", icon: "/icons/diy.png", published: true },
  { _id: "cat53", name: "Water Filter", icon: "/icons/diy1.png", published: true },
  { _id: "cat54", name: "Air Purifier", icon: "/icons/air-purifier.png", published: true },
  { _id: "cat55", name: "LED", icon: "/icons/led.png", published: true },
  { _id: "cat56", name: "Sensor", icon: "/icons/sensor.png", published: true },
  { _id: "cat57", name: "Appliances", icon: "/icons/appliances.png", published: true },
  { _id: "cat58", name: "Ceiling", icon: "/icons/ceiling.png", published: true },
  { _id: "cat59", name: "Lighting", icon: "/icons/lighting.png", published: true },
];



export const products = [
  {
    id: "prod_12345",
    name: "Premium Smart Water Filter",
    sku: "PRM-WF-2025",
    status: "Visible",
    category: "Water Filter",
    subcategory: "RO+UV",
    description: "Advanced 7-stage purification with UV and RO. Perfect for households and small offices.",
    price: 2500,
    salePrice: 1999,
    inStock: true,
    quantity: 80,
    image: "water-filter.png",
    artisan: "Amit Kumar",
    materials: "Plastic, Carbon, UV Lamp",
    variants: [
      {
        id: "var_001",
        combination: "Red Small",
        sku: "WF-RS-001",
        barcode: "1234567890123",
        originalPrice: 2500,
        salePrice: 1999,
        quantity: 25,
      },
      {
        id: "var_002",
        combination: "Red Medium",
        sku: "WF-RM-002",
        barcode: "1234567890124",
        originalPrice: 2500,
        salePrice: 1950,
        quantity: 20,
      },
      {
        id: "var_003",
        combination: "Green Small",
        sku: "WF-GS-003",
        barcode: "1234567890125",
        originalPrice: 2500,
        salePrice: 1980,
        quantity: 35,
      }
    ]
  },

  {
    id: "prod_12346",
    name: "Ultra Air Purifier",
    sku: "ULTRA-AIR-001",
    status: "Hidden",
    category: "Air Purifier",
    subcategory: "HEPA",
    description: "HEPA-based purification with real-time air quality monitoring. Covers up to 400 sq ft.",
    price: 4000,
    salePrice: 3550,
    inStock: true,
    quantity: 42,
    image: "air-purifier.png",
    artisan: "Priya Sharma",
    materials: "ABS Plastic, HEPA Filter",
    variants: [
      {
        id: "var_004",
        combination: "White Standard",
        sku: "AIR-W-S",
        barcode: "3214567890123",
        originalPrice: 4000,
        salePrice: 3550,
        quantity: 42,
      }
    ]
  },

  // --- 20 Additional Products Below ---
  {
    id: "prod_12347",
    name: "Eco LED Bulb Pack",
    sku: "LED-ECO-5PK",
    status: "Visible",
    category: "Lighting",
    subcategory: "LED",
    description: "Pack of 5 energy-saving LED bulbs with 9W brightness.",
    price: 500,
    salePrice: 450,
    inStock: true,
    quantity: 100,
    image: "/images/products/led-bulb.png",
    artisan: "Rajesh Patel",
    materials: "LED, Plastic, Glass",
    variants: [
      {
        id: "var_005",
        combination: "Warm White",
        sku: "LED-WW-001",
        barcode: "1114567890123",
        originalPrice: 500,
        salePrice: 450,
        quantity: 50,
      },
      {
        id: "var_006",
        combination: "Cool White",
        sku: "LED-CW-002",
        barcode: "1114567890124",
        originalPrice: 500,
        salePrice: 445,
        quantity: 50,
      }
    ]
  },

  {
    id: "prod_12348",
    name: "Smart Motion Sensor Light",
    sku: "SENSOR-LIGHT-001",
    status: "Visible",
    category: "Lighting",
    subcategory: "Sensor",
    description: "Wall-mounted sensor light with auto ON/OFF detection.",
    price: 850,
    salePrice: 799,
    inStock: true,
    quantity: 70,
    image: "/images/products/sensor-light.png",
    artisan: "Anjali Sharma",
    materials: "Sensor, Plastic, LED",
    variants: [
      {
        id: "var_007",
        combination: "White",
        sku: "SL-W-001",
        barcode: "2224567890123",
        originalPrice: 850,
        salePrice: 799,
        quantity: 70,
      }
    ]
  },

  {
    id: "prod_12349",
    name: "Smart Ceiling Fan",
    sku: "FAN-SMART-BRZ",
    status: "Visible",
    category: "Appliances",
    subcategory: "Ceiling",
    description: "Remote-controlled ceiling fan with smart speed settings.",
    price: 3200,
    salePrice: 2999,
    inStock: true,
    quantity: 55,
    image: "/images/products/fan.png",
    artisan: "Rohit Kumar",
    materials: "Motor, Plastic, Metal",
    variants: [
      {
        id: "var_008",
        combination: "Brown 1200mm",
        sku: "FAN-BR-1200",
        barcode: "3334567890123",
        originalPrice: 3200,
        salePrice: 2999,
        quantity: 30,
      },
      {
        id: "var_009",
        combination: "White 1400mm",
        sku: "FAN-WH-1400",
        barcode: "3334567890124",
        originalPrice: 3300,
        salePrice: 3050,
        quantity: 25,
      }
    ]
  },

  {
    id: "prod_12350",
    name: "Multi-Cooker 3L",
    sku: "COOKER-MULTI-3L",
    status: "Hidden",
    category: "Kitchen Appliances",
    subcategory: "Electric",
    description: "3-liter electric cooker with 8 cooking modes.",
    price: 2800,
    salePrice: 2550,
    inStock: true,
    quantity: 40,
    image: "/images/products/multicooker.png",
    artisan: "Preeti Singh",
    materials: "Plastic, Metal, Glass",
    variants: [
      {
        id: "var_010",
        combination: "Stainless Steel",
        sku: "MC-SS-001",
        barcode: "4444567890123",
        originalPrice: 2800,
        salePrice: 2550,
        quantity: 40,
      }
    ]
  },

  {
    id: "prod_12351",
    name: "Digital Bathroom Scale",
    sku: "SCALE-DIGI-001",
    status: "Visible",
    category: "Health",
    subcategory: "Scale",
    description: "Accurate weight measurement with auto-calibration feature.",
    price: 1200,
    salePrice: 999,
    inStock: true,
    quantity: 60,
    image: "/images/products/scale.png",
    artisan: "Rajesh Gupta",
    materials: "Plastic, Metal, LCD",
    variants: [
      {
        id: "var_011",
        combination: "Black",
        sku: "SC-BL-001",
        barcode: "5554567890123",
        originalPrice: 1200,
        salePrice: 999,
        quantity: 60,
      }
    ]
  },

  {
    id: "prod_12352",
    name: "Electric Kettle 1.8L",
    sku: "KETTLE-ELEC-1.8L",
    status: "Visible",
    category: "Kitchen Appliances",
    subcategory: "Kettle",
    description: "1.8-liter stainless steel body with auto cut-off.",
    price: 1100,
    salePrice: 950,
    inStock: true,
    quantity: 75,
    image: "/images/products/kettle.png",
    artisan: "Priya Singh",
    materials: "Stainless Steel, Plastic, Glass",
    variants: [
      {
        id: "var_012",
        combination: "Black",
        sku: "KT-BL-001",
        barcode: "6664567890123",
        originalPrice: 1100,
        salePrice: 950,
        quantity: 75,
      }
    ]
  },

  {
    id: "prod_12353",
    name: "Bluetooth Speaker X5",
    sku: "SPEAKER-X5-BLU",
    status: "Visible",
    category: "Electronics",
    subcategory: "Speaker",
    description: "Portable speaker with 12-hour battery and waterproof body.",
    price: 1800,
    salePrice: 1650,
    inStock: true,
    quantity: 65,
    image: "/images/products/speaker.png",
    artisan: "Rajesh Patel",
    materials: "Plastic, Metal, Speaker Components",
    variants: [
      {
        id: "var_013",
        combination: "Blue",
        sku: "SP-BLUE-001",
        barcode: "7774567890123",
        originalPrice: 1800,
        salePrice: 1650,
        quantity: 30,
      },
      {
        id: "var_014",
        combination: "Black",
        sku: "SP-BLK-002",
        barcode: "7774567890124",
        originalPrice: 1800,
        salePrice: 1625,
        quantity: 35,
      }
    ]
  },

  {
    id: "prod_12354",
    name: "Smart Wi-Fi Plug",
    sku: "PLUG-WIFI-001",
    status: "Visible",
    category: "Smart Home",
    subcategory: "Plug",
    description: "Remotely control devices via app, voice control supported.",
    price: 850,
    salePrice: 749,
    inStock: true,
    quantity: 90,
    image: "/images/products/wifi-plug.png",
    artisan: "Anjali Sharma",
    materials: "Plastic, Metal, Microcontroller",
    variants: [
      {
        id: "var_015",
        combination: "Single Socket",
        sku: "PLUG-SGL-001",
        barcode: "8884567890123",
        originalPrice: 850,
        salePrice: 749,
        quantity: 90,
      }
    ]
  },

    {
    id: "prod_12355",
    name: "Smart LED Strip Light",
    sku: "LED-STRIP-RGB",
    status: "Visible",
    category: "Lighting",
    subcategory: "Strip",
    description: "RGB color LED strip with app and voice control. 5m length.",
    price: 1400,
    salePrice: 1250,
    inStock: true,
    quantity: 85,
    image: "/images/products/led-strip.png",
    artisan: "Rajesh Kumar",
    materials: "LED, Plastic, Metal",
    variants: [
      {
        id: "var_016",
        combination: "5m RGB",
        sku: "LED5-RGB-001",
        barcode: "7894567890123",
        originalPrice: 1400,
        salePrice: 1250,
        quantity: 85,
      }
    ]
  },

  {
    id: "prod_12356",
    name: "Rechargeable Emergency Light",
    sku: "EMG-LIGHT-RCHG",
    status: "Visible",
    category: "Lighting",
    subcategory: "Emergency",
    description: "12 LED tube emergency light with 6-hour battery backup.",
    price: 950,
    salePrice: 850,
    inStock: true,
    quantity: 100,
    image: "/images/products/emergency-light.png",
    artisan: "Rajesh Patel",
    materials: "LED, Plastic, Metal",
    variants: [
      {
        id: "var_017",
        combination: "White Tube",
        sku: "EMG-WH-001",
        barcode: "6544567890123",
        originalPrice: 950,
        salePrice: 850,
        quantity: 100,
      }
    ]
  },

  {
    id: "prod_12357",
    name: "Cordless Drill Machine",
    sku: "DRILL-MCHN-12V",
    status: "Hidden",
    category: "Tools",
    subcategory: "Drill",
    description: "12V rechargeable cordless drill with 10mm chuck.",
    price: 3100,
    salePrice: 2850,
    inStock: true,
    quantity: 45,
    image: "/images/products/drill-machine.png",
    artisan: "Rajesh Gupta",
    materials: "Motor, Battery, Plastic",
    variants: [
      {
        id: "var_018",
        combination: "12V Black",
        sku: "DRILL-BLK-001",
        barcode: "4324567890123",
        originalPrice: 3100,
        salePrice: 2850,
        quantity: 45,
      }
    ]
  },

  {
    id: "prod_12358",
    name: "Infrared Thermometer",
    sku: "THERMO-INFRA-001",
    status: "Visible",
    category: "Health",
    subcategory: "Thermometer",
    description: "Non-contact thermometer with quick measurement display.",
    price: 1700,
    salePrice: 1500,
    inStock: true,
    quantity: 60,
    image: "/images/products/infrared-thermometer.png",
    artisan: "Anjali Sharma",
    materials: "Sensor, Plastic, LCD",
    variants: [
      {
        id: "var_019",
        combination: "White",
        sku: "IR-THERMO-WH",
        barcode: "3214567890126",
        originalPrice: 1700,
        salePrice: 1500,
        quantity: 60,
      }
    ]
  },

  {
    id: "prod_12359",
    name: "Mini Tripod Stand",
    sku: "TRIPOD-MINI-001",
    status: "Visible",
    category: "Electronics",
    subcategory: "Tripod",
    description: "Flexible tripod compatible with phones and cameras.",
    price: 450,
    salePrice: 399,
    inStock: true,
    quantity: 90,
    image: "/images/products/mini-tripod.png",
    artisan: "Rajesh Patel",
    materials: "Plastic, Metal, Rubber",
    variants: [
      {
        id: "var_020",
        combination: "Black",
        sku: "TRIPOD-BLK-001",
        barcode: "2784567890123",
        originalPrice: 450,
        salePrice: 399,
        quantity: 90,
      }
    ]
  },

  {
    id: "prod_12360",
    name: "Digital Alarm Clock",
    sku: "CLOCK-DIGI-001",
    status: "Hidden",
    category: "Home Decor",
    subcategory: "Clock",
    description: "Multifunctional LED alarm clock with temperature and date.",
    price: 800,
    salePrice: 699,
    inStock: true,
    quantity: 72,
    image: "/images/products/alarm-clock.png",
    artisan: "Rajesh Kumar",
    materials: "Plastic, Metal, LCD",
    variants: [
      {
        id: "var_021",
        combination: "Black",
        sku: "CLK-BLK-001",
        barcode: "1124567890123",
        originalPrice: 800,
        salePrice: 699,
        quantity: 72,
      }
    ]
  },

  {
    id: "prod_12361",
    name: "USB Rechargeable Fan",
    sku: "FAN-USB-RCHG",
    status: "Visible",
    category: "Electronics",
    subcategory: "Fan",
    description: "Portable USB fan with 3-speed settings. Perfect for desk use.",
    price: 650,
    salePrice: 599,
    inStock: true,
    quantity: 85,
    image: "/images/products/usb-fan.png",
    artisan: "Anjali Sharma",
    materials: "Plastic, Metal, Motor",
    variants: [
      {
        id: "var_022",
        combination: "White",
        sku: "FAN-WHT-USB",
        barcode: "1344567890123",
        originalPrice: 650,
        salePrice: 599,
        quantity: 85,
      }
    ]
  },

  {
    id: "prod_12362",
    name: "Waterproof Bluetooth Earphones",
    sku: "EAR-BT-WTRPRF",
    status: "Visible",
    category: "Electronics",
    subcategory: "Earphones",
    description: "IPX5 rated wireless earphones with 10-hour battery life.",
    price: 2000,
    salePrice: 1750,
    inStock: true,
    quantity: 50,
    image: "/images/products/bluetooth-earphones.png",
    artisan: "Rajesh Patel",
    materials: "Plastic, Metal, Speaker Components",
    variants: [
      {
        id: "var_023",
        combination: "Black",
        sku: "BT-BLK-001",
        barcode: "2464567890123",
        originalPrice: 2000,
        salePrice: 1750,
        quantity: 50,
      }
    ]
  },

  {
    id: "prod_12363",
    name: "Smart IR Remote",
    sku: "SMART-IR-CTRL",
    status: "Visible",
    category: "Smart Home",
    subcategory: "Remote",
    description: "Control AC, TV, and other IR devices via smartphone.",
    price: 1350,
    salePrice: 1199,
    inStock: true,
    quantity: 40,
    image: "/images/products/smart-ir-remote.png",
    artisan: "Anjali Sharma",
    materials: "Plastic, Metal, Microcontroller",
    variants: [
      {
        id: "var_024",
        combination: "Black",
        sku: "IR-BLK-001",
        barcode: "1984567890123",
        originalPrice: 1350,
        salePrice: 1199,
        quantity: 40,
      }
    ]
  },

  {
    id: "prod_12364",
    name: "Portable Solar Lamp",
    sku: "SOLAR-LAMP-001",
    status: "Visible",
    category: "Lighting",
    subcategory: "Solar",
    description: "Compact lamp powered by solar panel. Ideal for camping and emergencies.",
    price: 950,
    salePrice: 825,
    inStock: true,
    quantity: 95,
    image: "solar-lamp.png",
    artisan: "Rajesh Kumar",
    materials: "Solar Panel, Plastic, LED",
    variants: [
      {
        id: "var_025",
        combination: "Yellow Body",
        sku: "SOL-YLW-001",
        barcode: "9874567890123",
        originalPrice: 950,
        salePrice: 825,
        quantity: 95,
      }
    ]
  }

  ];

  export const demoAttributes = [
  {
    id: "COLR",
    name: "color",
    displayName: "Color",
    option: "Dropdown",
    published: true,
    variants: ["Red", "Blue", "Green", "Black", "White", "Yellow"],
  },
  {
    id: "SIZE",
    name: "size",
    displayName: "Size",
    option: "Radio",
    published: true,
    variants: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "MATL",
    name: "material",
    displayName: "Material",
    option: "Checkbox",
    published: false,
    variants: ["Cotton", "Silk", "Linen", "Polyester", "Wool"],
  },
  {
    id: "PATT",
    name: "pattern",
    displayName: "Pattern",
    option: "Dropdown",
    published: true,
    variants: ["Solid", "Striped", "Checked", "Floral", "Printed"],
  },
  {
    id: "SLV",
    name: "sleeve",
    displayName: "Sleeve Type",
    option: "Radio",
    published: true,
    variants: ["Half Sleeve", "Full Sleeve", "Sleeveless", "3/4 Sleeve"],
  },
  {
    id: "STYL",
    name: "style",
    displayName: "Style",
    option: "Dropdown",
    published: false,
    variants: ["Casual", "Formal", "Ethnic", "Sportswear"],
  },
  {
    id: "OCCS",
    name: "occasion",
    displayName: "Occasion",
    option: "Checkbox",
    published: true,
    variants: ["Party", "Wedding", "Office", "Casual", "Festive"],
  },
  {
    id: "FIT",
    name: "fit",
    displayName: "Fit Type",
    option: "Radio",
    published: true,
    variants: ["Regular", "Slim", "Loose", "Relaxed"],
  },
  {
    id: "BRND",
    name: "brand",
    displayName: "Brand",
    option: "Dropdown",
    published: true,
    variants: ["Zara", "H&M", "Nike", "Adidas", "Puma"],
  },
  {
    id: "FLVR",
    name: "flavor",
    displayName: "Flavor",
    option: "Dropdown",
    published: false,
    variants: ["Vanilla", "Chocolate", "Strawberry", "Mint", "Coffee"],
  }
];
