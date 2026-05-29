import React from 'react';
import { FormacaoEntry, MetricSummary } from '../types';
import { Award, BookOpen, Clock, Users, ShieldCheck, AlertCircle, FileText, TrendingUp, PlusCircle } from 'lucide-react';

interface DashboardProps {
  entries: FormacaoEntry[];
  metrics: MetricSummary;
  onNavigateToFormacoes: () => void;
  onNavigateToCertificates: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  entries,
  metrics,
  onNavigateToFormacoes,
  onNavigateToCertificates,
}) => {
  // Calculate specialty hours distribution
  const specialtyHours: { [key: string]: number } = {};
  entries.forEach((e) => {
    specialtyHours[e.specialty] = (specialtyHours[e.specialty] || 0) + e.hours;
  });

  const sortedSpecialties = Object.entries(specialtyHours)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5); // top 5 specialties

  // Max hours in specialties to calculate percentage for bars
  const maxSpecialtyHours = sortedSpecialties.length > 0 ? sortedSpecialties[0][1] : 1;

  // Recent entries (last 3)
  const recentEntries = [...entries]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  // Pending certificates filter
  const pendingCertificatesList = entries.filter((e) => e.hasCertificate === 'no');

  // SVG Gauge calculations
  const totalBothHours = metrics.formandoHours + metrics.formadorHours + metrics.outrasHours || 1;
  const formandoPercent = Math.round((metrics.formandoHours / totalBothHours) * 100);
  const formadorPercent = Math.round((metrics.formadorHours / totalBothHours) * 100);
  const outrasPercent = Math.round((metrics.outrasHours / totalBothHours) * 100);

  const certifiedPercent = metrics.totalEntries > 0
    ? Math.round((metrics.certifiedCount / metrics.totalEntries) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Informative introduction of the platform state */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden font-sans">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-radial from-sky-500/25 to-transparent opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <span className="text-xs font-semibold bg-sky-500/30 text-sky-200 px-3 py-1 rounded-full uppercase tracking-wider">
            Portefólio Profissional de Enfermagem
          </span>
          <h1 className="text-2xl md:text-3xl font-sans font-bold tracking-tight mt-3 text-white">
            Secretaria de Aprendizagem & Atividade Formativa
          </h1>
          <p className="text-slate-200 text-sm mt-3 leading-relaxed font-sans">
            Gira de forma integrada o seu percurso contínuo de desenvolvimento profissional (PDCP). 
            Registe as horas efetuadas como <strong className="text-sky-300">Formando</strong> para progressão na carreira, como <strong className="text-emerald-300">Formador</strong> para certificar a sua intervenção pedagógica clínica, ou em <strong className="text-violet-300">Outras Atividades</strong> complementares.
          </p>
        </div>
      </div>

      {/* Grid of basic metrics Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Core total hours */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-slate-100 text-slate-700 rounded-lg">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Total de Horas</p>
            <h3 className="text-2xl font-bold text-slate-900">{metrics.totalHours} <span className="text-sm font-normal text-slate-500">horas</span></h3>
            <p className="text-xs text-slate-400 mt-1">{metrics.totalEntries} registos</p>
          </div>
        </div>

        {/* Formando Hours */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4 hover:border-sky-300 transition-colors cursor-pointer" onClick={onNavigateToFormacoes}>
          <div className="p-3 bg-sky-50 text-sky-600 rounded-lg">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-sky-600 font-medium font-sans">Como Formando</p>
            <h3 className="text-2xl font-bold text-sky-900">{metrics.formandoHours} <span className="text-sm font-normal text-sky-400">horas</span></h3>
            <div className="w-20 bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-sky-500 h-full rounded-full" 
                style={{ width: `${formandoPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Formador Hours */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4 hover:border-emerald-300 transition-colors cursor-pointer" onClick={onNavigateToFormacoes}>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-emerald-600 font-medium font-sans">Como Formador</p>
            <h3 className="text-2xl font-bold text-emerald-900">{metrics.formadorHours} <span className="text-sm font-normal text-emerald-400">horas</span></h3>
            <div className="w-20 bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full" 
                style={{ width: `${formadorPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Outras Atividades Hours */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4 hover:border-violet-300 transition-colors cursor-pointer" onClick={onNavigateToFormacoes}>
          <div className="p-3 bg-violet-50 text-violet-600 rounded-lg">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-violet-600 font-medium font-sans">Outras Atividades</p>
            <h3 className="text-2xl font-bold text-violet-900">{metrics.outrasHours} <span className="text-sm font-normal text-violet-400">horas</span></h3>
            <div className="w-20 bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-violet-500 h-full rounded-full" 
                style={{ width: `${outrasPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Declarações Status */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4 hover:border-amber-300 transition-colors cursor-pointer" onClick={onNavigateToCertificates}>
          <div className={`p-3 rounded-lg ${metrics.pendingCount > 0 ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Declarações</p>
            <h3 className="text-xl font-bold text-slate-900">
              {metrics.certifiedCount} <span className="text-xs font-normal text-slate-500">possui.</span>
            </h3>
            <p className="text-[10px] mt-1 flex items-center gap-0.5 font-semibold text-amber-600">
              {metrics.pendingCount > 0 ? (
                <>
                  <AlertCircle className="w-3 h-3 inline" />
                  {metrics.pendingCount} pendentes
                </>
              ) : (
                <span className="text-emerald-600 flex items-center gap-0.5">
                  <ShieldCheck className="w-3" /> Tudo cert.
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Analytics Breakdown & Widgets Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
        
        {/* Role & Certificate Distribution Gauge */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-sky-500" />
              Equilíbrio de Atividades
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Distribuição do tempo e validação documental</p>
          </div>

          {/* Visual representations (SVG based gauges) */}
          <div className="my-6 flex justify-around items-center">
            {/* Formando vs Formador gauge */}
            <div className="flex flex-col items-center">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="absolute w-full h-full transform -rotate-90">
                  <circle cx="56" cy="56" r="46" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                  <circle 
                    cx="56" 
                    cy="56" 
                    r="46" 
                    stroke="#0284c7" 
                    strokeWidth="8" 
                    fill="transparent" 
                    strokeDasharray={289}
                    strokeDashoffset={289 - (289 * formandoPercent) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                {/* Center of circle text */}
                <div className="text-center">
                  <span className="text-lg font-bold text-sky-600">{formandoPercent}%</span>
                  <span className="block text-[8px] uppercase tracking-wider text-slate-400">Formando</span>
                </div>
              </div>
              <span className="text-xs text-slate-500 font-medium mt-3">Relação de Horas</span>
            </div>

            {/* Certificates gauge */}
            <div className="flex flex-col items-center">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="absolute w-full h-full transform -rotate-90">
                  <circle cx="56" cy="56" r="46" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                  <circle 
                    cx="56" 
                    cy="56" 
                    r="46" 
                    stroke="#10b981" 
                    strokeWidth="8" 
                    fill="transparent" 
                    strokeDasharray={289}
                    strokeDashoffset={289 - (289 * certifiedPercent) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="text-center">
                  <span className="text-lg font-bold text-emerald-600">{certifiedPercent}%</span>
                  <span className="block text-[8px] uppercase tracking-wider text-slate-400">Com Decl.</span>
                </div>
              </div>
              <span className="text-xs text-slate-500 font-medium mt-3">Certificação total</span>
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-4">
            <div className="flex justify-between items-center text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block" />
                <span>Horas de Formando</span>
              </div>
              <span className="font-semibold">{metrics.formandoHours}h ({formandoPercent}%)</span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                <span>Horas de Formador</span>
              </div>
              <span className="font-semibold">{metrics.formadorHours}h ({formadorPercent}%)</span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-violet-500 inline-block" />
                <span>Outras Atividades</span>
              </div>
              <span className="font-semibold">{metrics.outrasHours}h ({outrasPercent}%)</span>
            </div>
          </div>
        </div>

        {/* Hourly Volume by Nursing Specialties (Top Specialty Distribution) */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-500" />
            Tipos de Atividade Mais Relevantes
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">Distribuição acumulada de horas por tipo de atividade</p>

          <div className="mt-6 space-y-4 font-sans">
            {sortedSpecialties.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs">
                Nenhum registo disponível para calcular áreas.
              </div>
            ) : (
              sortedSpecialties.map(([specialty, hours]) => {
                const percent = Math.round((hours / maxSpecialtyHours) * 100);
                return (
                  <div key={specialty} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-700 truncate max-w-[200px]">{specialty}</span>
                      <span className="text-slate-500 font-semibold">{hours}h</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-sky-500 rounded-full transition-all duration-500" 
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Warning / Alerts on Pending Documents */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              Declarações Pendentes de Obtenção
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Ações necessárias junto à organização formadora</p>
          </div>

          <div className="mt-4 flex-1 h-[190px] overflow-y-auto space-y-3 pr-1">
            {pendingCertificatesList.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-4">
                <ShieldCheck className="w-10 h-10 text-emerald-500 bg-emerald-50 p-2 rounded-full mb-2" />
                <p className="text-xs text-slate-600 font-medium">Ótimas notícias!</p>
                <p className="text-[10px] text-slate-400">Todos os seus registos possuem a respetiva declaração validadora.</p>
              </div>
            ) : (
              pendingCertificatesList.map((e) => (
                <div 
                  key={e.id} 
                  className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-lg flex justify-between items-start gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-amber-900 truncate">{e.title}</p>
                    <p className="text-[10px] text-amber-700 truncate">{e.location}</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">Data: {e.date} • {e.hours}h ({e.role === 'formando' ? 'Formando' : e.role === 'formador' ? 'Formador' : 'Outras Atividades'})</p>
                  </div>
                  <span className="shrink-0 text-[9px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded uppercase">
                    Pendente
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 mt-2">
            <button 
              onClick={onNavigateToCertificates} 
              className="w-full text-center text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg py-1.5 transition-colors"
            >
              Gerir Declarações de Formação
            </button>
          </div>
        </div>

      </div>

      {/* Interactive Activity timeline (Latest 3 Actions) */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm font-sans">
        <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-sky-500" />
          Registos Clínicos Adicionados Recentemente
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">Aceda rapidamente aos últimos lançamentos efetuados</p>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentEntries.map((e) => (
            <div 
              key={e.id} 
              className={`border rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden ${
                e.role === 'formando' 
                  ? 'border-l-4 border-l-sky-500 border-slate-200' 
                  : e.role === 'formador'
                    ? 'border-l-4 border-l-emerald-500 border-slate-200'
                    : 'border-l-4 border-l-violet-500 border-slate-200'
              }`}
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                    e.role === 'formando' 
                      ? 'bg-sky-50 text-sky-700' 
                      : e.role === 'formador'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-violet-50 text-violet-700'
                  }`}>
                    {e.role === 'formando' ? 'Formando' : e.role === 'formador' ? 'Formador' : 'Outra Atividade'}
                  </span>
                  <span className="text-[10px] text-slate-500">{e.date}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 mt-2 line-clamp-1">{e.title}</h4>
                <p className="text-[10px] text-slate-500 mt-1 truncate">{e.location}</p>
                <div className="mt-3 bg-slate-50 border border-slate-100 rounded-lg p-2.5">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Extrato do Diário</span>
                  <p className="text-[11px] text-slate-600 line-clamp-2 italic font-sans">
                    "{e.clinicalDiary || 'Sem notas de diário clínico adicionadas.'}"
                  </p>
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center text-[10px] text-slate-400 pt-3 border-t border-slate-100">
                <span>Duração: <strong className="text-slate-700">{e.hours}h</strong></span>
                <span className={`font-semibold ${e.hasCertificate === 'yes' ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {e.hasCertificate === 'yes' ? '✓ Tem Declaração' : '⚠️ S/ Declaração'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
