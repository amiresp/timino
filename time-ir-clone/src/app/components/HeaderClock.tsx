"use client";
import React, { useState, useEffect } from 'react';
import { format } from 'date-fns-jalali';
import moment from 'moment-hijri';

const HeaderClock = () => {
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // محاسبه برج فلکی (ساده شده)
    const getZodiac = (date: Date) => {
        const month = date.getMonth() + 1;
        const day = date.getDate();
        // این بخش نیاز به جدول دقیق نجومی دارد، فعلاً به عنوان نمونه:
        if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "دلو (بهمن)";
        return "جدی (دی)"; // مثال
    };

    return (
        <div className="bg-white shadow-lg rounded-2xl p-6 text-center space-y-4">
            <div className="text-5xl font-bold text-blue-600">
                {now.toLocaleTimeString('fa-IR')}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t pt-4 text-gray-700">
                <div className="flex flex-col">
                    <span className="text-sm text-gray-400">شمسی</span>
                    <span className="font-bold">{format(now, 'yyyy/MM/dd')}</span>
                </div>
                <div className="flex flex-col border-x">
                    <span className="text-sm text-gray-400">میلادی</span>
                    <span className="font-bold">{now.toLocaleDateString('en-US')}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-sm text-gray-400">قمری</span>
                    <span className="font-bold">{moment().format('iYYYY/iMM/iDD')}</span>
                </div>
            </div>

            <div className="bg-amber-50 text-amber-800 py-2 rounded-lg text-sm">
                برج فلکی کنونی: <strong>{getZodiac(now)}</strong>
            </div>
        </div>
    );
};

export default HeaderClock;