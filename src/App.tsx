import { Routes, Route, Navigate, NavLink, Outlet } from 'react-router-dom';
import Login from './screens/Login.js';
import Account from './screens/Account.js';
import CRMDashboard from './screens/crm/CRMDashboard.js';
import ContactList from './screens/crm/ContactList.js';
import ContactDetail from './screens/crm/ContactDetail.js';
import ContactForm from './screens/crm/ContactForm.js';
import ContactEdit from './screens/crm/ContactEdit.js';
import PipelineView from './screens/crm/PipelineView.js';
import ActionsView from './screens/crm/ActionsView.js';
import ImportView from './screens/crm/ImportView.js';

function RequireAuth({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token');
  if (!token) {
    const currentPath = window.location.pathname + window.location.search;
    if (currentPath !== '/' && currentPath !== '/login') {
      sessionStorage.setItem('returnTo', currentPath);
    }
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function Layout() {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[10px] font-medium uppercase tracking-widest transition-colors ${
      isActive
        ? 'bg-[rgba(94,162,182,0.15)] text-white'
        : 'text-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.05)] hover:text-[rgba(255,255,255,0.87)]'
    }`;

  return (
    <div className="flex h-screen bg-[#111117]">
      <aside className="w-[172px] bg-[#15151d] text-white flex flex-col shrink-0 border-r border-[rgba(255,255,255,0.09)]">
        <div className="px-4 py-4 border-b border-[rgba(255,255,255,0.09)]">
          <img src="/logo.svg" alt="Entuned" className="h-12" />
          <div className="mt-2 text-[9px] uppercase tracking-widest text-[rgba(255,255,255,0.4)]">CRM</div>
        </div>

        <nav className="flex-1 p-2 space-y-0.5 overflow-y-auto">
          <NavLink to="/" end className={navLinkClass}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            Dashboard
          </NavLink>
          <NavLink to="/contacts" className={navLinkClass}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            Contacts
          </NavLink>
          <NavLink to="/pipeline" className={navLinkClass}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/></svg>
            Pipeline
          </NavLink>
          <NavLink to="/actions" className={navLinkClass}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            Actions
          </NavLink>
          <NavLink to="/import" className={navLinkClass}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Import
          </NavLink>
        </nav>

        <div className="p-2 border-t border-[rgba(255,255,255,0.07)] space-y-0.5">
          <NavLink to="/account" className={navLinkClass}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            Account
          </NavLink>
        </div>
      </aside>

      <main className="flex-1 overflow-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <RequireAuth>
            <Layout />
          </RequireAuth>
        }
      >
        <Route index element={<CRMDashboard />} />
        <Route path="contacts" element={<ContactList />} />
        <Route path="contacts/new" element={<ContactForm />} />
        <Route path="contacts/:id" element={<ContactDetail />} />
        <Route path="contacts/:id/edit" element={<ContactEdit />} />
        <Route path="pipeline" element={<PipelineView />} />
        <Route path="actions" element={<ActionsView />} />
        <Route path="import" element={<ImportView />} />
        <Route path="account" element={<Account />} />
      </Route>
    </Routes>
  );
}
