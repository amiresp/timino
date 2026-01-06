"use client";

import React, { useState } from 'react';
import {
    format,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    addDays,
    eachDayOfInterval,
    addMonths,
    subMonths,
    isSameDay
} from 'date-fns-jalali';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const CalendarClassic = () => {
    const [currentDate, setCurrentDate] = useState(new Date());

    // محاسبات تقویم
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

    const weekDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
            {/* هدر تقویم */}
            <div className="flex items-center justify-between px-6 py-4 bg-blue-600 text-white">
                <button onClick={prevMonth} className="p-1 hover:bg-blue-500 rounded-full transition">
                    <ChevronRight size={24} />
                </button>
                <h2 className="text-xl font-bold">
                    {format(currentDate, 'MMMM yyyy')}
                </h2>
                <button onClick={nextMonth} className="p-1 hover:bg-blue-500 rounded-full transition">
                    <ChevronLeft size={24} />
                </button>
            </div>

            {/* روزهای هفته */}
            <div className="grid grid-cols-7 bg-gray-50 border-b">
                {weekDays.map((day) => (
                    <div key={day} className="py-2 text-center text-sm font-medium text-gray-500">
                        {day}
                    </div>
                ))}
            </div>

            {/* شبکه روزها */}
            <div className="grid grid-cols-7">
                {calendarDays.map((day, idx) => {
                    const isCurrentMonth = format(day, 'MM') === format(monthStart, 'MM');
                    const isToday = isSameDay(day, new Date());
                    const isFriday = day.getDay() === 5; // در JS جمعه عدد 5 است (یکشنبه 0)

                    return (
                        <div
                            key={idx}
                            className={`h-16 border-b border-l flex flex-col items-center justify-center relative transition-colors
                ${!isCurrentMonth ? 'bg-gray-50 text-gray-300' : 'text-gray-700'}
                ${isToday ? 'bg-blue-50' : 'hover:bg-gray-100 cursor-pointer'}
              `}
                        >
                            <span className={`text-lg font-semibold ${isFriday && isCurrentMonth ? 'text-red-500' : ''}`}>
                                {format(day, 'd')}
                            </span>
                            {isToday && (
                                <div className="absolute bottom-1 w-1 h-1 bg-blue-600 rounded-full"></div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CalendarClassic;