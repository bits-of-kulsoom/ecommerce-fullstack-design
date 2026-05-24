// src/pages/Login.jsx
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from "../assets/Layout/Brand/logo-colored.png"; 

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth(); // Destructure login from Context
  
  // Local state for handling API errors
  const [authError, setAuthError] = useState('');
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false
    }
  });

  const onLoginSubmit = async (data) => {
    setAuthError(''); // Clear previous errors
    
    // Call the AuthContext login function
    const response = await login(data.email, data.password);

    if (response.success) {
      // If they are an admin, you could redirect to /admin, else /
      if (response.user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } else {
      // If it fails, display the backend message
      setAuthError(response.error || 'Failed to login. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-md border border-gray-200 shadow-sm p-8">
        
        {/* Brand Logo */}
        <div className="flex justify-center mb-8">
          <Link to="/">
            <img src={logo} alt="Brand Logo" className="h-9 object-contain" />
          </Link>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Sign In</h2>

        {/* Display Backend Error Messages */}
        {authError && (
          <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-3">
            <p className="text-sm text-red-700">{authError}</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onLoginSubmit)} className="space-y-5">
          
          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              placeholder="example@mail.com"
              className={`w-full px-3 py-2 text-sm border bg-gray-50 text-gray-900 rounded-md focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition ${
                errors.email ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : 'border-gray-300'
              }`}
              {...register('email', { 
                required: 'Email address is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address format'
                }
              })}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500 font-medium">{errors.email.message}</p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className={`w-full px-3 py-2 text-sm border bg-gray-50 text-gray-900 rounded-md focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition ${
                errors.password ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : 'border-gray-300'
              }`}
              {...register('password', { 
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters long'
                }
              })}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500 font-medium">{errors.password.message}</p>
            )}
          </div>

          {/* Remember Me & Forgot Password Utilities */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center select-none cursor-pointer">
              <input 
                type="checkbox" 
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
                {...register('rememberMe')}
              />
              <span className="ml-2 text-gray-600 text-sm">Remember me</span>
            </label>
            <a href="#" className="text-blue-600 hover:underline text-sm font-medium">Forgot password?</a>
          </div>

          {/* Action Submission Button */}
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white font-medium text-sm py-2.5 px-4 rounded-md hover:bg-blue-700 shadow-sm active:scale-[0.99] transition duration-150 disabled:opacity-50"
          >
            {isSubmitting ? 'Authenticating...' : 'Log In'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 font-medium hover:underline">
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
}