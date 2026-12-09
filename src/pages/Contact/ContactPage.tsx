import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Star,
  CheckCircle2,
  AlertCircle,
  Send,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-charcoal">
          Contact Us
        </h1>
        <p className="mt-1 text-xs text-charcoal-muted">
          Izabela Piekut Tutoring Services
        </p>
      </div>

      {/* Contact Info Card */}
      <section className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-sage-light/80 space-y-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-light text-sage-dark">
            <MapPin className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[10px] font-semibold text-charcoal-muted">
              Location
            </p>
            <p className="text-xs font-bold text-charcoal">
              North Vancouver, BC
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-peach-light text-charcoal">
            <Phone className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[10px] font-semibold text-charcoal-muted">
              Phone
            </p>
            <p className="text-xs font-bold text-charcoal">604-328-0156</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-light text-charcoal">
            <Mail className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[10px] font-semibold text-charcoal-muted">
              Email
            </p>
            <p className="text-xs font-bold text-charcoal">
              ipiekut@hotmail.com
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-2 pt-2">
          <a
            href="tel:6043280156"
            className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-sage py-2.5 text-[11px] font-bold text-white shadow-xs transition active:scale-95"
          >
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>
          <a
            href="mailto:ipiekut@hotmail.com"
            className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-peach-light py-2.5 text-[11px] font-bold text-charcoal ring-1 ring-peach transition active:scale-95"
          >
            <Mail className="h-4 w-4" />
            <span>Send Email</span>
          </a>
          <a
            href="https://www.google.com/search?q=Every+Child+Can+Learn+Izabela+Piekut+North+Vancouver+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-yellow-light py-2.5 text-[11px] font-bold text-charcoal ring-1 ring-yellow transition active:scale-95"
          >
            <Star className="h-4 w-4" />
            <span>Reviews</span>
          </a>
        </div>
      </section>

      {/* Contact Form */}
      {submitted ? (
        <div className="rounded-3xl bg-sage-light p-5 text-center ring-1 ring-sage">
          <CheckCircle2 className="mx-auto h-10 w-10 text-sage-dark" />
          <h2 className="mt-2 font-heading text-base font-extrabold text-charcoal">
            Message Sent (Demo)
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
            Thank you, {name}! Your message has been validated and submitted
            locally in this frontend demo.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setEmail('');
              setPhone('');
              setMessage('');
            }}
            className="mt-4 rounded-full bg-sage px-5 py-2 text-xs font-bold text-white"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-3.5 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-sage-light/80"
        >
          <h2 className="font-heading text-base font-extrabold text-charcoal">
            Send a Message
          </h2>

          {error && (
            <div className="flex items-start gap-2 rounded-xl bg-peach-light p-3 text-xs text-charcoal ring-1 ring-peach">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-charcoal" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-charcoal">
              Parent Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2.5 text-xs text-charcoal focus:border-sage focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-charcoal">
                Email *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2.5 text-xs text-charcoal focus:border-sage focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-charcoal">
                Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="604-000-0000"
                className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2.5 text-xs text-charcoal focus:border-sage focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold text-charcoal">
              Message *
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="How can Ms. Izabela help your child?"
              className="w-full rounded-xl border border-sage-light bg-cream px-3 py-2 text-xs text-charcoal focus:border-sage focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-sage py-3 text-xs font-bold text-white shadow-sm transition hover:bg-sage-dark active:scale-[0.98]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Send Message</span>
          </button>
        </form>
      )}
    </div>
  );
};
