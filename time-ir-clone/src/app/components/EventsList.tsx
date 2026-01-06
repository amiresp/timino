"use client";

import React from 'react';
import { Info, Calendar as CalendarIcon } from 'lucide-react';

// نمونه داده‌های مناسبت (در پروژه واقعی این دیتار را از API یا فایل JSON می‌گیرید)
const allEvents = [
    { day: 1, month: 10, title: "جشن شب یلدا", isHoliday: false },
    { day: 11, month: 10, title: "ولادت حضرت امام علی (ع)", isHoliday: true },
    { day: 25, month: 10, title: "مبعث حضرت رسول اکرم (ص)", isHoliday: true },
    { day: 27, month: 10, title: "روز بزرگداشت فردوسی", isHoliday: false },
];

const EventsList = () => {
    // فعلاً ماه ۱۰ (دی) را به صورت ثابت در نظر می‌گیریم
    const currentMonthEvents = allEvents.filter(event => event.month === 10);

    return (
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 flex flex-col h-full">
            {/* هدر بخش مناسبت‌ها */}
            <div className="px-6 py-4 border-b bg-gray-50 rounded-t-2xl flex items-center gap-2">
                <CalendarIcon className="text-blue-600" size={20} />
                <h3 className="font-bold text-gray-700">مناسبت‌های این ماه</h3>
            </div>

            {/* لیست مناسبت‌ها */}
            <div className="p-4 overflow-y-auto max-h-[400px]">
                {currentMonthEvents.length > 0 ? (
                    <div className="space-y-3">
                        {currentMonthEvents.map((event, index) => (
                            <div
                                key={index}
                                className={`p-3 rounded-xl border flex items-center justify-between transition-all hover:shadow-sm
                  ${event.isHoliday ? 'bg-red-50 border-red-100' : 'bg-blue-50 border-blue-100'}
                `}
                            >
                                <div className="flex items-center gap-3">
                                    <span className={`flex items-center justify-center w-8 h-8 rounded-lg font-bold
                    ${event.isHoliday ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'}
                  `}>
                                        {event.day}
                                    </span>
                                    <span className={`text-sm font-medium ${event.isHoliday ? 'text-red-900' : 'text-blue-900'}`}>
                                        {event.title}
                                    </span>
                                </div>
                                {event.isHoliday && (
                                    <span className="text-[10px] bg-red-200 text-red-700 px-2 py-1 rounded-full font-bold">
                                        تعطیل
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 text-gray-400">
                        <Info className="mx-auto mb-2 opacity-20" size={40} />
                        <p className="text-sm">مناسبتی برای این ماه ثبت نشده است.</p>
                    </div>
                )}
            </div>

            {/* فوتر کوچک */}
            <div className="mt-auto p-4 bg-gray-50 border-t rounded-b-2xl">
                <p className="text-[11px] text-gray-400 leading-relaxed text-center">
                    مناسبت‌ها بر اساس تقویم رسمی استخراج شده‌اند.
                </p>
            </div>
        </div>
    );
};

export default EventsList;