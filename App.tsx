import { useState, useEffect } from 'react';
import { FormacaoEntry, MetricSummary, CertificateStatus } from './types';
import { INITIAL_FORMACAO_ENTRIES } from './data';
import { Dashboard } from './components/Dashboard';
import { Formulario } from './components/Formulario';
import { ListaFormacoes } from './components/ListaFormacoes';
import { RelatorioImpressao } from './components/RelatorioImpressao';
import { 
  Stethoscope, LayoutDashboard, ClipboardList, PlusCircle, FileText, User, LogOut, CheckSquare
} from 'lucide-react';

export default function App() {
  const userEmail = "fgameiro@gmail.com"; // Personalize with the user context email

  // Core state of formations entries
  const [entries, setEntries] = useState<FormacaoEntry[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'lista' | 'formulario' | 'relatorio'>('dashboard');
  const [entryToEdit, setEntryToEdit] = useState<FormacaoEntry | null>(null);

  // Initialize data on load
  useEffect(() => {
    const cached = localStorage.getItem('repenf_entries');
    if (cached) {
      try {
        setEntries(JSON.parse(cached));
      } catch (e) {
        console.error('Error parsing localStorage, recoverying default entries.', e);
        setEntries(INITIAL_FORMACAO_ENTRIES);
        localStorage.setItem('repenf_entries', JSON.stringify(INITIAL_FORMACAO_ENTRIES));
      }
    } else {
      setEntries(INITIAL_FORMACAO_ENTRIES);
      localStorage.setItem('repenf_entries', JSON.stringify(INITIAL_FORMACAO_ENTRIES));
    }
  }, []);

  // Update cached state
  const saveToLocalStorage = (newEntries: FormacaoEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem('repenf_entries', JSON.stringify(newEntries));
  };

  // Handler: Save / Insert / Update Entry
  const handleSaveEntry = (entryData: Omit<FormacaoEntry, 'id' | 'createdAt'> & { id?: string }) => {
    if (entryData.id) {
      // Update Mode
      const updated = entries.map((old) => {
        if (old.id === entryData.id) {
          return {
            ...old,
            ...entryData,
          } as FormacaoEntry;
        }
        return old;
      });
      saveToLocalStorage(updated);
      setEntryToEdit(null);
    } else {
      // Create Mode
      const newEntry: FormacaoEntry = {
        ...entryData,
        id: 'f-' + Math.floor(Math.random() * 1000000),
        createdAt: new Date().toISOString()
      } as FormacaoEntry;
      saveToLocalStorage([newEntry, ...entries]);
    }
    // Return to main listings tab
    setActiveTab('lista');
  };

  // Handler: Delete Entry
  const handleDeleteEntry = (id: string) => {
    const updated = entries.filter((e) => e.id !== id);
    saveToLocalStorage(updated);
  };

  // Handler: Toggle certificate status on-the-fly
  const handleToggleCertificate = (id: string, newStatus: CertificateStatus) => {
    const updated = entries.map((e) => {
      if (e.id === id) {
        return {
          ...e,
          hasCertificate: newStatus
        };
      }
      return e;
    });
    saveToLocalStorage(updated);
  };

  // Handler: Edit navigation trigger
  const handleTriggerEdit = (entry: FormacaoEntry) => {
    setEntryToEdit(entry);
    setActiveTab('formulario');
  };

  // Calculate high level metrics
  const calculateMetrics = (): MetricSummary => {
    const totalEntries = entries.length;
    const totalHours = entries.reduce((sum, e) => sum + e.hours, 0);
    const formandoHours = entries.filter((e) => e.role === 'formando').reduce((sum, e) => sum + e.hours, 0);
    const formadorHours = entries.filter((e) => e.role === 'formador').reduce((sum, e) => sum + e.hours, 0);
    const outrasHours = entries.filter((e) => e.role === 'outras').reduce((sum, e) => sum + e.hours, 0);
    const certifiedCount = entries.filter((e) => e.hasCertificate === 'yes').length;
    const pendingCount = entries.filter((e) => e.hasCertificate === 'no').length;

    return {
      totalHours,
      formandoHours,
      formadorHours,
      outrasHours,
      certifiedCount,
      pendingCount,
      totalEntries,
    };
  };

  const metrics = calculateMetrics();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900 font-sans print:bg-white antialiased">
      
      {/* Top Professional Header Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* Logo Brand area */}
          <div className="flex items-center space-x-3 select-none">
            <div className="p-2.5 bg-sky-600 text-white rounded-xl shadow-md shadow-sky-200/60">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none flex items-center gap-1.5">
                Portefólio e Atividades de Enfermagem
              </h1>
              <p className="text-[10px] text-slate-400 mt-1 font-semibold block uppercase tracking-widest leading-none">
                Gestão Curricular & Pedagógica
              </p>
            </div>
          </div>

          {/* Connected User Profile Indicator */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block font-semibold leading-none uppercase">Enfermeiro Logado</span>
              <span className="text-xs font-bold text-slate-800 font-mono mt-0.5 block">{userEmail}</span>
            </div>
            <div className="w-9 h-9 bg-slate-100 rounded-full border border-slate-200 flex items-center justify-center font-bold text-sky-600 select-none">
              {userEmail.charAt(0).toUpperCase()}
            </div>
          </div>

        </div>
      </header>

      {/* Primary Navigation Tabs and Layout Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row gap-6">
        
        {/* Navigation Rail Panel */}
        <nav className="w-full md:w-64 shrink-0 flex flex-col space-y-1.5 bg-slate-900 p-5 rounded-2xl text-slate-300 shadow-lg print:hidden">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2 block">
            Navegação Principal
          </span>

          {/* Tab: Dashboard */}
          <button
            onClick={() => {
              setActiveTab('dashboard');
              setEntryToEdit(null);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
              activeTab === 'dashboard'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Painel de Estatística
          </button>

          {/* Tab: Register collection (List) */}
          <button
            onClick={() => {
              setActiveTab('lista');
              setEntryToEdit(null);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
              activeTab === 'lista'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Registos & Diários Clínicos
            <span className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-200 font-bold">
              {entries.length}
            </span>
          </button>

          {/* Tab: Register form (Add / Edit) */}
          <button
            onClick={() => {
              setActiveTab('formulario');
              setEntryToEdit(null);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
              activeTab === 'formulario'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            {entryToEdit ? 'Editar Registo' : 'Adicionar Novo Registo'}
          </button>

          {/* Tab: Performance Reports */}
          <button
            onClick={() => {
              setActiveTab('relatorio');
              setEntryToEdit(null);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-3 ${
              activeTab === 'relatorio'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <FileText className="w-4 h-4" />
            Relatórios de Desempenho
          </button>

          {/* Helpful system tips footer inside left rail */}
          <div className="p-4 bg-slate-800/50 border border-slate-800 rounded-xl mt-6 space-y-2 text-[11px] text-slate-400 font-sans">
            <h4 className="font-bold text-slate-200 uppercase tracking-wide text-[9px]">Dica do Portefólio</h4>
            <p className="leading-relaxed text-slate-400">
              Pode alternar o estado de entrega do certificado clicando diretamente nos botões coloridos de cada cartão!
            </p>
          </div>
        </nav>

        {/* Dynamic Display Stage */}
        <main className="flex-1 min-w-0">
          
          {/* Dashboard Tab display */}
          {activeTab === 'dashboard' && (
            <div className="animate-fade-in">
              <Dashboard 
                entries={entries}
                metrics={metrics}
                onNavigateToFormacoes={() => setActiveTab('lista')}
                onNavigateToCertificates={() => setActiveTab('lista')}
              />
            </div>
          )}

          {/* List/Search Tab display */}
          {activeTab === 'lista' && (
            <div className="animate-fade-in">
              <ListaFormacoes 
                entries={entries}
                onEdit={handleTriggerEdit}
                onDelete={handleDeleteEntry}
                onToggleCertificate={handleToggleCertificate}
              />
            </div>
          )}

          {/* Add/Edit Form display */}
          {activeTab === 'formulario' && (
            <div className="animate-fade-in">
              <Formulario 
                onSave={handleSaveEntry}
                onCancel={() => {
                  setEntryToEdit(null);
                  setActiveTab('lista');
                }}
                entryToEdit={entryToEdit}
              />
            </div>
          )}

          {/* Printed Report tab display */}
          {activeTab === 'relatorio' && (
            <div className="animate-fade-in">
              <RelatorioImpressao 
                entries={entries}
                nurseEmail={userEmail}
              />
            </div>
          )}

        </main>
      </div>

      {/* Global Simple Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-400 mt-auto print:hidden">
        <p className="font-sans">
          Portefólio Científico-Pedagógico de Enfermagem • {new Date().getFullYear()}
        </p>
        <p className="text-[10px] text-slate-300 mt-1">
          Desenvolvido com foco na organização ética e reflexiva dos cuidados de saúde.
        </p>
      </footer>

    </div>
  );
}
