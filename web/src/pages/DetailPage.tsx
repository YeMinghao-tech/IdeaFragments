import { useNavigate, useParams, Link } from 'react-router-dom';
import { useDiaryStore } from '../store/diaryStore';
import ReactMarkdown from 'react-markdown';

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { diaries, removeDiary } = useDiaryStore();

  const diary = diaries.find((d) => d.id === id);

  if (!diary) {
    return (
      <div className="min-h-screen bg-bg-warm flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-secondary">日记不存在</p>
          <Link to="/" className="text-primary mt-2 inline-block">返回首页</Link>
        </div>
      </div>
    );
  }

  const handleDelete = async () => {
    if (confirm('确定要删除这篇灵感吗？')) {
      try {
        await removeDiary(diary.id);
        navigate('/');
      } catch (error) {
        alert((error as Error).message);
      }
    }
  };

  const formattedDate = new Date(diary.created_at).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });

  return (
    <div className="min-h-screen bg-bg-warm pb-20">
      {/* Header */}
      <header className="sticky top-0 bg-bg-warm/95 backdrop-blur-md z-10 flex items-center justify-between px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-text-secondary hover:text-text-primary transition rounded-lg hover:bg-white/50"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex items-center gap-1">
          <Link
            to={`/editor/${diary.id}`}
            className="p-2 text-text-secondary hover:text-primary hover:bg-white/50 rounded-lg transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </Link>
          <button
            onClick={handleDelete}
            className="p-2 text-text-secondary hover:text-red-500 hover:bg-white/50 rounded-lg transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Hero Image */}
      {diary.images && diary.images.length > 0 && (
        <div className="w-full aspect-video bg-gradient-to-br from-primary/10 to-primary/5 overflow-hidden">
          <img
            src={diary.images[0]}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      <article className="px-5 py-6">
        {/* Date */}
        <p className="text-sm text-text-muted mb-4">{formattedDate}</p>

        {/* Tags */}
        {diary.tags && diary.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {diary.tags.map((tag) => (
              <span
                key={tag.id}
                className="text-sm px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: tag.color }}
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Markdown Content */}
        <div className="markdown-content prose prose-gray max-w-none text-text-primary leading-relaxed">
          <ReactMarkdown>{diary.content}</ReactMarkdown>
        </div>

        {/* Additional Images */}
        {diary.images && diary.images.length > 1 && (
          <div className="mt-8 grid grid-cols-2 gap-3">
            {diary.images.slice(1).map((img, idx) => (
              <div key={idx} className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
