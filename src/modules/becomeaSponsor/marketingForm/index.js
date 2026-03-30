'use client';
import React, { useState } from 'react'
import styles from './marketingForm.module.scss';
import ArrowIcon from '@/icons/arrowIcon';

export default function MarketingForm() {
    const initialFormState = {
        fullName: '',
        email: '',
        contactNumber: '',
        telegramUsername: '',
        companyName: '',
        position: '',
        interests: {
            sideEvent: false,
            programs: false,
            exhibition: false,
            brandingActivations: false
        }
    };

    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked, id } = e.target;
        if (type === 'checkbox') {
            setFormData(prev => ({
                ...prev,
                interests: { ...prev.interests, [id]: checked }
            }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
            if (errors[name]) {
                setErrors(prev => ({ ...prev, [name]: '' }));
            }
        }
    };

    const validate = () => {
        let tempErrors = {};
        if (!formData.fullName.trim()) tempErrors.fullName = "Full Name is required";
        if (!formData.email.trim()) {
            tempErrors.email = "Email address is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            tempErrors.email = "Email address is invalid";
        }
        if (!formData.contactNumber.trim()) tempErrors.contactNumber = "Contact Number is required";
        if (!formData.telegramUsername.trim()) tempErrors.telegramUsername = "Telegram Username is required";
        if (!formData.companyName.trim()) tempErrors.companyName = "Company Name is required";
        if (!formData.position.trim()) tempErrors.position = "Position is required";
        return tempErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            setFormData(initialFormState);
            setErrors({});
            alert("Form submitted successfully!");
        }
    };
    return (
        <div className={styles.marketingForm}>
            <div className='container-md2'>
                <div className={styles.titlebox}>
                    <h2>
                        The Traders Carnival 2025 Marketing Opportunities
                    </h2>
                    <p>
                        Plan your 2025 marketing strategy with The Traders Carnival. Fill
                        out the form to receive the sponsorship prospectus.
                    </p>
                </div>
                <div className={styles.formBox}>
                    <div className={styles.detailsBox}>
                        <div className={styles.twocol}>
                            <div className={styles.input}>
                                <label>Full Name <span>*</span></label>
                                <input type='text' name="fullName" value={formData.fullName} onChange={handleChange} placeholder='Enter your name' />
                                {errors.fullName && <p className={styles.errorMsg}>{errors.fullName}</p>}
                            </div>
                            <div className={styles.input}>
                                <label>email address <span>*</span></label>
                                <input type='text' name="email" value={formData.email} onChange={handleChange} placeholder='Enter email address' />
                                {errors.email && <p className={styles.errorMsg}>{errors.email}</p>}
                            </div>
                            <div className={styles.input}>
                                <label>Contact Number <span>*</span></label>
                                <input type='text' name="contactNumber" value={formData.contactNumber} onChange={handleChange} placeholder='Enter Contact Number' />
                                {errors.contactNumber && <p className={styles.errorMsg}>{errors.contactNumber}</p>}
                            </div>
                            <div className={styles.input}>
                                <label>Telegram Username <span>*</span></label>
                                <input type='text' name="telegramUsername" value={formData.telegramUsername} onChange={handleChange} placeholder='Enter Telegram username' />
                                {errors.telegramUsername && <p className={styles.errorMsg}>{errors.telegramUsername}</p>}
                            </div>
                            <div className={styles.input}>
                                <label>Company Name <span>*</span></label>
                                <input type='text' name="companyName" value={formData.companyName} onChange={handleChange} placeholder='Enter Company Name' />
                                {errors.companyName && <p className={styles.errorMsg}>{errors.companyName}</p>}
                            </div>
                            <div className={styles.input}>
                                <label>Position <span>*</span></label>
                                <input type='text' name="position" value={formData.position} onChange={handleChange} placeholder='Select' />
                                {errors.position && <p className={styles.errorMsg}>{errors.position}</p>}
                            </div>
                        </div>
                        <div className={styles.weareContent}>
                            <p>
                                We are interested in
                            </p>
                            <div className={styles.allcheckboxAlignment}>
                                <div className={styles.checkboxText}>
                                    <input type='checkbox' id="sideEvent" checked={formData.interests.sideEvent} onChange={handleChange} />
                                    <label htmlFor="sideEvent">
                                        Side Event
                                    </label>
                                </div>
                                <div className={styles.checkboxText}>
                                    <input type='checkbox' id="programs" checked={formData.interests.programs} onChange={handleChange} />
                                    <label htmlFor="programs">
                                        Programs
                                    </label>
                                </div>
                                <div className={styles.checkboxText}>
                                    <input type='checkbox' id="exhibition" checked={formData.interests.exhibition} onChange={handleChange} />
                                    <label htmlFor="exhibition">
                                        Exhibition
                                    </label>
                                </div>
                                <div className={styles.checkboxText}>
                                    <input type='checkbox' id="brandingActivations" checked={formData.interests.brandingActivations} onChange={handleChange} />
                                    <label htmlFor="brandingActivations">
                                        Branding & Activations
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className={styles.buttonAlignment}>
                            <button aria-label='submit' onClick={handleSubmit}>
                                submit
                                <ArrowIcon />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
