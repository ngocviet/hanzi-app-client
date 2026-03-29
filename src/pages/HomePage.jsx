import React from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, PlusCircle, GraduationCap } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  
   return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden flex flex-col items-center justify-center p-4 sm:p-8">
      
      {/* Background Decorative Characters */}
      <div className="absolute top-10 left-10 text-slate-200 opacity-50 text-9xl font-bold pointer-events-none select-none">
        學
      </div>
      <div className="absolute bottom-10 right-10 text-slate-200 opacity-50 text-9xl font-bold pointer-events-none select-none">
        字
      </div>
      <div className="absolute top-1/2 right-20 text-slate-200 opacity-30 text-8xl font-bold pointer-events-none select-none transform -translate-y-1/2">
        漢
      </div>

      {/* Main Content Card */}
      <div className="max-w-md w-full bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden relative z-10 border border-white">
        
        {/* Header Section */}
        <div className="pt-10 pb-6 px-8 text-center">
          <div className="mx-auto bg-red-50 text-red-600 w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-inner border border-red-100">
            <GraduationCap size={48} strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-3 tracking-tight">
            Hán Tự Quán
          </h1>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Hành trình chinh phục chữ Hán của bạn bắt đầu từ đây. Luyện tập mỗi ngày để ghi nhớ lâu hơn.
          </p>
        </div>

        {/* Action Buttons Section */}
        <div className="px-8 pb-10 space-y-4">
          {/* Primary Button */}
          <button 
            className="w-full group flex items-center justify-center space-x-3 bg-red-600 hover:bg-red-700 text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-red-600/30 active:scale-95"
            onClick={() => console.log("Chuyển đến màn hình học tập")}
          >
            <BookOpen size={24} className="group-hover:animate-bounce" />
            <span>Bắt đầu học chữ Hán</span>
          </button>

          {/* Secondary Button */}
          <button 
            className="w-full group flex items-center justify-center space-x-3 bg-white border-2 border-red-100 hover:border-red-600 text-slate-700 hover:text-red-600 py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg active:scale-95"
            onClick={() => navigate("/add-hanzi")}
          >
            <PlusCircle size={24} className="transition-transform group-hover:rotate-90" />
            <span>Thêm mới Hán tự</span>
          </button>
        </div>

        {/* Optional Footer/Stats // THỐNG KÊ HỌC TẬP */}
        {/* <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 flex justify-between items-center text-sm text-slate-500">
          <div className="flex flex-col items-center">
            <span className="font-bold text-slate-700">120</span>
            <span>Đã học</span>
          </div>
          <div className="h-8 w-px bg-slate-200"></div>
          <div className="flex flex-col items-center">
            <span className="font-bold text-slate-700">15</span>
            <span>Cần ôn tập</span>
          </div>
          <div className="h-8 w-px bg-slate-200"></div>
          <div className="flex flex-col items-center">
            <span className="font-bold text-slate-700">3</span>
            <span>Ngày chuỗi</span>
          </div>
        </div> */}

      </div>

      {/* Footer text */}
      <p className="mt-8 text-slate-400 text-sm relative z-10">
        Thiết kế dành riêng cho người yêu tiếng Trung
      </p>
    </div>
  );
}