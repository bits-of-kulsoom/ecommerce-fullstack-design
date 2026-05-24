// src/pages/Register.jsx
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from "../assets/Layout/Brand/logo-colored.png"; 

export default function Register() {
  const navigate = useNavigate();
  const { registerAccount } = useAuth(); 
  const [authError, setAuthError] = useState('');
  
  const { 
    register, 
    handleSubmit, 
    watch,
    formState: { errors, isSubmitting } 
  } = useForm({
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' }
  });

  // Watch the password field so we can compare it to confirmPassword
  const currentPassword = watch("password");

  const onRegisterSubmit = async (data) => {
    setAuthError(''); 
    
    // Fire the payload to the backend (we don't send confirmPassword to the DB)
    const response = await registerAccount(data.name, data.email, data.password);

    if (response.success) {
      navigate('/'); // Kick them to the homepage fully logged in
    } else {
      setAuthError(response.error || 'Failed to create account. Email might be in use.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-md border border-gray-200 shadow-sm p-8">
        
        <div className="flex justify-center mb-6">
          <Link to="/">
            <img src={logo} alt="Brand Logo" className="h-9 object-contain" />
          </Link>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Create Account</h2>

        {authError && (
          <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-3">
            <p className="text-sm text-red-700">{authError}</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onRegisterSubmit)} className="space-y-4">
          
          {/* Full Name Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe"
              className={`w-full px-3 py-2 text-sm border bg-gray-50 text-gray-900 rounded-md focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
              {...register('name', { required: 'Name is required' })}
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              placeholder="user@example.com"
              className={`w-full px-3 py-2 text-sm border bg-gray-50 text-gray-900 rounded-md focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
              {...register('email', { 
                required: 'Email address is required',
                pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email format' }
              })}
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className={`w-full px-3 py-2 text-sm border bg-gray-50 text-gray-900 rounded-md focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
              {...register('password', { 
                required: 'Password is required',
                minLength: { value: 6, message: 'Must be at least 6 characters' }
              })}
            />
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
          </div>

          {/* Confirm Password Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className={`w-full px-3 py-2 text-sm border bg-gray-50 text-gray-900 rounded-md focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`}
              {...register('confirmPassword', { 
                required: 'Please confirm your password',
                validate: value => value === currentPassword || "Passwords do not match"
              })}
            />
            {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword.message}</p>}
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full mt-2 bg-blue-600 text-white font-medium text-sm py-2.5 px-4 rounded-md hover:bg-blue-700 shadow-sm active:scale-[0.99] transition duration-150 disabled:opacity-50"
          >
            {isSubmitting ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-medium hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}