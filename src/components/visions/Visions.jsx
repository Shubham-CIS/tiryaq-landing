import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./Visions.css";
import { Col, Image, Row } from "react-bootstrap";
import MissionIcon1 from "../../assets/icon-Accessibility.svg";
import MissionIcon2 from "../../assets/icon-Trust.svg";
import MissionIcon3 from "../../assets/icon-Innovation.svg";
import MissionIcon4 from "../../assets/icon-Deliver-Value.png";

import black_suit_2 from "../../assets/black_suit-2.png";




const Visions = ( ) => {
  return (
 <section className="bg-light-yellow">
        <div className="innerWrapper py-md-0 py-5">
          

          <div className="align-items-center row">
            <div className="sideImg pt-lg-5 pe-lg-0 text-lg-end text-center  col">
              <img alt="Mission Character" data-aos="fade-right" className="img-fluid w-auto" src={black_suit_2} />
            </div>
            <div className="ps-lg-0 py-md-5  col-lg-10 col-md-10 ps-lg-5">
              <div className="mb-5" data-aos="fade-in" data-aos-delay="50">
                <h2>Our Visions</h2>

                <hr />
              </div>
               <Row className="">
              <Col lg={4}  md={6} sm={6} className="mb-5" data-aos="fade-up" data-aos-delay="50">
                    <div className="feature-card vision-card">
                      <div className="icon bg-yellow-1">
                        <img src={MissionIcon1} alt="" />
                      </div>
                      <h3>Accessibility</h3>
                      <p>Bringing healthcare services to every patient, anywhere, anytime.</p>
                    </div>
              </Col>
              <Col lg={4}  md={6} sm={6} className="mb-5" data-aos="fade-up" data-aos-delay="150">
                    <div className="feature-card vision-card">
                      <div className="icon bg-yellow-1">
                        <img src={MissionIcon2} alt="" />
                      </div>
                      <h3>Innovation</h3>
                      <p>Using AI, automation, and smart integrations to deliver better care.</p>
                    </div>
              </Col>
              <Col lg={4}  md={12} sm={12} className="mb-5" data-aos="fade-up" data-aos-delay="250">
                    <div className="feature-card vision-card">
                      <div className="icon bg-yellow-1">
                        <img src={MissionIcon3} alt="" />
                      </div>
                      <h3>Trust</h3>
                      <p>Ensuring prescriptions, payments, & personal data are handled securely.</p>
                    </div>
              </Col>
              
            </Row>
            </div>
          </div>
        </div>
      </section>
  );
};

export default Visions;
