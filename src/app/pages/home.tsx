import { Link } from "react-router";
import { Brain, Shield, Heart, ArrowRight, Sparkles, Users, TrendingUp, History as HistoryIcon } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { useDocumentTitle } from "@/app/utils/document-title";

export function Home() {
  useDocumentTitle("Нүүр хуудас");

  return (
    <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <section aria-labelledby="hero-heading" className="grid lg:grid-cols-2 gap-12 items-center mb-20">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-blue-700">AI хөтлөгч систем</span>
          </div>
          
          <h1 id="hero-heading" className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Сэтгэцийн эрүүл мэндээ
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-green-500"> анхаар</span>
          </h1>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            Оюутнуудын сэтгэл санааны эрүүл мэндийг хянах, дэмжлэг үзүүлэх AI систем. 
            Та өөрийн мэдрэмжээ хүлээн зөвшөөрч, тусламж авах эхлэлийг хийх эрхтэй.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/assessment"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 focus:outline-none focus:ring-4 focus:ring-blue-300"
              aria-label="Сэтгэл санааны үнэлгээ эхлүүлэх"
            >
              Үнэлгээ эхлүүлэх
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            
            <Link
              to="/resources"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-xl hover:bg-gray-50 transition-colors border border-gray-200 focus:outline-none focus:ring-4 focus:ring-blue-300"
              aria-label="Сэтгэцийн эрүүл мэндийн материал үзэх"
            >
              Материал үзэх
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-green-200 rounded-3xl blur-3xl opacity-30"></div>
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758797316117-8d133af25f8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMHN0dWRlbnQlMjBtZWRpdGF0aW9uJTIwY2FsbXxlbnwxfHx8fDE3Njk4Mzc5ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Peaceful meditation"
            className="relative rounded-3xl shadow-2xl w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8 mb-20">
        <div className="bg-white p-8 rounded-2xl border border-blue-100 hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
            <Brain className="w-6 h-6 text-blue-500" />
          </div>
          <h3 className="mb-3 text-gray-900">AI шинжилгээ</h3>
          <p className="text-gray-600">
            Хиймэл оюуны тусламжтайгаар таны сэтгэл санааны байдлыг үнэлж, зөвлөмж өгнө.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-green-100 hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
            <Shield className="w-6 h-6 text-green-500" />
          </div>
          <h3 className="mb-3 text-gray-900">Нууцлал хамгаалалт</h3>
          <p className="text-gray-600">
            Таны мэдээлэл бүрэн нууцлагдсан, найдвартай хадгалагдана.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-purple-100 hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-4">
            <Heart className="w-6 h-6 text-purple-500" />
          </div>
          <h3 className="mb-3 text-gray-900">24/7 Дэмжлэг</h3>
          <p className="text-gray-600">
            Хэзээ ч тусламж, зөвлөгөө авах боломжтой. Та ганцаараа биш.
          </p>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="grid md:grid-cols-2 gap-8 mb-20">
        <Link
          to="/dashboard"
          className="group bg-gradient-to-br from-green-500 to-teal-500 rounded-3xl p-8 text-white hover:shadow-2xl transition-all"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </div>
          <h3 className="mb-2">Хувийн самбар</h3>
          <p className="text-green-100">
            Өөрийн явцаа хянах, дасгал хийх, график үзэх
          </p>
        </Link>

        <Link
          to="/professionals"
          className="group bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-8 text-white hover:shadow-2xl transition-all"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </div>
          <h3 className="mb-2">Мэргэжилтнүүд</h3>
          <p className="text-purple-100">
            Туршлагатай сэтгэл зүйч, эмч нарын мэдээлэл үзэх, цаг товлох
          </p>
        </Link>
      </section>

      <section className="grid md:grid-cols-2 gap-8 mb-20">
        <Link
          to="/chatbot"
          className="group bg-gradient-to-br from-blue-500 to-indigo-500 rounded-3xl p-8 text-white hover:shadow-2xl transition-all"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6" />
            </div>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </div>
          <h3 className="mb-2">AI Зөвлөх</h3>
          <p className="text-blue-100">
            CBT суурилсан зөвлөмж, санаа зовсноо хуваалцах
          </p>
        </Link>

        <Link
          to="/history"
          className="group bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-8 text-white hover:shadow-2xl transition-all"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <HistoryIcon className="w-6 h-6" />
            </div>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </div>
          <h3 className="mb-2">Үнэлгээний түүх</h3>
          <p className="text-orange-100">
            Өмнөх үнэлгээнүүдээ харж, явцаа хянах
          </p>
        </Link>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-500 to-green-500 rounded-3xl p-12 text-center text-white">
        <h2 className="mb-4">Эхний алхам хийхэд бэлэн үү?</h2>
        <p className="text-blue-50 mb-6 max-w-2xl mx-auto">
          Өөрийн сэтгэл санааны байдлыг ойлгох, тусламж авах эхлэл нь энд эхэлнэ.
        </p>
        <Link
          to="/assessment"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
        >
          Үнэлгээ өгөх
          <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </main>
  );
}