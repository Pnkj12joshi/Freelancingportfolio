export default function About() {
  return (
    <section
      id="about"
      className="py-20 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12"
    >
      {/* Left Content */}
      <div>
        <h3 className="text-3xl font-bold text-white mb-4">About Me</h3>
        <p className="text-gray-400 leading-relaxed mb-4">
          I am an MCA graduate and professional <strong>full-stack web developer</strong> specializing in modern, responsive, and secure web applications and websites. 
          I work with the <strong>MERN stack (MongoDB, Express, React, Node.js)</strong>, build <strong>custom WordPress themes and plugins</strong>, and craft engaging <strong>UI/UX experiences</strong>.
        </p>
        <p className="text-gray-400 leading-relaxed">
          My expertise includes frontend development with React and Tailwind CSS, backend APIs with Node.js and Express, database management with MongoDB, 
          integration of payment gateways like Stripe, and creating business websites, e-commerce platforms, and dashboards. I focus on clean code, performance optimization, and user-friendly design to help clients grow online.
        </p>
      </div>

      {/* Right Content – Skills List (Optional) */}
      <div className="bg-gray-900 p-8 rounded-2xl">
        <ul className="space-y-3 text-gray-400">
          <li>✔ React & Tailwind CSS</li>
          <li>✔ Node.js & Express</li>
          <li>✔ MongoDB & JWT Authentication</li>
          <li>✔ WordPress (Custom Themes & Plugins)</li>
          <li>✔ E-Commerce Development (Stripe & WooCommerce)</li>
          <li>✔ SEO Optimization & Fast Performance</li>
          <li>✔ UI/UX Design & Cross-Browser Compatibility</li>
          <li>✔ Freelance Experience & Client Collaboration</li>
        </ul>
      </div>
    </section>
  );
}
