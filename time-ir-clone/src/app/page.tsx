import CalendarClassic from "./components/CalendarClassic";
import DateConverter from "./components/DateConverter";
import EventsList from "./components/EventsList";
import HeaderClock from "./components/HeaderClock";
import QuoteBox from "./components/QuoteBox";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* ردیف اول: ساعت و تاریخ اصلی */}
        <HeaderClock />

        {/* ردیف دوم: نقل قول */}
        <QuoteBox />

        {/* ردیف سوم: تقویم و مناسبت‌ها */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <CalendarClassic /> کامپوننت تقویم ماهانه
          </div>
          <div className="lg:col-span-1">
            <EventsList /> لیست مناسبت‌های ماه
          </div>
        </div>

        {/* ردیف چهارم: تبدیل تاریخ و اطلاعات سال */}
        <DateConverter />
      </div>
    </main>
  );
}