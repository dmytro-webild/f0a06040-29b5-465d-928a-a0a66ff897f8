"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="noise"
        cardStyle="layered-gradient"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Experience",
          id: "experience",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Gallery",
          id: "gallery",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Obudu Place"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Abuja’s Premium 24-Hour Dining Destination"
      description="From breakfast meetings to midnight cravings, Obudu Place serves unforgettable meals, cocktails, desserts, and comfort — anytime."
      buttons={[
        {
          text: "Reserve a Table",
          href: "#contact",
        },
        {
          text: "Order Now",
          href: "#menu",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxZMWbsaPtXU26VG6ebE9WmMZS/uploaded-1777329208238-sjaa5dnm.jpg?_wi=1"
      imageAlt="User provided hero image"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "More Than a Restaurant",
        },
        {
          type: "image",
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxZMWbsaPtXU26VG6ebE9WmMZS/uploaded-1777329208238-1cvqrt17.jpg",
          alt: "Obudu Place Ambiance",
        },
      ]}
    />
  </div>

  <div id="experience" data-section="experience">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "All-Day Dining",
          description: "Breakfast, brunch, lunch, dinner, or late-night meals. We are ready when you are.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxZMWbsaPtXU26VG6ebE9WmMZS/uploaded-1777329208238-bnjdd4co.jpg?_wi=1",
          imageAlt: "All-day dining setup",
        },
        {
          title: "Drinks & Vibes",
          description: "Expertly crafted cocktails, fine wines, and an atmosphere that shifts with your mood.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxZMWbsaPtXU26VG6ebE9WmMZS/uploaded-1777329208238-ey9o8of3.jpg?_wi=1",
          imageAlt: "Cocktails and lounge vibe",
        },
        {
          title: "Comfort & Ease",
          description: "Delivery, takeaway, drive-through, reservations, and ample parking for every guest.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxZMWbsaPtXU26VG6ebE9WmMZS/uploaded-1777329208238-glgnsffz.jpg?_wi=1",
          imageAlt: "Comfortable restaurant amenities",
        },
      ]}
      title="Experience Obudu"
      description="Designed for your lifestyle."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Brunch Special",
          price: "₦ 5,500",
          variant: "Dining",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-friends-having-lunch-luxury-restaurant_23-2151081463.jpg",
          imageAlt: "Luxury restaurant dining setting",
        },
        {
          id: "2",
          name: "Lunch Set",
          price: "₦ 7,200",
          variant: "Dining",
          imageSrc: "http://img.b2bpic.net/free-photo/food-styling-steak-white-plate_53876-42888.jpg",
          imageAlt: "Gourmet food plate presentation",
        },
        {
          id: "3",
          name: "Signature Cocktail",
          price: "₦ 4,000",
          variant: "Drinks",
          imageSrc: "http://img.b2bpic.net/free-photo/cocktail-bar-drink-with-neon-style-generative-ai_188544-12377.jpg",
          imageAlt: "Cocktail glass neon lights",
        },
        {
          id: "4",
          name: "Dinner Entree",
          price: "₦ 9,500",
          variant: "Dining",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-luxury-restaurant_23-2150598348.jpg",
          imageAlt: "Dessert platter gourmet selection",
        },
        {
          id: "5",
          name: "Dessert Delight",
          price: "₦ 3,800",
          variant: "Dining",
          imageSrc: "http://img.b2bpic.net/free-photo/chair-table-terrace-restaurant-with-sea-view_1339-7117.jpg",
          imageAlt: "Outdoor seating restaurant view",
        },
        {
          id: "6",
          name: "Premium Spirits",
          price: "₦ 12,000",
          variant: "Drinks",
          imageSrc: "http://img.b2bpic.net/free-photo/row-drawers-light-diagonal-blue-minimal_169016-69287.jpg",
          imageAlt: "Modern bar shelf lighting",
        },
      ]}
      title="Our Signature Offerings"
      description="Explore our curated culinary and beverage selections."
    />
  </div>

  <div id="features" data-section="features">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "24/7 Operation",
        "Prime Wuse 2 Location",
        "Romantic Ambiance",
        "Family Friendly",
        "Ample Parking",
        "Fast Delivery",
        "Group Catering",
      ]}
      title="Why Abuja Chooses Us"
      description="Reliability, luxury, and taste in every detail."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Chidi N.",
          date: "March 2024",
          title: "Regular Guest",
          quote: "Perfect spot any time of day.",
          tag: "Dining",
          avatarSrc: "http://img.b2bpic.net/free-photo/cafe-with-burning-candles-tables_140725-7784.jpg",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxZMWbsaPtXU26VG6ebE9WmMZS/uploaded-1777329208238-sjaa5dnm.jpg?_wi=2",
          imageAlt: "luxury restaurant dining setting",
        },
        {
          id: "2",
          name: "Sarah A.",
          date: "February 2024",
          title: "Corporate Client",
          quote: "Great food, classy atmosphere.",
          tag: "Business",
          avatarSrc: "http://img.b2bpic.net/free-photo/beef-with-pistachio-topping-served-with-fruits-berries_7502-7390.jpg",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxZMWbsaPtXU26VG6ebE9WmMZS/uploaded-1777329208238-1cvqrt17.jpg",
          imageAlt: "luxury restaurant dining setting",
        },
        {
          id: "3",
          name: "Tunde M.",
          date: "January 2024",
          title: "Frequent Diner",
          quote: "One of Abuja’s most reliable places.",
          tag: "Dining",
          avatarSrc: "http://img.b2bpic.net/free-photo/front-view-male-bartender-front-bar-desk-making-drink-yellow-wall-alcohol-night-youth-drink-club_140725-121464.jpg",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxZMWbsaPtXU26VG6ebE9WmMZS/uploaded-1777329208238-bnjdd4co.jpg?_wi=2",
          imageAlt: "luxury restaurant dining setting",
        },
        {
          id: "4",
          name: "Fatima Z.",
          date: "December 2023",
          title: "Cocktail Lover",
          quote: "Cocktails and desserts were amazing.",
          tag: "Social",
          avatarSrc: "http://img.b2bpic.net/free-photo/front-view-dark-square-plates-with-golden-fork-knife-cup-dark-background_179666-19331.jpg",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxZMWbsaPtXU26VG6ebE9WmMZS/uploaded-1777329208238-ey9o8of3.jpg?_wi=2",
          imageAlt: "luxury restaurant dining setting",
        },
        {
          id: "5",
          name: "Emeka O.",
          date: "November 2023",
          title: "Family Man",
          quote: "Family friendly and always consistent.",
          tag: "Family",
          avatarSrc: "http://img.b2bpic.net/free-photo/empty-chair-table_1339-4303.jpg",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CxZMWbsaPtXU26VG6ebE9WmMZS/uploaded-1777329208238-glgnsffz.jpg?_wi=2",
          imageAlt: "luxury restaurant dining setting",
        },
      ]}
      title="Loved by Our Guests"
      description="Real moments at Obudu Place."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Dining Area",
          description: "Upscale comfortable setting.",
          imageSrc: "http://img.b2bpic.net/free-photo/there-are-glasses-wine-water-table-with-white-cloth-are-ready-dining_613910-17447.jpg",
          imageAlt: "Luxury restaurant dining setting",
        },
        {
          title: "Culinary Art",
          description: "Perfectly plated goodness.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cheesecake-with-cookies-kumquats-white-plate_141793-1462.jpg",
          imageAlt: "Gourmet food plate presentation",
        },
        {
          title: "Bar Vibes",
          description: "Crafted to perfection.",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-brightly-colored-glass-with-soda-cocktail_23-2150995274.jpg",
          imageAlt: "Cocktail glass neon lights",
        },
      ]}
      title="A Visual Journey"
      description="Step inside Obudu Place."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Reserve Your Table"
      description="Tell us when to expect you."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      buttonText="Book Now"
      imageSrc="http://img.b2bpic.net/free-photo/middle-age-friends-night-having-dinner_23-2149190957.jpg"
      imageAlt="Restaurant ambiance"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Obudu Place"
      copyrightText="© 2025 Obudu Place. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
