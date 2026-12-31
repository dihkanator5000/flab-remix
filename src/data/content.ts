import {
  heroSlides,
  workImages,
  blogImages,
  teamImages,
  reviewIndexImages,
  reviewGalleries,
  postGalleries,
  logoImage,
} from "./siteAssets";

export const siteInfo = {
  name: "The F Lab",
  fullName: "The F Lab Company Limited",
  title: "The F Lab - Events & Wedding Planner | Asia & Vietnam",
  email: "info@theflab.co",
  phones: [
    { label: "(+84) 38 595 0033", href: "tel:+84385950033" },
    { label: "+84 94 6867 024", href: "tel:+84946867024" },
  ],
  addresses: [
    "236C Le Trong Tan, Thanh Xuan, Hanoi, Vietnam",
    "111 Bis Ly Chinh Thang, District 3, HCMC, Vietnam",
  ],
  cityLines: ["Hanoi, Vietnam", "Ho Chi Minh City, Vietnam"],
  socials: [
    { name: "Instagram", handle: "@theflab.weddingplanner", href: "https://www.instagram.com/theflab.weddingplanner/" },
    { name: "Facebook", handle: "theflabweddingplanner", href: "https://www.facebook.com/theflabweddingplanner" },
    { name: "YouTube", handle: "@BehindtheBrides", href: "https://www.youtube.com/@BehindtheBrides" },
    { name: "TikTok", handle: "@gianginthemood", href: "https://www.tiktok.com/@gianginthemood" },
  ],
  founded: 2016,
  logo: logoImage,
};

export interface NavLink { to: string; label: string; }

