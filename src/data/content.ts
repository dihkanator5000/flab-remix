/**
 * Single source of truth for The F Lab remix.
 * Copy and links are taken from https://www.theflab.co/ (fetched 2026-12-30).
 */

export const SITE = "https://www.theflab.co";

export const links = {
  about: `${SITE}/about-us`,
  portfolio: `${SITE}/portfolio`,
  services: `${SITE}/services`,
  testimonials: `${SITE}/testimonials`,
  blog: `${SITE}/blog`,
  contact: `${SITE}/contact-us`,
  service: {
    traditional: `${SITE}/services/traditional-ceremony`,
    city: `${SITE}/services/city-wedding`,
    destination: `${SITE}/services/destination-wedding`,
    decoration: `${SITE}/services/decoration`,
    anniversary: `${SITE}/services/anniversary`,
  },
  post: {
    timeline: `${SITE}/post/chuan-bi-dam-cuoi-bao-lau-thi-du`,
    dressCode: `${SITE}/post/vi-sao-nen-ton-trong-dress-code`,
    categoryWedding101: `${SITE}/blog-category/wedding-101`,
  },
  review: {
    billKatie: `${SITE}/testimonials/bill-katie-review`,
    ngocViet: `${SITE}/testimonials/ngoc-viet-review`,
    duongDanny: `${SITE}/testimonials/duong-danny-review`,
  },
} as const;

export const contact = {
  phone: "(+84) 38 595 0033",
  phoneHref: "tel:+84385950033",
  email: "info@theflab.co",
  addresses: ["Hanoi, Vietnam", "Ho Chi Minh City, Vietnam"],
  instagram: "https://instagram.com/theflab.weddingplanner",
  instagramHandle: "@theflab.weddingplanner",
  facebook: "https://www.facebook.com/theflabweddingplanner",
  youtube: "https://youtube.com/@BehindtheBrides",
  tiktok: "https://www.tiktok.com/@gianginthemood",
} as const;

export interface NavLink {
  label: string;
  href: string;
  index: string;
}

export const navLinks: NavLink[] = [
  { index: "01", label: "Home", href: "#top" },
  { index: "02", label: "About Us", href: "#about" },
  { index: "03", label: "Works", href: "#works" },
  { index: "04", label: "Services", href: "#services" },
  { index: "05", label: "Testimonials", href: "#testimonials" },
  { index: "06", label: "Blog", href: "#journal" },
  { index: "07", label: "Contact Us", href: "#contact" },
];

export interface Slide {
  category: string;
  title: string;
  image: string;
}

export const slides: Slide[] = [
  { category: "City Wedding", title: "Hanoi, in bloom.", image: "/images/hero-1.jpg" },
  { category: "Destination Event", title: "Vows beyond borders.", image: "/images/hero-2.jpg" },
  { category: "Traditional Ceremony", title: "Every ritual, honored.", image: "/images/hero-3.jpg" },
  { category: "Decoration", title: "Details that remember.", image: "/images/hero-4.jpg" },
  { category: "Anniversary", title: "Love, celebrated again.", image: "/images/hero-5.jpg" },
];

export type ServiceIcon = "ceremony" | "city" | "destination" | "decoration" | "anniversary";

export interface Service {
  index: string;
  title: string;
  desc: string;
  href: string;
  icon: ServiceIcon;
}

export const services: Service[] = [
  {
    index: "01",
    title: "Traditional Ceremony",
    desc: "Honoring every ritual — from the first tea to the final bow — with elegance and care.",
    href: links.service.traditional,
    icon: "ceremony",
  },
  {
    index: "02",
    title: "City Wedding",
    desc: "An urban celebration composed around the two of you and the city you call home.",
    href: links.service.city,
    icon: "city",
  },
  {
    index: "03",
    title: "Destination Event",
    desc: "From Vietnam to wherever your story leads — planning, logistics and production handled.",
    href: links.service.destination,
    icon: "destination",
  },
  {
    index: "04",
    title: "Decoration",
    desc: "Florals, lighting and tablescapes set with intention, down to the last detail.",
    href: links.service.decoration,
    icon: "decoration",
  },
  {
    index: "05",
    title: "Anniversary",
    desc: "Beautifully celebrating love again — every year worth remembering.",
    href: links.service.anniversary,
    icon: "anniversary",
  },
];

export interface Work {
  image: string;
  category: string;
  title: string;
}

export const works: Work[] = [
  { image: "/images/work-1.jpg", category: "City Wedding", title: "An urban vow" },
  { image: "/images/work-2.jpg", category: "Destination Event", title: "Away from it all" },
  { image: "/images/work-4.jpg", category: "Traditional Ceremony", title: "Heritage, honored" },
  { image: "/images/work-8.jpg", category: "Decoration", title: "Set with intention" },
  { image: "/images/work-10.jpg", category: "Anniversary", title: "Love, re-celebrated" },
  { image: "/images/work-13.jpg", category: "City Wedding", title: "Golden hour exchange" },
];

export interface Testimonial {
  name: string;
  quote: string;
  href: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Bill & Katie",
    quote:
      "Kết quả mà em đạt được không phải chỉ là những bức hình nghìn like trên Instagram, mà là niềm hạnh phúc không bao giờ phai.",
    href: links.review.billKatie,
  },
  {
    name: "Ngọc & Việt",
    quote:
      "Calling F Lab was the best decision we made for our wedding preps! In fact, we didn't have to prep much because we called F Lab.",
    href: links.review.ngocViet,
  },
  {
    name: "Duong & Danny",
    quote:
      "“I actually picked my wedding planner even before I found someone to get married to.”",
    href: links.review.duongDanny,
  },
];

export interface Post {
  title: string;
  category: string;
  image: string;
  href: string;
}

export const posts: Post[] = [
  {
    title: "Chuẩn Bị Đám Cưới Bao Lâu Thì Đủ?",
    category: "Wedding Do's & Dont's",
    image: "/images/work-3.jpg",
    href: links.post.timeline,
  },
  {
    title: "Vì Sao Nên Tôn Trọng Dress Code?",
    category: "Wedding Do's & Dont's",
    image: "/images/work-9.jpg",
    href: links.post.dressCode,
  },
];

export const footerServices = [
  { label: "Traditional Ceremony", href: links.service.traditional },
  { label: "City Wedding", href: links.service.city },
  { label: "Destination Event", href: links.service.destination },
  { label: "Decoration", href: links.service.decoration },
  { label: "Anniversary", href: links.service.anniversary },
  { label: "About Us", href: links.about },
];

export const footerResources = [
  { label: "Our Portfolio", href: links.portfolio },
  { label: "Testimonials", href: links.testimonials },
  { label: "Blogs", href: links.blog },
  { label: "Contact Us", href: links.contact },
];
