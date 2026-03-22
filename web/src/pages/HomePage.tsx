import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDiaryStore } from '../store/diaryStore';
import DiaryCard from '../components/DiaryCard';

export default function HomePage() {
  const { diaries, currentUser, fetchDiaries, fetchTags, isLoading } = useDiaryStore();
  const [selectedKey, setSelectedKey] = useState<string>(() => new Date().toDateString());

  useEffect(() => {
    fetchDiaries();
    fetchTags();
  }, []);

  const oneDay = 86400000;
  const now = new Date();
  const today = now.toDateString();
  const yesterday = new Date(now.getTime() - oneDay).toDateString();
  const sevenDaysAgo = new Date(now.getTime() - 7 * oneDay);
  const thirtyDaysAgo = new Date(now.getTime() - 30 * oneDay);

  // Get diaries for selected key
  const diariesForSelected = useMemo(() => {
    const selected = selectedKey;

    if (!selected.startsWith('week-') && !selected.startsWith('month-')) {
      return diaries.filter((d) => new Date(d.created_at).toDateString() === selected);
    }

    if (selected.startsWith('week-')) {
      const weekNum = parseInt(selected.split('-')[2]);
      const year = parseInt(selected.split('-')[1]);
      const firstDayOfYear = new Date(year, 0, 1);
      const daysToAdd = (weekNum - 1) * 7;
      const weekStart = new Date(firstDayOfYear.getTime() + daysToAdd * oneDay);

      return diaries.filter((d) => {
        const date = new Date(d.created_at);
        const weekEnd = new Date(weekStart.getTime() + 7 * oneDay);
        return date >= weekStart && date < weekEnd;
      });
    }

    if (selected.startsWith('month-')) {
      const [, yearStr, monthStr] = selected.split('-');
      const year = parseInt(yearStr);
      const month = parseInt(monthStr) - 1;

      return diaries.filter((d) => {
        const date = new Date(d.created_at);
        return date.getFullYear() === year && date.getMonth() === month;
      });
    }

    return [];
  }, [diaries, selectedKey]);

  // Group diaries with mixed granularity
  const dateGroups = useMemo(() => {
    const groups: { type: 'day' | 'week' | 'month'; key: string; label: string; subLabel?: string; diaries: typeof diaries }[] = [];
    const dayGroups: typeof groups = [];
    const weekGroups: typeof groups = [];
    const monthGroups: typeof groups = [];

    const byDate = new Map<string, typeof diaries>();
    diaries.forEach((diary) => {
      const dateStr = new Date(diary.created_at).toDateString();
      if (!byDate.has(dateStr)) {
        byDate.set(dateStr, []);
      }
      byDate.get(dateStr)!.push(diary);
    });

    byDate.forEach((diariesOfDate, dateStr) => {
      const date = new Date(dateStr);

      if (dateStr === today || dateStr === yesterday) {
        dayGroups.push({
          type: 'day',
          key: dateStr,
          label: dateStr === today ? '今天' : '昨天',
          subLabel: date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' }),
          diaries: diariesOfDate,
        });
      } else if (date > sevenDaysAgo) {
        dayGroups.push({
          type: 'day',
          key: dateStr,
          label: date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
          subLabel: date.toLocaleDateString('zh-CN', { weekday: 'short' }),
          diaries: diariesOfDate,
        });
      }
    });

    const weeksMap = new Map<string, { start: Date; diaries: typeof diaries }>();
    diaries.forEach((diary) => {
      const date = new Date(diary.created_at);
      if (date <= sevenDaysAgo && date > thirtyDaysAgo) {
        const weekNum = getWeekNumber(date);
        const year = date.getFullYear();
        const weekStart = getWeekStart(date);
        const key = `week-${year}-W${weekNum}`;

        if (!weeksMap.has(key)) {
          weeksMap.set(key, { start: weekStart, diaries: [] });
        }
        weeksMap.get(key)!.diaries.push(diary);
      }
    });

    weeksMap.forEach((data, key) => {
      weekGroups.push({
        type: 'week',
        key,
        label: getWeekLabel(data.start, now),
        diaries: data.diaries,
      });
    });

    const monthsMap = new Map<string, { year: number; month: number; diaries: typeof diaries }>();
    diaries.forEach((diary) => {
      const date = new Date(diary.created_at);
      if (date <= thirtyDaysAgo) {
        const key = `month-${date.getFullYear()}-${date.getMonth() + 1}`;
        if (!monthsMap.has(key)) {
          monthsMap.set(key, { year: date.getFullYear(), month: date.getMonth(), diaries: [] });
        }
        monthsMap.get(key)!.diaries.push(diary);
      }
    });

    monthsMap.forEach((data, key) => {
      const date = new Date(data.year, data.month, 1);
      monthGroups.push({
        type: 'month',
        key,
        label: date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' }),
        diaries: data.diaries,
      });
    });

    return [...dayGroups, ...weekGroups, ...monthGroups];
  }, [diaries]);

  const selectedLabel = useMemo(() => {
    const group = dateGroups.find((g) => g.key === selectedKey);
    return group?.label || '';
  }, [dateGroups, selectedKey]);

  return (
    <div className="min-h-screen bg-bg-warm flex">
      {/* Left Sidebar */}
      <aside className="w-56 bg-white border-r border-gray-100 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-100">
          <h1 className="text-lg font-bold text-text-primary tracking-tight">灵感碎片</h1>
          <p className="text-xs text-text-muted mt-0.5">{currentUser?.email?.split('@')[0] || '用户'}</p>
        </div>

        {/* Date List */}
        <div className="flex-1 overflow-y-auto py-2">
          {isLoading ? (
            <div className="px-4 py-2 text-sm text-text-muted">加载中...</div>
          ) : dateGroups.length === 0 ? (
            <p className="text-sm text-text-muted text-center py-8">暂无记录</p>
          ) : (
            <div className="px-2">
              {dateGroups.map((group) => {
                const isSelected = selectedKey === group.key;
                const totalCount = group.diaries.length;

                return (
                  <button
                    key={group.key}
                    onClick={() => setSelectedKey(group.key)}
                    className={`w-full px-3 py-2.5 text-left rounded-lg mb-0.5 flex items-center justify-between transition ${
                      isSelected ? 'bg-primary/10 text-primary' : 'hover:bg-gray-50 text-text-primary'
                    }`}
                  >
                    <div>
                      <p className={`text-sm ${isSelected ? 'font-medium' : ''}`}>{group.label}</p>
                      {group.subLabel && <p className="text-xs text-text-muted">{group.subLabel}</p>}
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-primary text-white' : 'bg-gray-100 text-text-muted'
                    }`}>
                      {totalCount}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Settings */}
        <div className="p-3 border-t border-gray-100">
          <Link
            to="/settings"
            className="flex items-center gap-2 px-3 py-2 text-sm text-text-secondary hover:text-primary hover:bg-gray-50 rounded-lg transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            设置
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 pb-24">
        {/* Header */}
        <header className="sticky top-0 bg-bg-warm/95 backdrop-blur-md z-10 px-6 py-4 border-b border-gray-100/50">
          <h2 className="text-xl font-semibold text-text-primary">{selectedLabel}</h2>
          <p className="text-sm text-text-muted mt-0.5">{diariesForSelected.length} 条灵感</p>
        </header>

        {/* Diary List */}
        <div className="p-6">
          {isLoading ? (
            <div className="text-center py-20">
              <div className="w-8 h-8 mx-auto border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : diariesForSelected.length === 0 ? (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-base font-medium text-text-primary mb-1">还没有灵感</h3>
              <p className="text-sm text-text-muted">点击右下角记录你的想法</p>
            </div>
          ) : (
            <div className="space-y-3">
              {diariesForSelected.map((diary, index) => (
                <div
                  key={diary.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <DiaryCard diary={diary} />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* FAB */}
      <Link
        to="/editor"
        className="fixed right-6 bottom-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 hover:scale-105 active:scale-95"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
        </svg>
      </Link>
    </div>
  );
}

function getWeekNumber(date: Date): number {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
}

function getWeekStart(date: Date): Date {
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(date.getFullYear(), date.getMonth(), diff);
}

function getWeekLabel(weekStart: Date, now: Date): string {
  const thisWeekStart = getWeekStart(now);
  const lastWeekStart = new Date(thisWeekStart.getTime() - 7 * 86400000);

  if (weekStart.getTime() === thisWeekStart.getTime()) {
    return '本周';
  } else if (weekStart.getTime() === lastWeekStart.getTime()) {
    return '上周';
  } else {
    return `${weekStart.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })} 周`;
  }
}
