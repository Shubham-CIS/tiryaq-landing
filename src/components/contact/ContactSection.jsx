import React from "react";
import "./ContactSection.css"
import { Container,  Row,  Col,  Form,  Button,  Image,  InputGroup,  Dropdown,} from "react-bootstrap";
import { FaEnvelope, FaPhone } from "react-icons/fa";
// import isoCertified from "../../assets/iso-certified.svg"; // unused, removed
import Contactusbg from "../../assets/Contactus-bg.png"; // Place your ISO image here
import Contactus1 from "../../assets/Contactus-1.png"; // Place your ISO image here
import Contactus2 from "../../assets/Contactus-2.png"; // Place your ISO image here

const ContactSection = () => (
  <section className="contactSection py-5">
    <Container className="innerContainer">
      <Row className="g-4 flex-lg-row flex-column-reverse">
        <Col lg={6} md={12}>
          <div className="isoBg-color min-h-600 rounded-4 d-flex justify-content-center align-items-center"
           data-aos="fade-in" data-aos-delay="500">
            <Image src={Contactusbg} alt="ISO Certified" fluid data-aos="zoom-in" data-aos-delay="500" data-aos-duration="500" />
            <Image src={Contactus1} alt="ISO Certified" fluid className="Contactus1" />
            <Image src={Contactus2} alt="ISO Certified" fluid className="Contactus2" />
          </div>
        </Col>
        <Col lg={6} md={12} className="ps-lg-5">
          <div className="contactus-form" data-aos="fade-in" data-aos-delay="100">
            <h2 className="fw-bold mb-2 title-gradient">Contact us</h2>
            <p className="mb-4 text-muted pe-lg-5">
              Lorem ipsum dolor sit amet consectetur adipiscing elit nulla adipiscing tincidunt interdum tellus du.
            </p>
            <Form>
              <div className="form-bg-solid" data-aos="fade-in" data-aos-delay="200">
                <Row className="mb-3">
                  <Col md={6} className="mb-3 mb-md-0">
                    <Form.Label className="fw-semibold mb-1">Name</Form.Label>
                    <Form.Control type="text" placeholder="Placeholder" />
                  </Col>
                  <Col md={6}>
                    <Form.Label className="fw-semibold mb-1">Mobile Number</Form.Label>
                    <InputGroup>
                      <Dropdown className="form-dropdown">
                        <Dropdown.Toggle id="dropdown-basic" className="formDdBtn">
                          <img 
                            src="https://flagcdn.com/iq.svg"
                            alt="Iraq"
                            width="24"
                            height="16"
                          />
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                          <Dropdown.Item href="#/action-1">
                            <img
                              src="https://flagcdn.com/iq.svg"
                              alt="Iraq"
                              width="24"
                              height="16"
                            />
                          </Dropdown.Item>
                          <Dropdown.Item href="#/action-2">
                            <img
                              src="https://flagcdn.com/iq.svg"
                              alt="Iraq"
                              width="24"
                              height="16"
                            />
                          </Dropdown.Item>
                          <Dropdown.Item href="#/action-3">
                            <img
                              src="https://flagcdn.com/iq.svg"
                              alt="Iraq"
                              width="24"
                              height="16"
                            />
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                      <Form.Control type="text" placeholder="770 123 4567" />
                    </InputGroup>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold mb-1">Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Please enter your message here"
                  />
                </Form.Group>
                <Button className="greenBtn fw-semibold px-4 py-2">
                  Get in Touch
                </Button>
              </div>
            </Form>
            <div className="mb-2 contact-gray-strip" data-aos="fade-in" data-aos-delay="400">
              <div className="d-flex align-items-center gap-2">
                <FaEnvelope className="text-muted" />
                <span className="text-muted">tiryaqsupport@tiryaq.com</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaPhone className="text-muted" />
                <span className="text-muted">+964 7701 234 568</span>
              </div>
            </div>
            <hr className="my-lg-3 my-3 text-muted "/>
            <div className="d-flex gap-3 mt-2 fw-semibold">
              <a href="/terms" className="text-primary text-decoration-none">
                Terms of Use
              </a>
              <span className="text-muted">&nbsp;|&nbsp;</span> 
              <a href="/privacy" className="text-primary text-decoration-none">
                Privacy Policy
              </a>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  </section>
);

export default ContactSection;
