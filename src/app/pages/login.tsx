import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { Shield, Lock, Mail, Eye, EyeOff, Fingerprint, Database, AlertCircle, Info } from "lucide-react";
import { useDocumentTitle } from "@/app/utils/document-title";
import { loginUser } from "@/app/utils/auth";

export function Login() {
  useDocumentTitle("Нэвтрэх");
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check for message from redirect
    const state = location.state as { message?: string } | null;
    if (state?.message) {
      setInfo(state.message);
    }
  }, [location]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);

    // Simple validation
    if (!email || !password) {
      setError("Имэйл болон нууц үгээ оруулна уу");
      setLoading(false);
      return;
    }

    // Attempt login
    const result = loginUser(email, password);
    
    if (result.success) {
      // Redirect to home after successful login
      setTimeout(() => {
        navigate("/dashboard");
        window.location.reload(); // Reload to update navigation
      }, 500);
    } else {
      setError(result.message);
      setLoading(false);
    }
  };

  return (
    <main id="main-content" className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-blue-50 via-green-50 to-purple-50">
      <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Security Information */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-blue-100 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-gray-900">Нууцлал & Аюулгүй Байдал</h2>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Database className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">Блокчэйн технологи</h3>
                <p className="text-sm text-gray-600">
                  Таны эмнэлгийн болон сэтгэл санааны мэдээлэл блокчэйн дээр шифрлэгдэж, 
                  өөрчлөх боломжгүй хадгалагдана. Зөвхөн та өөрөө эрхээ олгосон тохиолдолд 
                  мэргэжилтнүүд хандах эрхтэй.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Fingerprint className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">Биометрик баталгаажуулалт</h3>
                <p className="text-sm text-gray-600">
                  Таны мэдээллийг хэн ч үзэж, хулгайлах боломжгүй. Биометрик нэвтрэлт 
                  болон давхар баталгаажуулалт ашигладаг.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Lock className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">End-to-End шифрлэлт</h3>
                <p className="text-sm text-gray-600">
                  Бүх мэдээлэл таны төхөөрөмж дээр шифрлэгдэж, сервер рүү илгээгдэнэ. 
                  Зөвхөн та өөрөө өөрийн түлхүүрээр нээж унших эрхтэй.
                </p>
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
              <p className="text-sm text-blue-800">
                <strong>Анхаар:</strong> Бид таны хувийн мэдээллийг гуравдагч этгээдэд 
                хэзээ ч дамжуулахгүй. Таны нууцлал бидний хамгийн чухал зорилго юм.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="bg-white rounded-3xl p-8 border border-blue-100 shadow-xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-gray-900 mb-2">Нэвтрэх</h1>
            <p className="text-gray-600">Хувийн самбар, үнэлгээний түүх зэрэгт хандах</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Info Message */}
            {info && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-900">{info}</p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-900">{error}</p>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                Имэйл хаяг
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@email.com"
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500"
                  aria-label="Имэйл хаяг оруулна уу"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm text-gray-700 mb-2">
                Нууц үг
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500"
                  aria-label="Нууц үг оруулна уу"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                  aria-label={showPassword ? "Нууц үг нуух" : "Нууц үг харуулах"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-4 focus:ring-blue-300"
                />
                <span className="text-gray-600">Сануулах</span>
              </label>
              <button
                type="button"
                className="text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded px-1"
              >
                Нууц үг мартсан?
              </button>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/30 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Нэвтрэх
            </button>

            <div className="text-center">
              <span className="text-gray-600">Бүртгэлгүй юу? </span>
              <Link
                to="/register"
                className="text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded px-1"
              >
                Бүртгүүлэх
              </Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}