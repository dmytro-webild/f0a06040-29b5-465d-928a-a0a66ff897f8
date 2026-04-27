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
          name: "Home",          id: "hero"},
        {
          name: "Experience",          id: "experience"},
        {
          name: "Menu",          id: "menu"},
        {
          name: "Gallery",          id: "gallery"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="Obudu Place"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars"}}
      title="Abuja’s Premium 24-Hour Dining Destination"
      description="From breakfast meetings to midnight cravings, Obudu Place serves unforgettable meals, cocktails, desserts, and comfort — anytime."
      buttons={[
        {
          text: "Reserve a Table",          href: "#contact"},
        {
          text: "Order Now",          href: "#menu"},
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
          type: "text",          content: "More Than a Restaurant"},
        {
          type: "image",          src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2000",          alt: "Obudu Place Ambiance"},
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
          title: "All-Day Dining",          description: "Breakfast, brunch, lunch, dinner, or late-night meals. We are ready when you are.",          imageSrc: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1000",          imageAlt: "All-day dining setup"},
        {
          title: "Drinks & Vibes",          description: "Expertly crafted cocktails, fine wines, and an atmosphere that shifts with your mood.",          imageSrc: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&_wi=1",          imageAlt: "Cocktails and lounge vibe"},
        {
          title: "Comfort & Ease",          description: "Delivery, takeaway, drive-through, reservations, and ample parking for every guest.",          imageSrc: "https://images.unsplash.com/photo-1506368249639-73a05d6de64d?q=80&w=1000",          imageAlt: "Comfortable restaurant amenities"},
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
          id: "1",          name: "Brunch Special",          price: "₦ 5,500",          variant: "Dining",          imageSrc: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=800",          imageAlt: "Luxury restaurant dining setting"},
        {
          id: "2",          name: "Lunch Set",          price: "₦ 7,200",          variant: "Dining",          imageSrc: "https://images.unsplash.com/photo-1544025162-d76694265547?q=80&w=800",          imageAlt: "Gourmet food plate presentation"},
        {
          id: "3",          name: "Signature Cocktail",          price: "₦ 4,000",          variant: "Drinks",          imageSrc: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800",          imageAlt: "Cocktail glass neon lights"},
        {
          id: "4",          name: "Dinner Entree",          price: "₦ 9,500",          variant: "Dining",          imageSrc: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800",          imageAlt: "Dessert platter gourmet selection"},
        {
          id: "5",          name: "Dessert Delight",          price: "₦ 3,800",          variant: "Dining",          imageSrc: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=800",          imageAlt: "Outdoor seating restaurant view"},
        {
          id: "6",          name: "Premium Spirits",          price: "₦ 12,000",          variant: "Drinks",          imageSrc: "https://images.unsplash.com/photo-1550305080-4e029753c153?q=80&w=800",          imageAlt: "Modern bar shelf lighting"},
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
        "24/7 Operation",        "Prime Wuse 2 Location",        "Romantic Ambiance",        "Family Friendly",        "Ample Parking",        "Fast Delivery",        "Group Catering"]}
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
          id: "1",          name: "Chidi N.",          date: "March 2024",          title: "Regular Guest",          quote: "Perfect spot any time of day.",          tag: "Dining",          avatarSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",          imageSrc: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000",          imageAlt: "luxury restaurant dining setting"},
        {
          id: "2",          name: "Sarah A.",          date: "February 2024",          title: "Corporate Client",          quote: "Great food, classy atmosphere.",          tag: "Business",          avatarSrc: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200",          imageSrc: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000",          imageAlt: "luxury restaurant dining setting"},
        {
          id: "3",          name: "Tunde M.",          date: "January 2024",          title: "Frequent Diner",          quote: "One of Abuja’s most reliable places.",          tag: "Dining",          avatarSrc: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",          imageSrc: "https://images.unsplash.com/photo-1550966871-3ed39b5ed0b8?q=80&w=1000",          imageAlt: "luxury restaurant dining setting"},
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
          title: "Dining Area",          description: "Upscale comfortable setting.",          imageSrc: "https://images.unsplash.com/photo-1592861956120-e524fc739696?q=80&w=1000",          imageAlt: "Luxury restaurant dining setting"},
        {
          title: "Culinary Art",          description: "Perfectly plated goodness.",          imageSrc: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=1000",          imageAlt: "Gourmet food plate presentation"},
        {
          title: "Bar Vibes",          description: "Crafted to perfection.",          imageSrc: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&_wi=2",          imageAlt: "Cocktail glass neon lights"},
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
          name: "name",          type: "text",          placeholder: "Your Name",          required: true,
        },
        {
          name: "email",          type: "email",          placeholder: "Your Email",          required: true,
        },
      ]}
      buttonText="Book Now"
      imageSrc="https://images.unsplash.com/photo-1481833761820-0509d3bea170?q=80&w=1000"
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