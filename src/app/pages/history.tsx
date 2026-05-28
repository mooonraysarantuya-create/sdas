import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getAssessmentHistory, deleteAssessment, type AssessmentResult } from "@/app/utils/storage";
import { Calendar, TrendingDown, TrendingUp, Minus, Trash2, Eye } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { format } from "date-fns";
import { useDocumentTitle } from "@/app/utils/document-title";

export function History() {
  useDocumentTitle("Үнэлгээний түүх");
  const [history, setHistory] = useState<AssessmentResult[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    const assessments = getAssessmentHistory();
    setHistory(assessments);
  };

  const handleDelete = (id: string) => {
    if (confirm("Энэ үнэлгээг устгах уу?")) {
      deleteAssessment(id);
      loadHistory();
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Бага": return "text-green-600 bg-green-50 border-green-200";
      case "Бага зэрэг": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "Дунд зэрэг": return "text-orange-600 bg-orange-50 border-orange-200";
      case "Дунд-Ноцтой": return "text-red-600 bg-red-50 border-red-200";
      case "Ноцтой": return "text-red-700 bg-red-100 border-red-300";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getTrendIcon = () => {
    if (history.length < 2) return <Minus className="w-5 h-5 text-gray-400" />;
    
    const latest = history[0].score;
    const previous = history[1].score;
    
    if (latest < previous) return <TrendingDown className="w-5 h-5 text-green-500" />;
    if (latest > previous) return <TrendingUp className="w-5 h-5 text-red-500" />;
    return <Minus className="w-5 h-5 text-gray-400" />;
  };

  // Prepare chart data
  const chartData = history
    .slice(0, 10)
    .reverse()
    .map(item => ({
      date: format(new Date(item.date), 'MM/dd'),
      score: item.score
    }));

  return (
    <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Үнэлгээний түүх</h1>
        <p className="text-gray-600">
          Таны өмнөх үнэлгээнүүдийн бүртгэл болон явцыг харах
        </p>
      </div>

      {history.length === 0 ? (
        <div className="bg-white rounded-3xl border border-blue-100 p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-gray-900 mb-2">Үнэлгээний түүх байхгүй байна</h2>
          <p className="text-gray-600 mb-6">
            Эхний үнэлгээгээ өгөөд эхэлцгээе
          </p>
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/30"
          >
            Үнэлгээ өгөх
          </Link>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-2xl border border-blue-100 p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Сүүлийн үнэлгээ</span>
                {getTrendIcon()}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {history[0].score}
              </div>
              <div className={`inline-block px-3 py-1 rounded-lg text-sm border ${getSeverityColor(history[0].severity)}`}>
                {history[0].severity}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-blue-100 p-6">
              <div className="text-sm text-gray-600 mb-2">Дундаж оноо</div>
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {(history.reduce((sum, item) => sum + item.score, 0) / history.length).toFixed(1)}
              </div>
              <div className="text-sm text-gray-500">
                Нийт {history.length} үнэлгээ
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-blue-100 p-6">
              <div className="text-sm text-gray-600 mb-2">Хамгийн сүүлд</div>
              <div className="text-xl font-bold text-gray-900 mb-1">
                {format(new Date(history[0].date), 'yyyy/MM/dd')}
              </div>
              <div className="text-sm text-gray-500">
                {format(new Date(history[0].date), 'HH:mm')}
              </div>
            </div>
          </div>

          {/* Chart */}
          {history.length > 1 && (
            <div className="bg-white rounded-3xl border border-blue-100 p-8 mb-8">
              <h2 className="text-gray-900 mb-6">Явцын график</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    domain={[0, 27]}
                    stroke="#6b7280"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* History List */}
          <div className="bg-white rounded-3xl border border-blue-100 p-8">
            <h2 className="text-gray-900 mb-6">Бүх үнэлгээнүүд</h2>
            <div className="space-y-4">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">{item.score}</div>
                      <div className="text-xs text-gray-500">оноо</div>
                    </div>
                    
                    <div>
                      <div className={`inline-block px-3 py-1 rounded-lg text-sm border mb-2 ${getSeverityColor(item.severity)}`}>
                        {item.severity} түвшин
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        {format(new Date(item.date), 'yyyy оны MM сарын dd, HH:mm')}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to="/results"
                      state={{ score: item.score, answers: item.answers }}
                      className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300"
                      aria-label={`${format(new Date(item.date), 'yyyy оны MM сарын dd')}-ны үнэлгээний үр дүнг харах`}
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Харах</span>
                    </Link>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors focus:outline-none focus:ring-4 focus:ring-red-300"
                      aria-label={`${format(new Date(item.date), 'yyyy оны MM сарын dd')}-ны үнэлгээг устгах`}
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Устгах</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </main>
  );
}