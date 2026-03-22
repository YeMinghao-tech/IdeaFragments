import { Link } from 'react-router-dom';
import type { Diary } from '../api';

interface DiaryCardProps {
  diary: Diary;
}

export default function DiaryCard({ diary }: DiaryCardProps) {
  const previewContent = diary.content.replace(/[#*`\[\]]/g, '').slice(0, 120);
  const formattedDate = new Date(diary.created_at).toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link
      to={`/diary/${diary.id}`}
      className="group block bg-white rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5"
    >
      {/* Date */}
      <span className="text-xs text-text-muted mb-2 block">{formattedDate}</span>

      {/* Content Preview */}
      <p className="text-sm text-text-primary leading-relaxed line-clamp-4">
        {previewContent || '暂无内容'}
      </p>

      {/* Tags */}
      {diary.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-100">
          {diary.tags.map((tag) => (
            <span
              key={tag.id}
              className="text-xs px-2 py-0.5 rounded-full text-white"
              style={{ backgroundColor: tag.color }}
            >
              {tag.name}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
