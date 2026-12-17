import { Bookmark, Check, Share2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NewsArticle, PLAYER_INFO } from '../data/playerData';

interface ArticleModalProps {
  article: NewsArticle | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

export function ArticleModal({
  article,
  isSaved,
  onToggleSave,
  onClose,
}: ArticleModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  const handleShare = async () => {
    const shareText = `${article.title} — ${article.source} (${article.date})`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: article.title,
          text: shareText,
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#161920] border border-white/10 rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#161920]/95 backdrop-blur-md border-b border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs text-slate-400 truncate">
            <span className="font-semibold text-[#16C784]">{article.source}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            {article.referenceId && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{article.referenceId}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#0E1014] border border-white/10 rounded-lg hover:border-white/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#16C784]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'تم النسخ' : 'مشاركة الخبر'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'bg-[#16C784]/15 text-[#16C784] border-[#16C784]/40'
                  : 'bg-[#0E1014] text-slate-200 border-white/10 hover:border-white/25'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'تم الحفظ' : 'حفظ'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق المقال"
              className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center text-slate-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <h2
              id="article-modal-title"
              className="text-xl sm:text-2xl font-bold text-white leading-snug"
            >
              {article.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {article.subtitle}
            </p>
          </div>

          {article.hasPhoto && (
            <figure className="space-y-2">
              <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0E1014]">
                <img
                  src={PLAYER_INFO.imagePath}
                  alt={article.caption || PLAYER_INFO.imageCaption}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[420px] object-cover object-top"
                />
              </div>
              {article.caption && (
                <figcaption className="text-xs text-slate-400">{article.caption}</figcaption>
              )}
            </figure>
          )}

          <div className="space-y-4 text-sm sm:text-base text-slate-200 leading-8">
            {article.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {article.quote && (
            <blockquote className="p-5 rounded-xl bg-[#0E1014] border border-white/[0.08] text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
              {article.quote}
            </blockquote>
          )}

          {/* Player Snapshot Footer inside Kooora Report */}
          {article.id === 'kooora-736809' && (
            <div className="pt-4 border-t border-white/[0.08] space-y-4">
              <h3 className="text-sm font-bold text-white">
                بطاقة اللاعب عند التثبيت (سبتمبر 2022)
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-white/[0.06]">
                  <dt className="text-slate-400">الاسم الكامل</dt>
                  <dd className="text-white font-medium">علي مثنى حسن</dd>
                </div>
                <div className="flex justify-between py-2 border-b border-white/[0.06]">
                  <dt className="text-slate-400">الميلاد (العمر)</dt>
                  <dd className="text-white font-medium tabular-nums">2 أبريل 2005 (17 سنة)</dd>
                </div>
                <div className="flex justify-between py-2 border-b border-white/[0.06]">
                  <dt className="text-slate-400">النادي</dt>
                  <dd className="text-white font-medium">نادي القوة الجوية</dd>
                </div>
                <div className="flex justify-between py-2 border-b border-white/[0.06]">
                  <dt className="text-slate-400">المركز</dt>
                  <dd className="text-white font-medium">مهاجم (رأس حربة / متأخر)</dd>
                </div>
                <div className="flex justify-between py-2 border-b border-white/[0.06]">
                  <dt className="text-slate-400">رقم القميص</dt>
                  <dd className="text-[#16C784] font-mono font-semibold tabular-nums">#4</dd>
                </div>
                <div className="flex justify-between py-2 border-b border-white/[0.06]">
                  <dt className="text-slate-400">الفئات السنية</dt>
                  <dd className="text-white font-medium">القوة الجوية (2020–2022)</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
