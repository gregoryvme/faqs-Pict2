import React from "react";
import { Accordion } from "./Accordion";
import { Add } from "./Add";
import { SocialMediaIcons } from "./SocialMediaIcons";
import "./FaqsPage.css";

export const FaqsPage = () => {
    const handleBackClick = () => {
        window.history.back();
    };

    return (
        <div className="faqs-page">
            <div className="page-container">
                <div className="header-responsive">
                    <div className="content-dropdown">
                        <div className="rectangle"></div>
                        <div className="rectangle"></div>
                        <div className="rectangle"></div>
                    </div>

                    <div className="header-contents">
                        <div className="logo-place-holder">
                            <div className="logo-text">Pict2</div>
                            <div className="ellipse"></div>
                        </div>

                        <div className="header-actions">
                            <div className="menu-icon">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="accordion-section">
                    <div className="back">
                        <div className="internal-button">
                            <button className="button-text" onClick={handleBackClick}>
                                <svg className="arrow-left" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                Back
                            </button>
                        </div>
                    </div>

                    <div className="faq-title">
                        Frequently Asked Questions (FAQs)
                    </div>

                    <div className="accordion-section-content">
                        <Accordion
                            accordionDescription="PICT2 supports common image formats (JPEG, PNG) and video formats (MP4, MOV). For the best quality, we recommend uploading high-resolution files. There is a maximum file size limit to ensure smooth performance for all users. If your file is too large, the app will prompt you to compress it before uploading."
                            accordionHeadline="What file formats and sizes are supported for uploads?"
                            className="accordion-instance"
                        />
                        <Accordion
                            accordionDescription="This could be due to a few reasons: 1) The video file might be too long or too large. 2) The video format may not be supported. 3) Your internet connection might be unstable. Try connecting to a stronger Wi-Fi network. 4) There could be a temporary server issue. If the problem persists, please contact our support team."
                            accordionHeadline="Why can't I upload a video?"
                            className="accordion-instance"
                        />
                        <Accordion
                            accordionDescription="You can update this information in your account settings. Go to your profile, tap the menu (three lines), and select 'Settings.' Then, tap 'Account.' Here you can edit your username, email address, and phone number. Note that your username must be unique and not already taken by another user."
                            accordionHeadline="How do I change my username or email address?"
                            className="accordion-instance"
                        />
                        <Accordion
                            accordionDescription="On the login screen, tap 'Forgot Password?' Enter the email address associated with your account. We will send you a link to reset your password. Check your inbox (and spam folder). Click the link in the email to create a new, secure password for your account."
                            accordionHeadline="I forgot my password. How can I reset it?"
                            className="accordion-instance"
                        />
                        <Accordion
                            accordionDescription="We'd be sad to see you go! If you wish to proceed, go to 'Settings' > 'Account' > 'Delete Account.' You will be asked to confirm your password. Please note that account deletion is permanent and will remove all your content, favorites, and data from PICT2. This action cannot be undone."
                            accordionHeadline="How can I delete my account?"
                            className="accordion-instance"
                        />
                    </div>

                    <Add className="add-question" />
                </div>

                <div className="footer-section">
                    <div className="footer-container">
                        <div className="footer-row">
                            <div className="footer-text">Design by Digi2s</div>
                            <div className="footer-text">© 2025 Pict2 Inc.</div>
                            <div className="social-media-links">
                                <SocialMediaIcons platform="twitter" />
                                <SocialMediaIcons platform="instagram" />
                                <SocialMediaIcons platform="linkedin" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};