import { useLocation, Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from "recharts";
import { 
  Sparkles, 
  Heart, 
  Phone, 
  Calendar, 
  Book, 
  Users,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Video,
  MessageCircle
} from "lucide-react";
import { useDocumentTitle } from "@/app/utils/document-title";
import { getAuthState } from "@/app/utils/auth";
import * as Dialog from "@radix-ui/react-dialog";

interface LocationState {
  score: number;
  answers: Record<number, string>;
}

export function Results() {
  useDocumentTitle("Үнэлгээний үр дүн");
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState | null;

  useEffect(() => {
    if (!state?.score && state?.score !== 0) {
      navigate("/assessment");
    }
  }, [state, navigate]);

  if (!state?.score && state?.score !== 0) {
    return null;
  }

  const score = state.score;

  // PHQ-9 standard severity classification
  // Total score ranges: 0-27 (9 questions x 3 points max each)
  const getSeverityInfo = (score: number) => {
    if (score <= 4) {
      return {
        level: "Хамгийн бага",
        levelEn: "Minimal",
        color: "green",
        percentage: 15,
        description: "Хямралын шинж тэмдэг огт эсвэл маш бага.",
        message: "Таны сэтгэл санаа тогтвортой байна. Өөрийн эрүүл мэндийг хадгалахын тулд тогтмол дасгал, амралт, найз нөхөдтэй цагийг өнгөрүүлж байгаарай.",
        recommendation: "Эрүүл амьдралын хэв маягийг үргэлжлүүлнэ үү."
      };
    } else if (score <= 9) {
      return {
        level: "Бага",
        levelEn: "Mild",
        color: "green",
        percentage: 33,
        description: "Бага зэргийн хямралын шинж тэмдэг.",
        message: "Бага зэргийн шинж тэмдгүүд илэрч байна. Өөрийгөө сайжруулах, амрах цагийг нэмэгдүүлэх нь тустай.",
        recommendation: "Өдөр тутмын дасгал, амралтыг нэмэгдүүлж, стрессийг багасгана уу."
      };
    } else if (score <= 14) {
      return {
        level: "Дунд",
        levelEn: "Moderate",
        color: "yellow",
        percentage: 52,
        description: "Дунд зэргийн хямралын шинж тэмдэг.",
        message: "Дунд зэргийн шинж тэмдгүүд илэрч байна. Сэтгэл зүйчтэй зөвлөлдөх, эрүүл мэндийн мэргэжилтнээс туслалцаа авахыг зөвлөж байна.",
        recommendation: "Мэргэжлийн зөвлөгөө авах, когнитив өөрчлөлтийн эмчилгээ (CBT) эхлүүлэх."
      };
    } else if (score <= 19) {
      return {
        level: "Дунд-Ноцтой",
        levelEn: "Moderately Severe",
        color: "orange",
        percentage: 70,
        description: "Дунд-ноцтой хямралын шинж тэмдэг.",
        message: "Ноцтой шинж тэмдгүүд илэрч байна. Мэргэжлийн сэтгэл зүйч эсвэл эмчээс үзүүлэх хэрэгтэй. Та ганцаараа биш.",
        recommendation: "Яаралтай мэргэжлийн үзлэг, эмчилгээ (зөвлөгөө/эм) шаардлагатай."
      };
    } else {
      return {
        level: "Ноцтой",
        levelEn: "Severe",
        color: "red",
        percentage: 90,
        description: "Ноцтой хямралын шинж тэмдэг.",
        message: "Ноцтой шинж тэмдгүүд илэрч байна. ЯАРАЛТАЙ мэргэжлийн тусламж авах шаардлагатай. Та ганцаараа биш - мэргэжилтнүүд танд туслахад бэлэн байна.",
        recommendation: "Яаралтай психиатр эмч, эмнэлгийн тусламж ШААРДЛАГАТАЙ."
      };
    }
  };

  const severityInfo = getSeverityInfo(score);

  // Chart data
  const chartData = [
    {
      name: "Score",
      value: severityInfo.percentage,
      fill: severityInfo.color === "green" 
        ? "#10b981" 
        : severityInfo.color === "yellow" 
        ? "#f59e0b" 
        : severityInfo.color === "orange"
        ? "#f97316"
        : "#ef4444"
    }
  ];

  // AI Recommendations based on score
  const getRecommendations = (score: number) => {
    if (score <= 4) {
      return [
        {
          icon: Heart,
          title: "Тогтвортой байдлаа хадгалах",
          description: "Өдөр бүр 15-20 минут биеийн дасгал хийх, эрүүл хооллолт барих"
        },
        {
          icon: Book,
          title: "Хувийн хөгжил",
          description: "Өөрт таалагдах хобби, сонирхолтой зүйлдээ цаг гаргах"
        },
        {
          icon: Users,
          title: "Нийгмийн холбоо",
          description: "Найз нөхөд, гэр бүлийнхэнтэйгээ тогтмол уулзаж, ярилцах"
        }
      ];
    } else if (score <= 9) {
      return [
        {
          icon: Heart,
          title: "Стресс бууруулах",
          description: "Өдөр бүр 10 минут амарлын дасгал, гүн амьсгал, бясалгал хийх"
        },
        {
          icon: Book,
          title: "Унтлагын горим",
          description: "Тогтмол цагт унтаж, 7-8 цаг унтах, гар утас багасгах"
        },
        {
          icon: Calendar,
          title: "Төлөвлөлт",
          description: "Өдрийн төлөвлөгөө гаргах, жижиг зорилго тавих"
        }
      ];
    } else if (score <= 14) {
      return [
        {
          icon: Users,
          title: "Сэтгэл зүйчтэй ярилцах",
          description: "Мэргэжлийн зөвлөгөө авах, сэтгэл зүйн дэмжлэг хүлээн авах"
        },
        {
          icon: Heart,
          title: "Өдөр тутмын анхаарал",
          description: "Биеийн дасгал, эрүүл хоол, хангалттай унтлага"
        },
        {
          icon: Phone,
          title: "Дэмжлэг эрэх",
          description: "Найз, гэр бүл, эсвэл итгэдэг хүмүүстэйгээ ярилцах"
        }
      ];
    } else {
      return [
        {
          icon: AlertCircle,
          title: "Яаралтай тусламж",
          description: "Мэргэжлийн эмч, сэтгэл зүйчид яаралтай хандах шаардлагатай"
        },
        {
          icon: Phone,
          title: "Яаралтай холбоо барих",
          description: "24/7 дэмжлэг үзүүлэх утасны дугаар: 70119090, 11-21-0900"
        },
        {
          icon: Users,
          title: "Дэмжлэг эрэх",
          description: "Гэр бүл, найз нөхөд, эсвэл итгэж болох хүмүүстээ хандах"
        }
      ];
    }
  };

  const recommendations = getRecommendations(score);

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authState = getAuthState();
    setIsAuthenticated(authState.isAuthenticated);
  }, []);

  return (
    <main id="main-content" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full mb-4">
          <Sparkles className="w-4 h-4 text-blue-500" />
          <span className="text-sm text-blue-700">AI үнэлгээний дүн</span>
        </div>
        <h1 className="text-gray-900 mb-3">Таны үнэлгээний үр дүн</h1>
        <p className="text-gray-600">
          Таны хариултад үндэслэн дараах дүгнэлт гарлаа
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {/* Score Visualization */}
        <div className="bg-white rounded-3xl border border-blue-100 p-8 shadow-lg">
          <h2 className="text-gray-900 mb-6 text-center">Үнэлгээний түвшин</h2>
          
          <div className="relative h-64 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="60%"
                outerRadius="90%"
                data={chartData}
                startAngle={180}
                endAngle={0}
              >
                <PolarAngleAxis
                  type="number"
                  domain={[0, 100]}
                  angleAxisId={0}
                  tick={false}
                />
                <RadialBar
                  background
                  dataKey="value"
                  cornerRadius={10}
                  fill={chartData[0].fill}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-5xl font-bold mb-2" style={{ color: chartData[0].fill }}>
                {score}
              </div>
              <div className="text-sm text-gray-500">нийт 27-с</div>
            </div>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl mb-3"
              style={{ 
                backgroundColor: `${chartData[0].fill}20`,
                color: chartData[0].fill 
              }}
            >
              <span className="font-semibold">{severityInfo.level} түвшин</span>
            </div>
            <p className="text-gray-600 mb-2">{severityInfo.description}</p>
            <p className="text-sm text-gray-500">{severityInfo.message}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <Link
            to="/professionals"
            className="block bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all"
          >
            <Calendar className="w-10 h-10 mb-4 opacity-90" aria-hidden="true" />
            <h3 className="mb-2">Зөвлөгөө авах цаг товлох</h3>
            <p className="text-blue-100 mb-4 text-sm">
              Мэргэжлийн сэтгэл зүйчтэй ярилцаж, зөвлөгөө аваарай
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-colors">
              Цаг товлох
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </div>
          </Link>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl p-8 shadow-lg">
            <Phone className="w-10 h-10 mb-4 opacity-90" aria-hidden="true" />
            <h3 className="mb-2">Яаралтай тусламж</h3>
            <p className="text-green-100 mb-4 text-sm">
              24/7 дэмжлэг үзүүлэх утасны холбоо
            </p>
            <div className="space-y-2" role="list" aria-label="Яаралтай холбоо барих утасны дугаарууд">
              <div className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm" role="listitem">
                <div className="text-xs opacity-80">Сэтгэл зүйн тусламж</div>
                <a 
                  href="tel:70119090"
                  className="font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded"
                  aria-label="70119090 руу утасдах - Сэтгэл зүйн тусламж"
                >
                  70119090
                </a>
              </div>
              <div className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm" role="listitem">
                <div className="text-xs opacity-80">Эмнэлгийн яаралтай</div>
                <a 
                  href="tel:103"
                  className="font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded"
                  aria-label="103 руу утасдах - Эмнэлгийн яаралтай тусламж"
                >
                  103
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-white rounded-3xl border border-blue-100 p-8 shadow-lg mb-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-gray-900">AI-ын зөвлөмж</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {recommendations.map((rec, index) => {
            const Icon = rec.icon;
            return (
              <div key={index} className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border border-blue-100">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="mb-2 text-gray-900">{rec.title}</h3>
                <p className="text-sm text-gray-600">{rec.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-3xl border border-blue-100 p-8 text-center">
        <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
        <h2 className="text-gray-900 mb-3">Дараагийн алхам</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Материал хэсгээс амралт, бясалгал, эрүүл мэндийн талаар илүү ихийг үзнэ үү
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/30"
          >
            Материал үзэх
            <Book className="w-5 h-5" />
          </Link>
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-xl hover:bg-gray-50 transition-colors border border-gray-200"
          >
            Дахин үнэлгээ өгөх
          </Link>
        </div>
      </div>

      {/* Dialog for Authentication */}
      <Dialog.Root open={!isAuthenticated}>
        <Dialog.Trigger className="hidden">Open</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-8 rounded-3xl shadow-lg w-full max-w-2xl">
            <Dialog.Title className="text-gray-900 text-xl font-bold mb-4">Та нэвтрэх хэрэгтэй</Dialog.Title>
            <Dialog.Description className="text-gray-600 mb-6">
              Таны үнэлгээний үр дүнг хадгалахын тулд нэвтрэх шаардлагатай.
            </Dialog.Description>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/30"
              >
                Нэвтрэх
                <MessageCircle className="w-5 h-5" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-lg shadow-green-500/30"
              >
                Бүртгүүлүүлэх
                <Video className="w-5 h-5" />
              </Link>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}