import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft, ChevronRight, Check, AlertTriangle, Sparkles } from "lucide-react";
import * as Progress from "@radix-ui/react-progress";
import * as RadioGroup from "@radix-ui/react-radio-group";
import * as Dialog from "@radix-ui/react-dialog";
import { saveAssessment } from "@/app/utils/storage";
import { useDocumentTitle } from "@/app/utils/document-title";

// PHQ-9 standard mental health assessment (Patient Health Questionnaire-9)
// This is a validated 9-question depression screening tool
const questions = [
  {
    id: 1,
    text: "Сүүлийн 2 долоо хоногт ямар нэгэн зүйл хийхэд сонирхол эсвэл таашаал мэдрэхгүй байсан уу?",
    category: "depression",
    standard: "PHQ-9 Q1"
  },
  {
    id: 2,
    text: "Сүүлийн 2 долоо хоногт гутарсан, сэтгэл гутралд автсан, эсвэл найдваргүй мэдэрсэн үү?",
    category: "depression",
    standard: "PHQ-9 Q2"
  },
  {
    id: 3,
    text: "Сүүлийн 2 долоо хоногт унтахад бэрхшээлтэй эсвэл хэт их унтаж байсан уу?",
    category: "depression",
    standard: "PHQ-9 Q3"
  },
  {
    id: 4,
    text: "Сүүлийн 2 долоо хоногт ядарсан эсвэл эрч хүч дутмаг мэдэрч байсан уу?",
    category: "depression",
    standard: "PHQ-9 Q4"
  },
  {
    id: 5,
    text: "Сүүлийн 2 долоо хоногт хоол идэх дургүй эсвэл хэт их идэх хандлага байсан уу?",
    category: "depression",
    standard: "PHQ-9 Q5"
  },
  {
    id: 6,
    text: "Сүүлийн 2 долоо хоногт өөрийгөө муу мэдрэх - эсвэл өөрийгөө бүтэлгүйтсэн, эсвэл гэр бүл эсвэл өөрийн хувьд их муу байсан гэж мэдэрсэн үү?",
    category: "depression",
    standard: "PHQ-9 Q6"
  },
  {
    id: 7,
    text: "Сүүлийн 2 долоо хоногт зүйлд анхаарлаа төвлөрүүлэхэд хүндрэлтэй байсан уу? Жишээ нь: сонин унших эсвэл телевиз үзэх?",
    category: "depression",
    standard: "PHQ-9 Q7"
  },
  {
    id: 8,
    text: "Сүүлийн 2 долоо хоногт бусад хүмүүс анзаарахаар хөдөлж эсвэл ярьж удаан байсан уу? Эсвэл эсрэгээр - хэт их сандарч, ядарч, ердийнхөөсөө илүү хөдөлгөөнтэй байсан уу?",
    category: "depression",
    standard: "PHQ-9 Q8"
  },
  {
    id: 9,
    text: "Сүүлийн 2 долоо хоногт өөрийгөө гэмтээх эсвэл үхсөн нь дээр гэх бодол төрсөн үү?",
    category: "depression",
    standard: "PHQ-9 Q9"
  }
];

// PHQ-9 standard response options
// Scoring: 0 = Not at all, 1 = Several days, 2 = More than half the days, 3 = Nearly every day
const responses = [
  { value: "0", label: "Огт үгүй" },
  { value: "1", label: "Хэдэн өдөр" },
  { value: "2", label: "Хагасаас илүү өдөр" },
  { value: "3", label: "Бараг өдөр бүр" }
];

const QUESTIONS_PER_PAGE = 3; // Show 3 questions per page for better focus

