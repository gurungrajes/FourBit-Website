import React from 'react'
import { PiCopyrightBold } from "react-icons/pi";
import { IoCallOutline } from "react-icons/io5";
import { GrMail } from "react-icons/gr";
import './Footer.css'


const Footer = () => {
    return (
        <div>
            <div className="footer-section">
                <div className="footer-container">
                    <div className="footer-describe">
                        <div className="log">
                            <img 
                             src="/fourbit logo.png" 
                             alt="FourBit Logo" 
                            className="footer-img" />
                        </div>
                        <div className="circle-logo"></div>
                        <p>Building digital products and growth engines from nepal</p>
                        <p><PiCopyrightBold />2025 FourBit.All rights reserved.</p>
                    </div>
                    <div className="footer-company">
                        <h3>Company</h3>
                        <li>Services</li>
                        <li>Work</li>
                        <li>Process</li>
                        <li>Pricing</li>
                    </div>
                    <div className="footer-resources">
                        <h3>Resource</h3>
                        <li>Case studies</li>
                        <li>Blog</li>
                        <li>Careers</li>
                    </div>
                    <div className="footer-contact">
                        <h3>Contact</h3>

                        <IoCallOutline /> hello@fourbit.com <br />
                        <GrMail /> +977-98X-XXX-XXXX
                    </div>




                </div>
            </div>
        </div >
    )
}

export default Footer