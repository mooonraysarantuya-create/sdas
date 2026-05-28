import { 
  Phone, 
  Heart, 
  Wind, 
  BookOpen, 
  Music, 
  Sun,
  Moon,
  Activity,
  Users,
  MessageCircle,
  ExternalLink,
  AlertCircle,
  Play,
  Link as LinkIcon
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import * as Accordion from "@radix-ui/react-accordion";
import { useDocumentTitle } from "@/app/utils/document-title";

export function Resources() {
  useDocumentTitle("Материал & Дэмжлэг");

  const exercises = [
    {
      title: "Бясалгал (Meditation)",
      description: "Өдөр бүр 10-15 минут суух бясалгал хийснээр сэтгэл тогтворжих, анхаарал сайжирна.",
      image: "https://images.unsplash.com/photo-1696427851913-9c240f59c32e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIweYogYSUyMHBlYWNlZnVsJTIwbmF0dXJlfGVufDF8fHx8MTc2OTgzODE2Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Heart,
      videoUrl: "https://www.youtube.com/watch?v=inpok4MKVLM",
      videoTitle: "10 минутын удирдамжтай бясалгал",
      tips: [
        "Тайван газар сууж, нүдээ аниад амьсгаадаа анхаарлаа төвлөрүүл",
        "Хэрэв бодол эргэлдэж байвал зүгээр, дахиад амьсгал руугаа буцаа",
        "Өглөө эсвэл орой хонохын өмнө хийвэл илүү үр дүнтэй"
      ]
    },
    {
      title: "Амьсгалын дасгал",
      description: "Гүн амьсгал нь стресс бууруулж, тайвшруулах нөлөөтэй. 4-7-8 аргыг туршаад үзээрэй.",
      image: "https://images.unsplash.com/photo-1758599879787-03999f72d994?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmVhdGhpbmclMjBleGVyY2lzZSUyMHJlbGF4YXRpb258ZW58MXx8fHwxNzY5ODM4MTY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Wind,
      videoUrl: "https://www.youtube.com/watch?v=gz4G31LGyog",
      videoTitle: "4-7-8 амьсгалын дасгал зааварчилгаа",
      tips: [
        "4 тоолох хугацаанд хамраар амьсгаа ав",
        "7 тоолох хугацаанд амьсгаа барь",
        "8 тоолох хугацаанд амаараа амьсгаа гарга",
        "4-5 удаа давта"
      ]
    },
    {
      title: "Өдрийн тэмдэглэл",
      description: "Мэдрэмж, бодол бичих нь сэтгэл санааг тайлбарлахад тусалдаг. Талархлын тэмдэглэл хөтөлж үзээрэй.",
      image: "https://images.unsplash.com/photo-1683201920098-998f8e90b821?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqb3VybmFsJTIwd3JpdGluZyUyMG1lbnRhbCUyMGhlYWx0aHxlbnwxfHx8fDE3Njk4MzgxNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: BookOpen,
      videoUrl: "https://www.youtube.com/watch?v=Z_3WldFESSg",
      videoTitle: "Сэтгэл санааны тэмдэглэл хөтлөх арга",
      tips: [
        "Өдөр бүр өглөө эсвэл орой 5-10 минут бичээрэй",
        "Өнөөдөр таалагдсан 3 зүйл бичих",
        "Мэдрэмжээ шүүхгүйгээр чөлөөтэй илэрхийлэх"
      ]
    }
  ];

  const emergencyContacts = [
    {
      title: "Сэтгэл зүйн дэмжлэг",
      phone: "70119090",
      description: "24/7 сэтгэл зүйн тусламж, зөвлөгөө",
      available: "Өдөр бүр"
    },
    {
      title: "Хямралын утас",
      phone: "11-21-0900",
      description: "Зөвлөгөө, дэмжлэг авах холбоо",
      available: "24/7"
    },
    {
      title: "Эмнэлгийн яаралтай",
      phone: "103",
      description: "Яаралтай эмнэлгийн тусламж",
      available: "Үргэлж"
    }
  ];

  const selfCareActivities = [
    {
      icon: Sun,
      title: "Өглөөний горим",
      description: "Тогтмол цагт босох, цонх нээж гэрэл оруулах, өглөөний дасгал"
    },
    {
      icon: Activity,
      title: "Биеийн тамир",
      description: "Өдөрт 20-30 минут алхах, гүйх эсвэл дасгал хийх"
    },
    {
      icon: Music,
      title: "Хөгжим сонсох",
      description: "Тайвшруулах хөгжим сонсох, эсвэл өөртөө таалагдах дуу"
    },
    {
      icon: Users,
      title: "Нийгэмлэг",
      description: "Найз нөхөдтэйгөө цаг өнгөрөөх, утсаар ярих"
    },
    {
      icon: BookOpen,
      title: "Унших",
      description: "Өөрт таалагдах ном, цэнхэр дэлгэцийн бус цаг өнгөрөөх"
    },
    {
      icon: Moon,
      title: "Унтлагын горим",
      description: "Тогтмол цагт унтах, унтахын өмнө гар утас хэрэглэхгүй байх"
    }
  ];

  const faqs = [
    {
      question: "Хэзээ мэргэжилтэнд хандах ёстой вэ?",
      answer: "Хэрэв сэтгэл санааны хүндрэл 2 долоо хоног ба түүнээс дээш хугацаанд үргэлжилж байвал, өдөр тутмын үйл ажиллагаанд саад болж байвал мэргэжилтэнд хандахыг зөвлөж байна. Мөн өөрийгөө эсвэл бусдыг гэмтээх бодол төрвөл яаралтай тусламж авах хэрэгтэй."
    },
    {
      question: "Сэтгэл зүйчид хандахад ичих шаардлагагүй",
      answer: "Сэтгэцийн эрүүл мэнд бол биеийн эрүүл мэнд шиг л чухал. Мэргэжлийн тусламж авах нь хүч чадлын илрэл бөгөөд өөрийгөө анхаарах үйлдэл юм. Олон хүмүүс үүнээс ашиг хүртдэг."
    },
    {
      question: "Эдгээр дасгалууд хэр удаан хийх ёстой вэ?",
      answer: "Өдөр бүр байнга хийх нь чухал. Бясалгал, амьсгалын дасгалыг өглөө болон орой 10-15 минут хийж үзээрэй. Биеийн дасгалыг долоо хоногт 3-4 удаа 20-30 минут хийхийг зөвлөж байна."
    },
    {
      question: "Яаралтай тохиолдолд юу хийх вэ?",
      answer: "Хэрэв танд эсвэл таны танил хүнд яаралтай тусламж хэрэгтэй бол 103 руу залгаарай. Сэтгэл санааны хямралын үед 70119090 эсвэл 11-21-0900 утсаар холбогдож болно. Та ганцаараа биш - тусламж үргэлж бэлэн байна."
    }
  ];

  return (
    <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-gray-900 mb-3">Материал & Дэмжлэг</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Сэтгэцийн эрүүл мэндээ хадгалах, сайжруулахад туслах материал, дасгал, холбоо барих мэдээлэл
        </p>
      </div>

      {/* Emergency Contacts - Highlighted */}
      <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-3xl p-8 text-white mb-12 shadow-xl">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="mb-2">Яаралтай тусламж</h2>
            <p className="text-red-50">
              Хэрэв танд яаралтай тусламж хэрэгтэй бол эдгээр дугаар луу залгаарай. 24/7 дэмжлэг үзүүлнэ.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {emergencyContacts.map((contact, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Phone className="w-8 h-8 mb-3 opacity-90" />
              <h3 className="mb-1 text-white">{contact.title}</h3>
              <div className="text-2xl font-bold mb-2">{contact.phone}</div>
              <p className="text-sm text-red-100 mb-1">{contact.description}</p>
              <p className="text-xs text-red-200">{contact.available}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Relaxation Exercises */}
      <section className="mb-12">
        <h2 className="text-gray-900 mb-6">Амралт, тайвшрах дасгалууд</h2>
        <div className="grid lg:grid-cols-3 gap-8">
          {exercises.map((exercise, index) => {
            const Icon = exercise.icon;
            return (
              <div key={index} className="bg-white rounded-2xl border border-blue-100 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={exercise.image}
                    alt={exercise.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6 text-blue-500" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-gray-900 mb-2">{exercise.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{exercise.description}</p>
                  <div className="space-y-2">
                    {exercise.tips.map((tip, tipIndex) => (
                      <div key={tipIndex} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                        <p className="text-sm text-gray-600">{tip}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4">
                    <a
                      href={exercise.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
                      aria-label={`${exercise.videoTitle} - шинэ цонхонд нээх`}
                    >
                      <Play className="w-4 h-4" aria-hidden="true" />
                      {exercise.videoTitle}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Self-Care Activities */}
      <section className="mb-12">
        <h2 className="text-gray-900 mb-6">Өдөр тутмын анхаарал</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selfCareActivities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 border border-blue-100">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-2">{activity.title}</h3>
                <p className="text-sm text-gray-600">{activity.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQs */}
      <section className="mb-12">
        <h2 className="text-gray-900 mb-6">Түгээмэл асуултууд</h2>
        <Accordion.Root type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <Accordion.Item
              key={index}
              value={`item-${index}`}
              className="bg-white rounded-2xl border border-blue-100 overflow-hidden"
            >
              <Accordion.Header>
                <Accordion.Trigger className="w-full flex items-center justify-between p-6 text-left hover:bg-blue-50 transition-colors group">
                  <span className="text-gray-900 pr-4">{faq.question}</span>
                  <MessageCircle className="w-5 h-5 text-blue-500 flex-shrink-0 group-data-[state=open]:rotate-180 transition-transform" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="px-6 pb-6 text-gray-600 leading-relaxed data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp">
                {faq.answer}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </section>

      {/* Additional Resources */}
      <section className="bg-gradient-to-br from-blue-500 to-green-500 rounded-3xl p-12 text-center text-white">
        <h2 className="mb-4">Нэмэлт материал</h2>
        <p className="text-blue-50 mb-6 max-w-2xl mx-auto">
          Сэтгэцийн эрүүл мэндийн талаар илүү ихийг мэдэх, дэмжлэг авахыг хүсвэл эдгээр эх сурвалжуудыг үзээрэй
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="https://www.who.int/health-topics/mental-health"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
          >
            WHO - Mental Health
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="https://www.nami.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-white/20 transition-colors border border-white/20"
          >
            NAMI
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>
    </main>
  );
}