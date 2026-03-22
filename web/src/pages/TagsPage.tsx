import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDiaryStore } from '../store/diaryStore';

const PRESET_COLORS = [
  '#6366F1', '#34C759', '#FF9500', '#AF52DE',
  '#FF3B30', '#5856D6', '#00C7BE', '#FFD60A',
];

export default function TagsPage() {
  const navigate = useNavigate();
  const { tags, diaries, fetchTags, createTag, removeTag } = useDiaryStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState(PRESET_COLORS[0]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchTags();
  }, []);

  const getTagDiaryCount = (tagId: string) => {
    return diaries.filter(d => d.tags?.some((t: { id: string }) => t.id === tagId)).length;
  };

  const handleAddTag = async () => {
    if (!newTagName.trim()) return;

    setIsLoading(true);
    try {
      await createTag(newTagName.trim(), newTagColor);
      setNewTagName('');
      setNewTagColor(PRESET_COLORS[0]);
      setShowAddForm(false);
    } catch (error) {
      alert((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteTag = async (tagId: string) => {
    if (confirm('确定要删除这个标签吗？')) {
      try {
        await removeTag(tagId);
      } catch (error) {
        alert((error as Error).message);
      }
    }
  };

  return (
    <div className="min-h-screen bg-bg-warm pb-20">
      {/* Header */}
      <header className="sticky top-0 bg-bg-warm/95 backdrop-blur-md z-10 flex items-center justify-between px-5 py-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-text-secondary hover:text-text-primary transition rounded-lg hover:bg-white/50"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg font-medium text-text-primary">标签管理</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="p-2 text-primary hover:text-primary-dark transition rounded-lg hover:bg-primary/10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </header>

      {/* Tags List */}
      <div className="p-5 space-y-3">
        {tags.map((tag) => (
          <div
            key={tag.id}
            className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-card"
          >
            <span
              className="w-5 h-5 rounded-full shadow-sm"
              style={{ backgroundColor: tag.color }}
            />
            <span className="flex-1 font-medium text-text-primary">{tag.name}</span>
            <span className="text-sm text-text-muted">
              {getTagDiaryCount(tag.id)} 篇
            </span>
            <button
              onClick={() => handleDeleteTag(tag.id)}
              className="p-2 text-text-muted hover:text-red-500 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Add Tag Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/40 flex items-end justify-center z-50 animate-fade-in">
          <div className="bg-white w-full max-w-lg rounded-t-3xl p-6 animate-slide-up">
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
            <h2 className="text-lg font-semibold text-text-primary mb-5">新建标签</h2>

            <input
              type="text"
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              placeholder="标签名称"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-text-primary placeholder:text-text-muted mb-5"
              autoFocus
            />

            <div className="mb-6">
              <p className="text-sm text-text-secondary mb-3">选择颜色</p>
              <div className="flex flex-wrap gap-3">
                {PRESET_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => setNewTagColor(color)}
                    className={`w-10 h-10 rounded-full transition-all ${
                      newTagColor === color
                        ? 'ring-2 ring-offset-2 ring-primary scale-110'
                        : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="mb-6 p-3 bg-gray-50 rounded-xl">
              <p className="text-xs text-text-muted mb-2">预览</p>
              <span
                className="inline-flex px-3 py-1 rounded-full text-sm text-white"
                style={{ backgroundColor: newTagColor }}
              >
                {newTagName || '标签名'}
              </span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewTagName('');
                  setNewTagColor(PRESET_COLORS[0]);
                }}
                className="flex-1 py-3 bg-gray-100 text-text-secondary font-medium rounded-xl hover:bg-gray-200 transition"
              >
                取消
              </button>
              <button
                onClick={handleAddTag}
                disabled={!newTagName.trim() || isLoading}
                className="flex-1 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? '创建中...' : '创建'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
