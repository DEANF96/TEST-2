"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    agreePrivacy: false,
    agreeUpdates: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("תודה על ההרשמה!");
  };

  return (
    <section className="py-20 bg-[#111113]">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          הרשמו לעדכונים על אירועים חדשים
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <input
              type="text"
              placeholder="שם פרטי"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              className="bg-transparent border-b border-gray-600 focus:border-primary px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors"
              required
            />
            <input
              type="text"
              placeholder="שם משפחה"
              value={formData.lastName}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
              className="bg-transparent border-b border-gray-600 focus:border-primary px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors"
              required
            />
            <input
              type="email"
              placeholder="כתובת אימייל"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="bg-transparent border-b border-gray-600 focus:border-primary px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors"
              required
            />
            <input
              type="tel"
              placeholder="טלפון"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="bg-transparent border-b border-gray-600 focus:border-primary px-4 py-3 text-white placeholder-gray-500 outline-none transition-colors"
            />
          </div>

          {/* Checkboxes */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 mb-8 justify-end">
            <label className="flex items-center gap-2 cursor-pointer text-gray-400 hover:text-gray-300">
              <input
                type="checkbox"
                checked={formData.agreeUpdates}
                onChange={(e) =>
                  setFormData({ ...formData, agreeUpdates: e.target.checked })
                }
                className="w-5 h-5 bg-transparent border-2 border-gray-600 rounded appearance-none checked:bg-primary checked:border-primary cursor-pointer"
              />
              <span className="text-sm">
                אני מאשר/ת קבלת עדכונים ופרסומים על האירועים הקרובים בדאנג'ן
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-gray-400 hover:text-gray-300">
              <input
                type="checkbox"
                checked={formData.agreePrivacy}
                onChange={(e) =>
                  setFormData({ ...formData, agreePrivacy: e.target.checked })
                }
                className="w-5 h-5 bg-transparent border-2 border-gray-600 rounded appearance-none checked:bg-primary checked:border-primary cursor-pointer"
                required
              />
              <span className="text-sm">
                באישור זה אני מאשר/ת את מדיניות הפרטיות של מועדון הדאנג'ן
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-sm transition-all duration-300 hover:scale-[1.02]"
          >
            הרשמה
          </button>
        </form>
      </div>
    </section>
  );
}
