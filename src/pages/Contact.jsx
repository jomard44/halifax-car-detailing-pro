import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import {
  FacebookIcon as Facebook,
  InstagramIcon as Instagram,
} from "../components/ui/SocialIcons";
import { useState } from "react";
import { services } from "../data/services";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(7, "Valid phone number required"),
  email: z.string().email("Valid email required"),
  vehicleMake: z.string().min(1, "Vehicle make is required"),
  vehicleModel: z.string().min(1, "Vehicle model is required"),
  vehicleYear: z.string().min(4, "Vehicle year is required"),
  service: z.string().min(1, "Please select a service"),
  preferredDate: z.string().optional(),
  location: z.string().optional(),
  notes: z.string().optional(),
});

const hours = [
  { day: "Monday – Friday", time: "8:00 AM – 6:00 PM" },
  { day: "Saturday", time: "9:00 AM – 5:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    // In production, integrate with EmailJS or Formspree
    console.log("Form data:", data);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <title>Contact & Book | Halifax Car Detailing Pro</title>
        <meta
          name="description"
          content="Book your car detailing appointment in Halifax, NS. Fill out our booking form or call us at (902) 555-1234. Mobile service available across HRM."
        />
      </Helmet>

      {/* Page Header */}
      <section className="pt-28 md:pt-36 pb-16 bg-brand-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Contact & Book
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-blue-200 max-w-2xl mx-auto"
          >
            Ready to get started? Fill out the form below or give us a call.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-brand-dark mb-2">
                      Booking Request Sent!
                    </h3>
                    <p className="text-gray-600">
                      We&apos;ll get back to you within 24 hours to confirm your
                      appointment. Thanks for choosing Halifax Car Detailing
                      Pro!
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold text-brand-primary mb-6">
                      Book Your Detail
                    </h2>
                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-5"
                      noValidate
                    >
                      {/* Name / Phone / Email */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Full Name" error={errors.name} required>
                          <input
                            {...register("name")}
                            type="text"
                            className="input-field"
                            placeholder="John Smith"
                          />
                        </Field>
                        <Field
                          label="Phone Number"
                          error={errors.phone}
                          required
                        >
                          <input
                            {...register("phone")}
                            type="tel"
                            className="input-field"
                            placeholder="(902) 555-1234"
                          />
                        </Field>
                      </div>

                      <Field label="Email" error={errors.email} required>
                        <input
                          {...register("email")}
                          type="email"
                          className="input-field"
                          placeholder="john@example.com"
                        />
                      </Field>

                      {/* Vehicle Info */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <Field
                          label="Vehicle Make"
                          error={errors.vehicleMake}
                          required
                        >
                          <input
                            {...register("vehicleMake")}
                            type="text"
                            className="input-field"
                            placeholder="Toyota"
                          />
                        </Field>
                        <Field
                          label="Vehicle Model"
                          error={errors.vehicleModel}
                          required
                        >
                          <input
                            {...register("vehicleModel")}
                            type="text"
                            className="input-field"
                            placeholder="Camry"
                          />
                        </Field>
                        <Field label="Year" error={errors.vehicleYear} required>
                          <input
                            {...register("vehicleYear")}
                            type="text"
                            className="input-field"
                            placeholder="2024"
                          />
                        </Field>
                      </div>

                      {/* Service */}
                      <Field
                        label="Service Requested"
                        error={errors.service}
                        required
                      >
                        <select
                          {...register("service")}
                          className="input-field"
                        >
                          <option value="">Select a service...</option>
                          {services.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name} ({s.priceRange})
                            </option>
                          ))}
                        </select>
                      </Field>

                      {/* Date & Location */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Field label="Preferred Date & Time">
                          <input
                            {...register("preferredDate")}
                            type="datetime-local"
                            className="input-field"
                          />
                        </Field>
                        <Field label="Location / Address">
                          <input
                            {...register("location")}
                            type="text"
                            className="input-field"
                            placeholder="123 Main St, Halifax"
                          />
                        </Field>
                      </div>

                      {/* Notes */}
                      <Field label="Additional Notes">
                        <textarea
                          {...register("notes")}
                          rows={4}
                          className="input-field resize-none"
                          placeholder="Anything else we should know? (pet hair, specific stains, etc.)"
                        />
                      </Field>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 bg-brand-accent text-white font-semibold py-3.5 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        {isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            Submit Booking Request
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Info Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-lg text-brand-primary mb-4">
                  Get in Touch
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-brand-accent mt-0.5" />
                    <div>
                      <p className="font-medium text-brand-dark">Phone</p>
                      <a
                        href="tel:+19025551234"
                        className="text-gray-600 hover:text-brand-accent transition-colors"
                      >
                        (902) 555-1234
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-brand-accent mt-0.5" />
                    <div>
                      <p className="font-medium text-brand-dark">Email</p>
                      <a
                        href="mailto:info@halifaxdetailing.ca"
                        className="text-gray-600 hover:text-brand-accent transition-colors"
                      >
                        info@halifaxdetailing.ca
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-accent mt-0.5" />
                    <div>
                      <p className="font-medium text-brand-dark">
                        Service Area
                      </p>
                      <p className="text-gray-600">
                        Halifax Regional Municipality
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Hours Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-lg text-brand-primary mb-4">
                  Business Hours
                </h3>
                <ul className="space-y-3">
                  {hours.map((h) => (
                    <li key={h.day} className="flex items-start gap-3 text-sm">
                      <Clock className="w-4 h-4 text-brand-accent mt-0.5" />
                      <div>
                        <span className="font-medium text-brand-dark">
                          {h.day}
                        </span>
                        <br />
                        <span className="text-gray-500">{h.time}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="font-bold text-lg text-brand-primary mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-3">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center hover:bg-brand-primary hover:text-white text-brand-primary transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center hover:bg-brand-primary hover:text-white text-brand-primary transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, error, required, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-brand-dark mb-1.5">
        {label}
        {required && <span className="text-brand-accent ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-sm text-brand-accent mt-1">{error.message}</p>
      )}
    </div>
  );
}
