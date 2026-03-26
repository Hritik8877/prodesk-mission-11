// import { useState } from 'react';
// import { Input } from '../Input/Input';
// import { Button } from '../Button/Button';

// export const LoginForm = ({ onSubmit, onError }) => {
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });

//   const [errors, setErrors] = useState({});
//   const [isLoading, setIsLoading] = useState(false);

//   const validate = () => {
//     const newErrors = {};

//     if (!formData.email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Please enter a valid email address';
//     }

//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     } else if (formData.password.length > 50) {
//       newErrors.password = 'Password must be less than 50 characters';
//     }

//     return newErrors;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));

//     // clear error when typing
//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const newErrors = validate();

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);

//       // 🔥 IMPORTANT FIX (forces React update for tests)
//       await Promise.resolve();

//       onError?.(newErrors);
//       return;
//     }

//     setIsLoading(true);

//     try {
//       await onSubmit?.(formData);
//     } catch (error) {
//       setErrors({ submit: 'Login failed. Please try again.' });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
//       data-testid="login-form"
//     >
//       <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
//         Welcome Back
//       </h2>

//       <Input
//         label="Email Address"
//         type="email"
//         name="email"
//         value={formData.email}
//         onChange={handleChange}
//         placeholder="you@example.com"
//         error={errors.email}
//         required
//       />

//       <Input
//         label="Password"
//         type="password"
//         name="password"
//         value={formData.password}
//         onChange={handleChange}
//         placeholder="Enter your password"
//         error={errors.password}
//         required
//         helperText="Minimum 6 characters"
//       />

//       <Button
//         type="submit"
//         variant="primary"
//         className="w-full"
//         disabled={isLoading}
//       >
//         {isLoading ? 'Logging in...' : 'Login'}
//       </Button>

//       <div className="mt-4 text-center">
//         <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
//           Forgot password?
//         </a>
//       </div>
//     </form>
//   );
// };

import React, { useState } from 'react';
import { Input } from '../Input/Input';
import { Button } from '../Button/Button';

export const LoginForm = ({ onSubmit, onError }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    } else if (formData.password.length > 50) {
      newErrors.password = 'Password must be less than 50 characters';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      onError?.(newErrors);
      return;
    }

    setIsLoading(true);

    Promise.resolve(onSubmit?.(formData))
      .catch(() => {
        setErrors({ submit: 'Login failed. Please try again.' });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <form onSubmit={handleSubmit} data-testid="login-form">
      <h2>Welcome Back</h2>

      <Input
        label="Email Address"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="you@example.com"
        error={errors.email}
        required
      />

      <Input
        label="Password"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Enter your password"
        error={errors.password}
        required
        helperText="Minimum 6 characters"
      />

      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </Button>
    </form>
  );
};