"use client";

import { getJobs } from "@/services/jobsApi";
import DOMPurify from "dompurify";
import { use, useEffect, useState } from "react";

type Job = {
	id: number;
	slug: string;
	title: string;
	company_name: string;
	salary: string;
	location: string;
	description: string;
	remote: boolean;
	job_types: string[];
};

export default function JobDetails({ params }: { params: Promise<{ id: string }> }) {
	const resolvedParams = use(params);
	const [job, setJob] = useState<Job | null>(null);

	useEffect(() => {
		getJobs().then((data) => {
			const found = data.find((j: Job) => j.slug === resolvedParams.id);
			setJob(found || null);
		});
	}, [resolvedParams.id]);

	if (!job)
		return (
			<p className="h-full flex items-center gap-3 justify-center place-content-center mt-4">
				<svg aria-hidden="true" className="w-8 h-8 text-primary animate-spin fill-primary" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" className="fill-primary" />
					<path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
				</svg>
				Loading.....
			</p>
		);

	return (
		<>
			<section className="pt-10 pb-20 px-12 relative overflow-hidden">
				<div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-start relative z-10">
					<div className="w-32 h-32 bg-white p-4 rounded-lg flex items-center justify-center shadow-2xl">
						<img alt="Lumina Studios Logo" className="w-full h-auto" data-alt="abstract minimalist corporate logo featuring clean geometric shapes and professional aesthetics for a modern technology studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIY9me4QcD8QDf2Q0zBv0JrGzKdApL_cQ6IUAqVKQyEWQzt8pchBkx-xoT8H8ct9VzypyEWgx9UTPPvFuefjr1NY-tdCqULI9k3J5ytbIom0O7bsKzICusB2pMRpO4OtPMmA8Kl9l5P0YuGe3tQrgIVtY2VlcEXNsbYOIazYtIUXQ_9sjSe1-0qfaWo42aCIF_AY1LDj9D-6TmPBGBawp35_NfFyXmvaVUvq470AWc_B5yzSUIeQrjuUH5QUv8UvS0ViYUOWFo" />
					</div>
					<div className="flex-1">
						<div className="flex items-center gap-3 mb-4">
							{job.job_types.map((type) => (
								<span className="bg-c4 text-primary text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded" key={type}>
									{type}
								</span>
							))}
							<span className="bg-c4 text-primary text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded">{job.remote ? "Remote" : "On-Site"}</span>
						</div>
						<h1 className="text-5xl font-extrabold text-white leading-tight tracking-tighter mb-4">{job.title}</h1>
						<p className="text-2xl font-light text-primary mb-8">
							{job.company_name} • {job.location}
						</p>
						<div className="flex items-center gap-12">
							<div className="hidden">
								<p className="text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Annual Salary</p>
								<p className="text-3xl font-bold text-white">
									$180k - $240k <span className="text-sm font-normal text-on-surface-variant">USD</span>
								</p>
							</div>
							<button className="px-10 py-4 bg-primary text-secondary font-bold text-sm tracking-widest uppercase rounded hover:shadow-[0_0_20px_rgba(198,198,199,0.3)] transition-all active:scale-95">Apply Now</button>
						</div>
					</div>
				</div>
			</section>
			{/* <!-- Content Grid (Asymmetric Bento Style) --> */}
			<section className="px-12 pb-32">
				<div className="max-w-6xl mx-auto grid grid-cols-12 gap-8">
					<div className="col-span-12 space-y-16">
						{/* <!-- About the Role --> */}
						<div className="group">
							<h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold mb-6 flex items-center gap-3">
								<span className="w-8 h-[1px] bg-primary"></span>
								About the Role
							</h2>
							<div className="bg-c3 p-8 rounded-xl border border-white/5 group-hover:border-white/10 transition-colors">
								<p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(job.description) }} />
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
