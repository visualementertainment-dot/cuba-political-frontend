import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useSources } from "../contexts/SourcesContext";
import { useSavedArticles } from "../hooks/useSavedArticles";
import { useComments } from "../hooks/useComments";
import { Phone } from "../components/Phone";
import { s } from "../utils/styles";
import { CAT_COLOR } from "../utils/constants";

export const ArticlePage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [article, setArticle] = useState(location.state?.article || null);
  const [loading, setLoading] = useState(!location.state?.article);
  
  const { user } = useAuth();
  const { sourcesList } = useSources();
  const { savedArticles, toggleSave } = useSavedArticles();
  const { comments, addComment, editComment, deleteComment } = useComments(id);
  const [newCommentText, setNewCommentText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Cargar artículo si no viene por state y registrar vista solo una vez por sesión
  useEffect(() => {
    if (!article && id) {
      const loadArticle = async () => {
        try {
          const { newsApi } = await import("../api/news");
          
          // Verificar si ya se contó esta vista en esta sesión
          const viewedKey = `viewed_${id}`;
          const alreadyViewed = sessionStorage.getItem(viewedKey);
          
          // Cargar el artículo
          const data = await newsApi.getById(id);
          setArticle(data);
          
          // Si es la primera vez que se ve en esta sesión, incrementar contador
          if (!alreadyViewed) {
            await newsApi.incrementReads(id);
            sessionStorage.setItem(viewedKey, 'true');
            console.log('👁️ Vista registrada para artículo:', id);
          } else {
            console.log('🔄 Vista repetida, no se incrementa contador');
          }
          
        } catch (err) {
          console.error("Error cargando artículo:", err);
        } finally {
          setLoading(false);
        }
      };
      loadArticle();
    }
  }, [id, article]);

  const handleAddComment = () => {
    if (!user || user.id === 0) {
      alert("Debes iniciar sesión para comentar.");
      return;
    }
    if (newCommentText.trim()) {
      addComment(newCommentText.trim());
      setNewCommentText("");
    }
  };

  const startEdit = (comment) => {
    setEditingId(comment.id);
    setEditText(comment.text);
  };

  const saveEdit = (commentId) => {
    if (editText.trim()) {
      editComment(commentId, editText.trim());
      setEditingId(null);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  if (loading || !article) {
    return (
      <Phone>
        <div style={s.emptyWrap}>Cargando artículo...</div>
      </Phone>
    );
  }

  const srcMap = Object.fromEntries(sourcesList.map((s) => [s.id, s]));
  const src = srcMap[article.source];
  const catColor = CAT_COLOR[article.category] || CAT_COLOR.default;
  const isSaved = savedArticles.includes(article.id);

  // Dividir el body en párrafos si existe
  const paragraphs = article.body ? article.body.split("\n\n") : [];

  return (
    <Phone>
      <div style={s.artWrap}>
        <div style={s.artTopBar}>
          <button style={s.backBtn} onClick={() => navigate(-1)}>← Volver</button>
          <div style={s.artTopRight}>
            <button style={s.iconBtnSm} onClick={() => toggleSave(article.id)}>
              {isSaved ? "🔖" : "☆"}
            </button>
            <button style={s.iconBtnSm}>⎙</button>
          </div>
        </div>
        <div style={s.artScroll}>
          <div style={s.artRuleTop} />
          <div style={{ ...s.artCatLabel, background: catColor }}>{article.category}</div>
          <div style={s.artTitle}>{article.title}</div>
          <div style={s.artRuleThin} />
          <div style={s.artMeta}>
            <span style={s.artSource}>{src?.name || article.source}</span>
            <span style={s.artDot}>·</span>
            <span style={s.artAuthor}>{article.author || "Redacción"}</span>
            <span style={s.artDot}>·</span>
            <span style={s.artTime}>{article.time}</span>
          </div>
          <div style={s.artRuleThin} />
          {article.summary && <div style={s.artSummary}>{article.summary}</div>}
          <div style={s.artRuleThick} />
          {paragraphs.map((p, i) => (
            <p key={i} style={s.artPara}>{p}</p>
          ))}
          <div style={s.artRuleThin} />
          <div style={s.artFooter}>
            <span style={s.artReads}>👁 {article.reads?.toLocaleString() || 0} lecturas</span>
            <button style={s.shareBtn}>Compartir</button>
          </div>
          <div style={s.commentsSection}>
            <div style={s.commentsTitle}>Comentarios ({comments.length})</div>
            {user && user.id !== 0 ? (
              <div style={s.addComment}>
                <textarea
                  style={s.commentInput}
                  rows="2"
                  placeholder="Escribe un comentario..."
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                />
                <button style={s.btnBlack} onClick={handleAddComment}>Publicar comentario</button>
              </div>
            ) : (
              <div style={s.loginToComment}>Inicia sesión para comentar.</div>
            )}
            <div style={s.commentsList}>
              {comments.map((comment) => (
                <div key={comment.id} style={s.commentItem}>
                  <div style={s.commentHeader}>
                    <span style={s.commentAuthor}>{comment.username}</span>
                    <span style={s.commentTime}>{new Date(comment.timestamp).toLocaleString()}</span>
                    {user && (user.id === comment.userId || user.isAdmin) && editingId !== comment.id && (
                      <div style={s.commentActions}>
                        <button style={s.iconBtnSm} onClick={() => startEdit(comment)}>✎</button>
                        <button style={s.iconBtnSm} onClick={() => deleteComment(comment.id)}>🗑</button>
                      </div>
                    )}
                  </div>
                  {editingId === comment.id ? (
                    <div style={s.editComment}>
                      <textarea style={s.commentInput} value={editText} onChange={(e) => setEditText(e.target.value)} rows="2" />
                      <div style={s.editButtons}>
                        <button style={s.btnOutlineSmall} onClick={() => saveEdit(comment.id)}>Guardar</button>
                        <button style={s.btnGhostSmall} onClick={cancelEdit}>Cancelar</button>
                      </div>
                    </div>
                  ) : (
                    <div style={s.commentText}>
                      {comment.text}
                      {comment.edited && <span style={s.editedBadge}> (editado)</span>}
                    </div>
                  )}
                </div>
              ))}
              {comments.length === 0 && <div style={s.noComments}>Sin comentarios. Sé el primero en comentar.</div>}
            </div>
          </div>
          <div style={{ height: 80 }} />
        </div>
      </div>
    </Phone>
  );
};