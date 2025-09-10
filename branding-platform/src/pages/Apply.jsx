import React, { useEffect, useState } from 'react';
import StepPersonal from '../components/ApplySteps/StepPersonal';
import StepBusiness from '../components/ApplySteps/StepBusiness';
import StepReview from '../components/ApplySteps/StepReview';
import { fakeApi } from '../utils/fakeApi';
import { v4 as uuid } from 'uuid';
import { useNavigate } from 'react-router-dom';

export default function Apply() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bp_draft') || '{}');
    } catch (e) {
      return {};
    }
  });
  const nav = useNavigate();

  useEffect(() => localStorage.setItem('bp_draft', JSON.stringify(form)), [form]);

  function next(values) {
    setForm((p) => ({ ...p, ...values }));
    setStep((s) => s + 1);
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  async function submit() {
    const app = { ...form, id: uuid(), status: 'submitted', createdAt: Date.now() };
    await fakeApi.saveApplication(app);
    localStorage.removeItem('bp_draft');
    alert('🎉 Application submitted (demo)');
    nav('/dashboard');
  }

  const steps = [
    <StepPersonal key={0} next={next} defaultValues={form.personal} />,
    <StepBusiness key={1} next={next} back={back} defaultValues={form.business} />,
    <StepReview key={2} data={form} back={back} submit={submit} />,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 p-6 rounded-lg shadow-lg">
      {/* Progress Bar */}
      <div className="w-full bg-gray-300 h-3 rounded-full overflow-hidden mb-6 shadow-inner">
        <div
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          className="h-full bg-gradient-to-r from-pink-500 to-purple-600 transition-all duration-500"
        ></div>
      </div>

      {/* Steps */}
      <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-100">
        {steps[step]}
      </div>

      {/* Info Text */}
      <div className="mt-6 text-sm text-gray-700 text-center italic">
        💾 Your progress is saved automatically — draft is stored in your browser.
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        {step > 0 && (
          <button
            onClick={back}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-gray-400 to-gray-500 text-white font-semibold shadow-md hover:opacity-90 transition"
          >
            ⬅ Back
          </button>
        )}
        {step < steps.length - 1 ? (
          <button
            onClick={() => next({})}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold shadow-md hover:opacity-90 transition ml-auto"
          >
            Next ➡
          </button>
        ) : (
          <button
            onClick={submit}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-md hover:opacity-90 transition ml-auto"
          >
            ✅ Submit
          </button>
        )}
      </div>
    </div>
  );
}
