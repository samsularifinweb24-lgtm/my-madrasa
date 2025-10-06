// EventsSection.tsx
import { useState,  } from 'react';

export type EventItem = {
  id: number;
  title: string;
  date: string;
  category: 'ইবাদত' | 'শিক্ষা' | 'সেমিনার';
  description: string;
};

const SAMPLE_EVENTS: EventItem[] = [
  { id: 1, title: 'আদব-এ-ইলম ক্লাস', date: '2025-10-10', category: 'শিক্ষা', description: 'বেসিক ফিকহ ও তাজবিদ।' },
  { id: 2, title: 'রোজার বিশেষ দোয়া', date: '2025-04-02', category: 'ইবাদত', description: 'মসজিদে গাইডেড দোয়া ও তেলাওয়াত।' },
  { id: 3, title: 'মাদরাসার অভিভাবক সভা', date: '2025-11-18', category: 'সেমিনার', description: 'বিদ্যালয়ের অগ্রগতি ও পরিকল্পনা।' },
  { id: 4, title: 'হাফেজ ক্লাস উদ্বোধন', date: '2025-12-01', category: 'শিক্ষা', description: 'নতুন হাফেজ ব্যাচ।' },
];

export function EventsSection() {
  const [filter, setFilter] = useState<'all' | EventItem['category']>('all');
  const [query, setQuery] = useState<string>('');
  const categories: Array<'all' | EventItem['category']> = ['all', 'ইবাদত', 'শিক্ষা', 'সেমিনার'];

  const filtered = SAMPLE_EVENTS.filter((ev) => {
    if (filter !== 'all' && ev.category !== filter) return false;
    if (query.trim() && !(`${ev.title} ${ev.description}`.toLowerCase().includes(query.toLowerCase()))) return false;
    return true;
  });

  return (
    <section id="events" className="relative mt-16">
      <div className="relative z-10 p-8 max-w-7xl mx-auto">
        {/* Header with Marquee */}
        <div className="overflow-hidden relative mb-8">
          <div className="whitespace-nowrap animate-marquee text-4xl sm:text-5xl font-extrabold text-green-900 dark:text-green-400 drop-shadow-lg">
            📅 আসন্ন ইভেন্টসমূহ — 📅 আসন্ন ইভেন্টসমূহ — 📅 আসন্ন ইভেন্টসমূহ — 
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-6">
          নিচের তালিকা থেকে ইভেন্ট নির্বাচন করুন অথবা অনুসন্ধান করুন।
        </p>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center mb-6">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="🔍 অনুসন্ধান করুন..."
            className="px-4 py-2 rounded-xl ring-1 ring-gray-300 dark:ring-gray-600 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          />
          <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === c
                    ? 'bg-gradient-to-r from-green-400 via-lime-400 to-emerald-400 text-white shadow-lg transform scale-105'
                    : 'bg-white dark:bg-gray-700 ring-1 ring-gray-300 dark:ring-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gradient-to-r hover:from-green-300 hover:via-lime-300 hover:to-emerald-300 hover:text-white hover:scale-105'
                }`}
              >
                {c === 'all' ? 'সব' : c}
              </button>
            ))}
          </div>
        </div>

        {/* Event Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-gray-500 dark:text-gray-300 text-lg">
              কোনো ইভেন্ট পাওয়া যায়নি।
            </div>
          ) : (
            filtered.map((ev) => (
              <article
                key={ev.id}
                className="p-6 rounded-3xl bg-white dark:bg-gray-900 ring-1 ring-gray-200 dark:ring-gray-700 shadow-lg hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-300 backdrop-blur-md"
              >
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <h4 className="text-xl sm:text-2xl font-extrabold text-green-900 dark:text-green-300 mb-2 drop-shadow-sm">
                      {ev.title}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">{ev.description}</p>
                  </div>
                  <div className="mt-4 flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-medium">{ev.date}</span>
                    <span className="italic px-3 py-1 rounded-full bg-gradient-to-r from-green-300 via-lime-300 to-emerald-300 dark:from-green-700 dark:via-lime-700 dark:to-emerald-700 text-gray-800 dark:text-white drop-shadow-sm">
                      {ev.category}
                    </span>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 15s linear infinite;
        }
      `}</style>
    </section>
  );
}

