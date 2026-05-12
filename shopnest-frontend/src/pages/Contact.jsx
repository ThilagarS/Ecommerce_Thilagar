import { useState } from 'react';
import api from '../utils/api';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/contact', { name, email, message });
      alert("Message sent successfully!");
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      alert("Failed to send message.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h2 className="text-3xl font-bold mb-6">Contact ShopNest</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Get in touch</h3>
          <div className="space-y-3 text-gray-700 dark:text-gray-300">
            <p><span className="font-semibold">Name:</span> ShopNest</p>
            <p><span className="font-semibold">Call:</span> +91 7695871421</p>
            <p><span className="font-semibold">For WhatsApp Orders:</span> +91 7695871421</p>
            <p>
              <span className="font-semibold">Email:</span>{' '}
              <a href="mailto:thilagar.ts2005@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                thilagar.ts2005@gmail.com
              </a>
            </p>
          </div>
          <div className="mt-6 rounded-lg bg-blue-50 dark:bg-gray-700/50 p-4 text-sm text-gray-700 dark:text-gray-200">
            We usually respond within 24 hours. For urgent requests, call or WhatsApp us.
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-4">Any Queries</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block mb-2">Name</label>
              <input
                type="text"
                className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="mb-4">
              <label className="block mb-2">Email</label>
              <input
                type="email"
                className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-6">
              <label className="block mb-2">Your Message</label>
              <textarea
                className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
