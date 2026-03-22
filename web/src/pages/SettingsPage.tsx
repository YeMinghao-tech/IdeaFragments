import { useNavigate } from 'react-router-dom';
import { useDiaryStore } from '../store/diaryStore';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { currentUser, logout, diaries, tags } = useDiaryStore();

  const handleLogout = () => {
    if (confirm('确定要退出登录吗？')) {
      logout();
      navigate('/login');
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
        <h1 className="text-lg font-medium text-text-primary">设置</h1>
        <div className="w-10" />
      </header>

      {/* Settings List */}
      <div className="p-5 space-y-4">
        {/* User Info */}
        <div className="bg-white rounded-2xl p-5 shadow-card">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center text-white text-lg font-semibold shadow-sm">
              {currentUser?.email?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <p className="font-medium text-text-primary">{currentUser?.email}</p>
              <p className="text-sm text-text-secondary mt-0.5">
                {diaries.length} 篇灵感 · {tags.length} 个标签
              </p>
            </div>
          </div>
        </div>

        {/* Settings Options */}
        <div className="bg-white rounded-2xl shadow-card overflow-hidden divide-y divide-gray-100">
          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50/80 transition">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              </div>
              <span className="text-text-primary">深色模式</span>
            </div>
            <div className="w-12 h-7 bg-gray-200 rounded-full relative cursor-not-allowed">
              <div className="w-6 h-6 bg-white rounded-full shadow absolute top-0.5 left-0.5" />
            </div>
          </button>

          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50/80 transition">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
              <span className="text-text-primary">导出数据</span>
            </div>
            <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50/80 transition">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-text-primary">关于</span>
            </div>
            <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full py-3.5 bg-red-50 text-red-500 font-medium rounded-xl hover:bg-red-100 transition"
        >
          退出登录
        </button>

        {/* Version */}
        <p className="text-center text-sm text-text-muted pt-2">
          灵感碎片 v1.0.0
        </p>
      </div>
    </div>
  );
}
