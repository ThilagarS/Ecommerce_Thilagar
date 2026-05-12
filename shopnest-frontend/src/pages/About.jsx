const About = () => {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-4xl font-bold mb-6 text-center text-blue-600">About ShopNest</h1>
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
          ShopNest was founded with a simple goal: to provide high-quality products at affordable prices. 
          We believe that shopping should be a seamless and enjoyable experience, which is why we've built 
          a platform that puts our customers first.
        </p>
        <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
          Our mission is to bring smart shopping directly to your fingertips. We continuously curate our 
          product selections to ensure you get the best value for your money. Customer satisfaction is our top priority.
        </p>
      </div>
    </div>
  );
};

export default About;
