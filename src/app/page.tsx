"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { Sparkles, Award, Zap, TrendingUp, Heart, Mail, Users, Globe, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="medium"
      background="aurora"
      cardStyle="soft-shadow"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Yernvoxy"
          navItems={[
            { name: "Collection", id: "products" },
            { name: "Features", id: "features" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Shop Now", href: "#products" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Step Into the Future of Footwear"
          description="Yernvoxy sneakers combine cutting-edge design with premium comfort. Experience the perfect fusion of luxury and performance with our exclusive 3D-crafted collections."
          tag="New Collection 2025"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Explore Collection", href: "#products" },
            { text: "Learn More", href: "#features" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/a-stunning-premium-sneaker-displayed-in--1773642205430-c7ac20f4.png?_wi=1"
          imageAlt="Yernvoxy Premium Sneaker 3D Display"
          showBlur={true}
          showDimOverlay={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Signature Collection"
          description="Handpicked sneaker designs engineered for performance and style. Each pair represents years of craftsmanship and innovation."
          tag="Premium Selection"
          tagIcon={Award}
          tagAnimation="slide-up"
          buttons={[{ text: "View Full Catalog", href: "#" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="scale-rotate"
          products={[
            {
              id: "elite-black",              name: "Elite Black Series",              price: "$189",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/a-sleek-athletic-sneaker-in-midnight-bla-1773642203609-5eb7dc44.png?_wi=1",              imageAlt: "Elite Black Series Sneaker"
            },
            {
              id: "velocity-cream",              name: "Velocity Cream Edition",              price: "$199",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/a-contemporary-running-sneaker-featuring-1773642204018-7fb79916.png?_wi=1",              imageAlt: "Velocity Cream Edition Sneaker"
            },
            {
              id: "apex-gold",              name: "Apex Gold Metallic",              price: "$249",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/an-avant-garde-statement-sneaker-in-char-1773642204213-6529e07a.png?_wi=1",              imageAlt: "Apex Gold Metallic Sneaker"
            }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNine
          title="Why Yernvoxy Stands Apart"
          description="Engineered with precision and designed for those who refuse to compromise. Every detail matters."
          tag="Premium Innovation"
          tagIcon={Zap}
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="blur-reveal"
          showStepNumbers={true}
          features={[
            {
              id: 1,
              title: "Advanced Cushioning Technology",              description: "Proprietary responsive sole system adapts to your stride, providing superior comfort and support for all-day wear.",              phoneOne: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/a-close-up-detail-shot-of-advanced-sneak-1773642205955-b7ca35ed.png" },
              phoneTwo: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/a-person-wearing-yernvoxy-sneakers-while-1773642203951-fa004e00.png" }
            },
            {
              id: 2,
              title: "Precision Design Process",              description: "Each sneaker is meticulously crafted using premium materials and cutting-edge manufacturing techniques for uncompromising quality.",              phoneOne: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/design-studio-workspace-showing-sketches-1773642204823-aacb2c86.png" },
              phoneTwo: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/a-sleek-athletic-sneaker-in-midnight-bla-1773642203609-5eb7dc44.png?_wi=2" }
            },
            {
              id: 3,
              title: "Sustainable Luxury",              description: "Committed to environmental responsibility without sacrificing style or performance. Eco-conscious materials meet premium craftsmanship.",              phoneOne: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/a-contemporary-running-sneaker-featuring-1773642204018-7fb79916.png?_wi=2" },
              phoneTwo: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/an-avant-garde-statement-sneaker-in-char-1773642204213-6529e07a.png?_wi=2" }
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="The Yernvoxy Impact"
          description="Trusted by sneaker enthusiasts worldwide. Our commitment to excellence is reflected in these numbers."
          tag="By The Numbers"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="depth-3d"
          metrics={[
            { id: "1", icon: Users, title: "Active Collectors", value: "50K+" },
            { id: "2", icon: Globe, title: "Countries Worldwide", value: "35" },
            { id: "3", icon: Star, title: "Average Rating", value: "4.9★" },
            { id: "4", icon: Award, title: "Design Awards", value: "12" }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Loved by Sneaker Enthusiasts"
          description="Join thousands of satisfied customers who've discovered the Yernvoxy difference."
          tag="Customer Stories"
          tagIcon={Heart}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="depth-3d"
          testimonials={[
            {
              id: "1",              name: "Marcus Chen",              role: "Sneaker Collector",              testimonial: "Yernvoxy sneakers completely changed my perspective on footwear. The attention to detail and comfort are unmatched. I'm obsessed.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/professional-headshot-portrait-of-a-sati-1773642204798-0ff505e7.png",              imageAlt: "Marcus Chen"
            },
            {
              id: "2",              name: "Sarah Williams",              role: "Lifestyle Influencer",              testimonial: "Every pair feels like wearing a work of art. The quality is exceptional and they work perfectly with my everyday style.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/portrait-of-an-athletic-individual-weari-1773642205834-d66c0528.png",              imageAlt: "Sarah Williams"
            },
            {
              id: "3",              name: "James Rodriguez",              role: "Athletic Trainer",              testimonial: "I recommend Yernvoxy to all my clients. The cushioning technology is remarkable, and they hold up beautifully through intense training.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/fashion-forward-individual-portrait-show-1773642205467-a38fffee.png",              imageAlt: "James Rodriguez"
            },
            {
              id: "4",              name: "Emma Thompson",              role: "Fashion Designer",              testimonial: "Yernvoxy represents the future of footwear design. Their aesthetic vision perfectly aligns with contemporary luxury standards.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/professional-portrait-of-a-creative-indi-1773642205640-9db2e0be.png",              imageAlt: "Emma Thompson"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get In Touch"
          tagIcon={Mail}
          tagAnimation="slide-up"
          title="Ready to Experience Yernvoxy?"
          description="Join our community of sneaker enthusiasts. Subscribe for exclusive drops, early access, and insider updates."
          buttons={[
            { text: "Shop Now", href: "#" },
            { text: "Subscribe", href: "#" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B12DdE919H8Z4Guizb31aEj9Jx/a-stunning-premium-sneaker-displayed-in--1773642205430-c7ac20f4.png?_wi=2"
          imageAlt="Yernvoxy Sneaker"
          logoText="Yernvoxy"
          copyrightText="© 2025 Yernvoxy. All rights reserved."
          columns={[
            {
              title: "Shop",              items: [
                { label: "New Arrivals", href: "#products" },
                { label: "Best Sellers", href: "#products" },
                { label: "Collections", href: "#products" },
                { label: "Limited Editions", href: "#products" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#" },
                { label: "Our Story", href: "#" },
                { label: "Careers", href: "#" },
                { label: "Press", href: "#" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "FAQ", href: "#" },
                { label: "Shipping Info", href: "#" },
                { label: "Returns", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Settings", href: "#" },
                { label: "Accessibility", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}