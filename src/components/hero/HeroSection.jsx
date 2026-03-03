import React, { useEffect, useRef, useState } from "react";
import AOS from "aos";
import { Col, Image, Row } from "react-bootstrap";
import "./HeroSection.css";
import { FaArrowRight } from "react-icons/fa6";
import LogoIcon from "../../assets/logoIcon.png";
import BookNurse from "../../assets/BookNurse.png";
import BookOnlineConsultation from "../../assets/BookOnlineConsultation.png";
import BookHomeVisit from "../../assets/BookHomeVisit.png";
import OrderPrescription from "../../assets/OrderPrescription.png";
import ImagingTest from "../../assets/ImagingTest.png";
import LabTest from "../../assets/LabTest.png";
import BookPhysiotherapy from "../../assets/BookPhysiotherapy.png";

import ImgBookNurse from "../../assets/img-BookNurse.png";
import ImgBookOnlineConsultation from "../../assets/img-BookOnlineConsultation.png";
import ImgBookHomeVisit from "../../assets/img-BookHomeVisit.png";
import ImgOrderPrescription from "../../assets/img-OrderPrescription.png";
import ImgImagingTest from "../../assets/img-ImagingTest.png";
import ImgLabTest from "../../assets/img-LabTest.png";
import ImgBookPhysiotherapy from "../../assets/img-BookPhysiotherapy.png";
import androidQR from "../../assets/qr-android.svg";
import iosQR from "../../assets/qr-ios.svg";

export const services = [
  { id: 1, title: "Book Nurse", icon: BookNurse, img: ImgBookNurse },
  { id: 2, title: "Book Online Consultation", icon: BookOnlineConsultation, img: ImgBookOnlineConsultation },
  { id: 3, title: "Book Home Visit", icon: BookHomeVisit, img: ImgBookHomeVisit },
  { id: 4, title: "Order Prescription", icon: OrderPrescription, img: ImgOrderPrescription },
  { id: 5, title: "Imaging Test", icon: ImagingTest, img: ImgImagingTest },
  { id: 6, title: "Lab Test", icon: LabTest, img: ImgLabTest },
  { id: 7, title: "Book Physiotherapy", icon: BookPhysiotherapy, img: ImgBookPhysiotherapy },
];


const getRadius = () => {
  if (window.innerWidth < 576) return 140;
  if (window.innerWidth < 768) return 180;

  if (window.innerWidth < 992) return 180;
  if (window.innerWidth < 1199) return 225;
  if (window.innerWidth < 1260) return 260;
  if (window.innerWidth < 1700) return 300;
  return 350;
};




const AUTO_PLAY_DELAY = 3000;


const HeroSection = () => {

    const [activeIndex, setActiveIndex] = useState(0);

    const intervalRef = useRef(null);

    const startAutoPlay = () => {
    stopAutoPlay();
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, AUTO_PLAY_DELAY);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };


  const [radius, setRadius] = useState(getRadius());

  useEffect(() => {
    const handleResize = () => setRadius(getRadius());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    startAutoPlay();
    return stopAutoPlay;
  }, []);

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % services.length);
    startAutoPlay();
  };

  const prev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? services.length - 1 : prev - 1
    );
    startAutoPlay();
  };

  useEffect(() => {
    AOS.init({ duration: 1000,duration: 1000,easing: "ease-in-out", 
      once: false,   // set to true if you want animation only once
      mirror: false, });

      setTimeout(() => {
    AOS.refresh();
  }, 100);
  }, []);

  return (
    <section className="HeroSection">
      <div className="customContainer py-5">
        <div className="heroTop position-relative z-2">
          <div className="heroTopWrapper pt-md-5">
            <span className="hero-LogoIcon mb-4"  data-aos="roll-animation" data-aos-anchor-placement="top-bottom">
              <Image src={LogoIcon} fluid/>
            </span>
            <h1 className="mb-4" data-aos="fade-in" data-aos-delay="500" data-aos-anchor-placement="top-bottom">
              Tiryaq <br /> A Unified Digital Healthcare Network
            </h1>
            <p className="mb-4" data-aos="fade-in" data-aos-delay="700" data-aos-anchor-placement="top-bottom">
              Your health deserves more than convenience—it deserves intelligence, trust, and care. Tiryaq brings AI-powered insights, seamless experiences, and rewarding loyalty benefits, so you earn points every time you choose better care.
            </p>
            {/* <div className="heroButtons" data-aos="fade-in" data-aos-delay="900">
              <a href="#" className="greenBtn">
                Download the App for Free
                <FaArrowRight />
              </a>
            </div> */}
            <div className="qrBox-hero bg-white rounded p-3">
              <p className="fw-medium mb-4 mt-1 text-center" data-aos="fade-in" data-aos-delay="900"  data-aos-anchor-placement="top-bottom">
                Download Tiryaq <br /> A Unified Digital Healthcare Network
              </p>
              <Row>
                <Col>
                  <div className="qr-block"  data-aos="fade-in" data-aos-delay="1100" data-aos-anchor-placement="top-bottom">
                    <p>IOS</p>
                    <Image src={iosQR} fluid />
                  </div>
                </Col>
                <Col>
                  <div className="qr-block"  data-aos="fade-in" data-aos-delay="1300" data-aos-anchor-placement="top-bottom">
                    <p>Android</p>
                    <Image src={androidQR} fluid />
                  </div>
                </Col>
              </Row>
            </div>
          </div>
          <div className="heroRight-blocks position-relative z-2" data-aos="fade-in" data-aos-anchor-placement="top-bottom">
          
            {/* <div className="d-flex justify-content-center align-services-center py-lg-5 pt-md-5 mt-md-5"> */}
                <div className="slider-wrapper" >
                  {/* Center Content */}
                  <div className="center-card" >
                    <img
                      src={services[activeIndex].img}
                      alt=""
                      className="center-image"  
                    />
                    <h3> <span onClick={prev}>
                      <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 320 512" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg"><path d="M41.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 256 246.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"></path></svg>
                       </span> {services[activeIndex].title}<span onClick={next}> 
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 320 512" height="20px" width="20px" xmlns="http://www.w3.org/2000/svg"><path d="M278.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L210.7 256 73.4 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160z"></path></svg>
                        </span></h3>
                  </div>

                  {/* Circular services */}
                  <div className="circle"  data-aos="roll-animation">
                    {services.map((item, index) => {
                      const angle = (280 / services.length) * index + 150;
                      const isActive = index === activeIndex;

                      return (
                        <div
                          key={item.id}
                          className={`circle-item ${isActive ? "active" : ""}  ${item.title == "Book Home Visit" || item.title == "Imaging Test" ? "test" : ""}`}
                          style={{
                            transform: `
                              rotate(${angle}deg)
                              translate(${radius}px)
                              rotate(-${angle}deg)
                            `,
                          }}
                          onClick={() => setActiveIndex(index)}
                        >
                          <div className="innerBox-item">
                            <img src={item.icon} alt={item.title} />
                            <span>{item.title}</span>
                            </div>
                        </div>
                      );
                    })}
                  </div>

               

                </div>
                
            {/* </div> */}
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
