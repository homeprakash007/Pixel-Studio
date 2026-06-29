"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { FormData } from "@/types";

const contactInfo = [
  {
    icon: Mail,
    label: "Email us",
    value: "hello@pixelstudio.io",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+91 98765 43210",
  },
  {
    icon: MapPin,
    label: "Find us",
    value: "Chennai, Tamil Nadu, India",
  },
];

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // Simulated API call — replace with EmailJS or your backend
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log("Form submitted:", data);
    reset();
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Get in touch"
          title="Let's work together"
          subtitle="Have a project in mind? Drop us a message and we'll get back to you within 24 hours."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-white font-display font-semibold text-xl mb-2">
                Say hello 👋
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We love collaborating with ambitious teams. Tell us about your
                project and let's create something great together.
              </p>
            </div>

            {contactInfo.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20
                              flex items-center justify-center flex-shrink-0"
                >
                  <Icon size={20} className="text-purple-400" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-wider">
                    {label}
                  </p>
                  <p className="text-white font-medium mt-0.5 text-sm">{value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {isSubmitSuccessful ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500/10 border border-green-500/30 rounded-2xl p-10 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <Send size={24} className="text-green-400" />
                </div>
                <p className="text-green-400 text-xl font-semibold font-display">
                  Message sent!
                </p>
                <p className="text-gray-400 mt-2 text-sm">
                  Thanks for reaching out. We'll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                noValidate
              >
                {/* Name field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-gray-400 mb-2"
                  >
                    Your name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="John Smith"
                    {...register("name", { required: "Name is required" })}
                    className="w-full bg-[#16161e] border border-[#2a2a3a] rounded-xl px-5 py-4
                               text-white placeholder:text-gray-600 outline-none
                               focus:border-purple-500 transition-colors duration-200 text-sm"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-xs mt-1.5">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-gray-400 mb-2"
                  >
                    Email address <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Please enter a valid email address",
                      },
                    })}
                    className="w-full bg-[#16161e] border border-[#2a2a3a] rounded-xl px-5 py-4
                               text-white placeholder:text-gray-600 outline-none
                               focus:border-purple-500 transition-colors duration-200 text-sm"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1.5">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Message field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm text-gray-400 mb-2"
                  >
                    Your message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us about your project..."
                    {...register("message", {
                      required: "Message is required",
                      minLength: {
                        value: 20,
                        message: "Message must be at least 20 characters",
                      },
                    })}
                    className="w-full bg-[#16161e] border border-[#2a2a3a] rounded-xl px-5 py-4
                               text-white placeholder:text-gray-600 outline-none resize-none
                               focus:border-purple-500 transition-colors duration-200 text-sm"
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-1.5">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-8 py-4 bg-purple-600 hover:bg-purple-700
                             disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-full
                             font-semibold transition-all duration-300 hover:shadow-lg
                             hover:shadow-purple-500/25 hover:-translate-y-0.5"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