export function Assessment() {
  useDocumentTitle("Сэтгэл санааны үнэлгээ");
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showHighRiskDialog, setShowHighRiskDialog] = useState(false);

  const totalPages = Math.ceil(questions.length / QUESTIONS_PER_PAGE);
  const currentQuestions = questions.slice(
    currentPage * QUESTIONS_PER_PAGE,
    (currentPage + 1) * QUESTIONS_PER_PAGE
  );
  
  
  const progress = ((currentPage * QUESTIONS_PER_PAGE + Object.keys(answers).filter(k => {
    const id = parseInt(k);
    return id > currentPage * QUESTIONS_PER_PAGE && id <= (currentPage + 1) * QUESTIONS_PER_PAGE;
  }).length) / questions.length) * 100;
  
  const isLastPage = currentPage === totalPages - 1;
  const allCurrentQuestionsAnswered = currentQuestions.every(q => answers[q.id] !== undefined);

  const handleAnswer = (questionId: number, value: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleNext = () => {
    if (isLastPage && allCurrentQuestionsAnswered) {
      // Calculate total score and check for high risk
      const totalScore = Object.values(answers).reduce((sum, val) => sum + parseInt(val), 0);
      
      // Check if question 9 (self-harm thoughts) has a high score
      const suicidalThoughtsScore = parseInt(answers[9] || "0");
      
      if (suicidalThoughtsScore >= 2 || totalScore >= 20) {
        setShowHighRiskDialog(true);
      } else {
        saveAndNavigateToResults(totalScore);
      }
    } else if (allCurrentQuestionsAnswered) {
      setCurrentPage(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const saveAndNavigateToResults = (totalScore: number) => {
    const savedResult = saveAssessment(totalScore, answers);
    navigate("/results", { state: { score: totalScore, answers, assessmentId: savedResult.id } });
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEmergencyContinue = () => {
    const totalScore = Object.values(answers).reduce((sum, val) => sum + parseInt(val), 0);
    setShowHighRiskDialog(false);
    saveAndNavigateToResults(totalScore);
  };

  return (
    <>
      <main id="main-content" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-blue-700">PHQ-9 стандарт үнэлгээ</span>
          </div>
          <h1 className="text-gray-900 mb-2">Сэтгэл санааны үнэлгээ</h1>
          <p className="text-gray-600 mb-2">
            Patient Health Questionnaire-9 (PHQ-9) нь дэлхийд хамгийн өргөн хэрэглэгддэг хямралын үнэлгээний багаж юм
          </p>
          <p className="text-gray-600" role="status" aria-live="polite">
            Асуулт {currentPage * QUESTIONS_PER_PAGE + 1}-{Math.min((currentPage + 1) * QUESTIONS_PER_PAGE, questions.length)} / {questions.length}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Хуудас {currentPage + 1} / {totalPages}
          </p>
        </div>

        {/* Progress Bar */}
        <Progress.Root
          value={progress}
          className="relative h-3 w-full overflow-hidden rounded-full bg-blue-100 mb-12"
          aria-label={`Үнэлгээний явц: ${Math.round(progress)}%`}
        >
          <Progress.Indicator
            className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </Progress.Root>

        {/* Questions */}
        <div className="space-y-6 mb-8">
          {currentQuestions.map((question, index) => (
            <div key={question.id} className="bg-white rounded-3xl border border-blue-100 p-6 md:p-8 shadow-lg">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm mb-3">
                  Асуулт {currentPage * QUESTIONS_PER_PAGE + index + 1}
                </span>
                <h2 
                  id={`question-${question.id}`}
                  className="text-gray-900 leading-relaxed"
                >
                  {question.text}
                </h2>
              </div>

              {/* Answer Options */}
              <RadioGroup.Root
                value={answers[question.id] || ""}
                onValueChange={(value) => handleAnswer(question.id, value)}
                className="grid sm:grid-cols-2 gap-3"
                aria-labelledby={`question-${question.id}`}
                aria-required="true"
              >
                {responses.map((response) => (
                  <RadioGroup.Item
                    key={response.value}
                    value={response.value}
                    className="group flex items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all cursor-pointer data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-blue-300"
                    aria-label={response.label}
                  >
                    <div className="w-5 h-5 rounded-full border-2 border-gray-300 group-data-[state=checked]:border-blue-500 group-data-[state=checked]:bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-white opacity-0 group-data-[state=checked]:opacity-100" />
                    </div>
                    <span className="text-sm sm:text-base text-gray-700 group-data-[state=checked]:text-blue-700">
                      {response.label}
                    </span>
                  </RadioGroup.Item>
                ))}
              </RadioGroup.Root>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentPage === 0}
            className="inline-flex items-center gap-2 px-6 py-3 text-gray-700 rounded-xl hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent focus:outline-none focus:ring-4 focus:ring-blue-300"
            aria-label="Өмнөх хуудас руу буцах"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            Өмнөх
          </button>

          <button
            onClick={handleNext}
            disabled={!allCurrentQuestionsAnswered}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/30 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:from-blue-500 disabled:hover:to-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-300"
            aria-label={isLastPage ? "Үнэлгээг дуусгах" : "Дараагийн хуудас руу шилжих"}
          >
            {isLastPage ? (
              <>
                Дуусгах
                <Check className="w-5 h-5" aria-hidden="true" />
              </>
            ) : (
              <>
                Дараах
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        {/* Help Text */}
        <div 
          className="mt-8 p-4 bg-green-50 border border-green-100 rounded-xl"
          role="note"
          aria-label="Нууцлалын мэдээлэл"
        >
          <p className="text-sm text-green-800 text-center">
            💚 Таны хариултууд бүрэн нууцлагдсан. Өөртөө үнэнч байхыг хичээгээрэй.
          </p>
        </div>
      </main>

      {/* High Risk Dialog */}
      <Dialog.Root open={showHighRiskDialog} onOpenChange={setShowHighRiskDialog}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl z-50 focus:outline-none">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <Dialog.Title className="text-2xl font-bold text-gray-900 mb-2">
                Яаралтай тусламж
              </Dialog.Title>
              <Dialog.Description className="text-gray-600">
                Таны хариултаас харахад танд яаралтай мэргэжлийн дэмжлэг хэрэгтэй байна
              </Dialog.Description>
            </div>

            <div className="space-y-4 mb-6">
              <div className="p-4 bg-red-50 border-2 border-red-200 rounded-xl">
                <h3 className="font-semibold text-red-900 mb-2">24/7 Яаралтай холбоо</h3>
                <div className="space-y-2">
                  <a 
                    href="tel:70119090"
                    className="block p-3 bg-white rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <div className="text-sm text-gray-600">Сэтгэл зүйн тусламж</div>
                    <div className="text-lg font-semibold text-red-700">70119090</div>
                  </a>
                  <a 
                    href="tel:103"
                    className="block p-3 bg-white rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <div className="text-sm text-gray-600">Эмнэлгийн яаралтай</div>
                    <div className="text-lg font-semibold text-red-700">103</div>
                  </a>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <p className="text-sm text-blue-900">
                  <strong>Санаарай:</strong> Та ганцаараа биш. Мэргэжлийн тусламж авах нь эрч хүч шаарддаг зоригт алхам юм.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={handleEmergencyContinue}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                Үр дүн үзэх
              </button>
              <Dialog.Close asChild>
                <button
                  className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors focus:outline-none focus:ring-4 focus:ring-gray-300"
                >
                  Хаах
                </button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}