import React, { useEffect } from "react";
import "./MissionValue.css";
import { Row, Col, Card, Image } from "react-bootstrap";
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import MissionImg from "../../assets/MissionImg.jpg";
import MissionIcon1 from "../../assets/icon-Simplify-Access.png";
import MissionIcon2 from "../../assets/icon-Healthcare.png";
import MissionIcon3 from "../../assets/icon-Empower-Patients.png";
import MissionIcon4 from "../../assets/icon-Deliver-Value.png";
import AOS from "aos";

const MissionValuesSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      duration: 1000,
      easing: "ease-in-out",
      once: false, 
      mirror: false,
    });

    setTimeout(() => {
      AOS.refresh();
    }, 100);
  }, []);
  return (
    <section className="bg-light-green missionValueSec">
      <div className="innerWrapper py-md-0 py-5">
        <div className="customContainer">
          <Row className=" flex-md-row-reverse">
            <Col className="mt-md-5" lg={12}>
              <h2 className="mb-2" data-aos="fade-in" data-aos-delay="50">Our Mission</h2>
            </Col>
            <Col className="sideImg pt-lg-5 ps-lg-5 pb-4 pt-4" lg={6}>
              <div className="mission-img-wrapper" data-aos="fade-left">
                <Image src={MissionImg} alt="Mission Character" fluid />
                <div className="mission-contact">
                  <div className="d-flex gap-4 flex-wrap mission-contact-info" data-aos="fade-up">
                    <span className="d-inline-flex gap-1"><img src={require("./../../assets/phone.png")} alt="" className="w-auto" /> +964 7701 234 568</span>
                    <span className="d-inline-flex gap-1"><img src={require("./../../assets/message.png")} alt="" className="w-auto" /> tiryaqsupport@tiryaq.com</span>  
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={6} className="ps-lg-0 py-md-5 ">
              <Row className="">
                <Col md={6} sm={6} className="mb-5" data-aos="fade-up" data-aos-delay="100">
                      <div className="feature-card">
                        <div className="icon">
                          <img src={MissionIcon1} alt="" />
                        </div>
                        <h3>Connect Healthcare</h3>
                        <p>Bridge patients, doctors, pharmacies, labs nurses, & physiotherapist in one seamless ecosystem.</p>
                      </div>
                </Col>
                <Col md={6} sm={6} className="mb-5" data-aos="fade-up" data-aos-delay="200">
                      <div className="feature-card">
                        <div className="icon">
                          <img src={MissionIcon2} alt="" />
                        </div>
                        <h3>Simplify Access</h3>
                        <p>Make medicines, consultations, & lab tests available anytime, anywhere.</p>
                      </div>
                </Col>
                <Col md={6} sm={6} className="mb-5" data-aos="fade-up" data-aos-delay="300">
                      <div className="feature-card">
                        <div className="icon">
                          <img src={MissionIcon3} alt="" />
                        </div>
                        <h3>Empower Patients</h3>
                        <p>Provide tools to track health history, prescriptions, and appointments.</p>
                      </div>
                </Col>
                <Col md={6} sm={6} className="mb-5" data-aos="fade-up" data-aos-delay="400">
                      <div className="feature-card">
                        <div className="icon">
                          <img src={MissionIcon4} alt="" />
                        </div>
                        <h3>Deliver Value</h3>
                        <p>Ensure affordable care through insurance integration, discounts, and loyalty rewards.</p>
                      </div>
                </Col>
              </Row>
            </Col>
          </Row>
          </div>
      </div>
    </section>
  );
};

export default MissionValuesSection;
