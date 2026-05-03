import { useState } from "react";
import {
  CalendarDays,
  Phone,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

export default function Booking() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/Lazginali68@gmail.com",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        }
      );
      const json = await res.json();
      if (json.success === "true" || json.success === true) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="booking" className="py-20 md:py-28 bg-brand-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="w-16 h-16 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CalendarDays className="w-8 h-8 text-brand-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-3">
            Book Your Detail
          </h2>
          <p className="text-gray-600 max-w-lg mx-auto">
            Fill out the form below and we&apos;ll confirm your appointment as
            soon as possible. Or call/text us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Form */}
          <div className="lg:col-span-3">
            {status === "success" && (
              <div className="flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 mb-6">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <p className="text-sm">
                  Your booking request has been sent! We&apos;ll confirm your
                  appointment shortly.
                </p>
              </div>
            )}
            {status === "error" && (
              <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 mb-6">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="text-sm">
                  Something went wrong. Please try again or call us at (902)
                  403-5440.
                </p>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl p-6 sm:p-8 shadow-sm space-y-5"
            >
              <input
                type="hidden"
                name="_subject"
                value="🚗 New Booking Request | Mobile Car Detailing Pro"
              />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="_honey" className="hidden" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="Customer Name"
                    type="text"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="Phone Number"
                    type="tel"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none"
                    placeholder="(902) 000-0000"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="vehicle"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Vehicle Type *
                  </label>
                  <select
                    id="vehicle"
                    name="Vehicle Type"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none bg-white"
                  >
                    <option value="">Select vehicle type</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV / Truck">SUV / Truck</option>
                    <option value="Large SUV / Van">Large SUV / Van</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Service *
                  </label>
                  <select
                    id="service"
                    name="Service Requested"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none bg-white"
                  >
                    <option value="">Select a service</option>
                    <option value="Exterior Detailing">
                      Exterior Detailing
                    </option>
                    <option value="Interior Detailing">
                      Interior Detailing
                    </option>
                    <option value="Full Detail (Interior + Exterior)">
                      Full Detail (Interior + Exterior)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="location"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Your Location / Address *
                </label>
                <input
                  id="location"
                  name="Location / Address"
                  type="text"
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none"
                  placeholder="123 Main St, Halifax, NS"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="date"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="date"
                    name="Preferred Date"
                    type="date"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="time"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Preferred Time *
                  </label>
                  <input
                    id="time"
                    name="Preferred Time"
                    type="time"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="notes"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Additional Notes
                </label>
                <textarea
                  id="notes"
                  name="Additional Notes"
                  rows={3}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none resize-none"
                  placeholder="Pet hair removal, heavy stains, etc."
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-red-700 transition-colors shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Booking Request
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-brand-dark text-lg mb-4">
                Prefer to call?
              </h3>
              <a
                href="tel:+19024035440"
                className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white font-semibold w-full py-3 rounded-lg hover:bg-red-700 transition-colors"
              >
                <Phone className="w-5 h-5" />
                (902) 403-5440
              </a>
              <p className="text-sm text-gray-500 mt-3 text-center">
                Call or text anytime
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-brand-dark text-lg mb-3">
                How It Works
              </h3>
              <ol className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 bg-brand-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  Submit your booking request
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 bg-brand-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  We confirm your appointment
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-6 h-6 bg-brand-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                    3
                  </span>
                  We come to you &amp; detail your car
                </li>
              </ol>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-brand-dark text-lg mb-3">
                Service Area
              </h3>
              <p className="text-sm text-gray-600">
                Halifax, Dartmouth, Bedford &amp; surrounding areas in Nova
                Scotia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
