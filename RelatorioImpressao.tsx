import React, { useState } from 'react';
import { FormacaoEntry, RoleType } from '../types';
import { Printer, Download, Filter, Calendar, FileText, CheckCircle, AlertCircle, ShieldAlert } from 'lucide-react';

interface RelatorioImpressaoProps {
  entries: FormacaoEntry[];
  nurseEmail: string;
}

export const RelatorioImpressao: React.FC<RelatorioImpressaoProps> = ({
  entries,
  nurseEmail,
}) => {
  const [roleFilter, setRoleFilter] = useState<'all' | RoleType>('all');
  const [includeDiaries, setIncludeDiaries] = useState(true);
  const [onlyCertified, setOnlyCertified] = useState(false);

  // Filter entries based on export parameters
  const reportEntries = entries.filter((e) => {
    const matchesRole = roleFilter === 'all' || e.role === roleFilter;
    const matchesCert = !onlyCertified || e.hasCertificate === 'yes';
    return matchesRole && matchesCert;
  });

  // Calculate totals for report subset
  const totalHours = reportEntries.reduce((sum, e) => sum + e.hours, 0);
  const formandoHours = reportEntries.filter((e) => e.role === 'formando').reduce((sum, e) => sum + e.hours, 0);
  const formadorHours = reportEntries.filter((e) => e.role === 'formador').reduce((sum, e) => sum + e.hours, 0);
  const outrasHours = reportEntries.filter((e) => e.role === 'outras').reduce((sum, e) => sum + e.hours, 0);
  const completedCertificates = reportEntries.filter((e) => e.hasCertificate === 'yes').length;

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    // Generate CSV content
    const headers = ['ID', 'Função', 'Tema/Título', 'Data', 'Hora Início', 'Hora Fim', 'Duração (Horas)', 'Créditos', 'Local', 'Tipo de atividade', 'Declaração Valadora', 'Ref Documento', 'Descrição', 'Diário Clínico/Reflexão'];
    
    const rows = reportEntries.map((e) => [
      e.id,
      e.role === 'formando' ? 'Formando' : e.role === 'formador' ? 'Formador' : 'Outras Atividades',
      `"${e.title.replace(/"/g, '""')}"`,
      e.date,
      e.startTime,
      e.endTime,
      e.hours,
      `"${(e.credits || '').replace(/"/g, '""')}"`,
      `"${e.location.replace(/"/g, '""')}"`,
      `"${e.specialty.replace(/"/g, '""')}"`,
      e.hasCertificate === 'yes' ? 'Sim' : e.hasCertificate === 'pending' ? 'Não se aplica' : 'Não',
      `"${(e.certificateRef || '').replace(/"/g, '""')}"`,
      `"${e.description.replace(/"/g, '""')}"`,
      `"${e.clinicalDiary.replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' // include BOM for excel unicode support
      + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    
    const roleSuffix = roleFilter !== 'all' ? `_${roleFilter}` : '';
    link.setAttribute('download', `relatorio_desempenho_enfermagem${roleSuffix}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const currentDate = new Date().toLocaleDateString('pt-PT');

  return (
    <div className="space-y-6">
      
      {/* Configuration Widget Panel */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 print:hidden">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          <Filter className="w-4 h-4 text-indigo-500" />
          Configurar Relatório de Desempenho
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Role filter */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700 block">Atividades a exportar:</label>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as 'all' | RoleType)}
              className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 bg-white"
            >
              <option value="all">Sessões de Formando, Formador & Outras</option>
              <option value="formando">Apenas horas como Formando</option>
              <option value="formador">Apenas horas como Formador</option>
              <option value="outras">Apenas Outras Atividades</option>
            </select>
          </div>

          {/* Include reflective diaries checkbox */}
          <div className="flex items-center space-x-2.5 pt-6 select-none cursor-pointer" onClick={() => setIncludeDiaries(!includeDiaries)}>
            <input
              type="checkbox"
              id="include-diaries-check"
              checked={includeDiaries}
              onChange={() => {}} // handled by div click
              className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4"
            />
            <label htmlFor="include-diaries-check" className="text-xs font-semibold text-slate-700">
              Incluir Diários Clínicos / Reflexões
            </label>
          </div>

          {/* Only include validated certificate courses */}
          <div className="flex items-center space-x-2.5 pt-6 select-none cursor-pointer" onClick={() => setOnlyCertified(!onlyCertified)}>
            <input
              type="checkbox"
              id="only-certified-check"
              checked={onlyCertified}
              onChange={() => {}} // handled by div click
              className="rounded text-indigo-600 focus:ring-indigo-500 h-4 w-4"
            />
            <label htmlFor="only-certified-check" className="text-xs font-semibold text-slate-700">
              Apenas registos com Declaração válida
            </label>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-slate-950 text-white hover:bg-slate-800 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Printer className="w-4 h-4" />
            Imprimir ou Guardar PDF
          </button>
          
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Download className="w-4 h-4" />
            Descarregar CSV (Excel)
          </button>
        </div>
      </div>

      {/* Official document rendering stage */}
      <div className="bg-white border md:border-slate-300 rounded-xl md:shadow-lg p-6 md:p-12 max-w-4xl mx-auto print:border-none print:shadow-none print:p-0">
        
        {/* Document Header Letterhead */}
        <div className="border-b-2 border-slate-900 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-xs uppercase font-mono tracking-widest text-slate-500 block">REPOSITÓRIO INDIVIDUAL</span>
            <h1 className="text-xl md:text-2xl font-serif font-bold text-slate-950 mt-1">
              Relatório de Desempenho e Reflexão Profissional
            </h1>
            <p className="text-xs text-slate-500 font-sans mt-0.5">Portefólio Científico-Pedagógico de Enfermagem</p>
          </div>

          {/* Professional seal container */}
          <div className="p-3 border border-slate-300 rounded-lg text-right hidden sm:block bg-slate-50">
            <p className="text-[10px] font-mono font-bold text-slate-700 uppercase">Validador de Portefólio</p>
            <p className="text-[9px] text-slate-400 mt-0.5">Sincronizado: {currentDate}</p>
          </div>
        </div>

        {/* Professional details of ownership */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 text-xs border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <span className="text-[9px] font-bold uppercase text-slate-400 block">Profissional Titular</span>
            <p className="font-semibold text-slate-950 text-sm">Enf. {nurseEmail.split('@')[0].toUpperCase()} ({nurseEmail})</p>
            <p className="text-slate-500">Categoria: Enfermeiro de Cuidados Gerais / Especialista</p>
          </div>
          <div className="space-y-1 sm:text-right">
            <span className="text-[9px] font-bold uppercase text-slate-400 block sm:hidden">Informação do Relatório</span>
            <span className="text-[9px] font-bold uppercase text-slate-400 hidden sm:block">Informações Auxiliares</span>
            <p className="text-slate-800">Período Avaliativo: Histórico Completo</p>
            <p className="text-slate-500">Total de Registos Selecionados: {reportEntries.length}</p>
          </div>
        </div>

        {/* Quantified hour metrics table */}
        <div className="mb-6">
          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Resumo Quantitativo de Horas</span>
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="border border-slate-200 rounded-lg py-3 bg-slate-50">
              <span className="text-[10px] text-slate-500 block font-semibold">Horas Totais</span>
              <strong className="text-sm sm:text-xl text-slate-950 font-sans">{totalHours} <span className="text-xs font-normal">h</span></strong>
            </div>
            <div className="border border-slate-200 rounded-lg py-3 bg-slate-50">
              <span className="text-[10px] text-slate-500 block font-semibold">Como Formando</span>
              <strong className="text-sm sm:text-xl text-sky-700 font-sans">{formandoHours} <span className="text-xs font-normal">h</span></strong>
            </div>
            <div className="border border-slate-200 rounded-lg py-3 bg-slate-50">
              <span className="text-[10px] text-slate-500 block font-semibold">Como Formador</span>
              <strong className="text-sm sm:text-xl text-emerald-700 font-sans">{formadorHours} <span className="text-xs font-normal">h</span></strong>
            </div>
            <div className="border border-slate-200 rounded-lg py-3 bg-slate-50">
              <span className="text-[10px] text-slate-500 block font-semibold">Outras Ativ.</span>
              <strong className="text-sm sm:text-xl text-violet-700 font-sans">{outrasHours} <span className="text-xs font-normal">h</span></strong>
            </div>
          </div>
        </div>

        {/* Table of items detailing activities */}
        <div className="space-y-4">
          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Itemização das Atividades Letivas</span>
          
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-900 bg-slate-100 text-left">
                  <th className="py-2 px-1">Data</th>
                  <th className="py-2 px-1">Tema/Título da Formação</th>
                  <th className="py-2 px-1">Enquadramento</th>
                  <th className="py-2 px-1">Local</th>
                  <th className="py-2 px-1 text-center">Duração</th>
                  <th className="py-2 px-1 text-center">Créditos</th>
                  <th className="py-2 px-1">Declaração Validadora</th>
                </tr>
              </thead>
              <tbody>
                {reportEntries.map((e) => (
                  <tr key={e.id} className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="py-2 px-1 whitespace-nowrap font-mono">{e.date}</td>
                    <td className="py-2 px-1 font-semibold text-slate-950">{e.title}</td>
                    <td className="py-2 px-1">
                      <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold whitespace-nowrap ${
                        e.role === 'formando' 
                          ? 'bg-sky-50 text-sky-800' 
                          : e.role === 'formador' 
                            ? 'bg-emerald-50 text-emerald-800' 
                            : 'bg-violet-50 text-violet-800'
                      }`}>
                        {e.role === 'formando' ? 'Formando' : e.role === 'formador' ? 'Formador' : 'Outras Ativ.'}
                      </span>
                    </td>
                    <td className="py-2 px-1 max-w-[150px] truncate" title={e.location}>{e.location}</td>
                    <td className="py-2 px-1 text-center font-bold">{e.hours}h</td>
                    <td className="py-2 px-1 text-center font-semibold text-indigo-700">{e.credits ? `★ ${e.credits}` : '—'}</td>
                    <td className="py-2 px-1">
                      {e.hasCertificate === 'yes' ? (
                        <span className="text-emerald-700 font-semibold flex items-center gap-0.5">
                          SIM {e.certificateRef ? `(${e.certificateRef})` : ''}
                        </span>
                      ) : e.hasCertificate === 'pending' ? (
                        <span className="text-slate-500 font-semibold">• Não se aplica</span>
                      ) : (
                        <span className="text-rose-600">• Não possui</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Reflective Diaries Segment */}
        {includeDiaries && (
          <div className="mt-8 space-y-4 page-break-before">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block border-b pb-2">
              Diários Clínicos & Reflexões Individuais das Atividades
            </span>

            <div className="space-y-6">
              {reportEntries.map((e) => (
                <div key={`reflection-${e.id}`} className="space-y-1.5 break-inside-avoid">
                  <div className="flex justify-between items-center text-[10px] bg-slate-100 p-2 rounded">
                    <span className="font-semibold text-slate-800">
                      {e.date} — {e.title}
                    </span>
                    <span className="uppercase text-slate-500 font-bold">
                      Função: {e.role === 'formando' ? 'Formando' : e.role === 'formador' ? 'Formador' : 'Outra Atividade'} ({e.hours}h)
                    </span>
                  </div>
                  {e.clinicalDiary ? (
                    <p className="text-sm font-serif text-slate-800 leading-relaxed italic border-l-2 border-slate-450 pl-4 whitespace-pre-line py-1">
                      "{e.clinicalDiary}"
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 italic pl-4 py-1">
                      Sem reflexão de diário clínico adicionada neste registo.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Decisive formal signatures panel (mandatory for Portuguese nurses portfolio verification) */}
        <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-2 gap-12 text-center font-sans text-xs break-inside-avoid">
          <div className="space-y-10">
            <p className="text-slate-600">Assinatura do Enfermeiro Titular</p>
            <div className="w-48 mx-auto border-b border-dashed border-slate-400 h-1" />
            <p className="text-[10px] text-slate-400 font-mono">CC / Registo da Ordem nº ________________</p>
          </div>
          <div className="space-y-10">
            <p className="text-slate-600 font-semibold">Validação pela Direção de Enfermagem</p>
            <div className="w-48 mx-auto border-b border-dashed border-slate-400 h-1" />
            <p className="text-[10px] text-slate-400">Assinatura do Enfermeiro Diretor / Tutor</p>
          </div>
        </div>

        {/* Disclaimer footer */}
        <div className="mt-16 text-center text-[10px] text-slate-400 border-t pt-4 hidden print:block">
          <p>Este repositório foi descarregado eletronicamente através da plataforma de Portefólio e Atividades de Enfermagem.</p>
          <p>© {new Date().getFullYear()} — Registos de Formação Profissional de Enfermagem</p>
        </div>

      </div>

    </div>
  );
};
