import { rolePaths } from '../navigation';
import type { SessionUser } from '../App';
import Brand from './Brand';
import support from '../assets/support.png';

const portals = [
  { id: 'customer', title: 'Customer', text: 'Raise and track requests.', icon: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/></> },
  { id: 'support', title: 'Support agent', text: 'Work through your queue.', icon: <path d="M3 14v-3a9 9 0 0 1 18 0v5a5 5 0 0 1-5 5h-4M3 11h4v7H5a2 2 0 0 1-2-2zM21 11h-4v7h3"/> },
  { id: 'admin', title: 'Administrator', text: 'Manage tickets and people.', icon: <path d="M12 2 3.5 5.5v6C3.5 17 9 21 12 22c3-1 8.5-5 8.5-10.5v-6zM8 12l3 3 5-6"/> },
];

export default function PublicHome({ user }: { user: SessionUser | null }) {
  return (
    <div className="public-site">
      <header className="public-nav">
        <Brand />
        {user ? <a className="join-link" href={`#${rolePaths[user.role]}/account`}>My account</a> :
          <a className="join-link" href="#/register">Create account</a>}
      </header>
      <main>
        <section className="public-hero">
          <div className="welcome-copy">
            <h1>Support,<br /><span>simplified.</span></h1>
            <p>Track requests, see who’s helping, and follow each issue through to resolution.</p>
            <a className="button button-primary" href={user ? `#${rolePaths[user.role]}` : '#/login/customer'}>
              {user ? 'Open workspace' : 'Get started'} <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="welcome-art"><img src={support} alt="" /></div>
        </section>
        <section className="portal-section" aria-labelledby="portal-title">
          <h2 id="portal-title">Sign in to your workspace</h2>
          <div className="portal-grid">
            {portals.map(portal => (
              <a className={`portal-card ${portal.id}`} key={portal.id} href={`#/login/${portal.id}`}>
                <span className="portal-symbol">
                  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{portal.icon}</svg>
                </span>
                <div><h3>{portal.title}</h3><p>{portal.text}</p></div>
                <span className="portal-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="public-footer"><a href="#/setup">First administrator setup</a></footer>
    </div>
  );
}
