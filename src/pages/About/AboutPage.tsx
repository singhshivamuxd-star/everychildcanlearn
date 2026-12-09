import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Heart,
  GraduationCap,
  Sparkles,
  Quote,
  ArrowRight,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="screen-enter space-y-5 px-4 py-4 pb-8">
      {/* Profile Card */}
      <section className="rounded-3xl bg-white p-5 text-center shadow-sm ring-1 ring-sage-light/80">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-peach-light text-sage-dark ring-4 ring-peach/60">
          <GraduationCap className="h-10 w-10" />
        </div>
        <h1 className="mt-3 font-heading text-xl font-extrabold text-charcoal">
          Ms. Izabela Piekut
        </h1>
        <p className="mt-0.5 text-xs font-bold text-sage-dark">
          M.Ed, TESL, OG-Cert.
        </p>
        <div className="mt-2.5 flex flex-wrap justify-center gap-1.5">
          {[
            'Learning Specialist',
            'Special Education Consultant',
            'Self Esteem Coach',
          ].map((role) => (
            <span
              key={role}
              className="rounded-full bg-sage-light px-2.5 py-1 text-[10px] font-semibold text-sage-dark"
            >
              {role}
            </span>
          ))}
        </div>
      </section>

      {/* Highlighted Quote */}
      <section className="rounded-3xl bg-sage p-5 text-white shadow-sm">
        <Quote className="mb-2 h-5 w-5 text-yellow" />
        <p className="font-heading text-base font-extrabold leading-snug">
          "Every child can learn, provided they have a teacher who believes in
          them."
        </p>
      </section>

      {/* My Teaching Journey */}
      <section className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-sage-light/80 space-y-2.5">
        <div className="flex items-center gap-2">
          <Heart className="h-4 w-4 text-sage-dark" />
          <h2 className="font-heading text-base font-extrabold text-charcoal">
            My Teaching Journey
          </h2>
        </div>
        <p className="text-xs leading-relaxed text-charcoal-muted">
          My journey began working as an educational counselor for at-risk
          youth. Through that experience, I saw firsthand how unrecognized
          learning difficulties can impact a young person’s confidence,
          self-esteem, and sense of belonging.
        </p>
        <p className="text-xs leading-relaxed text-charcoal-muted">
          That realization sparked a lifelong passion: ensuring children receive
          the individualized, compassionate, and research-based educational
          support they need to thrive—both academically and emotionally.
        </p>
      </section>

      {/* Qualifications & Experience */}
      <section className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-sage-light/80 space-y-3">
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-sage-dark" />
          <h2 className="font-heading text-base font-extrabold text-charcoal">
            Qualifications & Training
          </h2>
        </div>
        <ul className="space-y-2 text-xs text-charcoal-muted">
          <li className="flex items-start gap-2">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage-dark" />
            <span>Master of Education (M.Ed)</span>
          </li>
          <li className="flex items-start gap-2">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage-dark" />
            <span>Orton-Gillingham Certified (OG-Cert.)</span>
          </li>
          <li className="flex items-start gap-2">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage-dark" />
            <span>TESL Certified (Teaching English as a Second Language)</span>
          </li>
          <li className="flex items-start gap-2">
            <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage-dark" />
            <span>
              Extensive experience as a Special Education Teacher & Learning
              Support Lead in public and private schools
            </span>
          </li>
        </ul>
      </section>

      {/* Links to Testimonials & Contact */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => navigate('/testimonials')}
          className="flex items-center justify-center gap-1.5 rounded-2xl bg-peach-light py-3 text-xs font-bold text-charcoal ring-1 ring-peach transition active:scale-95"
        >
          <span>Testimonials</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="flex items-center justify-center gap-1.5 rounded-2xl bg-sage py-3 text-xs font-bold text-white shadow-sm transition active:scale-95"
        >
          <span>Contact Me</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
