import { Link, useLocation } from "react-router";
import { Heart, Home, ClipboardList, BookOpen, User, Stethoscope, History as HistoryIcon, Bot, LayoutDashboard, LogIn, LogOut, UserCircle } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { getAuthState, logoutUser } from "@/app/utils/auth";
import { useNavigate } from "react-router";

export function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const authState = getAuthState();

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/");
    window.location.reload();
  };

  const navItems = [
    { path: "/", label: "Нүүр", icon: Home },
    { path: "/dashboard", label: "Самбар", icon: LayoutDashboard },
    { path: "/assessment", label: "Үнэлгээ", icon: ClipboardList },
    { path: "/chatbot", label: "AI Зөвлөх", icon: Bot },
    { path: "/resources", label: "Материал", icon: BookOpen },
  ];

  return (
    <nav 
      className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50"
      aria-label="Үндсэн навигаци"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 focus:outline-none focus:ring-4 focus:ring-blue-300 rounded-lg"
            aria-label="MindCare нүүр хуудас руу буцах"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-xl flex items-center justify-center" aria-hidden="true">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="font-semibold text-gray-800">MindCare</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300 ${
                    active
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                  aria-label={item.label}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  <span className="hidden lg:inline text-sm">{item.label}</span>
                </Link>
              );
            })}

            {/* User Menu */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  className="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300 text-gray-600 hover:bg-gray-50"
                  aria-label="Профайл цэс нээх"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  {authState.isAuthenticated ? (
                    <>
                      <UserCircle className="w-5 h-5" aria-hidden="true" />
                      <span className="hidden lg:inline text-sm max-w-[120px] truncate">
                        {authState.user?.name}
                      </span>
                    </>
                  ) : (
                    <>
                      <User className="w-5 h-5" aria-hidden="true" />
                      <span className="hidden lg:inline text-sm">Профайл</span>
                    </>
                  )}
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  className="min-w-[220px] bg-white rounded-xl border border-gray-200 shadow-xl p-2 z-50"
                  sideOffset={5}
                  role="menu"
                  aria-label="Профайл цэс"
                >
                  {authState.isAuthenticated ? (
                    <>
                      <div className="px-4 py-3 border-b border-gray-100 mb-2">
                        <p className="text-sm font-semibold text-gray-900">{authState.user?.name}</p>
                        <p className="text-xs text-gray-500">{authState.user?.email}</p>
                      </div>
                      
                      <DropdownMenu.Item asChild>
                        <Link
                          to="/history"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-300"
                          role="menuitem"
                        >
                          <HistoryIcon className="w-5 h-5" aria-hidden="true" />
                          <span>Үнэлгээний түүх</span>
                        </Link>
                      </DropdownMenu.Item>
                      
                      <DropdownMenu.Item asChild>
                        <Link
                          to="/professionals"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-300"
                          role="menuitem"
                        >
                          <Stethoscope className="w-5 h-5" aria-hidden="true" />
                          <span>Мэргэжилтнүүд</span>
                        </Link>
                      </DropdownMenu.Item>

                      <DropdownMenu.Separator className="h-px bg-gray-200 my-2" />

                      <DropdownMenu.Item asChild>
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 text-gray-700 hover:text-red-600 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-300"
                          role="menuitem"
                        >
                          <LogOut className="w-5 h-5" aria-hidden="true" />
                          <span>Гарах</span>
                        </button>
                      </DropdownMenu.Item>
                    </>
                  ) : (
                    <>
                      <DropdownMenu.Item asChild>
                        <Link
                          to="/login"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-300"
                          role="menuitem"
                        >
                          <LogIn className="w-5 h-5" aria-hidden="true" />
                          <span>Нэвтрэх</span>
                        </Link>
                      </DropdownMenu.Item>
                      
                      <DropdownMenu.Item asChild>
                        <Link
                          to="/register"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-50 text-gray-700 hover:text-green-600 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-300"
                          role="menuitem"
                        >
                          <UserCircle className="w-5 h-5" aria-hidden="true" />
                          <span>Бүртгүүлэх</span>
                        </Link>
                      </DropdownMenu.Item>

                      <DropdownMenu.Separator className="h-px bg-gray-200 my-2" />

                      <DropdownMenu.Item asChild>
                        <Link
                          to="/history"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-300"
                          role="menuitem"
                        >
                          <HistoryIcon className="w-5 h-5" aria-hidden="true" />
                          <span>Үнэлгээний түүх</span>
                        </Link>
                      </DropdownMenu.Item>
                      
                      <DropdownMenu.Item asChild>
                        <Link
                          to="/professionals"
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-300"
                          role="menuitem"
                        >
                          <Stethoscope className="w-5 h-5" aria-hidden="true" />
                          <span>Мэргэжилтнүүд</span>
                        </Link>
                      </DropdownMenu.Item>
                    </>
                  )}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>
        </div>
      </div>
    </nav>
  );
}