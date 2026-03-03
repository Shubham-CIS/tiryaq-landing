import React from "react";
import "./Home.css"
import Header from "../../components/header/Header";
import HeroSection from "../../components/hero/HeroSection";
import ImageTextSection from "../../components/imageText/ImageTextSection";
import MissionValuesSection from "../../components/missionValue/MissionValue";
import PartnersSlider from "../../components/partners/Partners";
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import WhyTiryak from "../../components/whyTiryak/WhyTiryak";
import SliderSec from "../../components/sliderSec/SliderSec";
import AboutImg from "../../assets/about.png";
import Product1 from "../../assets/CompleteHealthcareAccessinOneApp.png";
import ConvenienceBeautyatYourFingertips from "../../assets/ConvenienceBeautyatYourFingertips.png";

import Product3 from "../../assets/product3.png";
import LoyaltyDiscounts from "../../assets/LoyaltyDiscounts.png";
import Product4 from "../../assets/product4.png";
import ConvenienceAccessibility from "../../assets/ConvenienceAccessibility.png";
import logoIcon from "../../assets/tiryaq-logo-icon.svg";
import AppDownload from "../../components/appDownload/AppDownload";
import ContactSection from "../../components/contact/ContactSection";
import TrustSection from "../../components/trustSec/TrustSection";
import Footer from "../../components/footer/Footer";
import { Col, Row } from "react-bootstrap";
import Visions from "../../components/visions/Visions";


const Home = () => {
  const aboutText = (
    <>
      <p>
        The first scalable digital healthcare & pharmacy network partnership. Tiryaq is a unified digital healthcare network for scalable partnerships that brings healthcare’s most essential services into one connected digital network, creating a seamless experience for patients, providers, and partners. It bridges the gap between physical care and modern digital convenience, enabling a new way to build and grow local healthcare ecosystems.
      </p>
    </>
  );

  const loyaltyDescription = (
    <ul className="list-unstyled featuresList mb-0">
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-1.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <strong>Imaging Test Services</strong>
          MRI, CT Scan, X-Ray at diagnostic centers
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-2.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <strong>Lab Tests Services</strong>
          Book tests at facility or request home sample collection
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-3.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <strong>Nursing Services</strong>
          Professional nursing care at home
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-4.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <strong>Physiotherapy Services</strong>
          Treatment at centers or home visits
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-5.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <strong>Online Consultations</strong>
          Video calls with doctors
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-6.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <strong>Home Doctor Visits</strong>
          In-person consultations at your location
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-7.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <strong>Medicine Ordering</strong>
          Upload prescription for medication delivery
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-8.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <strong>Cosmetic Products</strong>
          Browse and purchase beauty & wellness items
        </div>
      </li>
    </ul>
  );

  const orderStatusDescription = (
    <ul className="list-unstyled featuresList mb-0">
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-9.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          Browse and order cosmetics anytime
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-10.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          Browse products by clear categories and subcategories
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-11.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          Skincare, personal care, baby, medical, and home essentials in one place
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-12.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          Find what you need faster with structured product sections
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-13.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          Simple checkout with secure payment options
        </div>
      </li>

    </ul>
  );

  const platformDescription = (
    <ul className="list-unstyled featuresList mb-0">
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-14.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <span>Patient Loyalty Program - Earn points on every transaction</span>
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-15.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <span>Enjoy discounts and seasonal offers on lab and imaging test bookings, other services and doctor booking</span>
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-16.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <span>Redeem points as instant discounts at checkout.</span>
        </div>
      </li>
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-17.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <span>Track loyalty progress directly from your dashboard.</span>
        </div>
      </li>
    </ul>
  );

  const convenienceDescription = (
    <ul className="list-unstyled featuresList mb-0">
      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-18.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <span>Multi-language support: Arabic, and English</span>
        </div>
      </li>

      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-19.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <span>Payment options - Wallet, Card (Areeba), Cash on Delivery</span>
        </div>
      </li>

      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-20.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <span>24/7 AI-powered assistant for quick health queries.</span>
        </div>
      </li>

      <li className="mb-4 d-flex">
        <img src={require("../../assets/Features-icon-21.png")} alt="" className="flex-32px" />
        <div className="content-featuresList">
          <span>Appointment reminders alerts keep you on track.</span>
        </div>
      </li>

    </ul>
  );

  return (
    <>
      <Header />
      <HeroSection />
      <ImageTextSection
        title="About Tiryaq"
        description={aboutText}
        image={AboutImg}
        reverse={true}
        gradientext={true}
        imageBg={logoIcon}
        className="py-md-5 py-4"
      />
      <MissionValuesSection />
      <Visions />
      <WhyTiryak reverse={true} />
      <PartnersSlider className="bg-light-green" />
    
      <section className="productFeatures py-lg-5 py-4">
        <div className="productFeatures-top text-center">
          <div className="text-center mb-2">
            <img src={require("./../../assets/tiryaq-title-top.png")} alt="" />
          </div>
          <h2 className="title-gradient fw-medium">Product Features</h2>
          <p className="text-muted">Everything you need here in one app.</p>
        </div>

        <ImageTextSection
          subheading="Core Services"
          title="Complete Healthcare Access in One App"
          description={loyaltyDescription}
          image={Product1}
          reverse={true}
          className="py-md-5 py-4"
        />
        <ImageTextSection
          subheading="Smooth, secure, and beauty made simple."
          title="Convenience & Beauty at Your Fingertips"
          description={orderStatusDescription}
          image={ConvenienceBeautyatYourFingertips}
          reverse={false}
          className="py-md-5 py-4"
        />
        <ImageTextSection
          subheading="Every spend gives back."
          title="Loyalty & Discounts"
          description={platformDescription}
          image={LoyaltyDiscounts}
          reverse={true}
          className="py-md-5 py-4"
        />
        <ImageTextSection
          subheading="Easy, secure, and in your language."
          title="Convenience & Accessibility"
          description={convenienceDescription}
          image={ConvenienceAccessibility}
          reverse={false}
          className="py-md-5 py-4"
        />
      </section>
  <SliderSec />


      <AppDownload />
      <ContactSection />
      <TrustSection />
      <Footer />
    </>
  );
};

export default Home;
