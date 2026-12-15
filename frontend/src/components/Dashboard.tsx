import { useEffect, useState } from 'react';
import { apiRequest } from '../api';
import { panelPath } from '../navigation';
import type { SessionUser } from '../App';
import type { Ticket } from '../types/ticket';
interface Summary {
    counts: Record<'Open' | 'In Progress' | 'Resolved' | 'Closed', number>;
    total: number;
    recent: Ticket[];
    unassigned: number;
    activeAgents: number;
}
export default function Dashboard({ user }: {
    user: SessionUser;
}) {
    const [data, setData] = useState<Summary | null>(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [revision, setRevision] = useState(0);
  useEffect(() => {
    const refresh = () => setRevision(value => value + 1);
    window.addEventListener('focus', refresh);
    return () => window.removeEventListener('focus', refresh);
  }, []);
    const base = panelPath(user);
    useEffect(() => {
        const controller = new AbortController();
        apiRequest<{
            data: Summary;
        }>('/api/workspace/dashboard', { signal: controller.signal }).then(r => { if (!controller.signal.aborted)
            setData(r.data); }).catch(err => { if (!controller.signal.aborted)
            setError(err instanceof Error ? err.message : 'Unable to load your overview.'); }).finally(() => { if (!controller.signal.aborted)
            setLoading(false); });
        return () => controller.abort();
    }, [revision]);
    const admin = user.role === 'Admin';
    const agent = user.role === 'SupportAgent';
    const metrics = data && [
        { label: 'All requests', value: data.total, status: '' },
        { label: 'Open', value: data.counts.Open, status: 'Open' },
        { label: 'In progress', value: data.counts['In Progress'], status: 'In Progress' },
        { label: 'Resolved', value: data.counts.Resolved, status: 'Resolved' },
    ];
    const queue = `#${base}/tickets`;
    const queueLabel = admin ? 'Manage tickets' : agent ? 'Open my queue' : 'View my requests';

    return (
        <section className="panel-overview">
            <div className="panel-heading">
                <div>
                    <h1>Hello, {user.name.split(' ')[0]}</h1>
                    <p>{admin ? 'Review all tickets and manage your support team.'
                        : agent ? 'Track the requests assigned to you.'
                        : 'Follow the progress of your support requests.'}</p>
                </div>
                <a className="button button-primary" href={queue}>{queueLabel}</a>
            </div>
            {error && (
                <div className="alert alert-error" role="alert">
                    {error}
                    <button className="text-button" onClick={() => {
                        setLoading(true);
                        setError('');
                        setRevision(value => value + 1);
                    }}>Try again</button>
                </div>
            )}
            {loading && <div className="overview-skeleton" role="status">Loading your workspace overview…</div>}
            {!loading && data && !error && <>
                <div className="metric-grid">
                    {metrics?.map(({ label, value, status }) => (
                        <a className="metric-card" key={label}
                            href={status ? `${queue}?status=${encodeURIComponent(status)}` : queue}>
                            <span>{label}</span>
                            <strong>{value}</strong>
                        </a>
                    ))}
                </div>
                <div className={admin ? 'overview-columns' : undefined}>
                    <section className="recent-panel">
                        <div className="panel-card-heading">
                            <h2>Recently updated</h2>
                            <a href={queue}>View all &rarr;</a>
                        </div>
                        {data.recent.length === 0 ? (
                            <div className="panel-empty">
                                <h3>{agent ? 'Your queue is clear' : 'No requests yet'}</h3>
                                <p>{agent ? 'Assigned tickets will appear here.' : 'Open the ticket list to create a request.'}</p>
                                <a className="button button-secondary" href={queue}>{queueLabel}</a>
                            </div>
                        ) : (
                            <div className="recent-list">
                                {data.recent.map(ticket => {
                                    const status = ticket.status || 'Open';
                                    return (
                                        <a className="recent-ticket" key={ticket._id} href={`${queue}?ticket=${ticket._id}`}>
                                            <div>
                                                <strong>{ticket.title}</strong>
                                                <small>#{ticket._id.slice(-6).toUpperCase()} &middot; {ticket.category}</small>
                                            </div>
                                            <span className={`ticket-status status-${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span>
                                            <span aria-hidden="true">→</span>
                                        </a>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                    {admin && (
                        <aside className="overview-side">
                            <h2>Team overview</h2>
                            <div className="overview-side-stat"><strong>{data.activeAgents}</strong> active support agents</div>
                            <a className="overview-side-stat" href={`${queue}?assignment=unassigned`}>
                                <strong>{data.unassigned}</strong> unassigned requests &rarr;
                            </a>
                            <a className="button button-secondary" href={`#${base}/people`}>Manage people</a>
                        </aside>
                    )}
                </div>
            </>}
        </section>
    );
}
