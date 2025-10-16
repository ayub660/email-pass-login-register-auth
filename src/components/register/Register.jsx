import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../../firebase/firebase.init';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link } from 'react-router';

const Register = () => {
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleRegister = (event) => {
        event.preventDefault();
        const email = event.target.email.value;
        const password = event.target.password.value;
        const terms = event.target.terms.checked;
        console.log('registed clicked', email, password, terms);

        const length6Pattern = /^.{6,}$/;
        const casePatterns = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
        const specialCharPattern = /[!@#$%^&*(),.?":{}|<>]/;



        if (!length6Pattern.test(password)) {
            // console.log('password didnt match')
            setError('Password must be 6 character or longer');
            return;
        }
        else if (!casePatterns.test(password)) {
            setError('Password must have at least one uppercase and one lower case character')
            return;
        }
        else if (!specialCharPattern.test(password)) {
            setError('"Password must be at least 6 characters long and include at least one special character (e.g. @, #, $).").')
            return;
        }


        //reset Status : sucess or error

        setError('');
        setSuccess(false);
        if (!terms) {
            setError('Please accept our terms and conditions')
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log('after creation of a new user', result.user);
                setSuccess(true);
                event.target.reset()
                // send verification email 
                sendEmailVerification(result.user)
                    .then(() => {
                        alert('Please login to your email and verify your email address')
                    })
            })
            .catch(error => {
                console.log('error happend', error.message)
                setError(error.message)

            })
    }
    const handleTogglePasswordShow = (event) => {
        event.preventDefault();
        setShowPassword(!showPassword);
    }


    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Register now!</h1>

                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleRegister}>
                            <fieldset className="fieldset">
                                <label className="label">Email</label>
                                <input type="email" name='email' className="input" placeholder="Email" />
                                <label className="label">Password</label>
                                <div className='relative'>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name='password' className="input" placeholder="Password" />
                                    <button
                                        onClick={handleTogglePasswordShow}
                                        className="btn btn-xs absolute top-2 right-5">
                                        {showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
                                    </button>
                                </div>
                                <div>
                                    <label class="label">
                                        <input
                                            type="checkbox"
                                            name='terms'
                                            class="checkbox" />
                                        Accept Our term and conditions
                                    </label>
                                </div>
                                <div><a className="link link-hover">Forgot password?</a></div>
                                <button className="btn btn-neutral mt-4">Register</button>
                            </fieldset>
                            {
                                success && <p className='text-green-500'>Account Created Sucessfully.</p>
                            }
                            {
                                error && <p className='text-red-500'>{error}</p>
                            }
                        </form>
                        <p>Already have an account? Please <Link className='text-blue-400 underline' to="/login">Login</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;