
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Briefcase, TrendingUp, Award, Clock } from 'lucide-react';
import { SkillNode } from '../types';

const data: SkillNode[] = [
  { name: 'Communication', level: 85, fullMark: 100 },
  { name: 'Technical', level: 65, fullMark: 100 },
  { name: 'Leadership', level: 75, fullMark: 100 },
  { name: 'Adaptability', level: 90, fullMark: 100 },
  { name: 'Problem Solving', level: 70, fullMark: 100 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Welcome back, Alex!</h1>
          <p className="text-slate-500">Your career path is looking bright.</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
            <TrendingUp size={16} />
            Growth Phase: Scaling
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col gap-4">
          <h3 className="font-semibold text-slate-700 flex items-center gap-2">
            <Award className="text-indigo-500" /> Skill Proficiency
          </h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" fontSize={12} />
                <Radar
                  name="Skills"
                  dataKey="level"
                  stroke="#4f46e5"
                  fill="#4f46e5"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <Briefcase size={24} />
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">MATCH: 92%</span>
            </div>
            <h4 className="font-bold text-slate-800 text-lg">Senior UI Designer</h4>
            <p className="text-slate-500 text-sm mt-1">Recommended next step based on your current skill set.</p>
            <button className="mt-4 w-full py-2 bg-slate-50 text-slate-700 font-semibold rounded-lg hover:bg-slate-100 transition-colors">
              View Path
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                <Clock size={24} />
              </div>
            </div>
            <h4 className="font-bold text-slate-800 text-lg">Pending Certifications</h4>
            <ul className="mt-3 space-y-2">
              <li className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Advanced Interaction Design
              </li>
              <li className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Product Strategy Essentials
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 bg-indigo-900 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Ready for a mock interview?</h3>
              <p className="text-indigo-200 text-sm mb-4">Practice with our AI coach to improve your confidence and responses.</p>
              <button className="bg-white text-indigo-900 px-6 py-2 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
                Start Session
              </button>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500 rounded-full opacity-20 blur-3xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
