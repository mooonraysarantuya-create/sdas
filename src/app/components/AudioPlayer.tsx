import { useState, useEffect, useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";

interface AudioResource {
  id: number;
  title: string;
  duration: string;
  category: string;
  description?: string;
}

interface AudioPlayerProps {
  audio: AudioResource | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AudioPlayer({ audio, open, onOpenChange }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Audio descriptions and guidance
  const audioContent: Record<number, { description: string; guidance: string[] }> = {
    1: {
      description: "Энэхүү аудио нь унтлагын чанарыг сайжруулахад тусалдаг тайвшруулах хөгжим, гүн амьсгалын удирдамж агуулна.",
      guidance: [
        "Орондоо хэвтээд, тав тухтай байрлуулах",
        "Гэрлээ унтрааж, тайван орчин бүрдүүлэх",
        "Гүн амьсгал ав, биеэ сулруулах",
        "Аудио удирдамжийг дагах",
        "Санаа алдарч байвал амьсгалдаа төвлөрүүлэх"
      ]
    },
    2: {
      description: "Түгшүүр, санаа зовнилыг бууруулах тусгай бясалгал, CBT техник ашигласан аудио удирдамж.",
      guidance: [
        "Тав тухтай суух буюу хэвтэх",
        "Түгшүүрийн эх үүсвэрийг тодорхойлох",
        "Биеийн мэдрэмжид анхаарах",
        "Гүн амьсгалын дасгал хийх",
        "Эерэг бодол төрүүлэх"
      ]
    },
    3: {
      description: "Өөртөө итгэх итгэлийг бэхжүүлэх, өөрийгөө хүлээн зөвшөөрөх аудио удирдамж.",
      guidance: [
        "Тайван орчинд суух",
        "Өөрийн давуу талуудыг бодох",
        "Өнгөрсөн амжилтуудаа дурсах",
        "Эерэг батламжуудыг давтах",
        "Өөртөө найдвартай болох"
      ]
    },
    4: {
      description: "Эерэг сэтгэлгээ төрүүлэх, оптимист байдлыг нэмэгдүүлэх бясалгал.",
      guidance: [
        "Талархлын дасгал эхлүүлэх",
        "Сайн зүйлсийг олж харах",
        "Өдрийн эерэг мөчүүдийг дурсах",
        "Ирээдүйн зорилгоо төсөөлөх",
        "Инээмсэглэх, баяртай байх"
      ]
    }
  };

  const currentContent = audio ? audioContent[audio.id] : null;
  const totalMinutes = audio ? parseInt(audio.duration) : 0;
  const totalSeconds = totalMinutes * 60;

  useEffect(() => {
    if (open) {
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [open]);

  useEffect(() => {
    if (isPlaying && currentTime < totalSeconds) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalSeconds - 1) {
            setIsPlaying(false);
            return totalSeconds;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, currentTime, totalSeconds]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseInt(e.target.value);
    setCurrentTime(newTime);
  };

  const handleSkipBack = () => {
    setCurrentTime(Math.max(0, currentTime - 10));
  };

  const handleSkipForward = () => {
    setCurrentTime(Math.min(totalSeconds, currentTime + 10));
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  if (!audio) return null;

  const progress = totalSeconds > 0 ? (currentTime / totalSeconds) * 100 : 0;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl z-50">
          <div className="flex items-start justify-between mb-6">
            <div>
              <Dialog.Title className="text-gray-900 text-2xl font-bold mb-2">
                {audio.title}
              </Dialog.Title>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full">
                  {audio.category}
                </span>
                <span className="text-gray-500 text-sm">{audio.duration}</span>
              </div>
            </div>
            <Dialog.Close className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <X className="w-5 h-5 text-gray-600" />
            </Dialog.Close>
          </div>

          {/* Album Art */}
          <div className="relative mb-6">
            <div className="aspect-video bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-blue-500/30 backdrop-blur-xl" />
              <div className="relative z-10 text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Play className={`w-16 h-16 text-white ${isPlaying ? 'animate-pulse' : ''}`} />
                </div>
                <div className="text-white text-4xl font-bold">{formatTime(currentTime)}</div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <input
              type="range"
              min="0"
              max={totalSeconds}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-600 [&::-webkit-slider-thumb]:cursor-pointer"
              style={{
                background: `linear-gradient(to right, #9333ea ${progress}%, #e5e7eb ${progress}%)`
              }}
            />
            <div className="flex items-center justify-between text-sm text-gray-600 mt-2">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(totalSeconds)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <button
              onClick={handleSkipBack}
              className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
            >
              <SkipBack className="w-5 h-5 text-gray-700" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-xl flex items-center justify-center transition-all shadow-lg"
            >
              {isPlaying ? (
                <Pause className="w-8 h-8 text-white" />
              ) : (
                <Play className="w-8 h-8 text-white ml-1" />
              )}
            </button>

            <button
              onClick={handleSkipForward}
              className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all"
            >
              <SkipForward className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-4 mb-8 p-4 bg-gray-50 rounded-2xl">
            <button onClick={toggleMute} className="text-gray-600 hover:text-gray-900">
              {isMuted || volume === 0 ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                setIsMuted(false);
              }}
              className="flex-1 h-2 bg-gray-200 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-600 [&::-webkit-slider-thumb]:cursor-pointer"
            />
          </div>

          {/* Description */}
          {currentContent && (
            <>
              <div className="mb-6">
                <h3 className="text-gray-900 font-semibold mb-3">Тухай:</h3>
                <p className="text-gray-700 leading-relaxed">{currentContent.description}</p>
              </div>

              {/* Guidance */}
              <div>
                <h3 className="text-gray-900 font-semibold mb-4">Зөвлөмж:</h3>
                <div className="space-y-3">
                  {currentContent.guidance.map((guide, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 pt-0.5">{guide}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-xl">
            <p className="text-sm text-blue-900">
              💡 <strong>Зөвлөмж:</strong> Чихэвч ашиглах нь илүү сайн үр дүн өгнө. Тайван орчинд сонсоорой.
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
