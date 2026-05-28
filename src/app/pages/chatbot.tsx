import { useState, useRef, useEffect } from "react";
import { Bot, Send, Info, Heart, Sparkles } from "lucide-react";
import { useDocumentTitle } from "@/app/utils/document-title";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
}

// CBT-based responses
const getCBTResponse = (userMessage: string): string => {
  const lowerMessage = userMessage.toLowerCase();
  
  // Stress related
  if (lowerMessage.includes("стресс") || lowerMessage.includes("ачаалал") || lowerMessage.includes("их ажил")) {
    return "Стресстэй тулгарах үед таны биеийн хариу урвал нь хэвийн. Эхлээд гүнзгий амьсгал аваад, 5 зүйлийг нэрлээд, 4 зүйлийг хүрээд, 3 зүйлийг сонсоод, 2 зүйлийг үнэрлээд, 1 зүйлийг амтлаад үзээрэй. Энэ нь та одоогийн мөчид төвлөрөхөд тусална. Өдөр бүр 10-15 минут амарлын дасгал хийхийг зөвлөж байна.";
  }
  
  // Anxiety related
  if (lowerMessage.includes("түгшүүр") || lowerMessage.includes("санаа зов") || lowerMessage.includes("айж")) {
    return "Түгшүүр бол ирээдүйн талаарх бодол. Энэ мөчид юу болж байгааг анхаарч үзээрэй - та аюулгүй байгаа. Өөрийн түгшсэн бодлуудыг бичиж, тэдгээр нь бодит эсэхийг асуугаарай. Ихэнх тохиолдолд бидний санаа зовсон зүйлс тохиолдохгүй. 4-7-8 амьсгалын дасгал хийж үзээрэй: 4 секунд амьсгаа тат, 7 секунд барь, 8 секунд гарга.";
  }
  
  // Depression related
  if (lowerMessage.includes("гунигтай") || lowerMessage.includes("уйтгартай") || lowerMessage.includes("сонирхолгүй")) {
    return "Таны мэдрэмж хүлээн зөвшөөрч байгаад баярлалаа. Гунигтай мэдрэмж нь өнгөрөх болно. Жижиг зорилго тавьж эхэлцгээе - өглөө босоод, гарааа нүүрээ угаах, эрүүл хоол идэх. Өдөр бүр нэг жижиг зүйл хийж, өөртөө магтаарай. Найз эсвэл гэр бүлийнхэнтэйгээ ярилцахыг хичээгээрэй. Танд туслах хүмүүс байгаа.";
  }
  
  // Sleep problems
  if (lowerMessage.includes("унтаж чадахгүй") || lowerMessage.includes("нойр") || lowerMessage.includes("сэрэх")) {
    return "Унтлагын чанар таны сэтгэл санаанд маш чухал. Унтахын өмнө 1 цагийн өмнө гар утас, компьютер хэрэглэхгүй байхыг зөвлөж байна. Өрөөгөө харанхуй, сэрүүн байлгаарай. Өглөө босох, унтах цагаа тогтмол байлгаарай. Унтахын өмнө номоор уншаад, сул дасгал хийж болно. Кофе, цай нь өдрийн эхний хагаст л уух.";
  }
  
  // Social isolation
  if (lowerMessage.includes("ганцаардсан") || lowerMessage.includes("найзгүй") || lowerMessage.includes("хүмүүс")) {
    return "Ганцаардсан мэдрэмж маш хэцүү байдаг. Гэхдээ хүмүүстэй холбогдох нь танд чадах. Эхний алхмыг жижиг байлгаарай - гэр бүлдээ утасдах, ангийн хамт олонтойгоо кофе уух, сонирхлын бүлэгт нэгдэх. Сошиал медиад бага цаг зарцуулж, биечлэн уулзахыг илүүд үзээрэй. Та үнэ цэнэтэй хүн бөгөөд танд анхаарал хандуулах хүмүүс олон.";
  }
  
  // Self-esteem
  if (lowerMessage.includes("өөртөө итгэлгүй") || lowerMessage.includes("бүтэлгүй") || lowerMessage.includes("муу")) {
    return "Та өөртөө хатуу ханддаг бололтой. Найзаасаа өөртөө хандаж байгаа шигээ өөртөө хандаж үз дээ. Өдөр бүр гурван зүйлийг бичээрэй - өнөөдөр би юу сайн хийсэн? Миний давуу тал юу вэ? Би юунд талархаж байна? Өөрийн алдаа бол хүний хэвийн хэсэг - алдаанаас суралцаж, өөрийгөө хүлээн зөвшөөрөөрөй.";
  }
  
  // Study/work pressure
  if (lowerMessage.includes("сургууль") || lowerMessage.includes("шалгалт") || lowerMessage.includes("суралцах")) {
    return "Суралцах ачаалал үнэхээр их байж болно. Том зорилгоо жижиг хэсгүүдэд хувааж, нэг нэгээр нь хий. 25 минут суралцаад, 5 минут завсарлах Pomodoro техникийг ашиглаж үзээрэй. Өглөө хамгийн чухал зүйлээ эхэлж хий. Бүх зүйлийг төгс хийх шаардлагагүй - 'хангалттай сайн' нь ихэвчлэн хангалттай байдаг.";
  }
  
  // Default encouraging response
  return "Өөрийн мэдрэмжээ хуваалцсанд баярлалаа. Таны сэтгэл санаа чухал. Хэрэв танд зөвлөгөө хэрэгтэй бол асуугаарай эсвэл мэргэжилтнээс тусламж авахыг зөвлөж байна. Өдөр бүрийн жижиг эерэг өөрчлөлтүүд том үр дүнд хүргэдэг. Чи чадна! 💪";
};

