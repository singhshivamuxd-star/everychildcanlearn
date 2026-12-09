import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Phone,
  Mail,
  MapPin,
  Star,
  Quote,
  CalendarCheck,
} from 'lucide-react';
import izabelaPhoto from '../../assets/images/izabela-piekut.jpg';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      {/* Profile Header */}
      <section className="rounded-xl bg-light-surface-container-lowest p-5 text-center shadow-xs ring-1 ring-light-outline-variant/40">
        <img
          src={izabelaPhoto}
          alt="Ms. Izabela Piekut"
          className="mx-auto h-24 w-24 rounded-full object-cover object-top ring-4 ring-light-surface-container shadow-xs"
        />
        <h1 className="mt-3 font-headline text-xl font-semibold text-light-on-surface">
          Ms. Izabela Piekut
        </h1>
        <p className="mt-0.5 text-xs font-semibold text-light-primary">
          M.Ed, TESL, OG-Cert.
        </p>
        <p className="mt-1 text-[11px] text-light-on-surface-variant">
          Learning Specialist • Special Education Consultant • Self Esteem Coach
        </p>
        <div className="mt-3 flex items-center justify-center gap-1 text-xs font-semibold text-warning">
          <Star className="h-3.5 w-3.5 fill-current" />
          <span>North Vancouver, BC</span>
        </div>
      </section>

      {/* Philosophy Quote */}
      <section className="rounded-xl bg-light-primary p-4 text-light-on-primary shadow-xs">
        <Quote className="mb-1.5 h-4 w-4 text-light-on-primary-container" />
        <p className="font-headline text-sm font-semibold leading-snug">
          "Every child can learn, provided they have a teacher who believes in them."
        </p>
      </section>

      {/* Credentials */}
      <section className="rounded-xl bg-light-surface-container-lowest p-4 shadow-xs ring-1 ring-light-outline-variant/40 space-y-2.5">
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-light-primary" />
          <h2 className="font-headline text-base font-semibold text-light-on-surface">
            Credentials & Experience
          </h2>
        </div>
        <ul className="space-y-1.5 text-xs text-light-on-surface-variant">
          <li>• Master of Education (M.Ed)</li>
          <li>• Orton-Gillingham Certified (OG-Cert.)</li>
          <li>• TESL Certified</li>
          <li>• Former Special Education Teacher & Learning Support Lead</li>
        </ul>
      </section>

      {/* Contact Actions */}
      <section className="rounded-xl bg-light-surface-container-lowest p-4 shadow-xs ring-1 ring-light-outline-variant/40 space-y-3">
        <h2 className="font-headline text-base font-semibold text-light-on-surface">
          Direct Contact
        </h2>
        <div className="space-y-2 text-xs text-light-on-surface-variant">
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-light-primary" /> North Vancouver, BC
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-light-primary" /> 604-328-0156
          </p>
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-light-primary" /> ipiekut@hotmail.com
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <a
            href="tel:6043280156"
            className="flex items-center justify-center gap-1.5 rounded-full bg-light-surface-container-low py-2.5 text-xs font-semibold text-light-primary ring-1 ring-light-outline-variant/60"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call Now</span>
          </a>
          <button
            type="button"
            onClick={() => navigate('/booking-confirmation')}
            className="flex items-center justify-center gap-1.5 rounded-full bg-light-primary py-2.5 text-xs font-semibold text-light-on-primary"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            <span>Book Session</span>
          </button>
        </div>
      </section>
    </div>
  );
};
