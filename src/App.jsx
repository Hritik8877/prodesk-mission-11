import React from 'react';
import { Button } from './components/Button/Button';
import { Card } from './components/Card/Card';
import { Input } from './components/Input/Input';
import { Counter } from './components/Counter/Counter';
import { LoginForm } from './components/LoginForm/LoginForm';
import './index.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Testing Suite Demo
        </h1>
        
        {/* Buttons Section */}
        <section className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Buttons</h2>
          <div className="flex gap-4 flex-wrap">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="success">Success</Button>
            <Button variant="outline">Outline</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>
        </section>
        
        {/* Cards Section */}
        <section className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Cards</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card 
              title="Sample Card" 
              description="This is a sample card component with Tailwind styling. It demonstrates how cards can display content beautifully."
            >
              <Button size="sm">Learn More</Button>
            </Card>
            <Card 
              title="Feature Card" 
              description="Cards can have images, footers, and custom content. They're perfect for displaying information in a structured way."
              footer={<span className="text-sm text-gray-500">Updated just now</span>}
            />
          </div>
        </section>
        
        {/* Input Fields Section */}
        <section className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Input Fields</h2>
          <div className="space-y-4">
            <Input label="Username" placeholder="Enter username" />
            <Input label="Email" type="email" required placeholder="user@example.com" />
            <Input label="Password" type="password" helperText="Your secure password" />
            <Input 
              label="With Error" 
              error="This field is required" 
              value=""
            />
          </div>
        </section>
        
        {/* Counter Section */}
        <section className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Interactive Counter</h2>
          <Counter />
        </section>
        
        {/* Login Form Section */}
        <section className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Login Form</h2>
          <LoginForm 
            onSubmit={(data) => {
              console.log('Login successful:', data);
              alert(`Welcome ${data.email}!`);
            }} 
          />
        </section>
      </div>
    </div>
  );
}

export default App;