"use client";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaPaperPlane,
} from "react-icons/fa";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Create mailto link with form data
      const subject = encodeURIComponent(
        `Portfolio Contact: Message from ${formData.name}`
      );
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\n---\nSent from Portfolio Contact Form`
      );
      const mailtoLink = `mailto:preetivaza@gmail.com?subject=${subject}&body=${body}`;

      // Open email client
      window.location.href = mailtoLink;

      // Show success message
      setSubmitStatus({
        type: "success",
        message:
          "Opening your email client... If it doesn't open automatically, please email me at preetivaza@gmail.com",
      });

      // Reset form after a delay
      setTimeout(() => {
        setFormData({ name: "", email: "", message: "" });
        setSubmitStatus({ type: null, message: "" });
        setIsSubmitting(false);
      }, 3000);
    } catch (error) {
      console.error("Error:", error);
      setSubmitStatus({
        type: "error",
        message: "Please email me directly at preetivaza@gmail.com",
      });
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0f172a] text-white py-16 px-4 md:px-20"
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
            link="mailto:preetivaza@gmail.com"
          />
          <ContactInfo
            icon={<FaPhone />}
            label="Phone"
            value="+91 8200005913"
            link="tel:+918200005913"
          />
          <ContactInfo
            icon={<FaMapMarkerAlt />}
            label="Location"
            value="Ahmedabad, Gujarat, India"
          />
        </div>

        {/* Right - Feedback Form */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-6 text-white">
            Send Me a Message
          </h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-medium text-white/80 mb-1"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                disabled={isSubmitting}
                className="w-full bg-[#2e2e3a] text-white p-3 rounded-md outline-none focus:ring-2 focus:ring-[#b48cd6] disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-white/80 mb-1"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                disabled={isSubmitting}
                className="w-full bg-[#2e2e3a] text-white p-3 rounded-md outline-none focus:ring-2 focus:ring-[#b48cd6] disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-white/80 mb-1"
              >
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me what you think..."
                required
                disabled={isSubmitting}
                className="w-full bg-[#2e2e3a] text-white p-3 rounded-md outline-none resize-none transition-all duration-300 hover:ring-2 hover:ring-[#b48cd6] focus:ring-2 focus:ring-[#b48cd6] disabled:opacity-50 disabled:cursor-not-allowed"
              ></textarea>
            </div>

            {/* Status Message */}
            {submitStatus.type && (
              <div
                className={`p-3 rounded-md text-sm ${
                  submitStatus.type === "success"
                    ? "bg-green-500/20 text-green-300 border border-green-500/30"
                    : "bg-red-500/20 text-red-300 border border-red-500/30"
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#1a1a2e] hover:bg-[#b48cd6] text-white px-6 py-3 rounded-md text-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 border border-[#b48cd6] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 w-full md:w-auto"
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Opening Email...
                </>
              ) : (
                <>
                  Send Message <FaPaperPlane />
                </>
              )}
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
  link,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  link?: string;
}) {
  const content = (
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

  if (link) {
    return (
      <a href={link} className="block hover:scale-[1.02] transition-transform">
        {content}
      </a>
    );
  }

  return content;
}
