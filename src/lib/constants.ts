export const BRAND = {
  name: "Mowa",
  fullName: "Mowa Doorstep Car Wash",
  tagline: "Doorstep Car Wash at Your Convenience",
  phone: "7032891180",
  website: "www.themowa.com",
  instagram: "@Mowa.in",
  instagramUrl: "https://instagram.com/Mowa.in",
  whatsappUrl: "https://wa.me/917032891180",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Why Us", href: "#why-us" },
  { label: "Book Now", href: "#booking" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICES = [
  {
    title: "Premium Exterior Foam Wash + Interior Cleaning",
    description:
      "A comprehensive exterior wash using high-quality foam combined with full interior vacuuming. Your car gets the complete treatment from bumper to dashboard.",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
  },
  {
    title: "Interior Deep Cleaning",
    description:
      "A complete interior refresh with full vacuuming, upholstery shampooing, dashboard cleaning, polish, and mat wash. Every corner gets attention.",
    image:
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=800&q=80",
  },
] as const;

export const INCLUDED_SERVICES = [
  "Body foam wash",
  "Interior vacuuming",
  "Interior mat cleaning",
  "Dashboard polish",
  "Tyre and rim cleaning",
  "Free air freshener",
] as const;

export const PRICING = {
  oneTime: [
    { vehicle: "5 Seater", price: 599 },
    { vehicle: "7 Seater", price: 699 },
  ],
  packages: [
    {
      vehicle: "5 Seater",
      washes: 3,
      price: 1499,
      validity: "3 Months",
      badge: "Best Value",
    },
    {
      vehicle: "7 Seater",
      washes: 3,
      price: 1799,
      validity: "3 Months",
      badge: "Best Value",
    },
  ],
} as const;

export const STEPS = [
  {
    number: 1,
    title: "Pick Service",
    description:
      "Choose your location, vehicle type, and preferred wash package in one easy step.",
  },
  {
    number: 2,
    title: "Schedule",
    description:
      "Choose a date and time that fits your schedule and enter your address details.",
  },
  {
    number: 3,
    title: "We Come to You",
    description:
      "Sit back and relax. Our professionals will arrive at your doorstep to make your car shine.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    review:
      "My car looks brand new! Super convenient service. The team was professional and thorough.",
    rating: 5,
  },
  {
    name: "Priya Reddy",
    review:
      "Very professional team and affordable price. I love that they bring their own water and electricity!",
    rating: 5,
  },
  {
    name: "Aditya Kumar",
    review:
      "Been using Mowa for 3 months now. The package deal is unbeatable. Highly recommended!",
    rating: 5,
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Doorstep Convenience",
    description: "We come to your home, office, or anywhere you park your car.",
    icon: "MapPin",
  },
  {
    title: "Trained Professionals",
    description:
      "Our team is trained in premium car care techniques for a spotless finish.",
    icon: "Users",
  },
  {
    title: "Eco-Friendly Products",
    description:
      "We use biodegradable, high-quality cleaning products safe for your car and the environment.",
    icon: "Leaf",
  },
  {
    title: "Affordable Pricing",
    description:
      "Premium car wash quality at prices that won't break the bank.",
    icon: "IndianRupee",
  },
  {
    title: "We Bring Everything",
    description:
      "No need for your water or electricity. We carry our own supplies.",
    icon: "Droplets",
  },
  {
    title: "Satisfaction Guaranteed",
    description:
      "Not happy with the result? We'll re-clean your car at no extra cost.",
    icon: "ShieldCheck",
  },
] as const;

export const STATS = [
  { value: 500, suffix: "+", label: "Happy Customers" },
  { value: 1000, suffix: "+", label: "Cars Cleaned" },
  { value: 4.9, suffix: "", label: "Star Rating" },
  { value: 100, suffix: "%", label: "Eco-Friendly" },
] as const;

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1920&q=80",
  heroFallback: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=1920&q=80",
  service1:
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
  service2:
    "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=800&q=80",
  shinyCar:
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
} as const;
