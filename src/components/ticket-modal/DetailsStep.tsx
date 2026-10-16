import { type Dispatch, type SetStateAction } from "react";
import { inputClass, type Contact } from "@/lib/checkout";

interface DetailsStepProps {
  contact: Contact;
  setContact: Dispatch<SetStateAction<Contact>>;
  showErrors: boolean;
  errors: Partial<Record<keyof Contact, string>>;
}

export function DetailsStep({ contact, setContact, showErrors, errors }: DetailsStepProps) {
  const fieldError = (name: keyof Contact) =>
    showErrors && errors[name]
      ? "border-red-500 ring-1 ring-red-400 bg-red-50/30"
      : "border-slate-200 bg-white";

  return (
    <div className="space-y-5">
      {/* Contact information header with credit card / contact icon matching screenshot */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-base">💳</span>
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B]">
            Your Details &amp; Contact Information
          </h3>
        </div>
        <p className="text-xs font-medium text-slate-700">
          Enter your name and email to receive your tickets and event updates.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1.5">
            First &amp; Last Name <span className="text-[#EE5D50]">*</span>
          </label>
          <input
            type="text"
            value={contact.name}
            onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
            placeholder="Jane Doe"
            className={`${inputClass} ${fieldError("name")}`}
          />
          {showErrors && errors.name && (
            <p className="text-xs text-red-600 mt-1 font-medium">{errors.name}</p>
          )}
        </div>
        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1.5">
            Email Address <span className="text-[#EE5D50]">*</span>
          </label>
          <input
            type="email"
            value={contact.email}
            onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
            placeholder="jane@example.com"
            className={`${inputClass} ${fieldError("email")}`}
          />
          {showErrors && errors.email && (
            <p className="text-xs text-red-600 mt-1 font-medium">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-700 block mb-1.5">
          Mobile Phone <span className="text-slate-600 font-medium">(optional)</span>
        </label>
        <input
          type="tel"
          value={contact.phone}
          onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
          placeholder="0412 345 678"
          className={inputClass}
        />
      </div>

      <div className="pt-3 border-t border-slate-200">
        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-3">
          Billing Address
        </p>
        <div className="space-y-3.5">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1.5">
              Address line 1 <span className="text-[#EE5D50]">*</span>
            </label>
            <input
              type="text"
              value={contact.line1}
              onChange={(e) => setContact((c) => ({ ...c, line1: e.target.value }))}
              placeholder="123 Smith Street"
              className={`${inputClass} ${fieldError("line1")}`}
            />
            {showErrors && errors.line1 && (
              <p className="text-xs text-red-600 mt-1 font-medium">{errors.line1}</p>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Suburb / City <span className="text-[#EE5D50]">*</span>
              </label>
              <input
                type="text"
                value={contact.city}
                onChange={(e) => setContact((c) => ({ ...c, city: e.target.value }))}
                placeholder="Ludmilla"
                className={`${inputClass} ${fieldError("city")}`}
              />
              {showErrors && errors.city && (
                <p className="text-xs text-red-600 mt-1 font-medium">{errors.city}</p>
              )}
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                State <span className="text-[#EE5D50]">*</span>
              </label>
              <input
                type="text"
                value={contact.state}
                onChange={(e) => setContact((c) => ({ ...c, state: e.target.value }))}
                placeholder="NT"
                className={`${inputClass} ${fieldError("state")}`}
              />
              {showErrors && errors.state && (
                <p className="text-xs text-red-600 mt-1 font-medium">{errors.state}</p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Post code <span className="text-[#EE5D50]">*</span>
              </label>
              <input
                type="text"
                value={contact.postcode}
                onChange={(e) => setContact((c) => ({ ...c, postcode: e.target.value }))}
                placeholder="0820"
                className={`${inputClass} ${fieldError("postcode")}`}
              />
              {showErrors && errors.postcode && (
                <p className="text-xs text-red-600 mt-1 font-medium">{errors.postcode}</p>
              )}
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Country <span className="text-[#EE5D50]">*</span>
              </label>
              <select
                value={contact.country}
                onChange={(e) => setContact((c) => ({ ...c, country: e.target.value }))}
                className={`${inputClass} ${fieldError("country")}`}
              >
                <option value="Australia">Australia</option>
                <option value="New Zealand">New Zealand</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
