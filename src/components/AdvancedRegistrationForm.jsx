import React, { useState, useEffect } from "react";
import "./AdvancedRegistrationForm.css";

const AdvancedRegistrationForm = () => {
    const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    age: "",
    password: "",
    confirmPassword: "",
    gender: "",
    role: "",
    studentId: "",
    terms: false,
    });

    const [errors, setErrors] = useState({});
    const [submittedData, setSubmittedData] = useState(null);
    const [isValid, setIsValid] = useState(false);

    const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value,
    });
    };

    useEffect(() => {
    validate();
    }, [formData]);

    const validate = () => {
    let newErrors = {};

    if (!formData.fullName || formData.fullName.length < 3)
        newErrors.fullName =
        "Full name is required and must be at least 3 characters";

    if (!formData.email || !formData.email.includes("@"))
        newErrors.email = "A valid email is required";

    if (!formData.age || Number(formData.age) < 18)
        newErrors.age = "Age must be at least 18";

    if (!formData.password || formData.password.length < 6)
        newErrors.password = "Password must be at least 6 characters";

    if (formData.confirmPassword !== formData.password)
        newErrors.confirmPassword = "Passwords must match";

    if (!formData.gender)
        newErrors.gender = "Please select a gender";

    if (!formData.role)
        newErrors.role = "Please select a role";

    if (formData.role === "Student" && !formData.studentId)
        newErrors.studentId = "Student ID is required";

    if (!formData.terms)
        newErrors.terms = "You must accept the terms";

    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
    };

    const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

    setSubmittedData(formData);

    setFormData({
            fullName: "",
        email: "",
        age: "",
        password: "",
        confirmPassword: "",
        gender: "",
        role: "",
        studentId: "",
        terms: false,
    });

    setErrors({});
    };

    return (
    <div className="container">
        <h2 className="title">Registration Form</h2>

        <form onSubmit={handleSubmit}>

        <div className="section basic">Basic Info</div>

        <label>Full Name</label>
        <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
        />
        {errors.fullName && <p className="error">Error: {errors.fullName}</p>}

        <label>Email</label>
        <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
        />
        {errors.email && <p className="error">Error: {errors.email}</p>}

        <label>Age</label>
        <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
        />
        {errors.age && <p className="error">Error: {errors.age}</p>}

        <div className="section account">Account Info</div>

        <div className="row">
            <div className="col">
            <label>Password</label>
            <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
            />
            {errors.password && (
                <p className="error">Error: {errors.password}</p>
            )}
            </div>

            <div className="col">
            <label>Confirm Password</label>
            <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
            />
            {errors.confirmPassword && (
                <p className="error">Error: {errors.confirmPassword}</p>
            )}
            </div>
        </div>

        <div className="section profile">Profile Info</div>

        <label>Gender</label>
        <div className="radio-group">
            <input
            type="radio"
            name="gender"
            value="Male"
            checked={formData.gender === "Male"}
            onChange={handleChange}
            /> Male

            <input
            type="radio"
            name="gender"
            value="Female"
            checked={formData.gender === "Female"}
            onChange={handleChange}
            /> Female
        </div>
        {errors.gender && <p className="error">Error: {errors.gender}</p>}

        <label>Role</label>
        <select
            name="role"
            value={formData.role}
            onChange={handleChange}
        >
            <option value="">Select Role</option>
            <option value="Student">Student</option>
            <option value="Teacher">Teacher</option>
            <option value="Admin">Admin</option>
        </select>
        {errors.role && <p className="error">Error: {errors.role}</p>}

        {formData.role === "Student" && (
            <>
            <label>Student ID</label>
            <input
                type="text"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
            />
            {errors.studentId && (
                <p className="error">Error: {errors.studentId}</p>
            )}
            </>
        )}

        <div className="section terms">Terms</div>

        <div className="checkbox">
            <input
            type="checkbox"
            name="terms"
            checked={formData.terms}
            onChange={handleChange}
            />
            I agree to the Terms and Conditions
        </div>
        {errors.terms && <p className="error">Error: {errors.terms}</p>}

        <button type="submit" disabled={!isValid}>
            Register
        </button>
        </form>

        {submittedData && (
        <div className="summary">
            <div className="section summary-title">
            Registration Summary
            </div>
            <p><strong>Full Name:</strong> {submittedData.fullName}</p>
            <p><strong>Email:</strong> {submittedData.email}</p>
            <p><strong>Age:</strong> {submittedData.age}</p>
            <p><strong>Gender:</strong> {submittedData.gender}</p>
            <p><strong>Role:</strong> {submittedData.role}</p>
            {submittedData.role === "Student" && (
            <p><strong>Student ID:</strong> {submittedData.studentId}</p>
            )}
            <p><strong>Accepted Terms:</strong> Yes</p>
        </div>
        )}
        <p className="Sharron-text">Sharron~</p>
    </div>
    );
};

export default AdvancedRegistrationForm;
