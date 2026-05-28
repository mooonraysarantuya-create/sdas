import { Mail, Phone, MapPin, Award, Calendar, Star, Clock, Video, MessageCircle } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { useDocumentTitle } from "@/app/utils/document-title";
import { useState } from "react";
import { getAuthState } from "@/app/utils/auth";
import * as Dialog from "@radix-ui/react-dialog";

interface Professional {
  id: number;
  name: string;
  title: string;
  specializations: string[];
  experience: string;
  phone: string;
  email: string;
  location: string;
  availability: string;
  rating: number;
  image: string;
  bio: string;
  languages: string[];
}

export function Professionals() {
  useDocumentTitle("Мэргэжлийн баг");

  const professionals: Professional[] = [
    {
      id: 1,
      name: "Д. Болормаа",
      title: "Сэтгэл зүйч, PhD",
      specializations: ["Сэтгэл гутралын эмчилгээ", "Үгүйсгэл, түгшүүр", "Залуучуудын сэтгэл зүй"],
      experience: "15 жилийн туршлагатай",
      phone: "99001122",
      email: "bolormaa@mindcare.mn",
      location: "Улаанбаатар, Сүхбаатар дүүрэг",
      availability: "Даваа-Баасан 09:00-18:00",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1645066928295-2506defde470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0aGVyYXBpc3QlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk3NzA0NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "15 жилийн туршлагатай сэтгэл зүйч. Залуучууд, оюутнуудын сэтгэл санааны асуудалд мэргэшсэн. Cognitive Behavioral Therapy (CBT) болон Mindfulness техникийг ашигладаг.",
      languages: ["Монгол", "Англи", "Орос"]
    },
    {
      id: 2,
      name: "Б. Ганболд",
      title: "Сэтгэцийн эмч, MD",
      specializations: ["Сэтгэл гутрал", "Түгшүүрийн эмгэг", "Эмийн эмчилгээ"],
      experience: "20 жилийн туршлагатай",
      phone: "99112233",
      email: "ganbold@mindcare.mn",
      location: "Улаанбаатар, Баянгол дүүрэг",
      availability: "Даваа-Бямба 08:00-17:00",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1645066928295-2506defde470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0aGVyYXBpc3QlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk3NzA0NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "Сэтгэцийн эмнэлгийн мэргэжилтэн. Сэтгэцийн эмгэгийн оношлогоо, эмийн болон эмийн бус аргуудыг хослуулан эмчилдэг. Оюутнуудын сэтгэл санааны эрүүл мэнд, stress management-д мэргэшсэн.",
      languages: ["Монгол", "Англи"]
    },
    {
      id: 3,
      name: "Ц. Сарантуяа",
      title: "Зөвлөх сэтгэл зүйч, MA",
      specializations: ["Гэр бүлийн зөвлөгөө", "Харилцааны асуудал", "Амьдралын чиглэл"],
      experience: "10 жилийн туршлагатай",
      phone: "99223344",
      email: "sarantuya@mindcare.mn",
      location: "Улаанбаатар, Чингэлтэй дүүрэг",
      availability: "Даваа-Баасан 10:00-19:00",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1645066928295-2506defde470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0aGVyYXBpc3QlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk3NzA0NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "Залуучуудын амьдралын чиглэл тодорхойлох, карьерын сонголт, харилцааны асуудалд зөвлөгөө өгдөг. Solution-focused therapy болон Person-centered approach ашигладаг.",
      languages: ["Монгол", "Англи"]
    },
    {
      id: 4,
      name: "Г. Оюунзаяа",
      title: "Сэтгэл зүйн зөвлөх, MSc",
      specializations: ["Stress management", "Сурлагын стресс", "Биеийн дүрсийн асуудал"],
      experience: "8 жилийн туршлагатай",
      phone: "99334455",
      email: "oyunzaya@mindcare.mn",
      location: "Улаанбаатар, Хан-Уул дүүрэг",
      availability: "Даваа-Баасан 11:00-20:00",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1645066928295-2506defde470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0aGVyYXBpc3QlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk3NzA0NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "Оюутнуудын сурлагын stress, шалгалтын түгшүүр, цаг зохион байгуулалт зэрэг асуудалд мэргэшсэн. Mindfulness болон relaxation техникүүдийг заадаг.",
      languages: ["Монгол", "Англи", "Солонгос"]
    },
    {
      id: 5,
      name: "Н. Бат-Эрдэнэ",
      title: "Хүүхэд, залуучуудын сэтгэл зүйч",
      specializations: ["Залуучуудын сэтгэл зүй", "ADHD", "Суралцах бэрхшээл"],
      experience: "12 жилийн туршлагатай",
      phone: "99445566",
      email: "baterdene@mindcare.mn",
      location: "Улаанбаатар, Сонгинохайрхан дүүрэг",
      availability: "Даваа-Бямба 09:00-18:00",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1645066928295-2506defde470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0aGVyYXBpc3QlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk3NzA0NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "Залуучууд, оюутнуудын сэтгэл зүйн хөгжил, суралцах бэрхшээл, анхаарал төвлөрөх асуудалд мэргэшсэн. Эцэг эх, сурагчидтай хамтран ажилладаг.",
      languages: ["Монгол", "Англи"]
    },
    {
      id: 6,
      name: "С. Мөнхтуяа",
      title: "Тайвшруулах эмчилгээ, Yoga зөвлөх",
      specializations: ["Yoga therapy", "Бясалгал", "Биеийн сэтгэлийн холбоо"],
      experience: "7 жилийн туршлагатай",
      phone: "99556677",
      email: "munkhtuya@mindcare.mn",
      location: "Улаанбаатар, Баянзүрх дүүрэг",
      availability: "Даваа-Ням 07:00-21:00",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1645066928295-2506defde470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0aGVyYXBpc3QlMjBkb2N0b3IlMjBwb3J0cmFpdHxlbnwxfHx8fDE3Njk3NzA0NTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      bio: "Yoga болон бясалгалын дамжуулан сэтгэл санааны эрүүл мэндийг сайжруулдаг. Stress, түгшүүр бууруулах, нойрны чанар сайжруулах зэрэгт анхаардаг.",
      languages: ["Монгол", "Англи", "Хинди"]
    }
  ];

  const [authState] = useState(getAuthState());
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);

  return (
    <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-gray-900 mb-3">Мэргэжлийн баг</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Туршлагатай сэтгэл зүйч, эмч нарын мэдээлэл. Өөрт тохирох мэргэжилтнээ сонгоод цаг товлоорой.
        </p>
      </div>

      {/* Professionals Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {professionals.map((prof) => (
          <div
            key={prof.id}
            className="bg-white rounded-3xl border border-blue-100 overflow-hidden hover:shadow-xl transition-shadow"
          >
            {/* Profile Header */}
            <div className="relative h-48 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-lg">
                <ImageWithFallback
                  src={prof.image}
                  alt={prof.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 bg-white rounded-full shadow-md">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-semibold text-gray-700">{prof.rating}</span>
              </div>
            </div>

            {/* Profile Content */}
            <div className="p-6">
              <h3 className="text-gray-900 mb-1">{prof.name}</h3>
              <p className="text-sm text-blue-600 mb-3">{prof.title}</p>
              
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <Award className="w-4 h-4" />
                <span>{prof.experience}</span>
              </div>

              {/* Specializations */}
              <div className="mb-4">
                <div className="text-xs text-gray-500 mb-2">Мэргэшсэн чиглэл:</div>
                <div className="flex flex-wrap gap-2">
                  {prof.specializations.map((spec, index) => (
                    <span
                      key={index}
                      className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full border border-blue-100"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="mb-4">
                <div className="text-xs text-gray-500 mb-2">Хэл:</div>
                <div className="flex flex-wrap gap-2">
                  {prof.languages.map((lang, index) => (
                    <span
                      key={index}
                      className="inline-block px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bio */}
              <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                {prof.bio}
              </p>

              {/* Contact Info */}
              <div className="space-y-2 mb-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <a href={`tel:${prof.phone}`} className="text-gray-600 hover:text-blue-600 transition-colors">
                    {prof.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <a href={`mailto:${prof.email}`} className="text-gray-600 hover:text-blue-600 transition-colors break-all">
                    {prof.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{prof.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{prof.availability}</span>
                </div>
              </div>

              {/* Action Button */}
              <button 
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/30 focus:outline-none focus:ring-4 focus:ring-blue-300"
                aria-label={`${prof.name} - ${prof.title} руу цаг товлох`}
                onClick={() => {
                  setSelectedProfessional(prof);
                }}
              >
                <Calendar className="w-5 h-5" aria-hidden="true" />
                Цаг товлох
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-br from-blue-500 to-green-500 rounded-3xl p-12 text-center text-white">
        <h2 className="mb-4">Тусламж хэрэгтэй юу?</h2>
        <p className="text-blue-50 mb-6 max-w-2xl mx-auto">
          Манай мэргэжлийн багтай холбогдож, өөрт тохирох зөвлөгөө, эмчилгээ аваарай. Эхний зөвлөгөө үнэгүй.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-colors shadow-lg"
          >
            Үнэлгээ өгөх
          </Link>
          <a
            href="tel:70119090"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-white/20 transition-colors border border-white/20"
          >
            <Phone className="w-5 h-5" />
            70119090 руу залгах
          </a>
        </div>
      </div>

      {/* Dialog */}
      <Dialog.Root open={selectedProfessional !== null} onOpenChange={(open) => !open && setSelectedProfessional(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl p-12 max-w-2xl w-full shadow-lg">
            <Dialog.Title className="text-gray-900 text-xl font-bold mb-4">Цаг товлох</Dialog.Title>
            <Dialog.Description className="text-gray-600 mb-6">
              {selectedProfessional?.name} - {selectedProfessional?.title}
            </Dialog.Description>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <a href={`tel:${selectedProfessional?.phone}`} className="text-gray-600 hover:text-blue-600 transition-colors">
                  {selectedProfessional?.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-gray-400" />
                <a href={`mailto:${selectedProfessional?.email}`} className="text-gray-600 hover:text-blue-600 transition-colors break-all">
                  {selectedProfessional?.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{selectedProfessional?.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{selectedProfessional?.availability}</span>
              </div>
            </div>
            <div className="flex justify-between mt-8">
              <Dialog.Close className="inline-flex items-center gap-2 px-8 py-4 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors">
                <MessageCircle className="w-5 h-5" />
                Мессенджердээр холбогдох
              </Dialog.Close>
              <Dialog.Close className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/30 focus:outline-none focus:ring-4 focus:ring-blue-300">
                <Video className="w-5 h-5" aria-hidden="true" />
                Видео зов
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}