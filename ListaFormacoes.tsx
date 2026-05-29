import React, { useState } from 'react';
import { FormacaoEntry, RoleType, CertificateStatus } from '../types';
import { NURSING_SPECIALTIES } from '../data';
import { 
  Search, BookOpen, Users, Award, MapPin, Calendar, Clock, 
  Trash2, Edit, ChevronDown, ChevronUp, FileText, CheckCircle, AlertCircle, RefreshCcw, PlusCircle
} from 'lucide-react';

interface ListaFormacoesProps {
  entries: FormacaoEntry[];
  onEdit: (entry: FormacaoEntry) => void;
  onDelete: (id: string) => void;
  onToggleCertificate: (id: string, newStatus: CertificateStatus) => void;
}

export const ListaFormacoes: React.FC<ListaFormacoesProps> = ({
  entries,
  onEdit,
  onDelete,
  onToggleCertificate,
}) => {
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<'all' | RoleType>('all');
  const [filterCert, setFilterCert] = useState<'all' | CertificateStatus>('all');
  const [filterSpecialty, setFilterSpecialty] = useState('all');

  // Delete confirmation modal state
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Expanded diaries tracker
  const [expandedDiaries, setExpandedDiaries] = useState<{ [id: string]: boolean }>({});

  const toggleDiary = (id: string) => {
    setExpandedDiaries((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setFilterRole('all');
    setFilterCert('all');
    setFilterSpecialty('all');
  };

  // Filter application
  const filteredEntries = entries.filter((e) => {
    const matchesSearch = 
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.clinicalDiary.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = filterRole === 'all' || e.role === filterRole;
    const matchesCert = filterCert === 'all' || e.hasCertificate === filterCert;
    const matchesSpecialty = filterSpecialty === 'all' || e.specialty === filterSpecialty;

    return matchesSearch && matchesRole && matchesCert && matchesSpecialty;
  });

  // Highlight roles
  const getRoleBadge = (role: RoleType) => {
    if (role === 'formando') {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 bg-sky-50 border border-sky-200 text-sky-700 rounded-full select-none">
          <BookOpen className="w-3 h-3" /> Formando
        </span>
      );
    } else if (role === 'formador') {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full select-none">
          <Users className="w-3 h-3" /> Formador
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 bg-violet-50 border border-violet-200 text-violet-700 rounded-full select-none">
        <PlusCircle className="w-3 h-3" /> Outras Atividades
      </span>
    );
  };

  const getCertButton = (entry: FormacaoEntry) => {
    const current = entry.hasCertificate;
    
    // Cycle certificate toggle
    const handleCycle = () => {
      let next: CertificateStatus = 'pending';
      if (current === 'yes') next = 'pending';
      else if (current === 'pending') next = 'no';
      else next = 'yes';
      onToggleCertificate(entry.id, next);
    };

    if (current === 'yes') {
      return (
        <button 
          onClick={handleCycle}
          title="Clique para alternar estado de validação"
          className="flex items-center gap-1 text-[10px] font-bold px-3 py-1 bg-emerald-50 border border-emerald-300 text-emerald-700 hover:bg-emerald-100 rounded-lg cursor-pointer transition-colors"
        >
          <CheckCircle className="w-3.5 h-3.5" />
          Possui Declaração (✓)
        </button>
      );
    } else if (current === 'pending') {
      return (
        <button 
          onClick={handleCycle}
          title="Clique para alternar estado de validação"
          className="flex items-center gap-1 text-[10px] font-bold px-3 py-1 bg-slate-50 border border-slate-300 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
        >
          <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
          Não se aplica (—)
        </button>
      );
    } else {
      return (
        <button 
          onClick={handleCycle}
          title="Clique para alternar estado de validação"
          className="flex items-center gap-1 text-[10px] font-bold px-3 py-1 bg-rose-50 border border-rose-300 text-rose-700 hover:bg-rose-100 rounded-lg cursor-pointer transition-colors"
        >
          <AlertCircle className="w-3.5 h-3.5" />
          Não possui (✗)
        </button>
      );
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Search & Filter controls panel */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
        <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
          Pesquisa & Filtros Dinâmicos
        </span>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Main search input */}
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Pesquisar por tema, local, descrição ou conteúdo de diário..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
            />
          </div>

          {/* Role Filter */}
          <div>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value as 'all' | RoleType)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
            >
              <option value="all">Função: Todos os papéis</option>
              <option value="formando">Como Formando</option>
              <option value="formador">Como Formador</option>
              <option value="outras">Outras Atividades</option>
            </select>
          </div>

          {/* Certificate Filter */}
          <div>
            <select
              value={filterCert}
              onChange={(e) => setFilterCert(e.target.value as 'all' | CertificateStatus)}
              className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
            >
              <option value="all">Documento: Todas as situações</option>
              <option value="yes">Possui Declaração</option>
              <option value="pending">Não se Aplica</option>
              <option value="no">Não Possui Declaração</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-t border-slate-100 pt-3">
          {/* Specialty Filter */}
          <div className="w-full sm:max-w-xs">
            <select
              value={filterSpecialty}
              onChange={(e) => setFilterSpecialty(e.target.value)}
              className="w-full text-xs border border-slate-300 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              <option value="all">Tipo de atividade: Todas</option>
              {NURSING_SPECIALTIES.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>

          {/* Active query indicators & Reset */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <p className="text-xs text-slate-500">
              A mostrar <strong className="text-slate-800">{filteredEntries.length}</strong> de <strong className="text-slate-800">{entries.length}</strong> registos
            </p>
            {(searchTerm || filterRole !== 'all' || filterCert !== 'all' || filterSpecialty !== 'all') && (
              <button
                onClick={handleResetFilters}
                className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 uppercase"
              >
                <RefreshCcw className="w-3 h-3" /> Limpar filtros
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main List output */}
      {filteredEntries.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 py-16 text-center shadow-sm">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h4 className="text-sm font-bold text-slate-800">Nenhum registo encontrado</h4>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            Não foram detetadas sessões de formação que correspondam ao critério estabelecido na pesquisa. Tente redefinir os filtros.
          </p>
          <button
            onClick={handleResetFilters}
            className="mt-4 px-4 py-2 border border-slate-200 text-xs font-bold rounded-lg text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Mostrar Todos os Registos
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEntries.map((e) => {
            const isExpanded = !!expandedDiaries[e.id];

            return (
              <div
                key={e.id}
                className={`bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow relative ${
                  e.role === 'formando' 
                    ? 'border-l-4 border-l-sky-500' 
                    : e.role === 'formador' 
                      ? 'border-l-4 border-l-emerald-500' 
                      : 'border-l-4 border-l-violet-500'
                }`}
              >
                {/* Visual Accent Top Line for mobile viewports */}
                <div className="p-5 md:p-6 space-y-4">
                  
                  {/* Title & Top Metadata Grid */}
                  <div className="flex flex-col md:flex-row justify-between items-start gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {getRoleBadge(e.role)}
                        <span className="text-[10px] font-semibold bg-slate-100 border border-slate-200 text-slate-600 px-2 py-0.5 rounded">
                          {e.specialty}
                        </span>
                        {e.credits && (
                          <span className="text-[10px] font-bold bg-indigo-50 border border-indigo-200 text-indigo-700 px-2 py-0.5 rounded flex items-center gap-0.5" title="Créditos de Desenvolvimento Profissional">
                            ★ {e.credits} CDP
                          </span>
                        )}
                      </div>
                      <h3 className="text-sm md:text-md font-bold text-slate-950 tracking-tight mt-1">
                        {e.title}
                      </h3>
                    </div>

                    {/* Quick action controls (Edit / Delete) */}
                    <div className="flex items-center gap-1.5 self-end md:self-start">
                      <button
                        onClick={() => onEdit(e)}
                        title="Editar registo"
                        className="p-1.5 text-slate-500 hover:text-indigo-600 hover:bg-slate-100 rounded-lg transition-all"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setConfirmDeleteId(e.id)}
                        title="Apagar registo"
                        className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-slate-100 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Operational specs layout: Location, Duration, Dates */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-50/70 border border-slate-100 rounded-xl p-3">
                    <div className="flex items-center gap-2 text-slate-600 min-w-0">
                      <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="truncate" title={e.location}>{e.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>{e.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>{e.startTime} - {e.endTime} ({e.hours}h efetuadas)</span>
                    </div>
                  </div>

                  {/* Summary of program content */}
                  {e.description && (
                    <div className="space-y-1 text-xs">
                      <span className="font-bold text-slate-400 block uppercase tracking-wider text-[9px]">Sumário Programático</span>
                      <p className="text-slate-600 leading-relaxed font-sans mt-0.5">{e.description}</p>
                    </div>
                  )}

                  {/* Certificate Status bar */}
                  <div className="flex flex-wrap justify-between items-center gap-2 pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500">
                      <span>Validação:</span>
                      {getCertButton(e)}
                      {e.hasCertificate === 'yes' && e.certificateRef && (
                        <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                          ID: {e.certificateRef}
                        </span>
                      )}
                    </div>

                    {/* Button trigger toggler for Clinical reflective diary */}
                    <button
                      onClick={() => toggleDiary(e.id)}
                      className={`text-xs font-semibold flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors select-none ${
                        isExpanded 
                          ? 'bg-slate-100 text-slate-900 border border-slate-300' 
                          : e.role === 'formando'
                            ? 'text-sky-600 hover:bg-sky-50'
                            : e.role === 'formador'
                              ? 'text-emerald-600 hover:bg-emerald-50'
                              : 'text-violet-600 hover:bg-violet-50'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {isExpanded ? 'Ocultar Diário Clínico' : 'Expandir Diário Clínico'}
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Clinical Reflection Diary Drawer (Collapsible) */}
                  {isExpanded && (
                    <div className={`mt-3 border-t border-dashed border-slate-200 pt-4 px-4 pb-5 rounded-lg space-y-2.5 ${
                      e.role === 'formando' 
                        ? 'bg-sky-50/20' 
                        : e.role === 'formador' 
                          ? 'bg-emerald-50/20' 
                          : 'bg-violet-50/10'
                    }`}>
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">
                          Reflexão Clínica Acumulada da Experiência
                        </span>
                        <span className={`text-[9px] border px-2 py-0.5 rounded font-mono select-none ${
                          e.role === 'formando' 
                            ? 'text-sky-600 bg-sky-50 border-sky-100' 
                            : e.role === 'formador' 
                              ? 'text-emerald-600 bg-emerald-50 border-emerald-100' 
                              : 'text-violet-600 bg-violet-50 border-violet-100'
                        }`}>
                          {e.role === 'formando' ? 'Sessão como Formando' : e.role === 'formador' ? 'Sessão como Formador' : 'Outra Atividade'}
                        </span>
                      </div>
                      
                      {e.clinicalDiary ? (
                        <p className={`text-sm text-slate-800 font-serif leading-relaxed italic border-l-2 pl-3.5 whitespace-pre-line ${
                          e.role === 'formando' 
                            ? 'border-sky-300' 
                            : e.role === 'formador'
                              ? 'border-emerald-300'
                              : 'border-violet-300'
                        }`}>
                          "{e.clinicalDiary}"
                        </p>
                      ) : (
                        <div className="flex justify-center items-center py-4 text-xs text-slate-400 italic">
                          <span>Nenhuma reflexão de diário clínico adicionada. Clique em Editar para enriquecer o seu percurso.</span>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Custom Confirmation Modal */}
      {confirmDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 p-6 shadow-2xl animate-fade-in relative">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl shrink-0">
                <Trash2 className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-md font-bold text-slate-950 tracking-tight">
                  Anular Registo de Atividade
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Tem a certeza de que deseja apagar permanentemente este registo de formação do seu portefólio? Esta ação não pode ser desfeita.
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-end gap-2 mt-6">
              <button
                onClick={() => setConfirmDeleteId(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-50 border border-slate-200 rounded-xl transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  onDelete(confirmDeleteId);
                  setConfirmDeleteId(null);
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-md shadow-rose-600/15 rounded-xl transition-all font-sans"
              >
                Confirmar Anulação
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
