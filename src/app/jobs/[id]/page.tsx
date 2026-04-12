"use client";

import { removeJob, saveJob } from "@/utils/localStorage";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";

type Job = {
	job_id: string;
	job_title: string;
	employer_name: string;
	employer_logo: string;
	job_city: string;
	job_max_salary: number;
	job_min_salary: number;
	job_apply_link: string;
	job_employment_type: string;
	job_is_remote: boolean;
	job_description: string;
	job_highlights: {
		Qualifications: string[];
		Benefits: string[];
		Responsibilities: string[];
	};
};

export default function JobDetails({ params }: { params: Promise<{ id: string }> }) {
	const resolvedParams = use(params);
	const cleanId = decodeURIComponent(resolvedParams.id);
	const [job, setJob] = useState<Job | null>(null);
	const [savedJobs, setSavedJobs] = useState<string[]>([]);
	useEffect(() => {
		fetch("/api/ninja")
			.then((res) => res.json())
			.then((data) => {
				const found = data.find((j: Job) => j.job_id === cleanId);
				setJob(found || null);
			});
	}, [cleanId]);
	const router = useRouter();
	const handleAction = (id: string) => {
		if (savedJobs.includes(id)) {
			removeJob(id);
			setSavedJobs((prev) => prev.filter((s) => s !== id));
		} else {
			saveJob(id);
			setSavedJobs((prev) => [...prev, id]);
		}
	};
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
			<div className="fixed top-0 right-0 left-64 glass-nav z-40 px-12 py-4 flex justify-between items-center">
				<div className="flex items-center gap-4">
					<button onClick={() => router.back()} className="flex text-primary hover:text-gray-300 transition-colors">
						<span className="material-symbols-outlined">arrow_back</span>
					</button>
					<span className="text-xs uppercase tracking-widest text-on-surface-variant font-medium">Back to Search</span>
				</div>
				<button onClick={() => handleAction(job.job_id)} className="text-gray-500 hover:text-white transition-colors">
					{savedJobs.includes(job.job_id) ? (
						<span className="material-symbols-outlined" data-icon="delete">
							delete
						</span>
					) : (
						<span className="material-symbols-outlined" data-icon="bookmark">
							bookmark
						</span>
					)}
				</button>
			</div>

			<section className="pt-10 pb-20 px-12 relative overflow-hidden">
				<div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-start relative z-10">
					<div className="w-32 h-32 bg-white p-4 rounded-lg flex items-center justify-center shadow-2xl">
						<img alt="Lumina Studios Logo" className="w-full h-auto" data-alt="abstract minimalist corporate logo featuring clean geometric shapes and professional aesthetics for a modern technology studio" src={job.employer_logo} />
					</div>
					<div className="flex-1">
						<div className="flex items-center gap-3 mb-4">
							<span className="bg-c4 text-primary text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded">{job.job_employment_type}</span>
							{job.job_is_remote ? <span className="bg-c4 text-primary text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded">Remote</span> : <span className="bg-c4 text-primary text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded">On-Site</span>}
						</div>
						<h1 className="text-5xl font-extrabold text-white leading-tight tracking-tighter mb-4">{job.job_title}</h1>
						<p className="text-2xl font-light text-primary mb-8">
							{job.employer_name} • {job.job_city}
						</p>
						<div className="flex items-center gap-12">
							<div>
								<p className="text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Salary</p>
								<p className="text-3xl font-bold text-white">
									{job.job_min_salary ? `$${job.job_min_salary.toLocaleString()}` : "Negotiable"} - {job.job_max_salary ? `$${job.job_max_salary.toLocaleString()}` : "Negotiable"} <span className="text-sm font-normal text-on-surface-variant">USD</span>
								</p>
							</div>
							<a href={job.job_apply_link} className="px-10 py-4 bg-primary text-secondary font-bold text-sm tracking-widest uppercase rounded hover:shadow-[0_0_20px_rgba(198,198,199,0.3)] transition-all active:scale-95" target="_blank" rel="noopener noreferrer">
								Apply Now
							</a>
						</div>
					</div>
				</div>
			</section>
			{/* <!-- Content Grid (Asymmetric Bento Style) --> */}
			<section className="px-12 pb-32">
				<div className="max-w-6xl mx-auto grid grid-cols-12 gap-8">
					<div className="col-span-8 space-y-16">
						{/* <!-- About the Role --> */}
						<div className="group">
							<h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold mb-6 flex items-center gap-3">
								<span className="w-8 h-[1px] bg-primary"></span>
								About the Role
							</h2>
							<div className="bg-c3 p-8 rounded-xl border border-white/5 group-hover:border-white/10 transition-colors">{job.job_description && <p className="text-primary leading-[1.8] font-light">{job.job_description}</p>}</div>
						</div>
						<div className="grid grid-cols-2 gap-8">
							<div className="space-y-6">
								<h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold flex items-center gap-3">
									<span className="w-8 h-[1px] bg-primary"></span>
									Responsibilities
								</h2>
								{job.job_highlights?.Responsibilities && (
									<ul className="space-y-4">
										{job.job_highlights.Responsibilities.map((resp, idx) => (
											<li key={idx} className="flex items-start gap-3 text-on-surface-variant font-light">
												<span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
												<span>{resp}</span>
											</li>
										))}
									</ul>
								)}
							</div>
							<div className="space-y-6">
								<h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold flex items-center gap-3">
									<span className="w-8 h-[1px] bg-primary"></span>
									Requirements
								</h2>
								{job.job_highlights?.Qualifications && (
									<ul className="space-y-4">
										{job.job_highlights.Qualifications.map((qual, idx) => (
											<li key={idx} className="flex items-start gap-3 text-on-surface-variant font-light">
												<span className="material-symbols-outlined text-primary text-sm mt-1">verified</span>
												<span>{qual}</span>
											</li>
										))}
									</ul>
								)}
							</div>
						</div>
					</div>

					<div className="col-span-4 space-y-8">
						<div className="bg-c4 p-8 rounded-xl border border-white/10 shadow-2xl relative overflow-hidden">
							<h3 className="text-lg font-bold text-white mb-6">Benefits &amp; Perks</h3>
							{job.job_highlights?.Benefits && (
								<ul className="space-y-6">
									{job.job_highlights.Benefits.map((benefit, idx) => (
										<li key={idx} className="flex items-start gap-3 text-on-surface-variant font-light">
											{/* <span className="material-symbols-outlined text-primary text-xl! mt-1">check_circle</span> */}
											<span>{benefit}</span>
										</li>
									))}
								</ul>
							)}
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
