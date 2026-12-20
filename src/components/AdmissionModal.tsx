import React, { useState } from 'react';
import { X, GraduationCap, CheckCircle2, AlertCircle, Printer, ArrowRight, ArrowLeft } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData.ts';
import { ApplicationFormData } from '../types/index.ts';

interface AdmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdmissionModal: React.FC<AdmissionModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [referenceCode, setReferenceCode] = useState<string>('');

  const [formData, setFormData] = useState<ApplicationFormData>({
    studentName: '',
    dob: '',
    gender: 'Male',
    gradeApplying: 'Grade 1',
    previousSchool: '',
    previousGrade: '',
    previousGpa: '',
    fatherName: '',
    motherName: '',
    primaryPhone: '',
    email: '',
    address: '',
    needsTransportation: true,
    medicalConditions: '',
  });

  if (!isOpen) return null;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Generate authentic reference code
      const randNum = Math.floor(1000 + Math.random() * 9000);
      const code = `SHD-2026-${randNum}`;
      setReferenceCode(code);
      setIsSubmitted(true);
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setStep(1);
    setFormData({
      studentName: '',
      dob: '',
      gender: 'Male',
      gradeApplying: 'Grade 1',
      previousSchool: '',
      previousGrade: '',
      previousGpa: '',
      fatherName: '',
      motherName: '',
      primaryPhone: '',
      email: '',
      address: '',
      needsTransportation: true,
      medicalConditions: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col animate-fadeIn">
        {/* Modal Top Bar */}
        <div className="bg-sky-950 text-white px-6 py-4 flex items-center justify-between border-b border-sky-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white p-1 flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-sky-900" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold font-display uppercase tracking-tight text-white">
                Online Admission Application 2026/27
              </h3>
              <p className="text-[11px] text-amber-400">{SCHOOL_INFO.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          /* Submission Confirmation Slip */
          <div className="p-6 sm:p-8">
            <div className="text-center pb-6 border-b border-slate-200">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-extrabold text-slate-900 font-display">
                Application Successfully Registered!
              </h4>
              <p className="text-xs text-slate-600 mt-1">
                Your preliminary admission application has been received by our Admissions Committee.
              </p>
            </div>

            {/* Application Slip */}
            <div className="mt-6 p-5 bg-slate-50 border border-slate-200 rounded-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 text-xs">
                <span className="font-semibold text-slate-500 uppercase tracking-wider">Application Reference</span>
                <span className="font-mono font-extrabold text-[#048cfb] text-sm">{referenceCode}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 py-3 text-xs border-b border-slate-200">
                <div>
                  <span className="text-slate-500 block">Candidate Name:</span>
                  <span className="font-bold text-slate-900">{formData.studentName}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Grade Applied:</span>
                  <span className="font-bold text-[#048cfb]">{formData.gradeApplying}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Parent Phone:</span>
                  <span className="font-mono text-slate-900">{formData.primaryPhone}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Transport Facility:</span>
                  <span className="text-slate-900">{formData.needsTransportation ? 'Required' : 'Self Arrangement'}</span>
                </div>
              </div>

              <div className="pt-3 text-[11px] text-slate-600 space-y-1">
                <p className="font-semibold text-slate-900">Next Steps & Instructions:</p>
                <p>1. Please retain your Reference Code: <strong className="text-[#048cfb]">{referenceCode}</strong> for all future correspondence.</p>
                <p>2. Entrance Assessment: Saturday, May 10, 2026, at 11:00 AM on campus.</p>
                <p>3. Bring 2 passport photos, previous school grade sheet, and municipality birth certificate.</p>
              </div>
            </div>

            <div className="mt-6 pt-4 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-[#048cfb]" />
                <span>Print Application Slip</span>
              </button>

              <button
                onClick={handleReset}
                className="px-6 py-2 bg-[#048cfb] hover:bg-[#0370ca] text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Multi-step Application Form */
          <form onSubmit={handleNext} className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
            {/* Step Indicators */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-[#048cfb] text-white' : 'bg-slate-100 text-slate-400'}`}>
                  1
                </span>
                <span className={step === 1 ? 'text-slate-900 font-bold' : 'text-slate-500'}>
                  Student Details
                </span>
              </div>
              <div className="w-8 h-0.5 bg-slate-200" />
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-[#048cfb] text-white' : 'bg-slate-100 text-slate-400'}`}>
                  2
                </span>
                <span className={step === 2 ? 'text-slate-900 font-bold' : 'text-slate-500'}>
                  Academic Record
                </span>
              </div>
              <div className="w-8 h-0.5 bg-slate-200" />
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-[#048cfb] text-white' : 'bg-slate-100 text-slate-400'}`}>
                  3
                </span>
                <span className={step === 3 ? 'text-slate-900 font-bold' : 'text-slate-500'}>
                  Parent & Contact
                </span>
              </div>
            </div>

            {/* Step 1: Student Information */}
            {step === 1 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-bold text-slate-900 font-display">
                  Student Biographical Information
                </h4>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Student Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Date of Birth (B.S. or A.D.) *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Gender *
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Grade Applying For *
                  </label>
                  <select
                    value={formData.gradeApplying}
                    onChange={(e) => setFormData({ ...formData, gradeApplying: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                  >
                    <option value="Playgroup">Playgroup (Age 2.5+)</option>
                    <option value="Nursery">Nursery (Age 3.5+)</option>
                    <option value="LKG">LKG (Lower Kindergarten)</option>
                    <option value="UKG">UKG (Upper Kindergarten)</option>
                    <option value="Grade 1">Grade 1</option>
                    <option value="Grade 2">Grade 2</option>
                    <option value="Grade 3">Grade 3</option>
                    <option value="Grade 4">Grade 4</option>
                    <option value="Grade 5">Grade 5</option>
                    <option value="Grade 6">Grade 6</option>
                    <option value="Grade 7">Grade 7</option>
                    <option value="Grade 8">Grade 8</option>
                    <option value="Grade 9">Grade 9</option>
                    <option value="Grade 10">Grade 10</option>
                    <option value="Grade 11 - Science">+2 Higher Secondary: Science</option>
                    <option value="Grade 11 - Management">+2 Higher Secondary: Management</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 2: Previous School Record */}
            {step === 2 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-bold text-slate-900 font-display">
                  Academic Background & History
                </h4>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Previous School Attended (If applicable)
                  </label>
                  <input
                    type="text"
                    value={formData.previousSchool}
                    onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                    placeholder="e.g. Little Angels Academy, Kathmandu"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Last Completed Grade
                    </label>
                    <input
                      type="text"
                      value={formData.previousGrade}
                      onChange={(e) => setFormData({ ...formData, previousGrade: e.target.value })}
                      placeholder="e.g. UKG or Grade 5"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      GPA or Percentage Obtained
                    </label>
                    <input
                      type="text"
                      value={formData.previousGpa}
                      onChange={(e) => setFormData({ ...formData, previousGpa: e.target.value })}
                      placeholder="e.g. 3.75 GPA or 85%"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb] font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Medical Notes / Allergies (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.medicalConditions}
                    onChange={(e) => setFormData({ ...formData, medicalConditions: e.target.value })}
                    placeholder="Any food allergies, asthma, or special health accommodations"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Parent & Contact Details */}
            {step === 3 && (
              <div className="space-y-4 animate-fadeIn">
                <h4 className="text-base font-bold text-slate-900 font-display">
                  Parent / Guardian & Residential Details
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Father's Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fatherName}
                      onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                      placeholder="e.g. Narayan Sharma"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mother's Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.motherName}
                      onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                      placeholder="e.g. Radhika Sharma"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Primary Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.primaryPhone}
                      onChange={(e) => setFormData({ ...formData, primaryPhone: e.target.value })}
                      placeholder="e.g. 98510XXXXX"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb] font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="parent@example.com"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Permanent / Residential Address in Valley *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="e.g. Maharajgunj, Kathmandu, Nepal"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#048cfb]/20 focus:border-[#048cfb]"
                  />
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-600">
                    <input
                      type="checkbox"
                      checked={formData.needsTransportation}
                      onChange={(e) => setFormData({ ...formData, needsTransportation: e.target.checked })}
                      className="w-4 h-4 text-[#048cfb] rounded border-slate-300 focus:ring-[#048cfb]"
                    />
                    <span>Opt for school bus transportation services</span>
                  </label>
                </div>
              </div>
            )}

            {/* Modal Controls */}
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                className="px-6 py-2.5 bg-[#048cfb] hover:bg-[#0370ca] text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md cursor-pointer transition-colors"
              >
                <span>{step === 3 ? 'Submit Application' : 'Proceed to Step ' + (step + 1)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
