
import { useState } from "react";
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, addMonths, subMonths, isSameMonth, isSameDay } from "date-fns";
import { motion } from "framer-motion";
import { cuteMessages } from "./messages";

const specialDates = {
  "10-27": "Salah的生日 🎂",
  "05-13": "Zee的生日 🎉",
  "08-25": "我们的结婚纪念日 💍"
};

const getCuteMessage = (date) => {
  const formatted = format(date, "yyyy-MM-dd");
  if (cuteMessages[formatted]) return cuteMessages[formatted];
  const day = format(date, "EEEE");
  return `今天是${day}，想亲你一下就好～`;
};

export default function App() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const renderHeader = () => (
    <div className="flex justify-between items-center p-4">
      <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>◀️</button>
      <span className="text-xl font-bold text-sky-700">{format(currentMonth, "MMMM yyyy")}</span>
      <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>▶️</button>
    </div>
  );

  const renderDays = () => {
    const days = [];
    const startDate = startOfWeek(currentMonth);
    for (let i = 0; i < 7; i++) {
      days.push(
        <div className="text-center font-semibold text-sky-600" key={i}>
          {format(addDays(startDate, i), "EEEEE")}
        </div>
      );
    }
    return <div className="grid grid-cols-7 mb-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        const isSpecial = specialDates[format(day, "MM-dd")];

        days.push(
          <div
            key={day}
            className={\`border p-2 h-20 cursor-pointer relative rounded-lg transition-all duration-300 hover:shadow-lg \${!isSameMonth(day, monthStart)
              ? "bg-gray-100 text-gray-400"
              : isSameDay(day, selectedDate)
              ? "bg-sky-200 text-black"
              : "bg-white"}\`}
            onClick={() => setSelectedDate(cloneDay)}
          >
            <div className="text-sm font-bold">{format(day, "d")}</div>
            {isSpecial && <div className="absolute bottom-1 left-1 text-xs text-pink-500">{isSpecial}</div>}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(<div className="grid grid-cols-7 gap-1" key={day}>{days}</div>);
      days = [];
    }
    return <div className="space-y-1">{rows}</div>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-white p-4">
      <div className="max-w-3xl mx-auto rounded-xl bg-white shadow-xl p-4">
        {renderHeader()}
        {renderDays()}
        {renderCells()}
      </div>

      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50"
          onClick={() => setSelectedDate(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-80 bg-white p-4 rounded-lg shadow-lg border-4 border-dashed border-sky-300"
          >
            <div className="text-xs text-sky-500 mb-2">
              {format(selectedDate, "yyyy年MM月dd日 EEEE")}
            </div>
            <div className="text-black font-medium text-sm">
              {getCuteMessage(selectedDate)}
            </div>
            <div className="text-right mt-4">
              <button onClick={() => setSelectedDate(null)} className="text-xs text-sky-600 hover:underline">关闭弹窗</button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
