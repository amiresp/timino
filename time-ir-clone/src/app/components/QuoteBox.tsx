"use client";
import { useState, useEffect } from 'react';

const quotes = [
    "وقت طلاست، اما طلا را می‌توان خرید و وقت را نه.",
    "نظم، کلید موفقیت در مدیریت زمان است.",
    "امروز همان فرداست که دیروز منتظرش بودی."
];

const QuoteBox = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % quotes.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="my-4 p-4 bg-gray-100 rounded-xl italic text-gray-600 text-center transition-all duration-500">
            "{quotes[index]}"
        </div>
    );
};

export default QuoteBox;