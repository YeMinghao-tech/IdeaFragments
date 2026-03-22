import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDiaryStore } from '../store/diaryStore';

const EMOJIS = ['😊', '😄', '😎', '🤔', '👍', '❤️', '🎉', '✨', '💡', '📝', '🌟', '🚀', '💪', '🔥', '🎨', '☕', '📚', '🏃', '🎵', '🌈'];

export default function EditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { diaries, tags, fetchTags, addDiary, updateDiary, createDiary } = useDiaryStore();

  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showTagPicker, setShowTagPicker] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const existingDiary = id ? diaries.find((d) => d.id === id) : null;
  const isEditing = !!existingDiary;

  useEffect(() => {
    fetchTags();
  }, []);

  useEffect(() => {
    if (existingDiary) {
      setContent(existingDiary.content);
      setSelectedTags(existingDiary.tags.map((t) => t.id));
    }
  }, [existingDiary]);

  const handleSave = async () => {
    if (!content.trim()) return;

    setIsLoading(true);
    try {
      if (existingDiary) {
        await updateDiary(existingDiary.id, content, selectedTags);
      } else {
        await createDiary(content, selectedTags);
      }
      navigate('/');
    } catch (error) {
      alert((error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTag = (tagId: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagId) ? prev.filter((t) => t !== tagId) : [...prev, tagId]
    );
  };

  const insertEmoji = (emoji: string) => {
    setContent((prev) => prev + emoji);
  };

  const selectedTagsData = tags.filter((t) => selectedTags.includes(t.id));

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-white/95 backdrop-blur-sm sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-text-secondary hover:text-text-primary transition rounded-lg hover:bg-gray-100"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="flex items-center gap-3">
          {selectedTagsData.length > 0 && (
            <div className="flex items-center gap-1">
              {selectedTagsData.map((tag) => (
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
        </div>

        <span className="text-sm text-text-secondary">
          {isEditing
            ? new Date(existingDiary.created_at).toLocaleDateString('zh-CN', {
                month: 'long',
                day: 'numeric',
              })
            : '新灵感'}
        </span>

        <button
          onClick={handleSave}
          disabled={!content.trim() || isLoading}
          className="px-5 py-2 bg-primary text-white text-sm font-medium rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary-dark transition-all duration-200 shadow-sm shadow-primary/30"
        >
          {isLoading ? '保存中...' : '保存'}
        </button>
      </header>

      {/* Editor */}
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="写下今天的灵感..."
        className="flex-1 w-full p-5 resize-none outline-none text-text-primary text-base leading-relaxed placeholder:text-text-muted"
        style={{ minHeight: '60vh' }}
      />

      {/* Toolbar */}
      <div className="border-t border-gray-100 px-4 py-3 bg-white sticky bottom-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {/* Emoji Button */}
            <button
              onClick={() => {
                setShowEmojiPicker(!showEmojiPicker);
                setShowTagPicker(false);
              }}
              className={`p-2.5 rounded-xl transition-all ${
                showEmojiPicker
                  ? 'text-primary bg-primary/10'
                  : 'text-text-secondary hover:text-primary hover:bg-gray-100'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            {/* Tag Button */}
            <button
              onClick={() => {
                setShowTagPicker(!showTagPicker);
                setShowEmojiPicker(false);
              }}
              className={`p-2.5 rounded-xl transition-all ${
                showTagPicker
                  ? 'text-primary bg-primary/10'
                  : 'text-text-secondary hover:text-primary hover:bg-gray-100'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </button>

            {/* Image Button */}
            <button className="p-2.5 text-text-secondary hover:text-primary hover:bg-gray-100 rounded-xl transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
          </div>

          {/* Character count */}
          <span className="text-xs text-text-muted">{content.length} 字</span>
        </div>

        {/* Emoji Picker */}
        {showEmojiPicker && (
          <div className="mt-3 pt-3 border-t border-gray-100 animate-fade-in">
            <p className="text-xs text-text-muted mb-2 uppercase tracking-wide">选择表情</p>
            <div className="flex flex-wrap gap-1">
              {EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => insertEmoji(emoji)}
                  className="w-9 h-9 flex items-center justify-center text-xl hover:bg-gray-100 rounded-lg transition-all hover:scale-110"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tag Picker */}
        {showTagPicker && (
          <div className="mt-3 pt-3 border-t border-gray-100 animate-fade-in">
            <p className="text-xs text-text-muted mb-2 uppercase tracking-wide">选择标签</p>
            <div className="flex flex-wrap gap-2">
              {tags.length === 0 ? (
                <p className="text-sm text-text-muted">暂无标签，请先在设置中创建</p>
              ) : (
                tags.map((tag) => (
                  <button
                    key={tag.id}
                    onClick={() => toggleTag(tag.id)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      selectedTags.includes(tag.id)
                        ? 'text-white shadow-sm'
                        : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                    }`}
                    style={selectedTags.includes(tag.id) ? { backgroundColor: tag.color } : {}}
                  >
                    {tag.name}
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
