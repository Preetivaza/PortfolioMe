"use client";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#0f172a] text-white py-16 px-4 md:px-20 text-gray-800 dark:text-white py-16 px-4 md:px-20"
    >
      <h2 className="text-3xl font-semibold text-center mb-12 text-[#b48cd6]">
        Get In Touch
      </h2>

      <div className="flex flex-col md:flex-row gap-12 max-w-7xl mx-auto">
        {/* Left - Contact Info */}
        <div className="flex-1 space-y-6">
          <ContactInfo
            icon={<FaEnvelope />}
            label="Email"
            value="preetivaza@gmail.com"
          />
          <ContactInfo
            icon={<FaPhone />}
            label="Phone"
            value="+91 8200005913"
          />
          <ContactInfo
            icon={<FaMapMarkerAlt />}
            label="Location"
            value="Ahmedabad, Gujarat, India"
          />
        </div>

        {/* Right - Feedback Form */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-6 text-white">Feedback</h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-[#2e2e3a] text-white p-3 rounded-md outline-none focus:ring-2 focus:ring-[#b48cd6]"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-[#2e2e3a] text-white p-3 rounded-md outline-none focus:ring-2 focus:ring-[#b48cd6]"
            />
            <textarea
              rows={5}
              placeholder="Your Message"
              className="w-full bg-[#2e2e3a] text-white p-3 rounded-md outline-none resize-none transition-all duration-300 hover:ring-2 hover:ring-[#b48cd6] focus:ring-2 focus:ring-[#b48cd6]"
            ></textarea>
            <button
              type="submit"
              className="bg-[#1a1a2e] hover:bg-[#b48cd6] text-white px-6 py-3 rounded-md text-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 border border-[#b48cd6]"
            >
              Send Message <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactInfo({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-md transition-all duration-300 bg-[#b48cd6]/5 hover:bg-[#b48cd6]/20 hover:border-l-4 hover:border-[#b48cd6]">
      <div className="bg-[#00eaff] text-black p-3 rounded-full text-xl">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-white">{label}</h4>
        <p className="text-white/70 text-sm">{value}</p>
      </div>
    </div>
  );
}
