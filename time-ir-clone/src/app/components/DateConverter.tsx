"use client";

import React, { useState } from 'react';
import { newDate } from 'date-fns-jalali'; // استفاده از متد نیو دیت برای ساخت تاریخ شمسی
import { CalendarDays, ArrowLeftRight, Info } from 'lucide-react';

const DateConverter = () => {
    const [day, setDay] = useState(1);
    const [month, setMonth] = useState(10);
    const [year, setYear] = useState(1404);
    const [result, setResult] = useState('');

    const isLeapYear = (y: number) => {
        const leaps = [1, 5, 9, 13, 17, 22, 26, 30];
        return leaps.includes(y % 33);
    };

    const handleConvert = () => {
        try {
            // روش صحیح تبدیل در نسخه جدید این کتابخانه:
            const date = newDate(year, month - 1, day);
            const gregorianFormat = new Intl.DateTimeFormat('en-US').format(date);
            setResult(gregorianFormat);
        } catch (e) {
            setResult('تاریخ نامعتبر است');
        }
    };

    return (
        <div className="mt-8 space-y-6">
            {/* بخش تبدیل تاریخ */}
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                <div className="flex items-center gap-2 mb-4 text-blue-600 font-bold">
                    <ArrowLeftRight size={20} />
                    <h2>تبدیل تاریخ</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div>
                        <label className="block text-xs text-gray-400 mb-1">روز</label>
                        <input type="number" value={day} onChange={(e) => setDay(Number(e.target.value))} className="w-full border rounded-lg p-2" />
                    </div>
                    <div>
                        <label className="block text-xs text-gray-400 mb-1">ماه</label>
                        <input type="number" value={month} onChange={(e) => setMonth(Number(e.target.value))} className="w-full border rounded-lg p-2" />
                    </div>
                    <div>
                        <label className="block text-xs text-gray-400 mb-1">سال</label>
                        <input type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} className="w-full border rounded-lg p-2" />
                    </div>
                    <button onClick={handleConvert} className="bg-blue-600 text-white rounded-lg p-2 hover:bg-blue-700 transition">
                        تبدیل به میلادی
                    </button>
                </div>

                {result && (
                    <div className="mt-4 p-3 bg-blue-50 text-blue-700 rounded-lg text-center font-bold">
                        نتیجه: {result}
                    </div>
                )}
            </div>

            {/* بخش اطلاعات سال و فاصله زمانی */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex items-center gap-3">
                    <Info className="text-amber-600" />
                    <span className="text-sm text-amber-900">
                        سال <strong>{year}</strong> {isLeapYear(year) ? "یک سال کبیسه است." : "یک سال کبیسه نیست."}
                    </span>
                </div>

                <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex items-center gap-3">
                    <CalendarDays className="text-green-600" />
                    <span className="text-sm text-green-900">
                        فاصله زمانی (سن): <strong>0 روز</strong>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default DateConverter;