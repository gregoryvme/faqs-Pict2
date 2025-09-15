import React, { useState } from 'react';
import './Accordion.css';

export const Accordion = ({ accordionHeadline, accordionDescription, className }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleAccordion = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className={`accordion ${className} ${isOpen ? 'open' : ''}`}>
            <div className="accordion-header" onClick={toggleAccordion}>
                <h3 className="accordion-headline">{accordionHeadline}</h3>
                <div className="accordion-icon">
                    <svg 
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none"
                        className={`chevron ${isOpen ? 'rotated' : ''}`}
                    >
                        <path 
                            d="M6 9L12 15L18 9" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
            </div>
            <div className={`accordion-content ${isOpen ? 'expanded' : ''}`}>
                <div className="accordion-description">
                    {accordionDescription}
                </div>
            </div>
            <div className="accordion-divider"></div>
        </div>
    );
};