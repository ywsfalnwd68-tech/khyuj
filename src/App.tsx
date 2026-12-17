import {
  Award,
  Bookmark,
  Calendar,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Newspaper,
  Share2,
  Check,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ArticleModal } from './components/ArticleModal';
import { PitchWidget } from './components/PitchWidget';
import {
  ACHIEVEMENTS,
  CAREER_TIMELINE,
  KOOORA_FEATURE_ARTICLE,
  MatchRecord,
  NewsArticle,
  PLAYER_INFO,
  RECENT_MATCHES,
  RELATED_NEWS,
  SEASON_STATS,
} from './data/playerData';

type ProfileTab = 'overview' | 'stats' | 'matches' | 'career' | 'news';
type MatchFilter = 'الكل' | 'دوري نجوم العراق' | 'التصفيات القارية' | 'بطولة الكأس';

const NAV_TABS: { id: ProfileTab; label: string }[] = [
  { id: 'overview', label: 'نظرة عامة' },
  { id: 'stats', label: 'الإحصائيات' },
  { id: 'matches', label: 'المباريات' },
  { id: 'career', label: 'المسيرة' },
  { id: 'news', label: 'الأخبار' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ProfileTab>('overview');
  const [selectedSeasonId, setSelectedSeasonId] = useState<string>(SEASON_STATS[0].id);
  const [matchFilter, setMatchFilter] = useState<MatchFilter>('الكل');
  const [expandedMatchId, setExpandedMatchId] = useState<string | null>(RECENT_MATCHES[0].id);
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [profileCopied, setProfileCopied] = useState(false);

  const [isFollowing, setIsFollowing] = useState<boolean>(() => {
    try {
      return localStorage.getItem('fotmob_follow_ali_muthanna') === 'true';
    } catch {
      return false;
    }
  });

  const [savedArticles, setSavedArticles] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('fotmob_saved_articles_ali');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('fotmob_follow_ali_muthanna', String(isFollowing));
    } catch {
      // ignore storage errors
    }
  }, [isFollowing]);

  useEffect(() => {
    try {
      localStorage.setItem('fotmob_saved_articles_ali', JSON.stringify(savedArticles));
    } catch {
      // ignore storage errors
    }
  }, [savedArticles]);

  const toggleSaveArticle = (id: string) => {
    setSavedArticles((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleShareProfile = async () => {
    const text = `${PLAYER_INFO.name} — ${PLAYER_INFO.club} و${PLAYER_INFO.nationalTeam} (#${PLAYER_INFO.shirtNumber})`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${PLAYER_INFO.name} | FotMob`,
          text,
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
      }
      setProfileCopied(true);
      setTimeout(() => setProfileCopied(false), 2000);
    } catch {
      setProfileCopied(true);
      setTimeout(() => setProfileCopied(false), 2000);
    }
  };

  const currentSeason = useMemo(
    () => SEASON_STATS.find((s) => s.id === selectedSeasonId) || SEASON_STATS[0],
    [selectedSeasonId]
  );

  const filteredMatches = useMemo(() => {
    if (matchFilter === 'الكل') return RECENT_MATCHES;
    return RECENT_MATCHES.filter((m) => m.competition === matchFilter);
  }, [matchFilter]);

  const alkassArticle = RELATED_NEWS[0];

  const getRatingColorClass = (rating: number) => {
    if (rating >= 8.5) return 'bg-[#16C784] text-[#07150E]';
    if (rating >= 7.7) return 'bg-[#22C55E]/20 text-[#4ADE80] border border-[#22C55E]/30';
    return 'bg-[#F59E0B]/20 text-[#FBBF24] border border-[#F59E0B]/30';
  };

  const renderMatchRow = (match: MatchRecord) => {
    const isExpanded = expandedMatchId === match.id;
    return (
      <div key={match.id} className="border-b border-white/[0.06] last:border-b-0">
        <button
          type="button"
          onClick={() => setExpandedMatchId(isExpanded ? null : match.id)}
          className="w-full text-right px-4 py-3.5 hover:bg-white/[0.03] transition-colors flex items-center justify-between gap-4 cursor-pointer"
          aria-expanded={isExpanded}
        >
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="tabular-nums">{match.date}</span>
              <span aria-hidden="true">·</span>
              <span>{match.competition}</span>
              <span aria-hidden="true">·</span>
              <span>{match.role}</span>
            </div>
            <div className="flex items-center gap-3 text-sm sm:text-base font-semibold text-white">
              <span>
                {match.isHome
                  ? `${match.team} ضد ${match.opponent}`
                  : `${match.opponent} ضد ${match.team}`}
              </span>
              <span className="font-mono tabular-nums text-slate-300 text-sm">
                ({match.score})
              </span>
              <span className="text-xs font-medium text-slate-400">· {match.result}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-4 text-xs text-slate-300 tabular-nums">
              <span>{match.minutes}&apos;</span>
              <span>أهداف: {match.goals}</span>
              <span>صناعة: {match.assists}</span>
            </div>

            <div className="flex items-center gap-2">
              <span
                aria-label={`تقييم المباراة ${match.rating}`}
                className={`min-w-[44px] text-center px-2 py-1 rounded-md text-xs font-bold font-mono tabular-nums ${getRatingColorClass(
                  match.rating
                )}`}
              >
                {match.rating.toFixed(1)}
              </span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </div>
        </button>

        {isExpanded && (
          <div className="px-4 pb-4 pt-1 bg-[#11141A] border-t border-white/[0.04]">
            <p className="text-sm text-slate-300 leading-relaxed mb-3">{match.summary}</p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
              <div className="bg-[#161920] border border-white/[0.06] rounded-lg px-3 py-2">
                <span className="block text-slate-400">الدقائق</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {match.minutes} دقيقة
                </span>
              </div>
              <div className="bg-[#161920] border border-white/[0.06] rounded-lg px-3 py-2">
                <span className="block text-slate-400">الأهداف</span>
                <span className="font-mono font-semibold text-[#16C784] tabular-nums">
                  {match.goals}
                </span>
              </div>
              <div className="bg-[#161920] border border-white/[0.06] rounded-lg px-3 py-2">
                <span className="block text-slate-400">صناعة الأهداف</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {match.assists}
                </span>
              </div>
              <div className="bg-[#161920] border border-white/[0.06] rounded-lg px-3 py-2">
                <span className="block text-slate-400">تسديدات على المرمى</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {match.shotsOnTarget}
                </span>
              </div>
              <div className="bg-[#161920] border border-white/[0.06] rounded-lg px-3 py-2">
                <span className="block text-slate-400">تمريرات مفتاحية</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {match.keyPasses}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0E1014] text-[#F3F4F6] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#12151B]/95 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            FotMob
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="التنقل الرئيسي لملف اللاعب"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#16C784] text-white font-semibold'
                      : 'border-transparent text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsFollowing((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isFollowing
                  ? 'bg-[#16C784]/15 text-[#16C784] border border-[#16C784]/40'
                  : 'bg-[#16C784] text-[#07150E] hover:bg-[#19DC92]'
              }`}
            >
              {isFollowing ? (
                <>
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>تتم المتابعة</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>متابعة اللاعب</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Player Hero Section (FotMob Signature Card) */}
        <section
          aria-label="البطاقة الرئيسية للاعب علي مثنى حسن"
          className="bg-[#161920] border border-white/[0.08] rounded-xl overflow-hidden"
        >
          <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            {/* Player Identity */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-white/10 bg-[#0E1014] shrink-0">
                {!imageFailed ? (
                  <img
                    src={PLAYER_INFO.imagePath}
                    alt={PLAYER_INFO.imageCaption}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#16C784]/20 to-[#0E1014] text-white">
                    <span className="text-3xl font-extrabold font-mono">
                      #{PLAYER_INFO.shirtNumber}
                    </span>
                    <span className="text-xs text-slate-300 mt-1">علي مثنى</span>
                  </div>
                )}
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span className="text-[#16C784] font-semibold">{PLAYER_INFO.club}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PLAYER_INFO.league}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PLAYER_INFO.nationalTeam}</span>
                </div>

                <div className="flex flex-wrap items-baseline gap-3">
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {PLAYER_INFO.name}
                  </h1>
                  <span className="text-xl sm:text-2xl font-mono font-bold text-[#16C784] tabular-nums">
                    #{PLAYER_INFO.shirtNumber}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300">
                  <span>{PLAYER_INFO.position}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {PLAYER_INFO.birthDate} ({PLAYER_INFO.currentAge} سنة)
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>القدم: {PLAYER_INFO.primaryFoot}</span>
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(KOOORA_FEATURE_ARTICLE)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#0E1014] border border-white/10 rounded-lg hover:border-[#16C784]/50 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Newspaper className="w-3.5 h-3.5 text-[#16C784]" />
                    <span>تقرير كووورة (#736809)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(alkassArticle)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#0E1014] border border-white/10 rounded-lg hover:border-[#16C784]/50 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Newspaper className="w-3.5 h-3.5 text-[#16C784]" />
                    <span>خبر قنوات الكأس (#109378)</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShareProfile}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-[#0E1014] border border-white/10 rounded-lg hover:border-white/25 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {profileCopied ? (
                      <Check className="w-3.5 h-3.5 text-[#16C784]" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" />
                    )}
                    <span>{profileCopied ? 'تم نسخ الرابط' : 'مشاركة الملف'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 4-Column Season/Career KPI Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-r border-white/[0.08] lg:pr-8 shrink-0">
              <div>
                <span className="block text-xs text-slate-400 mb-1">المباريات</span>
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white tabular-nums">
                  {PLAYER_INFO.totals.matches}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-400 mb-1">الأهداف</span>
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-[#16C784] tabular-nums">
                  {PLAYER_INFO.totals.goals}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-400 mb-1">صناعة</span>
                <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white tabular-nums">
                  {PLAYER_INFO.totals.assists}
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-400 mb-1">متوسط التقييم</span>
                <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#16C784] text-[#07150E] text-xl sm:text-2xl font-extrabold font-mono tabular-nums">
                  {PLAYER_INFO.totals.averageRating}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile/Secondary Sub-navigation Strip */}
          <div className="px-4 sm:px-8 border-t border-white/[0.07] bg-[#12151B]/60 overflow-x-auto">
            <div className="flex items-center gap-2 py-2">
              {NAV_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#16C784] text-[#07150E] font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main 2-Column FotMob Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Primary Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* STATS SECTION (Shown in Overview & Stats) */}
            {(activeTab === 'overview' || activeTab === 'stats') && (
              <section
                aria-label="الإحصائيات الرقمية"
                className="bg-[#161920] border border-white/[0.08] rounded-xl p-6 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/[0.07]">
                  <div>
                    <h2 className="text-lg font-bold text-white">إحصائيات الأداء</h2>
                    <p className="text-xs text-slate-400 mt-1">
                      {currentSeason.competition} · {currentSeason.period}
                    </p>
                  </div>

                  {/* Season / Competition Segmented Filter */}
                  <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0E1014] border border-white/[0.06] rounded-lg">
                    {SEASON_STATS.map((season) => (
                      <button
                        key={season.id}
                        type="button"
                        onClick={() => setSelectedSeasonId(season.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selectedSeasonId === season.id
                            ? 'bg-[#16C784] text-[#07150E] font-semibold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {season.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* High-Density Stat Grid (Hairline Separated, No Card-in-Card Clutter) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 gap-x-6 pb-5 border-b border-white/[0.07]">
                  <div>
                    <span className="block text-xs text-slate-400">المباريات (أساسي)</span>
                    <span className="text-xl font-bold font-mono text-white tabular-nums">
                      {currentSeason.matches}{' '}
                      <span className="text-xs font-normal text-slate-400">
                        ({currentSeason.starts})
                      </span>
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">الأهداف</span>
                    <span className="text-xl font-bold font-mono text-[#16C784] tabular-nums">
                      {currentSeason.goals}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">التمريرات الحاسمة</span>
                    <span className="text-xl font-bold font-mono text-white tabular-nums">
                      {currentSeason.assists}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">تقييم FotMob</span>
                    <span className="text-xl font-bold font-mono text-[#16C784] tabular-nums">
                      {currentSeason.rating}
                    </span>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 text-sm">
                  <div className="flex items-center justify-between py-2.5 border-b border-white/[0.06]">
                    <dt className="text-slate-400">إجمالي الدقائق الملعوبة</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      {currentSeason.minutes.toLocaleString('en-US')} دقيقة
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-white/[0.06]">
                    <dt className="text-slate-400">إجمالي المساهمات التهديفية</dt>
                    <dd className="font-mono font-semibold text-[#16C784] tabular-nums">
                      {currentSeason.goals + currentSeason.assists}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-white/[0.06]">
                    <dt className="text-slate-400">الأهداف المتوقعة (xG)</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      {currentSeason.xG}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-white/[0.06]">
                    <dt className="text-slate-400">التمريرات الحاسمة المتوقعة (xA)</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      {currentSeason.xA}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-white/[0.06]">
                    <dt className="text-slate-400">معدل الدقائق لكل هدف</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      {currentSeason.minutesPerGoal} دقيقة
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-white/[0.06]">
                    <dt className="text-slate-400">دقة التسديد على المرمى</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      {currentSeason.shotsOnTargetPct}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-white/[0.06]">
                    <dt className="text-slate-400">التمريرات المفتاحية</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      {currentSeason.keyPasses}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-white/[0.06]">
                    <dt className="text-slate-400">الانطلاقات الهجومية التقدمية</dt>
                    <dd className="font-mono font-semibold text-white tabular-nums">
                      {currentSeason.progressiveRuns}
                    </dd>
                  </div>
                </dl>
              </section>
            )}

            {/* TACTICAL PITCH & SCOUTING PROFILE (Shown in Overview & Stats) */}
            {(activeTab === 'overview' || activeTab === 'stats') && <PitchWidget />}

            {/* RECENT MATCHES LOG (Shown in Overview & Matches) */}
            {(activeTab === 'overview' || activeTab === 'matches') && (
              <section
                aria-label="سجل المباريات الأخيرة"
                className="bg-[#161920] border border-white/[0.08] rounded-xl overflow-hidden"
              >
                <div className="p-6 pb-4 border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-white">المباريات الأخيرة والتقييمات</h2>
                    <p className="text-xs text-slate-400 mt-1">
                      اضغط على أي مباراة لعرض الإحصائيات التفصيلية والملخص الفني
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0E1014] border border-white/[0.06] rounded-lg">
                    {(
                      [
                        'الكل',
                        'دوري نجوم العراق',
                        'التصفيات القارية',
                        'بطولة الكأس',
                      ] as MatchFilter[]
                    ).map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setMatchFilter(filter)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          matchFilter === filter
                            ? 'bg-[#16C784] text-[#07150E] font-semibold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  {filteredMatches.length > 0 ? (
                    filteredMatches.map(renderMatchRow)
                  ) : (
                    <div className="p-8 text-center text-sm text-slate-400">
                      لا توجد مباريات مسجلة ضمن هذا التصنيف.
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* CAREER TIMELINE (Shown in Career tab, or compact in Overview) */}
            {activeTab === 'career' && (
              <section
                aria-label="المسيرة الكروية التفصيلية"
                className="bg-[#161920] border border-white/[0.08] rounded-xl p-6 space-y-5"
              >
                <div className="pb-4 border-b border-white/[0.07]">
                  <h2 className="text-lg font-bold text-white">محطات المسيرة الكروية</h2>
                  <p className="text-xs text-slate-400 mt-1">
                    من الفئات السنية لنادي القوة الجوية (2020) إلى الفريق الأول والمنتخب العراقي
                  </p>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {CAREER_TIMELINE.map((stage) => (
                    <div key={stage.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-bold text-white">{stage.team}</h3>
                        <span className="text-xs font-mono text-[#16C784] tabular-nums">
                          {stage.period}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span>{stage.role}</span>
                        <span aria-hidden="true">·</span>
                        <span>{stage.league}</span>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{stage.highlight}</p>
                      <div className="flex items-center gap-6 pt-1 text-xs text-slate-300 font-mono tabular-nums">
                        <span>المباريات: {stage.matches}</span>
                        <span className="text-[#16C784]">الأهداف: {stage.goals}</span>
                        <span>الصناعة: {stage.assists}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* KOOORA REPORT + NEWS FEED (Shown in Overview & News) */}
            {(activeTab === 'overview' || activeTab === 'news') && (
              <section
                aria-label="أخبار وتقارير اللاعب"
                className="bg-[#161920] border border-white/[0.08] rounded-xl overflow-hidden"
              >
                <div className="p-6 pb-4 border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-white">الأخبار والتغطية الإعلامية</h2>
                    <p className="text-xs text-slate-400 mt-1">
                      تقارير كووورة وقنوات الكأس والاتحاد الآسيوي ودوري نجوم العراق
                    </p>
                  </div>
                  <span className="text-xs text-slate-400 tabular-nums">
                    7 تقارير موثقة
                  </span>
                </div>

                {/* Featured Landmark Kooora #736809 Story */}
                <div className="p-6 border-b border-white/[0.08] bg-[#12161D]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#16C784]">
                        {KOOORA_FEATURE_ARTICLE.source}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>كرة قدم · أخبار العراق</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{KOOORA_FEATURE_ARTICLE.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {KOOORA_FEATURE_ARTICLE.referenceId}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaveArticle(KOOORA_FEATURE_ARTICLE.id)}
                      className={`inline-flex items-center gap-1 text-xs cursor-pointer transition-colors ${
                        savedArticles.includes(KOOORA_FEATURE_ARTICLE.id)
                          ? 'text-[#16C784]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Bookmark
                        className="w-3.5 h-3.5"
                        fill={
                          savedArticles.includes(KOOORA_FEATURE_ARTICLE.id)
                            ? 'currentColor'
                            : 'none'
                        }
                      />
                      <span>
                        {savedArticles.includes(KOOORA_FEATURE_ARTICLE.id) ? 'محفوظ' : 'حفظ'}
                      </span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(KOOORA_FEATURE_ARTICLE)}
                    className="text-right block w-full group cursor-pointer"
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#16C784] transition-colors leading-snug">
                      {KOOORA_FEATURE_ARTICLE.title}
                    </h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                      {KOOORA_FEATURE_ARTICLE.subtitle}
                    </p>
                    <span className="inline-block mt-3 text-xs font-semibold text-[#16C784] group-hover:underline">
                      قراءة نص التقرير الكامل وبطاقة التثبيت ←
                    </span>
                  </button>
                </div>

                {/* 6 Numbered Related News Items */}
                <div className="divide-y divide-white/[0.06]">
                  {RELATED_NEWS.map((item) => {
                    const isSaved = savedArticles.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className="p-5 hover:bg-white/[0.02] transition-colors flex items-start justify-between gap-4"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveArticle(item)}
                          className="text-right flex-1 min-w-0 group cursor-pointer flex items-start gap-4"
                        >
                          <span className="font-mono text-sm font-bold text-slate-500 tabular-nums pt-0.5 shrink-0">
                            {item.index}
                          </span>
                          <div className="space-y-1.5 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                              <span className="text-slate-300 font-medium">{item.source}</span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{item.date}</span>
                              {item.referenceId && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono tabular-nums text-[#16C784]">
                                    {item.referenceId}
                                  </span>
                                </>
                              )}
                            </div>
                            <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#16C784] transition-colors leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                              {item.subtitle}
                            </p>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleSaveArticle(item.id)}
                          aria-label={isSaved ? 'إزالة من المحفوظات' : 'حفظ الخبر'}
                          className={`min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border transition-colors shrink-0 cursor-pointer ${
                            isSaved
                              ? 'border-[#16C784]/40 bg-[#16C784]/15 text-[#16C784]'
                              : 'border-white/[0.08] bg-[#0E1014] text-slate-400 hover:text-white'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Column (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Player Bio Facts Card */}
            <section
              aria-label="بطاقة المعلومات الأساسية"
              className="bg-[#161920] border border-white/[0.08] rounded-xl p-6 space-y-4"
            >
              <h2 className="text-base font-bold text-white pb-3 border-b border-white/[0.07]">
                معلومات اللاعب
              </h2>

              <dl className="divide-y divide-white/[0.06] text-sm">
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-400">الاسم الكامل</dt>
                  <dd className="font-semibold text-white">{PLAYER_INFO.name}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-400">تاريخ الميلاد</dt>
                  <dd className="font-medium text-white tabular-nums">
                    {PLAYER_INFO.birthDate} ({PLAYER_INFO.currentAge} سنة)
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-400">النادي</dt>
                  <dd className="font-semibold text-white">{PLAYER_INFO.club}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-400">المنتخب</dt>
                  <dd className="font-semibold text-white">{PLAYER_INFO.nationalTeam}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-400">المركز</dt>
                  <dd className="font-medium text-white">{PLAYER_INFO.position}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-400">رقم القميص</dt>
                  <dd className="font-mono font-bold text-[#16C784] tabular-nums">
                    #{PLAYER_INFO.shirtNumber}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-400">القدم المفضلة</dt>
                  <dd className="font-medium text-white">{PLAYER_INFO.primaryFoot}</dd>
                </div>
                <div className="flex items-center justify-between py-2.5">
                  <dt className="text-slate-400">الفئات السنية</dt>
                  <dd className="font-medium text-white">{PLAYER_INFO.youthClub}</dd>
                </div>
              </dl>
            </section>

            {/* Achievements & Honors */}
            <section
              aria-label="الإنجازات والجوائز"
              className="bg-[#161920] border border-white/[0.08] rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                <h2 className="text-base font-bold text-white">الإنجازات والألقاب</h2>
                <Award className="w-4 h-4 text-[#16C784]" />
              </div>

              <div className="divide-y divide-white/[0.06]">
                {ACHIEVEMENTS.map((item) => (
                  <div key={item.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white leading-snug">
                        {item.title}
                      </h3>
                      <span className="text-xs font-mono text-[#16C784] tabular-nums shrink-0">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{item.context}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Signing Snapshot (September 2022) */}
            <section
              aria-label="بطاقة التثبيت الرسمية"
              className="bg-[#161920] border border-white/[0.08] rounded-xl p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#16C784]">
                  محطة التثبيت الرسمية
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-400 tabular-nums">
                  <Calendar className="w-3.5 h-3.5" />
                  15 سبتمبر 2022
                </span>
              </div>
              <h2 className="text-base font-bold text-white leading-snug">
                التصعيد للفريق الأول بعمر 17 عاماً
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                أتم نادي القوة الجوية تثبيت المهاجم الشاب علي مثنى حسن بالقميص رقم 4 قادماً من
                الفئات العمرية بعد تتويجه بالمركز الأول ولقب الهداف مع منتخبات الشباب والناشئين.
              </p>
              <button
                type="button"
                onClick={() => setActiveArticle(KOOORA_FEATURE_ARTICLE)}
                className="w-full py-2 px-4 text-xs font-semibold text-white bg-[#0E1014] border border-white/10 rounded-lg hover:border-[#16C784]/50 transition-colors cursor-pointer"
              >
                فتح خبر كووورة (#736809)
              </button>
            </section>

            {/* Compact Career Summary in Overview/Other Tabs */}
            {activeTab !== 'career' && (
              <section
                aria-label="ملخص المسيرة"
                className="bg-[#161920] border border-white/[0.08] rounded-xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                  <h2 className="text-base font-bold text-white">ملخص المسيرة</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('career')}
                    className="text-xs font-medium text-[#16C784] hover:underline cursor-pointer"
                  >
                    عرض الكل
                  </button>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {CAREER_TIMELINE.map((stage) => (
                    <div key={stage.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-white">{stage.team}</span>
                        <span className="text-[11px] font-mono text-slate-400 tabular-nums shrink-0">
                          {stage.period}
                        </span>
                      </div>
                      <div className="text-xs text-slate-400">
                        {stage.role} ·{' '}
                        <span className="font-mono tabular-nums text-slate-300">
                          {stage.matches} مباراة / {stage.goals} هدف
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Official Social Accounts */}
            <section
              aria-label="الحسابات الرسمية للاعب"
              className="bg-[#161920] border border-white/[0.08] rounded-xl p-6 space-y-3"
            >
              <h2 className="text-base font-bold text-white pb-2 border-b border-white/[0.07]">
                الحسابات الرسمية للاعب
              </h2>
              <div className="space-y-2">
                {PLAYER_INFO.socials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-[#0E1014] border border-white/[0.07] hover:border-[#16C784]/40 transition-colors group"
                  >
                    <div>
                      <span className="block text-xs text-slate-400">{social.platform}</span>
                      <span
                        dir="ltr"
                        className="text-sm font-mono font-semibold text-white group-hover:text-[#16C784] transition-colors"
                      >
                        {social.handle}
                      </span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#16C784] transition-colors" />
                  </a>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </main>

      {/* Quiet Clean Footer */}
      <footer className="border-t border-white/[0.08] bg-[#12151B] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-white">FotMob</span>
            <span aria-hidden="true">·</span>
            <span>ملف اللاعب علي مثنى حسن (#4)</span>
            <span aria-hidden="true">·</span>
            <span>نادي القوة الجوية والمنتخب العراقي</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveArticle(KOOORA_FEATURE_ARTICLE)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              تقرير كووورة (#736809)
            </button>
            <button
              type="button"
              onClick={() => setActiveArticle(alkassArticle)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              خبر الكأس (#109378)
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              العودة للأعلى
            </button>
          </div>
        </div>
      </footer>

      {/* Article Reader Modal */}
      <ArticleModal
        article={activeArticle}
        isSaved={activeArticle ? savedArticles.includes(activeArticle.id) : false}
        onToggleSave={toggleSaveArticle}
        onClose={() => setActiveArticle(null)}
      />
    </div>
  );
}
