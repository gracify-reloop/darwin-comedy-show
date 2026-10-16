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
    showErrors && errors[name] ? "border-destructive" : "border-border";

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Contact &amp; billing details
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-foreground block mb-1.5">
            Full name <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={contact.name}
            onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))}
            placeholder="Jane Doe"
            className={`${inputClass} ${fieldError("name")}`}
          />
          {showErrors && errors.name && (
            <p className="text-xs text-destructive mt-1">{errors.name}</p>
          )}
        </div>
        <div>
          <label className="text-xs font-medium text-foreground block mb-1.5">
            Email <span className="text-destructive">*</span>
          </label>
          <input
            type="email"
            value={contact.email}
            onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
            placeholder="jane@example.com"
            className={`${inputClass} ${fieldError("email")}`}
          />
          {showErrors && errors.email && (
            <p className="text-xs text-destructive mt-1">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-foreground block mb-1.5">
          Phone <span className="text-muted-foreground/60">(optional)</span>
        </label>
        <input
          type="tel"
          value={contact.phone}
          onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
          placeholder="0412 345 678"
          className={inputClass}
        />
      </div>

      <div className="pt-2 border-t border-border/60">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          Billing address
        </p>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-foreground block mb-1.5">
              Address line 1 <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              value={contact.line1}
              onChange={(e) => setContact((c) => ({ ...c, line1: e.target.value }))}
              placeholder="123 Smith Street"
              className={`${inputClass} ${fieldError("line1")}`}
            />
            {showErrors && errors.line1 && (
              <p className="text-xs text-destructive mt-1">{errors.line1}</p>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-foreground block mb-1.5">
                Suburb / City <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                value={contact.city}
                onChange={(e) => setContact((c) => ({ ...c, city: e.target.value }))}
                placeholder="Ludmilla"
                className={`${inputClass} ${fieldError("city")}`}
              />
              {showErrors && errors.city && (
                <p className="text-xs text-destructive mt-1">{errors.city}</p>
              )}
            </div>
            <div>
              <label className="text-xs font-medium text-foreground block mb-1.5">
                State <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                value={contact.state}
                onChange={(e) => setContact((c) => ({ ...c, state: e.target.value }))}
                placeholder="NT"
                className={`${inputClass} ${fieldError("state")}`}
              />
              {showErrors && errors.state && (
                <p className="text-xs text-destructive mt-1">{errors.state}</p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-foreground block mb-1.5">
                Post code <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                value={contact.postcode}
                onChange={(e) => setContact((c) => ({ ...c, postcode: e.target.value }))}
                placeholder="0820"
                className={`${inputClass} ${fieldError("postcode")}`}
              />
              {showErrors && errors.postcode && (
                <p className="text-xs text-destructive mt-1">{errors.postcode}</p>
              )}
            </div>
            <div>
              <label className="text-xs font-medium text-foreground block mb-1.5">
                Country <span className="text-destructive">*</span>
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
