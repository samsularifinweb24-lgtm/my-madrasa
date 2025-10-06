
export function About() {
return (
<section className="mt-8">
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="md:col-span-2 rounded-2xl p-6 bg-white/60 dark:bg-slate-800/60 ring-1 ring-slate-200 dark:ring-slate-700 shadow-sm">
<h3 className="text-xl font-semibold">আমাদের সম্পর্কে</h3>
<p className="mt-3 text-slate-700 dark:text-slate-300 leading-relaxed">মাদরাসাতুস সুন্নাহ শিক্ষার মাধ্যমে ইসলামি মূল্যবোধ বজায় রেখে আধুনিক শিক্ষা প্রদান করে। আমাদের শিক্ষকগণ মুফতি ইসমাঈলের তত্ত্বাবধানে প্রশিক্ষিত।</p>
</div>
<div className="rounded-2xl p-6 bg-white/60 dark:bg-slate-800/60 ring-1 ring-slate-200 dark:ring-slate-700 shadow-sm">
<h4 className="font-medium">মুহতামিম</h4>
<p className="mt-2">মুফতি ইসমাঈল</p>
<p className="mt-3 text-sm text-slate-600 dark:text-slate-300">মারহাবা! যদি কোনো প্রশ্ন থাকে, সরাসরি যোগাযোগ করুন।</p>
</div>
</div>
</section>
);
}

