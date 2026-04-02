import React from "react";
import "./Signup.css";

export default function Signup() {
    return (
        <div className="container-fluid signup-container">
            <div className="row align-items-center min-vh-100">
                {/* LEFT SIDE – FORM */}
                <div className="col-md-6 px-5">
                    <h1 className="fw-bold">Create an account</h1>
                    <p className="para-text mb-4">
                        its easy! just take a minute and provide the details
                    </p>
                    <form>
                        <div className="mb-3">
                            <label>Email or Phone</label>
                            <input
                                type="text"
                                className="form-control custom-input"
                                placeholder="example@gmail.com"
                            />
                        </div>
                        <div className="mb-3">
                            <label>Full Name</label>
                            <input
                                type="text"
                                className="form-control custom-input"
                                placeholder="Your full name"
                            />
                        </div>

                        <div className="mb-3">
                            <label>Create Password</label>
                            <input
                                type="password"
                                className="form-control custom-input"
                                placeholder="********"
                            />
                        </div>

                        <div className="mb-4">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                className="form-control custom-input"
                                placeholder="********"
                            />
                        </div>
                        <button className="signup-btn w-100">Signup</button>
                    </form>
                    <p className="text-center mt-3">
                        Already Have An Account? <span className="login-link">Login</span>
                    </p>
                </div>

                {/* RIGHT SIDE – IMAGE */}
                <div className="col-md-6 d-none d-md-flex justify-content-center">
                    <div>
                        <img
                            src="/person.png.jpeg"
                            alt="person"
                            className="img-fluid h-100"
                        />

                    </div>
                </div>

            </div>
        </div>
    );
}