export const navLinks: NavLink[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/portfolio", label: "Works" },
  { to: "/services", label: "Services" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact Us" },
];

export const heroContent = {
  eyebrow: "Welcome to",
  title: "The F Lab",
  italicWord: "your",
  subtitle: "Wedding & Events Planner",
  slides: heroSlides,
};

export const introText =
  "The F Lab is a creative consultation team that specializes in high-level bespoke services, dedicated to the planning, management, design and production of weddings, & events local & worldwide.";

export interface Pillar {
  index: string;
  title: string;
  body: string;
  to: string;
  cta: string;
  image: string;
}

export const pillars: Pillar[] = [
  {
    index: "01",
    title: "Our Incredible Team",
    body: "Behind each & every beautiful moment is our talented and passionate team. We all have unique perspectives & expertise.",
    to: "/about",
    cta: "Learn more",
    image: teamImages.group,
  },
  {
    index: "02",
    title: "Global Taste, Local Expertise",
    body: "Our vision is to create memories that last for a lifetime while staying relevant to cultural and current trends.",
    to: "/services",
    cta: "Learn more",
    image: workImages["giang-tu-sapa-wedding"],
  },
  {
    index: "03",
    title: "Tailored to You",
    body: "It’s our biggest honor and privilege to turn our clients’ dreams into everlasting memories.",
    to: "/testimonials",
    cta: "Learn more",
    image: workImages["nhi-tom-wedding"],
  },
];

export const stats = [
  { value: "2016", label: "Founded in Hanoi" },
  { value: "2", label: "Offices — Hanoi & HCMC" },
  { value: "5", label: "Wedding & event services" },
  { value: "19", label: "Works in the portfolio" },
];

export interface FavoriteWork {
  slug: string;
  title: string | null;
  category: string;
  categoryTo: string;
  image: string;
}

export const favoriteWorks: FavoriteWork[] = [
  {
    slug: "ha-laurent-wedding",
    title: "Colours of the Rain",
    category: "Decoration",
    categoryTo: "/services/decoration",
    image: workImages["ha-laurent-wedding"],
  },
  {
    slug: "trang-quang-traditional-1",
    title: null,
    category: "Traditional Ceremony",
    categoryTo: "/services/traditional-ceremony",
    image: workImages["trang-quang-traditional-1"],
  },
  {
    slug: "tram-trinh-wedding",
    title: "Finding Elegance In The Overlooked",
    category: "City Wedding",
    categoryTo: "/services/city-wedding",
    image: workImages["tram-trinh-wedding"],
  },
  {
    slug: "ha-louis-anniversary",
    title: "10 Years Down, Forever to Go",
    category: "Anniversary",
    categoryTo: "/services/anniversary",
    image: workImages["ha-louis-anniversary"],
  },
  {
    slug: "giang-lenny-wedding",
    title: "When Two Souls Fall In Love",
    category: "Destination Wedding",
    categoryTo: "/services/destination-wedding",
    image: workImages["giang-lenny-wedding"],
  },
];

export interface ServiceWork { slug: string; title?: string; }
export interface Service {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  detail: string;
  image: string;
  works: ServiceWork[];
}

export const services: Service[] = [
  {
    slug: "city-wedding",
    name: "City Wedding",
    short:
      "With the backdrop of Hanoi or Ho Chi Minh City, let’s make your celebration a spectacular gathering to remember.",
    tagline: "Where bold dreams meet hidden beauty—elegance reimagined.",
    detail:
      "With the backdrop of Hanoi or Ho Chi Minh City, let’s make your celebration a spectacular gathering to remember.",
    image: workImages["tram-trinh-wedding"],
    works: [
      { slug: "tram-trinh-wedding", title: "Finding Elegance In The Overlooked" },
      { slug: "linh-duc-melia-wedding" },
      { slug: "giang-tu-lotte-wedding", title: "Installation Art In A Green-Blue Scheme" },
      { slug: "trinh-phuc-wedding", title: "A Dream Is A Wish Your Heart Makes" },
      { slug: "nhi-tom-wedding", title: "In The Name Of Love & Culture" },
      { slug: "ha-ton-wedding" },
    ],
  },
  {
    slug: "traditional-ceremony",
    name: "Traditional Ceremony",
    short:
      "Immerse yourselves in the rich cultural heritage of Vietnam, as we create a wedding experience that beautifully blends tradition and modernity.",
    tagline: "Woven with love, softened by emotion—where hearts and artistry intertwine.",
    detail:
      "Immerse yourselves in the rich cultural heritage of Vietnam, as we create a wedding experience that beautifully blends tradition and modernity.",
    image: workImages["trang-quang-traditional-1"],
    works: [
      { slug: "trang-quang-traditional-1" },
      { slug: "linh-duc-traditional-1" },
      { slug: "ngocanh-vinh-traditional" },
      { slug: "tu-ngoc-traditional" },
      { slug: "thuyanh-nhan-traditional", title: "Transforming Private Residence Into Wedding Hall" },
      { slug: "dung-nghia-traditional" },
    ],
  },
  {
    slug: "destination-wedding",
    name: "Destination Wedding",
    short:
      "Transform any location into the perfect destination for your love story, as we curate a wedding experience that’s as unique as your bond.",
    tagline: "Fourteen years, one love, and a celebration worth the wait.",
    detail:
      "Transform any location into the perfect destination for your love story, as we curate a wedding experience that’s as unique as your bond.",
    image: workImages["giang-lenny-wedding"],
    works: [
      { slug: "giang-lenny-wedding", title: "When Two Souls Fall In Love" },
      { slug: "hanh-phong-wedding" },
      { slug: "ted-sarah-wedding" },
      { slug: "uyen-phi-wedding", title: "Chosen Quietly, Loved Deeply" },
      { slug: "giang-tu-sapa-wedding", title: "Wedding & Installation Art" },
      { slug: "jp-bill-wedding", title: "Celebrate Love Boldly, Unapologetically And With Style" },
    ],
  },
  {
    slug: "decoration",
    name: "Decoration",
    short:
      "Realize your dream wedding vision with a one-of-a-kind design tailor made especially for you by our team of innovative creatives.",
    tagline: "The most romantic vow exchange under the rain.",
    detail:
      "Realize your dream wedding vision with a one-of-a-kind design tailor made especially for you by our team of innovative creatives.",
    image: workImages["ha-laurent-wedding"],
    works: [
      { slug: "ha-laurent-wedding", title: "Colours of the Rain" },
      { slug: "giang-tu-lotte-wedding", title: "Installation Art In A Green-Blue Scheme" },
      { slug: "linh-duc-traditional-1" },
      { slug: "huong-khonganh-wedding", title: "Art Nouveau Details" },
      { slug: "trang-quang-wedding", title: "I Found A Dream..." },
      { slug: "minh-duc-wedding", title: "Cathedral Romance In Purple" },
      { slug: "ngocanh-vinh-traditional" },
    ],
  },
  {
    slug: "anniversary",
    name: "Anniversary",
    short:
      "Celebrate your everlasting love with a touch of magic. A celebration that every moment is a cherished reflection of your journey together.",
    tagline:
      "A celebration of love, friendship & the beautiful experiences Ha & Louis have shared throughout the decade.",
    detail:
      "Celebrate your everlasting love with a touch of magic. A celebration that every moment is a cherished reflection of your journey together.",
    image: workImages["ha-louis-anniversary"],
    works: [{ slug: "ha-louis-anniversary", title: "10 Years Down, Forever to Go" }],
  },
];

export interface TeamMember { name: string; role: string; bio: string; image: string; }

export const teamMembers: TeamMember[] = [
  {
    name: "Giang Bui",
    role: "Founder, CEO & Lead Planner",
    bio: "A visionary thinker and art enthusiast, Giang is constantly exploring new ways to elevate weddings and craft one-of-a-kind guest experiences.",
    image: teamImages["giang-bui"],
  },
  {
    name: "Minh Nguyen",
    role: "Senior Planner",
    bio: "Minh brings a balance between organization and imagination, allowing for smooth experiences that are still spontaneously inspiring.",
    image: teamImages["minh-nguyen"],
  },
  {
    name: "Yen Vu",
    role: "Senior Planner",
    bio: "As one of F Lab’s most seasoned planners, Yen always knows just how to incorporate surprise and drama to make an event extraordinary.",
    image: teamImages["yen-vu"],
  },
  {
    name: "Giang Pham",
    role: "Senior Planner",
    bio: "Giang Pham often draws inspiration from our couples’ love stories to dream up the happiest, most heartfelt celebrations just for them.",
    image: teamImages["giang-pham"],
  },
];

export const aboutContent = {
  eyebrow: "About Us",
  titleA: "Creatives at",
  titleB: "your",
  titleC: "Service",
  lead:
    "Founded in 2016, The F Lab is a creative consultation team that specializes in high-level bespoke services, dedicated to the planning, management, design and production of weddings and events local and worldwide.",
  providerTitle: "The F Lab isn’t just a service provider.",
  providerBody:
    "We are a team of intelligent, understanding, and creative professionals - from planners, designers, production managers, content writers to coordinators - who are sincerely our clients’ most truthful friends when it comes to any issue related to their day.",
  mission:
    "Our mission is to deliver the highest level of personalized weddings that are not just bold and innovative, but also worry-free through cooperative, transparent and punctual work processes.",
  vision:
    "In a fast changing world, our vision is to create memories that last for a lifetime. Better yet - for generations after generations, while staying relevant to constant cultural and technological advancements.",
  philosophy:
    "We believe that wedding is one of the most treasured and important events of one’s lifetime. Thus, a wedding planner’s biggest honor and privilege is the power to turn our clients’ dreams into everlasting memories.",
  missionLine: "The F Lab is, first and foremost, a creative & customised wedding planner.",
  teamEyebrow: "The F Lab Team",
  teamTitle: "Let’s Meet The Team",
  teamLead:
    "Behind each & every beautiful moment is our talented and passionate team. We all have unique perspectives & expertise.",
  galleryTitle: "Samples of our Work",
  galleryLead: "With more than 8 years of experience in our hands, we can deliver the best services.",
};

export interface Review {
  slug: string;
  couple: string;
  type: string;
  location: string;
  planner: string;
  quote: string;
  image: string;
  gallery: string[];
  longForm?: boolean;
}

export const reviews: Review[] = [
  {
    slug: "thuy-anh-nhan",
    couple: "Thuy Anh & Nhan",
    type: "City Wedding",
    location: "Mia Nha Trang, Ho Chi Minh",
    planner: "Minh Nguyen",
    quote:
      "Mình yêu cách The F Lab làm việc, yêu cách họ thấu hiểu mình, hiểu được khuyết điểm của mình, yêu cách họ chăm chút và cưng chiều mình.",
    image: reviewIndexImages["thuy-anh-nhan"],
    gallery: [],
  },
  {
    slug: "nga-tom",
    couple: "Nga & Tom",
    type: "City Wedding",
    location: "Pan Pacific Hanoi",
    planner: "Thuy An",
    quote:
      "Chỉ có thể nói là yêu Thuý nhiều nhiều. Gặp vấn đề gì, chị cũng đều hết sức tin Thuý.",
    image: reviewIndexImages["nga-tom"],
    gallery: [],
  },
  {
    slug: "trang-cong",
    couple: "Trang & Cong",
    type: "Destination Wedding",
    location: "The Anam Cam Ranh",
    planner: "Giang Bui",
    quote:
      "There was nothing the team weren’t willing to do to ease our minds and we will be forever grateful to the crew for their hard work and dedication.",
    image: reviewIndexImages["trang-cong"],
    gallery: [],
  },
  {
    slug: "duc-linh",
    couple: "Duc & Linh",
    type: "Destination Wedding",
    location: "Hoi An",
    planner: "Yen Vu",
    quote:
      "...Tui muốn cảm ơn cả team The F Lab - những người hùng thầm lặng đã không những lo cho chúng tui ngày hôm đó mà còn lo cho tất cả khách có một ngày thật là ý nghĩa và vui như vậy.",
    image: reviewIndexImages["duc-linh"],
    gallery: [],
  },
  {
    slug: "ha-chau",
    couple: "Ha & Chau",
    type: "City Wedding",
    location: "La Bodega",
    planner: "Yen Vu",
    quote:
      "Đến với F Lab thì việc của bạn cần làm là làm cô dâu và làm chú rể thôi, còn lại cả thế giới đã có F Lab lo!",
    image: reviewIndexImages["ha-chau"],
    gallery: [],
  },
  {
    slug: "linh-duc",
    couple: "Linh & Duc",
    type: "City Wedding",
    location: "Sheraton Hotel Hanoi",
    planner: "Yen Vu",
    quote:
      "Bọn tui đã có một đám cưới tuyệt đẹp nhờ công Yến tư vấn! Brilliant!!",
    image: reviewIndexImages["linh-duc"],
    gallery: [],
  },
  {
    slug: "ly-tuan",
    couple: "Ly & Tuan",
    type: "City Wedding",
    location: "JW Marriott Hanoi",
    planner: "Giang Pham",
    quote:
      "Hôm đó nhờ có chị Giang Bé, chị Châu và team F Lab, em đã vô cùng yên tâm và thực sự có thể tận hưởng ngày hôm đó ạ!",
    image: reviewIndexImages["ly-tuan"],
    gallery: [],
  },
  {
    slug: "bill-katie",
    couple: "Bill & Katie",
    type: "City Wedding",
    location: "Ho Chi Minh City",
    planner: "Minh Nguyen",
    quote:
      "Kết quả mà em đạt được không phải chỉ là những bức hình nghìn like trên Instagram, mà là niềm hạnh phúc không bao giờ phai.",
    image: reviewGalleries["bill-katie"]?.[0] ?? reviewIndexImages["thuy-anh-nhan"],
    gallery: reviewGalleries["bill-katie"] ?? [],
    longForm: true,
  },
  {
    slug: "ngoc-viet",
    couple: "Ngọc & Việt",
    type: "City Wedding",
    location: "Hanoi",
    planner: "Yen Vu",
    quote:
      "Calling F Lab was the best decision we made for our wedding preps! In fact, we didn’t have to prep much because we called F Lab.",
    image: reviewGalleries["ngoc-viet"]?.[0] ?? reviewIndexImages["nga-tom"],
    gallery: reviewGalleries["ngoc-viet"] ?? [],
    longForm: true,
  },
  {
    slug: "duong-danny",
    couple: "Duong & Danny",
    type: "Destination Wedding",
    location: "Legacy Yen Tu - M Gallery",
    planner: "Giang Bui",
    quote:
      "I actually picked my wedding planner even before I found someone to get married to.",
    image: reviewGalleries["duong-danny"]?.[0] ?? reviewIndexImages["duc-linh"],
    gallery: reviewGalleries["duong-danny"] ?? [],
    longForm: true,
  },
];

export interface Post {
  slug: string;
  title: string;
  category: string;
  categoryTo: string;
  cover: string;
  gallery: string[];
}

export const posts: Post[] = [
  {
    slug: "chuan-bi-dam-cuoi-bao-lau-thi-du",
    title: "Chuẩn Bị Đám Cưới Bao Lâu Thì Đủ?",
    category: "Wedding Do’s & Dont’s",
    categoryTo: "/blog",
    cover: blogImages["chuan-bi-dam-cuoi-bao-lau-thi-du"],
    gallery: postGalleries["chuan-bi-dam-cuoi-bao-lau-thi-du"] ?? [],
  },
  {
    slug: "vi-sao-nen-ton-trong-dress-code",
    title: "Vì Sao Nên Tôn Trọng Dress Code?",
    category: "Wedding Do’s & Dont’s",
    categoryTo: "/blog",
    cover: blogImages["vi-sao-nen-ton-trong-dress-code"],
    gallery: postGalleries["vi-sao-nen-ton-trong-dress-code"] ?? [],
  },
  {
    slug: "vay-cuoi-khong-nhat-dinh-phai-mau-trang",
    title: "Váy Cưới Không Nhất Định Phải Màu Trắng",
    category: "Wedding Do’s & Dont’s",
    categoryTo: "/blog",
    cover: blogImages["vay-cuoi-khong-nhat-dinh-phai-mau-trang"],
    gallery: postGalleries["vay-cuoi-khong-nhat-dinh-phai-mau-trang"] ?? [],
  },
  {
    slug: "tinh-yeu-de-dang",
    title: "Tình Yêu “Dễ Dàng”",
    category: "Behind the Brides",
    categoryTo: "/blog",
    cover: blogImages["tinh-yeu-de-dang"],
    gallery: postGalleries["tinh-yeu-de-dang"] ?? [],
  },
  {
    slug: "su-uu-viet-cua-viec-hop-tac",
    title: "Sự Ưu Việt Của Việc Hợp Tác",
    category: "Behind the Brides",
    categoryTo: "/blog",
    cover: blogImages["su-uu-viet-cua-viec-hop-tac"],
    gallery: postGalleries["su-uu-viet-cua-viec-hop-tac"] ?? [],
  },
  {
    slug: "dreamy-garden-wedding",
    title: "Dreamy Garden Wedding",
    category: "From The F Lab’s Lens",
    categoryTo: "/blog",
    cover: blogImages["dreamy-garden-wedding"],
    gallery: postGalleries["dreamy-garden-wedding"] ?? [],
  },
];

export const blogIntro =
  "Behind The Brides is The F Lab’s journal, written by our planners, to reflect and relive all the magical moments we’ve experienced.";

export const budgetOptions = ["$900 - $1,900", "$2,000 - $4,900", "$4,900 - $9,900"];

export const quoteServiceOptions = [
  "City Wedding",
  "Traditional Ceremony",
  "Destination Wedding",
  "Decoration",
  "Anniversary",
  "Other event",
];

export function workImage(slug: string): string | undefined {
  return workImages[slug];
}
