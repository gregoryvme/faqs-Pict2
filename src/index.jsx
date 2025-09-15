import React from "react";
import { Accordion } from "./Accordion";
import { Add } from "./Add";
import { SocialMediaIcons } from "./SocialMediaIcons";
import icon from "./icon.svg";
import "./style.css";
import vector25 from "./vector-25.svg";
import vector26 from "./vector-26.svg";
import vector27 from "./vector-27.svg";

export const FaqsPage = () => {
    return (
        <div className="faqs-page">
            <div className="div">
                <div className="footer-section">
                    <div className="footer-container">
                        <div className="row">
                            <div className="text-wrapper">Design by Digi2s</div>

                            <div className="text-wrapper">© 2025 Pict2 Inc.</div>

                            <div className="social-media-links">
                                <SocialMediaIcons
                                    className="social-media-icons-instance"
                                    property1="default"
                                />
                                <SocialMediaIcons
                                    className="design-component-instance-node"
                                    property1="variant-2"
                                />
                                <SocialMediaIcons
                                    className="social-media-icons-2"
                                    property1="variant-3"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="accordion-section">
                    <div className="back">
                        <div className="internal-buttton">
                            <button className="button-text">Back</button>

                            <div className="arrow-left">
                                <img className="icon" alt="Icon" src={icon} />
                            </div>
                        </div>
                    </div>

                    <div className="text-wrapper-2">
                        Frequently Asked Questions (FAQs)
                    </div>

                    <div className="accordion-section-2">
                        <Accordion
                            accordionDescription="PICT2 supports common image formats (JPEG, PNG) and video formats (MP4, MOV). For the best quality, we recommend uploading high-resolution files. There is a maximum file size limit to ensure smooth performance for all users. If your file is too large, the app will prompt you to compress it before uploading."
                            accordionHeadline=" 1: What file formats and sizes are supported for uploads?"
                            className="accordion-instance"
                            divider="image.svg"
                            state
                        />
                        <Accordion
                            accordionDescription="This could be due to a few reasons: 1) The video file might be too long or too large. 2) The video format may not be supported. 3) Your internet connection might be unstable. Try connecting to a stronger Wi-Fi network. 4) There could be a temporary server issue. If the problem persists, please contact our support team."
                            accordionHeadline="2: Why can&#39;t I upload a video?"
                            className="accordion-instance"
                            divider="divider-2.svg"
                            state
                        />
                        <Accordion
                            accordionDescription="You can update this information in your account settings. Go to your profile, tap the menu (three lines), and select &#34;Settings.&#34; Then, tap &#34;Account.&#34; Here you can edit your username, email address, and phone number. Note that your username must be unique and not already taken by another user."
                            accordionHeadline="3: How do I change my username or email address?"
                            className="accordion-instance"
                            divider="divider-3.svg"
                            state
                        />
                        <Accordion
                            accordionDescription="On the login screen, tap &#34;Forgot Password?&#34; Enter the email address associated with your account. We will send you a link to reset your password. Check your inbox (and spam folder). Click the link in the email to create a new, secure password for your account."
                            accordionHeadline="4: I forgot my password. How can I reset it?"
                            className="accordion-instance"
                            divider="divider-4.svg"
                            state
                        />
                        <Accordion
                            accordionDescription="We&#39;d be sad to see you go! If you wish to proceed, go to &#34;Settings&#34; &gt; &#34;Account&#34; &gt; &#34;Delete Account.&#34; You will be asked to confirm your password. Please note that account deletion is permanent and will remove all your content, favorites, and data from PICT2. This action cannot be undone."
                            accordionHeadline="5: How can I delete my account?"
                            className="accordion-instance"
                            divider="divider-5.svg"
                            state
                        />
                    </div>

                    <Add className="frame" />
                </div>

                <div className="header-responsive">
                    <div className="content-dropdown">
                        <div className="rectangle" />

                        <div className="rectangle" />
                    </div>

                    <div className="header-contents">
                        <div className="logo-place-holder">
                            <div className="text-wrapper-3">Logo</div>

                            <div className="ellipse" />
                        </div>

                        <div className="frame">
                            <div className="group">
                                <img className="vector" alt="Vector" src={vector25} />

                                <img className="img" alt="Vector" src={vector26} />

                                <img className="vector-2" alt="Vector" src={vector27} />
                            </div>
                        </div>
                    </div>

                    <div className="header-navigation">
                        <div className="logo-place-holder-wrapper">
                            <div className="frame-wrapper">
                                <div className="frame-2" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
