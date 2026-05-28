import { useState, useEffect, useMemo } from "react";
import { useNavigate, Link } from "react-router";
import { useDocumentTitle } from "@/app/utils/document-title";
import { getAssessmentHistory } from "@/app/utils/storage";
import { getAuthState } from "@/app/utils/auth";
import { ExerciseDialog } from "@/app/components/ExerciseDialog";
import { AudioPlayer } from "@/app/components/AudioPlayer";
import {
  Wind, Sunrise, Moon, Heart, Brain, BookOpen,
  Calendar, TrendingUp, CheckCircle2, AlertCircle,
  Headphones, Play
} from "lucide-react";
import {
  ResponsiveContainer, LineChart, CartesianGrid,
  XAxis, YAxis, Tooltip, Line
} from "recharts";

export function Dashboard() {
  useDocumentTitle("Хувийн самбар");
  const navigate = useNavigate();
  const authState = getAuthState();
  const [timeRange, setTimeRange] = useState<"week" | "month">("week");
  const history = getAssessmentHistory();
  const [selectedExercise, setSelectedExercise] = useState<any>(null);
  const [selectedAudio, setSelectedAudio] = useState<any>(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authState.isAuthenticated) {
      navigate("/login", { state: { message: "Самбар хэсэгт хандахын тулд нэвтэрнэ үү" } });
    }
  }, [authState.isAuthenticated, navigate]);

  // Don't render if not authenticated
  if (!authState.isAuthenticated) {
    return null;
  }

  // Process history data for charts
  const chartData = useMemo(() => {
    const now = new Date();
    const daysToShow = timeRange === "week" ? 7 : 30;
    const data: Array<{ date: string; score: number; label: string }> = [];

    for (let i = daysToShow - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      // Find assessments for this date
      const dayAssessments = history.filter(h => {
        const assessmentDate = new Date(h.date).toISOString().split('T')[0];
        return assessmentDate === dateStr;
      });

      // Calculate average score for the day
      const avgScore = dayAssessments.length > 0
        ? dayAssessments.reduce((sum, a) => sum + a.score, 0) / dayAssessments.length
        : 0;

      data.push({
        date: dateStr,
        score: Math.round(avgScore),
        label: timeRange === "week" 
          ? date.toLocaleDateString('mn-MN', { weekday: 'short' })
          : `${date.getDate()}/${date.getMonth() + 1}`
      });
    }

    return data;
  }, [history, timeRange]);

  // Recommended exercises
  const exercises = [
    {
      id: 1,
      title: "5-Минутын Амарлын Бясалгал",
      description: "Гүн амьсгалын дасгал, биеийн сулралт",
      duration: "5 мин",
      icon: Wind,
      color: "blue",
      difficulty: "Хялбар"
    },
    {
      id: 2,
      title: "Өглөөний Медитаци",
      description: "Өдрийг эерэг эхлүүлэх медитаци",
      duration: "10 мин",
      icon: Sunrise,
      color: "orange",
      difficulty: "Хялбар"
    },
    {
      id: 3,
      title: "Унтахын өмнөх тайвшруулах дасгал",
      description: "Сэтгэлийг тайвшруулж, нойронд орох",
      duration: "15 мин",
      icon: Moon,
      color: "purple",
      difficulty: "Дунд"
    },
    {
      id: 4,
      title: "Талархлын дасгал",
      description: "Өдөр бүрийн талархал илэрхийлэх",
      duration: "5 мин",
      icon: Heart,
      color: "pink",
      difficulty: "Хялбар"
    },
    {
      id: 5,
      title: "Стресс бууруулах CBT дасгал",
      description: "Сэтгэцийн засахуйн техник",
      duration: "20 мин",
      icon: Brain,
      color: "green",
      difficulty: "Дунд"
    },
    {
      id: 6,
      title: "Анхаарал төвлөрөх дасгал",
      description: "Анхаарал сайжруулах бясалгал",
      duration: "10 мин",
      icon: BookOpen,
      color: "indigo",
      difficulty: "Дунд"
    }
  ];

  // Audio resources
  const audioResources = [
    {
      id: 1,
      title: "Унтлагын чанар сайжруулах",
      duration: "20 мин",
      category: "Унтлага"
    },
    {
      id: 2,
      title: "Түгшүүр бууруулах",
      duration: "15 мин",
      category: "Түгшүүр"
    },
    {
      id: 3,
      title: "Өөртөө итгэх итгэл",
      duration: "12 мин",
      category: "Өөртөө итгэх"
    },
    {
      id: 4,
      title: "Эерэг бодол",
      duration: "18 мин",
      category: "Эерэг сэтгэлгээ"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string; hover: string }> = {
      blue: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200", hover: "hover:bg-blue-100" },
      orange: { bg: "bg-orange-50", text: "text-orange-600", border: "border-orange-200", hover: "hover:bg-orange-100" },
      purple: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200", hover: "hover:bg-purple-100" },
      pink: { bg: "bg-pink-50", text: "text-pink-600", border: "border-pink-200", hover: "hover:bg-pink-100" },
      green: { bg: "bg-green-50", text: "text-green-600", border: "border-green-200", hover: "hover:bg-green-100" },
      indigo: { bg: "bg-indigo-50", text: "text-indigo-600", border: "border-indigo-200", hover: "hover:bg-indigo-100" }
    };
    return colors[color] || colors.blue;
  };

  // Calculate statistics
  const stats = useMemo(() => {
    if (history.length === 0) {
      return {
        totalAssessments: 0,
        averageScore: 0,
        trend: "neutral" as const,
        lastScore: 0
      };
    }

    const recent = history.slice(0, 5);
    const avgScore = recent.reduce((sum, h) => sum + h.score, 0) / recent.length;
    
    let trend: "up" | "down" | "neutral" = "neutral";
    if (recent.length >= 2) {
      const recentAvg = (recent[0].score + recent[1].score) / 2;
      const olderAvg = recent.slice(2).reduce((sum, h) => sum + h.score, 0) / (recent.length - 2);
      trend = recentAvg < olderAvg ? "down" : recentAvg > olderAvg ? "up" : "neutral";
    }

    return {
      totalAssessments: history.length,
      averageScore: Math.round(avgScore),
      trend,
      lastScore: recent[0]?.score || 0
    };
  }, [history]);

  return (
    <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Хувийн самбар</h1>
        <p className="text-gray-600">Өөрийн явцаа хянаж, эрүүл мэндээ сайжруулаарай</p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-8 h-8 opacity-80" />
            <div className={`px-3 py-1 rounded-full text-sm bg-white/20`}>
              {stats.totalAssessments} удаа
            </div>
          </div>
          <h3 className="text-3xl font-bold mb-1">{stats.totalAssessments}</h3>
          <p className="text-blue-100 text-sm">Нийт үнэлгээ</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <Heart className="w-8 h-8 opacity-80" />
            <div className={`px-3 py-1 rounded-full text-sm bg-white/20`}>
              {stats.lastScore}/27 оноо
            </div>
          </div>
          <h3 className="text-3xl font-bold mb-1">{stats.averageScore}</h3>
          <p className="text-green-100 text-sm">Дундаж оноо (сүүлийн 5)</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-3xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 opacity-80" />
            {stats.trend === "down" ? (
              <CheckCircle2 className="w-8 h-8" />
            ) : stats.trend === "up" ? (
              <AlertCircle className="w-8 h-8" />
            ) : (
              <div className="w-8 h-8" />
            )}
          </div>
          <h3 className="text-3xl font-bold mb-1">
            {stats.trend === "down" ? "Сайжирч байна" : stats.trend === "up" ? "Анхаарах" : "Тогтвортой"}
          </h3>
          <p className="text-purple-100 text-sm">Явцын чиг хандлага</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-3xl border border-blue-100 p-6 md:p-8 shadow-lg mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-gray-900">Сэтгэл санааны түвшин</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setTimeRange("week")}
              className={`px-4 py-2 rounded-xl text-sm transition-all ${
                timeRange === "week"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              7 хоног
            </button>
            <button
              onClick={() => setTimeRange("month")}
              className={`px-4 py-2 rounded-xl text-sm transition-all ${
                timeRange === "month"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              30 хоног
            </button>
          </div>
        </div>

        {chartData.some(d => d.score > 0) ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="label" 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                domain={[0, 90]}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  padding: '8px 12px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[300px] flex items-center justify-center text-gray-400">
            <div className="text-center">
              <Calendar className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p>Одоогоор өгөгдөл байхгүй байна</p>
              <Link to="/assessment" className="text-blue-600 hover:underline mt-2 inline-block">
                Үнэлгээ өгөх
              </Link>
            </div>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Exercises */}
        <div className="bg-white rounded-3xl border border-blue-100 p-6 md:p-8 shadow-lg">
          <h2 className="text-gray-900 mb-6">Зөвлөмж болгосон дасгалууд</h2>
          <div className="space-y-3">
            {exercises.map((exercise) => {
              const Icon = exercise.icon;
              const colors = getColorClasses(exercise.color);
              return (
                <button
                  key={exercise.id}
                  className={`w-full p-4 rounded-2xl border ${colors.border} ${colors.bg} ${colors.hover} transition-all text-left group`}
                  onClick={() => setSelectedExercise(exercise)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${colors.bg} border ${colors.border} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-gray-900 font-medium">{exercise.title}</h3>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-xs text-gray-500">{exercise.duration}</span>
                          <Play className={`w-4 h-4 ${colors.text}`} />
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{exercise.description}</p>
                      <span className="inline-block px-2 py-1 bg-white rounded-md text-xs text-gray-600">
                        {exercise.difficulty}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Audio Resources */}
        <div>
          <div className="bg-white rounded-3xl border border-blue-100 p-6 md:p-8 shadow-lg mb-6">
            <div className="flex items-center gap-3 mb-6">
              <Headphones className="w-6 h-6 text-purple-600" />
              <h2 className="text-gray-900">Аудио материал</h2>
            </div>
            <div className="space-y-3">
              {audioResources.map((audio) => (
                <button
                  key={audio.id}
                  className="w-full p-4 rounded-2xl border border-purple-100 bg-purple-50 hover:bg-purple-100 transition-all text-left group"
                  onClick={() => setSelectedAudio(audio)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-gray-900 font-medium mb-1">{audio.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <span className="px-2 py-0.5 bg-white rounded text-xs">{audio.category}</span>
                        <span>{audio.duration}</span>
                      </div>
                    </div>
                    <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center group-hover:bg-purple-300 transition-colors">
                      <Play className="w-5 h-5 text-purple-700" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-4">
            <Link
              to="/chatbot"
              className="block p-6 bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-2xl hover:shadow-xl transition-all group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">AI Зөвлөхтэй ярилцах</h3>
                  <p className="text-sm text-blue-100">Санаа зовсноо хуваалцаарай</p>
                </div>
                <Brain className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </div>
            </Link>

            <Link
              to="/assessment"
              className="block p-6 bg-gradient-to-br from-green-500 to-teal-500 text-white rounded-2xl hover:shadow-xl transition-all group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">Шинэ үнэлгээ өгөх</h3>
                  <p className="text-sm text-green-100">Өөрийн байдлаа хянах</p>
                </div>
                <CheckCircle2 className="w-8 h-8 group-hover:scale-110 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Exercise Dialog */}
      <ExerciseDialog 
        exercise={selectedExercise}
        open={selectedExercise !== null}
        onOpenChange={(open) => !open && setSelectedExercise(null)}
      />

      {/* Audio Player */}
      <AudioPlayer 
        audio={selectedAudio}
        open={selectedAudio !== null}
        onOpenChange={(open) => !open && setSelectedAudio(null)}
      />
    </main>
  );
}