export function Chatbot() {
  useDocumentTitle("AI Зөвлөх");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Сайн байна уу! Би таны сэтгэл санааны дэмжлэг үзүүлэх AI зөвлөх. Танд хэрхэн туслах вэ?",
      sender: "ai",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking and respond
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getCBTResponse(input),
        sender: "ai",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    "Стресстэй хэрхэн тэмцэх вэ?",
    "Унтаж чадахгүй байна",
    "Түгшүүртэй байна",
    "Ганцаардсан мэдрэмж",
  ];

  return (
    <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 mb-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">AI Зөвлөх</h1>
            <p className="text-purple-100 text-sm">Сэтгэцийн Засахуйн Эмчилгээнд (CBT) суурилсан</p>
          </div>
        </div>
        
        <div className="flex items-start gap-2 p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
          <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-white">
            <strong>Анхаар:</strong> Энэ бол AI-аас хариулж байна. Ноцтой тохиолдолд мэргэжлийн эмч, 
            сэтгэл зүйчид хандаарай. Яаралтай: 70119090, 103
          </p>
        </div>
      </div>

      {/* Quick Questions */}
      {messages.length <= 1 && (
        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-3">Түгээмэл асуултууд:</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => setInput(question)}
                className="p-3 text-left bg-white border border-blue-100 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all text-sm text-gray-700"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <div className="bg-white rounded-3xl border border-blue-100 shadow-lg mb-6 overflow-hidden">
        <div className="h-[500px] overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.sender === "ai" 
                  ? "bg-gradient-to-br from-purple-400 to-pink-400" 
                  : "bg-gradient-to-br from-blue-500 to-green-500"
              }`}>
                {message.sender === "ai" ? (
                  <Bot className="w-5 h-5 text-white" />
                ) : (
                  <Heart className="w-5 h-5 text-white" />
                )}
              </div>
              
              <div className={`flex-1 max-w-[80%] ${message.sender === "user" ? "items-end" : "items-start"} flex flex-col`}>
                {message.sender === "ai" && (
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-purple-600 font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      AI-аас хариулж байна
                    </span>
                  </div>
                )}
                <div className={`px-4 py-3 rounded-2xl ${
                  message.sender === "ai"
                    ? "bg-gray-100 text-gray-800 rounded-tl-sm"
                    : "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-tr-sm"
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
                <span className="text-xs text-gray-400 mt-1">
                  {message.timestamp.toLocaleTimeString('mn-MN', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="px-4 py-3 bg-gray-100 rounded-2xl rounded-tl-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-blue-100 p-4 bg-gray-50">
          <div className="flex gap-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Мэдрэмжээ бичнэ үү..."
              rows={1}
              className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:border-blue-500 resize-none"
              aria-label="Мессеж бичих"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/30 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-blue-300"
              aria-label="Мессеж илгээх"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Enter - илгээх | Shift + Enter - шинэ мөр
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
        <p className="text-sm text-yellow-800">
          <strong>Санамж:</strong> Энэ AI зөвлөх нь мэргэжлийн эмчилгээний оронд орохгүй. 
          Ноцтой эсвэл яаралтай тохиолдолд мэргэжилтэнд хандана уу.
        </p>
      </div>
    </main>
  );
}
