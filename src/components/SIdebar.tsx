"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
	const pathname = usePathname();
	return (
		<aside className="hidden lg:flex flex-col gap-2 py-4 w-72 fixed inset-y-0 top-15 bg-[#06100D] text-white font-inter text-sm font-medium shadow-2xl shadow-[#06100D]/40 overflow-y-auto">
			<div className="px-2 space-y-1">
				<Link href="/" className={`flex items-center gap-3 px-4 py-3 border-l-4 text-[#DAE5E0] rounded-r-lg cursor-pointer ${pathname === "/" ? "bg-[#1D312B]  border-[#C6C6C7]" : "hover:bg-[#1D312B]/30 border-transparent transition-all"}`}>
					<span className="material-symbols-outlined" data-icon="work">
						work
					</span>
					<span>All Jobs</span>
				</Link>
				<Link href="/saved" className={`flex items-center gap-3 px-4 py-3 border-l-4 text-[#DAE5E0] rounded-r-lg cursor-pointer ${pathname === "/saved" ? "bg-[#1D312B]  border-[#C6C6C7]" : "hover:bg-[#1D312B]/30 border-transparent transition-all"}`}>
					<span className="material-symbols-outlined" data-icon="bookmark">
						bookmark
					</span>
					<span>Saved</span>
				</Link>
			</div>
			<div className="mt-8 px-6 space-y-6">
				<div>
					<label className="text-xs uppercase tracking-widest text-on-tertiary-container mb-3 block">Employment Type</label>
					<div className="space-y-2">
						<label className="flex items-center gap-2 cursor-pointer group">
							<input className="rounded-sm bg-surface-container-highest border-outline-variant text-secondary focus:ring-0 focus:ring-offset-0" type="checkbox" />
							<span className="text-on-surface-variant group-hover:text-on-surface">Full-time</span>
						</label>
						<label className="flex items-center gap-2 cursor-pointer group">
							<input className="rounded-sm bg-surface-container-highest border-outline-variant text-secondary focus:ring-0 focus:ring-offset-0" type="checkbox" />
							<span className="text-on-surface-variant group-hover:text-on-surface">Contract</span>
						</label>
					</div>
				</div>
				<div>
					<label className="text-xs uppercase tracking-widest text-on-tertiary-container mb-3 block">Experience Level</label>
					<div className="space-y-2">
						<label className="flex items-center gap-2 cursor-pointer group">
							<input className="bg-surface-container-highest border-outline-variant text-secondary focus:ring-0 focus:ring-offset-0" name="exp" type="radio" />
							<span className="text-on-surface-variant group-hover:text-on-surface">Entry Level</span>
						</label>
						<label className="flex items-center gap-2 cursor-pointer group">
							<input className="bg-surface-container-highest border-outline-variant text-secondary focus:ring-0 focus:ring-offset-0" name="exp" type="radio" />
							<span className="text-on-surface-variant group-hover:text-on-surface">Senior / Lead</span>
						</label>
					</div>
				</div>
			</div>
			<div className="mt-auto p-6 pb-3">
				<button className="w-full py-3 bg-c4 rounded-lg font-semibold hover:bg-c3 hover:text-on-secondary transition-all active:scale-95">Apply Filters</button>
			</div>
		</aside>
	);
}
