import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { adminApi } from "../api/admin";
import { Phone } from "../components/Phone";
import { s } from "../utils/styles";

export const AdminPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("comments");
  const [comments, setComments] = useState([]);
  const [news, setNews] = useState([]);
  const [sources, setSources] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingComment, setEditingComment] = useState(null);
  const [editText, setEditText] = useState("");
  const [editingNews, setEditingNews] = useState(null);
  const [newsForm, setNewsForm] = useState({ source: "", category: "", title: "", summary: "", author: "", body: "", urgent: false });
  const [sourceForm, setSourceForm] = useState({ id: "", name: "", icon: "", color: "#1a1a1a", category: "" });

  const loadComments = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getAllComments();
      setComments(data);
    } catch (err) { alert(err.message); } finally { setLoading(false); }
  };

  // ✅ FUNCIÓN CORREGIDA (sin llave extra)
  const loadNews = async () => {
    try {
      const { newsApi } = await import("../api/news");
      const { articles } = await newsApi.fetchBySources(["cubanet", "14ymedio"]);
      setNews(articles);
    } catch (err) {
      console.error(err);
    }
  };

  const loadSources = async () => {
    try {
      const data = await adminApi.getAllSources();
      setSources(data);
    } catch (err) { alert(err.message); }
  };

  const loadUsers = async () => {
    try {
      const data = await adminApi.getAllUsers();
      setUsers(data);
    } catch (err) { alert(err.message); }
  };

  useEffect(() => {
    if (activeTab === "comments") loadComments();
    if (activeTab === "news") loadNews();
    if (activeTab === "sources") loadSources();
    if (activeTab === "users") loadUsers();
  }, [activeTab]);

  const handleEditComment = async (id, newText) => {
    try {
      await adminApi.updateComment(id, newText);
      loadComments();
      setEditingComment(null);
    } catch (err) { alert(err.message); }
  };

  const handleDeleteComment = async (id) => {
    if (confirm("¿Eliminar comentario?")) {
      await adminApi.deleteComment(id);
      loadComments();
    }
  };

  const handleCreateNews = async () => {
    try {
      await adminApi.createNews(newsForm);
      loadNews();
      setNewsForm({ source: "", category: "", title: "", summary: "", author: "", body: "", urgent: false });
    } catch (err) { alert(err.message); }
  };

  const handleUpdateNews = async (id) => {
    try {
      await adminApi.updateNews(id, editingNews);
      loadNews();
      setEditingNews(null);
    } catch (err) { alert(err.message); }
  };

  const handleDeleteNews = async (id) => {
    if (confirm("¿Eliminar noticia?")) {
      await adminApi.deleteNews(id);
      loadNews();
    }
  };

  const handleCreateSource = async () => {
    try {
      await adminApi.createSource(sourceForm);
      loadSources();
      setSourceForm({ id: "", name: "", icon: "", color: "#1a1a1a", category: "" });
    } catch (err) { alert(err.message); }
  };

  const handleUpdateSource = async (id, updated) => {
    await adminApi.updateSource(id, updated);
    loadSources();
  };

  const handleDeleteSource = async (id) => {
    if (confirm("¿Eliminar fuente?")) {
      await adminApi.deleteSource(id);
      loadSources();
    }
  };

  const handleToggleAdmin = async (userId, currentIsAdmin) => {
    await adminApi.toggleAdmin(userId, !currentIsAdmin);
    loadUsers();
  };

  const handleDeleteUser = async (userId) => {
    if (confirm("¿Eliminar usuario?")) {
      await adminApi.deleteUser(userId);
      loadUsers();
    }
  };

  return (
    <Phone>
      <div style={s.artWrap}>
        <div style={s.artTopBar}>
          <button style={s.backBtn} onClick={() => navigate(-1)}>← Volver</button>
          <div style={s.artTopRight}><span style={{ fontWeight: "bold" }}>Admin: {user?.username}</span></div>
        </div>
        <div style={s.tabRow}>
          {["comments", "news", "sources", "users"].map(tab => (
            <button key={tab} style={{ ...s.tabBtn, ...(activeTab === tab ? s.tabBtnActive : {}) }} onClick={() => setActiveTab(tab)}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        <div style={s.scroll}>
          {loading && <div style={s.emptyWrap}>Cargando...</div>}

          {activeTab === "comments" && (
            <div style={{ padding: 16 }}>
              {comments.map(comment => (
                <div key={comment._id} style={{ ...s.commentItem, marginBottom: 12 }}>
                  <div><strong>{comment.username}</strong> en <em>{comment.articleTitle}</em> <span style={{ fontSize: 10, color: "#888" }}>{new Date(comment.timestamp).toLocaleString()}</span></div>
                  {editingComment === comment._id ? (
                    <div>
                      <textarea value={editText} onChange={e => setEditText(e.target.value)} rows="2" style={{ width: "100%" }}/>
                      <button onClick={() => handleEditComment(comment._id, editText)}>Guardar</button>
                      <button onClick={() => setEditingComment(null)}>Cancelar</button>
                    </div>
                  ) : (
                    <div>{comment.text} {comment.edited && <span className="edited">(editado)</span>}</div>
                  )}
                  <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                    <button onClick={() => { setEditingComment(comment._id); setEditText(comment.text); }}>✎ Editar</button>
                    <button onClick={() => handleDeleteComment(comment._id)}>🗑 Eliminar</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "news" && (
            <div style={{ padding: 16 }}>
              <div style={{ border: "1px solid #ccc", padding: 12, marginBottom: 20 }}>
                <h4>Crear noticia</h4>
                <input placeholder="source id" value={newsForm.source} onChange={e => setNewsForm({...newsForm, source: e.target.value})} /><br/>
                <input placeholder="category" value={newsForm.category} onChange={e => setNewsForm({...newsForm, category: e.target.value})} /><br/>
                <input placeholder="title" value={newsForm.title} onChange={e => setNewsForm({...newsForm, title: e.target.value})} /><br/>
                <textarea placeholder="summary" value={newsForm.summary} onChange={e => setNewsForm({...newsForm, summary: e.target.value})} /><br/>
                <input placeholder="author" value={newsForm.author} onChange={e => setNewsForm({...newsForm, author: e.target.value})} /><br/>
                <textarea placeholder="body" value={newsForm.body} onChange={e => setNewsForm({...newsForm, body: e.target.value})} rows="4" /><br/>
                <label><input type="checkbox" checked={newsForm.urgent} onChange={e => setNewsForm({...newsForm, urgent: e.target.checked})} /> Urgente</label><br/>
                <button onClick={handleCreateNews}>Publicar noticia</button>
              </div>
              {news.map(article => (
                <div key={article.id} style={{ borderBottom: "1px solid #eee", marginBottom: 12 }}>
                  {editingNews && editingNews.id === article.id ? (
                    <div>
                      <input value={editingNews.title} onChange={e => setEditingNews({...editingNews, title: e.target.value})} /><br/>
                      <textarea value={editingNews.summary} onChange={e => setEditingNews({...editingNews, summary: e.target.value})} /><br/>
                      <textarea value={editingNews.body} onChange={e => setEditingNews({...editingNews, body: e.target.value})} rows="3" /><br/>
                      <label><input type="checkbox" checked={editingNews.urgent} onChange={e => setEditingNews({...editingNews, urgent: e.target.checked})} /> Urgente</label><br/>
                      <button onClick={() => handleUpdateNews(article.id)}>Guardar</button>
                      <button onClick={() => setEditingNews(null)}>Cancelar</button>
                    </div>
                  ) : (
                    <div>
                      <strong>{article.title}</strong> - {article.source}<br/>{article.summary}<br/>
                      <button onClick={() => setEditingNews(article)}>✎ Editar</button>
                      <button onClick={() => handleDeleteNews(article.id)}>🗑 Eliminar</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === "sources" && (
            <div style={{ padding: 16 }}>
              <div style={{ border: "1px solid #ccc", padding: 12, marginBottom: 20 }}>
                <h4>Agregar fuente</h4>
                <input placeholder="id (ej: nuevaFuente)" value={sourceForm.id} onChange={e => setSourceForm({...sourceForm, id: e.target.value})} /><br/>
                <input placeholder="nombre" value={sourceForm.name} onChange={e => setSourceForm({...sourceForm, name: e.target.value})} /><br/>
                <input placeholder="icono (2 letras)" value={sourceForm.icon} onChange={e => setSourceForm({...sourceForm, icon: e.target.value})} /><br/>
                <input placeholder="color" value={sourceForm.color} onChange={e => setSourceForm({...sourceForm, color: e.target.value})} /><br/>
                <input placeholder="categoría" value={sourceForm.category} onChange={e => setSourceForm({...sourceForm, category: e.target.value})} /><br/>
                <button onClick={handleCreateSource}>Crear fuente</button>
              </div>
              {sources.map(src => (
                <div key={src._id} style={{ marginBottom: 12 }}>
                  <strong>{src.name}</strong> ({src.id}) - {src.category}
                  <button onClick={() => {
                    const newName = prompt("Nuevo nombre", src.name);
                    if (newName) handleUpdateSource(src._id, { ...src, name: newName });
                  }}>✎ Renombrar</button>
                  <button onClick={() => handleDeleteSource(src._id)}>🗑 Eliminar</button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "users" && (
            <div style={{ padding: 16 }}>
              {users.map(u => (
                <div key={u._id} style={{ borderBottom: "1px solid #eee", padding: 8 }}>
                  <strong>{u.username}</strong> - {u.email} - {u.isAdmin ? "Admin" : "Usuario"}
                  <button onClick={() => handleToggleAdmin(u._id, u.isAdmin)}>{u.isAdmin ? "Revocar admin" : "Hacer admin"}</button>
                  <button onClick={() => handleDeleteUser(u._id)}>🗑 Eliminar</button>
                </div>
              ))}
            </div>
          )}
          <div style={{ height: 40 }} />
        </div>
      </div>
    </Phone>
  );
};