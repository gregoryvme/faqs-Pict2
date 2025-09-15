import React from 'react';
import './Add.css';

export const Add = ({ className }) => {
    const handleAddQuestion = () => {
        // Handle adding new question functionality
        console.log('Add new question clicked');
    };

    return (
        <div className={`add-question-container ${className}`}>
            <button className="add-question-button" onClick={handleAddQuestion}>
                <svg className="plus-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Add New Question
            </button>
        </div>
    );
};