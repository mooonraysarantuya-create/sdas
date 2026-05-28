import { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Play, Pause, RotateCcw, Check } from "lucide-react";

interface Exercise {
  id: number;
  title: string;
  description: string;
  duration: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  difficulty: string;
  steps?: string[];
  benefits?: string[];
}

interface ExerciseDialogProps {
  exercise: Exercise | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ExerciseDialog({ exercise, open, onOpenChange }: ExerciseDialogProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  // Exercise details with steps
  const exerciseDetails: Record<number, { steps: string[]; benefits: string[] }> = {
    1: {
      steps: [
        "Тав тухтай суух буюу хэвтэх",
        "Нүдээ аньж, гүн амьсгал ав",
        "4 тоолоод амьсгаа ав",
        "7 тоолоод амьсгаа барь",
        "8 тоолоод амьсгаа гаргах",
        "5 удаа давтах"
      ],
      benefits: [
        "Стресс багасгана",
        "Биеийн сулралт",
        "Нойрны чанар сайжруулна"
      ]
    },
    2: {
      steps: [
        "Өглөө босоод шууд суух",
        "Нүдээ аньж 3 удаа гүн амьсгал ав",
        "Өнөөдрийн зорилгоо бодох",
        "Талархлаа илэрхийлэх",
        "Эерэг сэтгэлгээтэй эхлэх"
      ],
      benefits: [
        "Өдрийг эерэг эхлүүлнэ",
        "Анхаарал төвлөрнө",
        "Зорилготой болно"
      ]
    },
    3: {
      steps: [
        "Унтахын өмнө гэрэлээ бүдгэрүүлэх",
        "Биеийн бүх хэсгийг ээлжлэн сулруулах",
        "Гүн, удаан амьсгал ав",
        "Өдрийн стрессээ гаргах",
        "Тайван санаа зовоосон хүртэл үргэлжлүүлэх"
      ],
      benefits: [
        "Унтахад хялбар болно",
        "Нойрны чанар дээшилнэ",
        "Өглөө сэргэлэн босно"
      ]
    },
    4: {
      steps: [
        "Өглөө эсвэл орой 5 минут зарцуулах",
        "3 зүйл бич: өнөөдөр юунд талархаж байна",
        "Яагаад талархаж байгаагаа бодох",
        "Бичсэнээ уншиж, мэдрэмжээ мэдрэх",
        "Өдөр бүр үргэлжлүүлэх"
      ],
      benefits: [
        "Эерэг сэтгэлгээ бий болно",
        "Сэтгэл санаа сайжирна",
        "Амьдралын чанар өснө"
      ]
    },
    5: {
      steps: [
        "Өөрийн сөрөг бодлыг олох",
        "Тэр бодол үнэн эсэхийг асуух",
        "Баримт нотолгоо эрэх",
        "Өөр өнцгөөс харах",
        "Илүү эерэг, бодитой бодолд солих"
      ],
      benefits: [
        "Сөрөг бодол багасна",
        "Бодитой харах",
        "Стресс багасна"
      ]
    },
    6: {
      steps: [
        "Тав тухтай суух",
        "Нэг зүйлд анхаарлаа төвлөрүүлэх (жишээ нь амьсгал)",
        "Санаа алдарч байвал буцааж ирүүлэх",
        "10 минут хийх",
        "Өдөр бүр дадлагажуулах"
      ],
      benefits: [
        "Анхаарал төвлөрнө",
        "Тайван болно",
        "Сэтгэлийн тогтвортой байдал"
      ]
    }
  };

  const currentDetails = exercise ? exerciseDetails[exercise.id] : null;
  const totalMinutes = exercise ? parseInt(exercise.duration) : 0;

  useEffect(() => {
    if (open) {
      setIsRunning(false);
      setTimeLeft(totalMinutes * 60);
      setIsCompleted(false);
    }
  }, [open, totalMinutes]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = totalMinutes > 0 ? ((totalMinutes * 60 - timeLeft) / (totalMinutes * 60)) * 100 : 0;

  if (!exercise) return null;

  const Icon = exercise.icon;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-50">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                <Icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <Dialog.Title className="text-gray-900 text-2xl font-bold">
                  {exercise.title}
                </Dialog.Title>
                <Dialog.Description className="text-gray-600 text-sm mt-1">
                  {exercise.description}
                </Dialog.Description>
              </div>
            </div>
            <Dialog.Close className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <X className="w-5 h-5 text-gray-600" />
            </Dialog.Close>
          </div>

          {/* Timer Section */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 mb-6">
            <div className="text-center mb-4">
              <div className="text-5xl font-bold text-gray-900 mb-2">
                {formatTime(timeLeft)}
              </div>
              <div className="text-sm text-gray-600">
                {exercise.duration} хугацаа
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-6">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => {
                  setTimeLeft(totalMinutes * 60);
                  setIsRunning(false);
                  setIsCompleted(false);
                }}
                className="w-12 h-12 rounded-full bg-white border border-gray-200 hover:border-gray-300 flex items-center justify-center transition-all"
              >
                <RotateCcw className="w-5 h-5 text-gray-600" />
              </button>
              
              <button
                onClick={() => setIsRunning(!isRunning)}
                disabled={isCompleted}
                className={`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg ${
                  isCompleted
                    ? "bg-green-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-500 to-purple-500 hover:shadow-xl"
                }`}
              >
                {isCompleted ? (
                  <Check className="w-8 h-8 text-white" />
                ) : isRunning ? (
                  <Pause className="w-8 h-8 text-white" />
                ) : (
                  <Play className="w-8 h-8 text-white ml-1" />
                )}
              </button>

              <div className="w-12" />
            </div>

            {isCompleted && (
              <div className="mt-4 text-center">
                <p className="text-green-600 font-semibold">Баяр хүргэе! Та дасгалаа дуусгалаа 🎉</p>
              </div>
            )}
          </div>

          {/* Steps */}
          {currentDetails && (
            <div className="mb-6">
              <h3 className="text-gray-900 font-semibold mb-4">Дасгалын алхамууд:</h3>
              <div className="space-y-3">
                {currentDetails.steps.map((step, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Benefits */}
          {currentDetails && (
            <div>
              <h3 className="text-gray-900 font-semibold mb-4">Ашиг тус:</h3>
              <div className="grid gap-3">
                {currentDetails.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-green-50 border border-green-100 rounded-xl">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="px-3 py-1 bg-gray-100 rounded-full">{exercise.difficulty}</span>
              <span className="px-3 py-1 bg-gray-100 rounded-full">{exercise.duration}</span>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
