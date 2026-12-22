import React, { useEffect, useState } from 'react';

const initial = { title: '', description: '', createdBy: '', priority: 'Medium', status: 'Open' };
const statuses = ['Open', 'In Progress', 'Resolved'];
const priorities = ['Low', 'Medium', 'High'];

async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...options.headers } });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [priority, setPriority] = useState('All');
  const [form, setForm] = useState(initial);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load() {
    try { setError(''); setTickets(await request('/api/tickets')); }
    catch { setError('Could not load tickets. Make sure the server and MongoDB are running.'); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);
  const visible = tickets.filter((ticket) => {
    const query = search.trim().toLowerCase();
    return (status === 'All' || ticket.status === status) && (priority === 'All' || ticket.priority === priority) &&
      [ticket.title, ticket.description, ticket.createdBy].some((value) => value.toLowerCase().includes(query));
  });
  function openForm(ticket) {
    setEditing(ticket?._id || null);
    setForm(ticket ? { title: ticket.title, description: ticket.description, createdBy: ticket.createdBy, priority: ticket.priority, status: ticket.status } : initial);
    setError(''); setShowForm(true);
  }
  async function save(event) {
    event.preventDefault(); setSaving(true); setError('');
    try {
      const ticket = await request(editing ? `/api/tickets/${editing}` : '/api/tickets', { method: editing ? 'PATCH' : 'POST', body: JSON.stringify(form) });
      setTickets((current) => editing ? current.map((item) => item._id === editing ? ticket : item) : [ticket, ...current]);
      setShowForm(false);
    } catch (err) { setError(err.message); } finally { setSaving(false); }
  }
  async function remove(ticket) {
    if (!window.confirm(`Delete “${ticket.title}”?`)) return;
    try { await request(`/api/tickets/${ticket._id}`, { method: 'DELETE' }); setTickets((current) => current.filter((item) => item._id !== ticket._id)); setError(''); }
    catch (err) { setError(err.message); }
  }
  const count = (value) => tickets.filter((ticket) => ticket.status === value).length;
  return <div className="app">
    <aside className="sidebar"><div className="brand"><span className="brand-icon">✳</span><span>ticketly<span className="brand-dot">.</span></span></div><div className="workspace"><span className="workspace-icon">T</span><span><strong>Ticket workspace</strong><small>Support overview</small></span><span className="chevron">⌄</span></div><p className="nav-label">WORKSPACE</p><div className="nav-active"><span>▦</span> All tickets <span className="nav-count">{tickets.length}</span></div><div className="sidebar-bottom"><span className="help-icon">✦</span><strong>Stay on top of it all.</strong><p>Every great solution starts with a ticket.</p></div></aside>
    <main><header className="topbar"><div><span className="muted">Workspace</span><span className="slash">/</span><strong>All tickets</strong></div><span className="top-avatar">T</span></header>
      <div className="content"><div className="heading"><div><div className="eyebrow"><span></span> YOUR WORKSPACE</div><h1>Ticket overview</h1><p>Track, manage, and resolve requests in one place.</p></div><button className="primary" onClick={() => openForm()}> <span>＋</span> New ticket</button></div>
      <div className="stats"><div className="stat"><div className="stat-head">Total tickets <span className="stat-icon purple">▤</span></div><strong>{tickets.length}</strong><small>All tickets in your workspace</small></div><div className="stat"><div className="stat-head">Open <span className="stat-icon blue">◷</span></div><strong>{count('Open')}</strong><small>Waiting to be started</small></div><div className="stat"><div className="stat-head">In progress <span className="stat-icon orange">◉</span></div><strong>{count('In Progress')}</strong><small>Currently being worked on</small></div><div className="stat"><div className="stat-head">Resolved <span className="stat-icon green">✓</span></div><strong>{count('Resolved')}</strong><small>Successfully completed</small></div></div>
      <section className="ticket-section"><div className="section-heading"><div><h2>All tickets <span>{tickets.length}</span></h2><p>A complete list of tickets in your workspace.</p></div></div><div className="filters"><label className="search"><span>⌕</span><input aria-label="Search tickets" placeholder="Search by title, description, or creator..." value={search} onChange={(e) => setSearch(e.target.value)} /></label><select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}><option value="All">All statuses</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select><select aria-label="Filter by priority" value={priority} onChange={(e) => setPriority(e.target.value)}><option value="All">All priorities</option>{priorities.map((p) => <option key={p}>{p}</option>)}</select></div>
      {error && <div className="error" role="alert">{error} {!showForm && <button onClick={load}>Try again</button>}</div>}
      {loading ? <div className="empty">Loading tickets...</div> : visible.length === 0 ? <div className="empty"><div className="empty-icon">▤</div><strong>{tickets.length ? 'No tickets found' : 'No tickets yet'}</strong><p>{tickets.length ? 'Try adjusting your search or filters.' : 'Create your first ticket to get started.'}</p>{!tickets.length && <button className="primary" onClick={() => openForm()}>＋ Create a ticket</button>}</div> : <div className="table-wrap"><table><thead><tr><th>TICKET</th><th>STATUS</th><th>PRIORITY</th><th>CREATED BY</th><th>DATE</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{visible.map((ticket) => <tr key={ticket._id}><td><div className="ticket-title">{ticket.title}</div><div className="description">{ticket.description}</div></td><td><span className={`badge ${ticket.status.toLowerCase().replace(' ', '-')}`}><i>●</i> {ticket.status}</span></td><td><span className={`priority ${ticket.priority.toLowerCase()}`}><i>◆</i> {ticket.priority}</span></td><td><span className="person"><span className="avatar">{ticket.createdBy.charAt(0).toUpperCase()}</span>{ticket.createdBy}</span></td><td className="date">{new Date(ticket.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</td><td className="actions"><button onClick={() => openForm(ticket)} aria-label={`Edit ${ticket.title}`}>Edit</button><button onClick={() => remove(ticket)} aria-label={`Delete ${ticket.title}`}>Delete</button></td></tr>)}</tbody></table></div>}
      <div className="table-footer">Showing {visible.length} of {tickets.length} tickets</div></section><footer>Made for getting things done <span>✳</span></footer></div></main>
    {showForm && <div className="overlay" onClick={() => setShowForm(false)}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title" onClick={(e) => e.stopPropagation()}><div className="modal-heading"><div><h2 id="form-title">{editing ? 'Edit ticket' : 'Create a ticket'}</h2><p>Share the details so you can keep track of the work.</p></div><button className="close" aria-label="Close" onClick={() => setShowForm(false)}>×</button></div>{error && <div className="error" role="alert">{error}</div>}<form onSubmit={save}><label>Title<input required maxLength="120" placeholder="What needs attention?" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label><label>Description<textarea required maxLength="2000" rows="4" placeholder="Add a little more detail..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label><label>Created by<input required maxLength="100" placeholder="Your name" value={form.createdBy} onChange={(e) => setForm({ ...form, createdBy: e.target.value })} /></label><div className="form-row"><label>Priority<select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>{priorities.map((p) => <option key={p}>{p}</option>)}</select></label><label>Status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></label></div><div className="form-actions"><button type="button" className="secondary" onClick={() => setShowForm(false)}>Cancel</button><button className="primary" disabled={saving}>{saving ? 'Saving...' : editing ? 'Save changes' : 'Create ticket'}</button></div></form></div></div>}
  </div>;
}
