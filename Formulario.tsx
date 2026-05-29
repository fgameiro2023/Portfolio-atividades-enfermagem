import React, { useState, useEffect } from 'react';
import { FormacaoEntry, RoleType, CertificateStatus } from '../types';
import { NURSING_SPECIALTIES, PORTUGUESE_LOCATIONS } from '../data';
import { Calendar, Clock, MapPin, Award, BookOpen, FileText, Check, X, ShieldAlert, PlusCircle } from 'lucide-react';

const CREDIT_OPTIONS = [
  '0,2', '0,3', '0,35', '0,4', '0,45', '0,5', '0,6', '0,7', '0,8', '0,9',
  '1', '1,1', '1,2', '1,3', '1,4', '1,5', '1,6', '1,7', '1,8', '1,9', '2'
];

interface FormularioProps {
  onSave: (entry: Omit<FormacaoEntry, 'id' | 'createdAt'> & { id?: string }) => void;
  onCancel: () => void;
  entryToEdit?: FormacaoEntry | null;
}

export const Formulario: React.FC<FormularioProps> = ({
  onSave,
  onCancel,
  entryToEdit,
}) => {
  const [role, setRole] = useState<RoleType>('formando');
  const [title, setTitle] = useState('');
  const [specialty, setSpecialty] = useState(NURSING_SPECIALTIES[0]);
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [hours, setHours] = useState<number>(8);
  const [location, setLocation] = useState('');
  const [customLocation, setCustomLocation] = useState('');
  const [description, setDescription] = useState('');
  const [hasCertificate, setHasCertificate] = useState<CertificateStatus>('yes');
  const [certificateRef, setCertificateRef] = useState('');
  const [clinicalDiary, setClinicalDiary] = useState('');
  const [credits, setCredits] = useState('');

  // Track if custom location selection is active
  const [isCustomLocationActive, setIsCustomLocationActive] = useState(false);

  // Load entry values if in EDIT mode
  useEffect(() => {
    if (entryToEdit) {
      setRole(entryToEdit.role);
      setTitle(entryToEdit.title);
      setSpecialty(entryToEdit.specialty);
      setDate(entryToEdit.date);
      setStartTime(entryToEdit.startTime);
      setEndTime(entryToEdit.endTime);
      setHours(entryToEdit.hours);
      setCredits(entryToEdit.credits || '');
      
      const isPredefinedLocation = PORTUGUESE_LOCATIONS.includes(entryToEdit.location);
      const isCustomTrigger = entryToEdit.location === 'Outro' || entryToEdit.location === 'Outro Serviço / Unidade de Saúde';
      if (isPredefinedLocation && !isCustomTrigger) {
        setLocation(entryToEdit.location);
        setIsCustomLocationActive(false);
      } else {
        setLocation(entryToEdit.location === 'Outro Serviço / Unidade de Saúde' ? 'Outro Serviço / Unidade de Saúde' : 'Outro');
        setCustomLocation(entryToEdit.location);
        setIsCustomLocationActive(true);
      }
      
      setDescription(entryToEdit.description);
      setHasCertificate(entryToEdit.hasCertificate);
      setCertificateRef(entryToEdit.certificateRef || '');
      setClinicalDiary(entryToEdit.clinicalDiary);
    } else {
      // Set default values for a new entry
      const todayString = new Date().toISOString().split('T')[0];
      setDate(todayString);
      setCredits('');
    }
  }, [entryToEdit]);

  // Autocalculate hours when times change
  useEffect(() => {
    if (startTime && endTime) {
      const [startH, startM] = startTime.split(':').map(Number);
      const [endH, endM] = endTime.split(':').map(Number);
      
      if (!isNaN(startH) && !isNaN(startM) && !isNaN(endH) && !isNaN(endM)) {
        let diffMs = (endH * 60 + endM) - (startH * 60 + startM);
        if (diffMs < 0) {
          // Cross-day time block, e.g. shifts starting at night 22:00 to 06:00
          diffMs += 24 * 60; 
        }
        const calculatedHours = Number((diffMs / 60).toFixed(1));
        setHours(calculatedHours);
      }
    }
  }, [startTime, endTime]);

  const handleLocationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setLocation(value);
    if (value === 'Outro Serviço / Unidade de Saúde' || value === 'Outro') {
      setIsCustomLocationActive(true);
    } else {
      setIsCustomLocationActive(false);
      setCustomLocation('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Core validation
    if (!title.trim()) return alert('Por favor, indique o título da formação.');
    if (!date) return alert('Por favor, selecione uma data.');
    if (hours <= 0) return alert('A duração acumulada da formação deve ser superior a 0 horas.');
    
    const finalLocation = isCustomLocationActive ? customLocation.trim() : location;
    if (!finalLocation || finalLocation === 'Outro Serviço / Unidade de Saúde' || finalLocation === 'Outro') {
      return alert('Por favor, especifique o local da formação/atividade.');
    }

    onSave({
      id: entryToEdit?.id,
      role,
      title: title.trim(),
      specialty,
      date,
      startTime,
      endTime,
      hours,
      location: finalLocation,
      description: description.trim(),
      hasCertificate,
      certificateRef: hasCertificate === 'yes' ? certificateRef.trim() : '',
      clinicalDiary: clinicalDiary.trim(),
      credits: credits || undefined,
    });
  };

  // Define active styling colors based on current toggled role
  const isFormando = role === 'formando';
  const isFormador = role === 'formador';
  const isOutras = role === 'outras';

  let roleColorTheme = 'sky';
  let accentBorderColor = 'border-sky-600';
  let accentBgColor = 'bg-sky-600 hover:bg-sky-700';
  let lightAccentBg = 'bg-sky-50 text-sky-700';

  if (isFormador) {
    roleColorTheme = 'emerald';
    accentBorderColor = 'border-emerald-500';
    accentBgColor = 'bg-emerald-600 hover:bg-emerald-700';
    lightAccentBg = 'bg-emerald-50 text-emerald-700';
  } else if (isOutras) {
    roleColorTheme = 'violet';
    accentBorderColor = 'border-violet-500';
    accentBgColor = 'bg-violet-600 hover:bg-violet-700';
    lightAccentBg = 'bg-violet-50 text-violet-700';
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className={`p-6 text-white bg-gradient-to-r relative ${
        isFormando 
          ? 'from-sky-900 via-sky-800 to-slate-900' 
          : isFormador
            ? 'from-emerald-950 via-emerald-800 to-slate-900' 
            : 'from-violet-950 via-violet-800 to-slate-900'
      }`}>
        <h2 className="text-xl md:text-2xl font-bold tracking-tight font-sans">
          {entryToEdit ? 'Editar Registo de Formação' : 'Registar Nova Atividade de Formação'}
        </h2>
        <p className="text-slate-200 text-xs mt-1.5 font-sans">
          Adicione ou modifique o registo profissional detalhado especificando o seu enquadramento clínico.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
        
        {/* Toggle Role Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
            Vertente da Atividade / Enquadramento
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 p-1.5 bg-slate-100 rounded-xl gap-2 border border-slate-200 max-w-xl">
            <button
              type="button"
              onClick={() => setRole('formando')}
              className={`py-2.5 px-4 rounded-lg font-semibold text-xs transition-all flex items-center justify-center gap-2 ${
                isFormando 
                  ? 'bg-sky-600 text-white shadow-md' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Sinto-me Formando
            </button>
            <button
              type="button"
              onClick={() => setRole('formador')}
              className={`py-2.5 px-4 rounded-lg font-semibold text-xs transition-all flex items-center justify-center gap-2 ${
                isFormador 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <FileText className="w-4 h-4" />
              Sinto-me Formador
            </button>
            <button
              type="button"
              onClick={() => setRole('outras')}
              className={`py-2.5 px-4 rounded-lg font-semibold text-xs transition-all flex items-center justify-center gap-2 ${
                isOutras 
                  ? 'bg-violet-600 text-white shadow-md' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              Outras Atividades
            </button>
          </div>
        </div>

        {/* Section 1: Core Training Info */}
        <div className="border-t border-slate-100 pt-5 space-y-4">
          <h3 className={`text-md font-bold tracking-tight font-sans border-b pb-2 ${
            isFormando 
              ? 'text-sky-900 border-sky-100' 
              : isFormador 
                ? 'text-emerald-900 border-emerald-100' 
                : 'text-violet-900 border-violet-100'
          }`}>
            Informações Gerais da Formação
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Title / Topic */}
            <div className="space-y-1">
              <label htmlFor="form-title" className="text-xs font-semibold text-slate-700 block">
                Tema / Título da Formação *
              </label>
              <input
                id="form-title"
                type="text"
                placeholder="Ex. Suporte Avançado de Vida Pediátrico..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
                required
              />
            </div>

            {/* Specialty Group */}
            <div className="space-y-1">
              <label htmlFor="form-specialty" className="text-xs font-semibold text-slate-700 block text-sans">
                Tipo de atividade
              </label>
              <select
                id="form-specialty"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
              >
                {NURSING_SPECIALTIES.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Date */}
            <div className="space-y-1">
              <label htmlFor="form-date" className="text-xs font-semibold text-slate-700 block flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Data de Realização *
              </label>
              <input
                id="form-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
                required
              />
            </div>

            {/* Start Time */}
            <div className="space-y-1">
              <label htmlFor="form-start-time" className="text-xs font-semibold text-slate-700 block flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                Hora de Início
              </label>
              <input
                id="form-start-time"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
              />
            </div>

            {/* End Time */}
            <div className="space-y-1">
              <label htmlFor="form-end-time" className="text-xs font-semibold text-slate-700 block flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                Hora de Término
              </label>
              <input
                id="form-end-time"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Location (Select) */}
            <div className="md:col-span-2 space-y-1">
              <label htmlFor="form-location" className="text-xs font-semibold text-slate-700 block flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                Local da Formação/Atividade *
              </label>
              <select
                id="form-location"
                value={location}
                onChange={handleLocationChange}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
              >
                <option value="" disabled>Seleccione um local ou "Outro"</option>
                {PORTUGUESE_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Calculated Hours */}
            <div className="md:col-span-1 space-y-1">
              <label htmlFor="form-hours" className="text-xs font-semibold text-slate-700 block">
                Total de Horas Calculadas
              </label>
              <div className="relative">
                <input
                  id="form-hours"
                  type="number"
                  step="0.5"
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full text-sm border border-slate-300 rounded-lg pl-3 pr-16 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent font-semibold"
                />
                <span className="absolute right-3 top-2 text-xs font-medium text-slate-400 pointer-events-none">
                  horas
                </span>
              </div>
            </div>

            {/* Credits of Professional Development */}
            <div className="md:col-span-1 space-y-1">
              <label htmlFor="form-credits" className="text-xs font-semibold text-slate-700 block whitespace-nowrap overflow-hidden text-ellipsis" title="Créditos de Desenvolvimento Profissional">
                Créditos do Des. Profissional
              </label>
              <select
                id="form-credits"
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
              >
                <option value="">Nenhum / Não aplicável</option>
                {CREDIT_OPTIONS.map((val) => (
                  <option key={val} value={val}>
                    {val}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Custom Location Input (if selected) */}
          {isCustomLocationActive && (
            <div className="space-y-1">
              <label htmlFor="form-custom-location" className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">
                Indique o Local Personalizado *
              </label>
              <input
                id="form-custom-location"
                type="text"
                placeholder="Ex. Unidade de Cuidados Continuados de Sintra..."
                value={customLocation}
                onChange={(e) => setCustomLocation(e.target.value)}
                className="w-full text-sm border border-amber-300 bg-amber-50/10 focus:bg-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                required
              />
            </div>
          )}

          {/* Core description/objectives */}
          <div className="space-y-1">
            <label htmlFor="form-description" className="text-xs font-semibold text-slate-700 block">
              Sumário / Conteúdo Programático / Objetivos Gerais
            </label>
            <textarea
              id="form-description"
              rows={3}
              placeholder="Descreva sumariamente do que tratou a formação, abordagens chave e áreas abrangidas..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full text-sm border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
            />
          </div>
        </div>

        {/* Section 2: Certificate/Declaration Document Tracking */}
        <div className="border-t border-slate-100 pt-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
            <Award className="w-4 h-4 text-emerald-600" />
            Estado de Validação Documental / Declaração
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Has Certificate Ratio */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-700 block">
                Já possui declaração ou certificado em formato físico/digital? *
              </span>
              <div className="flex flex-col sm:flex-row gap-2.5">
                {[
                  { value: 'yes', label: 'Sim, na minha posse', desc: 'Validado' },
                  { value: 'pending', label: 'Não se aplica', desc: 'Isento' },
                  { value: 'no', label: 'Não possuo declaração', desc: 'Sem registo' }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setHasCertificate(item.value as CertificateStatus)}
                    className={`flex-1 p-2.5 rounded-lg border text-left flex flex-col justify-between transition-all ${
                      hasCertificate === item.value
                        ? 'border-indigo-600 bg-indigo-50/40 text-indigo-900 ring-2 ring-indigo-500/10'
                        : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className="text-xs font-bold leading-none">{item.label}</span>
                    <span className="text-[10px] text-slate-400 mt-1">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Certificate Ref Input (only if holds certificate) */}
            {hasCertificate === 'yes' ? (
              <div className="space-y-1">
                <label htmlFor="form-cert-ref" className="text-xs font-semibold text-slate-700 block">
                  Identificação do Documento (Nº Registo, Referência ou Pasta Física)
                </label>
                <input
                  id="form-cert-ref"
                  type="text"
                  placeholder="Ex. Pasta Azul / Registo nº CERT-4932"
                  value={certificateRef}
                  onChange={(e) => setCertificateRef(e.target.value)}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
                />
                <span className="text-[10px] text-slate-400 block mt-1">
                  Facilite o rastreio durante auditorias hospitalares ou validação pela Ordem dos Enfermeiros.
                </span>
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 text-slate-500 text-xs flex gap-2">
                <ShieldAlert className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
                <p>
                  {hasCertificate === 'pending' 
                    ? 'Esta atividade ou formação não requer a apresentação formal de uma declaração de validação documental.'
                    : 'A declaração do curso é necessária para somar créditos de desenvolvimento profissional contínuo. Pode atualizar este estado mais tarde.'
                  }
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Section 3: CLINICAL DIARY - REFLECTIVE JOURNAL */}
        <div className="border-t border-slate-100 pt-5 space-y-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5">
            <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-1.5">
              <BookOpen className={`w-4 h-4 ${isFormando ? 'text-sky-500' : isFormador ? 'text-emerald-500' : 'text-violet-500'}`} />
              Diário Clínico (Reflexão Pedagógica Estruturada)
            </h3>
            <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase">
              Modelo de Reflexão Teórico-Prática
            </span>
          </div>

          {/* Guiding Helper questions helper box */}
          <div className={`p-4 rounded-xl border ${
            isFormando 
              ? 'bg-sky-50/50 border-sky-100' 
              : isFormador 
                ? 'bg-emerald-50/50 border-emerald-100' 
                : 'bg-violet-50/50 border-violet-100'
          }`}>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
              Guião de Reflexão para Enfermeiros ({isFormando ? 'Formando' : isFormador ? 'Formador' : 'Outras Atividades'})
            </span>
            <ul className="text-slate-600 space-y-1 list-disc pl-4 text-xs">
              {isFormando ? (
                <>
                  <li><strong>Impacto Clínico:</strong> Como afeta esta formação os cuidados diretos aos meus doentes?</li>
                  <li><strong>Dilema Teórico-Prático:</strong> Enfrentei inconsistências entre a teoria nova e o protocolo do meu hospital?</li>
                  <li><strong>Planear Mudança:</strong> Qual é o primeiro procedimento ou atitude que vou otimizar no próximo turno?</li>
                </>
              ) : isFormador ? (
                <>
                  <li><strong>Desafio Pedagógico:</strong> Quais foram as maiores dificuldades demostradas pelos formandos nas técnicas práticas?</li>
                  <li><strong>Estratégia de Sucesso:</strong> Qual método de ensino (simulação, discussão de caso) gerou maior interesse clínico?</li>
                  <li><strong>Auto-avaliação Docente:</strong> Como avalio a minha paciência, clareza explicativa e liderança ética?</li>
                </>
              ) : (
                <>
                  <li><strong>Valor Prático/Científico:</strong> Que relevância tem este trabalho na melhoria contínua e inovação dos cuidados no serviço?</li>
                  <li><strong>Intervenção e Partilha:</strong> Como foi articulada a colaboração da equipa ou divulgação dos resultados clínicos?</li>
                  <li><strong>Impacto Futuro:</strong> Que novos desenvolvimentos ou linhas de ação são impulsionados por esta iniciativa?</li>
                </>
              )}
            </ul>
          </div>

          <textarea
            id="clinical-diary"
            rows={5}
            placeholder={
              isFormando 
                ? "Durante o turno seguinte e as aulas práticas... Expresse reflexivamente a sua experiência de aquisição de competências e o seu impacto direto nos cuidados prestados..."
                : isFormador
                  ? "A nível pedagógico da sessão... Registe as fragilidades demonstradas pelos instruendos, a facilidade de transmissão de conteúdos práticos e como planeia melhorar as demonstrações..."
                  : "Descreva de forma reflexiva as atividades realizadas neste enquadramento científico-pedagógico ou de comissão..."
            }
            value={clinicalDiary}
            onChange={(e) => setClinicalDiary(e.target.value)}
            className="w-full text-sm border border-slate-300 rounded-lg p-3.5 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent mt-2 font-serif placeholder:font-sans placeholder:italic"
          />
        </div>

        {/* Buttons (Save / Cancel) */}
        <div className="border-t border-slate-100 pt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5"
          >
            <X className="w-4 h-4" />
            Cancelar
          </button>
          
          <button
            type="submit"
            className={`px-6 py-2 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 shadow-md ${accentBgColor}`}
          >
            <Check className="w-4 h-4" />
            {entryToEdit ? 'Guardar Alterações' : 'Submeter e Guardar no Portefólio'}
          </button>
        </div>

      </form>
    </div>
  );
};
