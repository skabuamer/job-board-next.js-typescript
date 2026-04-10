"use client";
import { getSavedJobs, removeJob } from "@/utils/localStorage";
import Link from "next/link";
import { useEffect, useState } from "react";

type Job = {
	job_id: string;
	slug: string;
	job_title: string;
	employer_name: string;
	job_city: string;
	job_max_salary: number;
	job_min_salary: number;
	company_logo: string;
	job_employment_type: string;
};

export default function savedJobs() {
	const [savedJobs, setSavedJobs] = useState<Job[]>([]);
	useEffect(() => {
		const saved = getSavedJobs();

		fetch("/api/ninja")
			.then((res) => res.json())
			.then((data) => {
				const savedJobDetails = data.filter((job: Job) => saved.some((savedJob) => savedJob.id === job.job_id));
				setSavedJobs(savedJobDetails);
				console.log(savedJobDetails);
			});
	}, []);

	const handleRemove = (id: string) => {
		removeJob(id);
		setSavedJobs((prev) => prev.filter((job) => job.job_id !== id));
	};

	return (
		<>
			<h1 className="text-5xl font-bold font-headline tracking-tighter text-[#DAE5E0] leading-none mb-4">Saved Jobs</h1>
			{savedJobs.length === 0 ? (
				<p className="h-full flex items-center gap-3 justify-center place-content-center mt-4">No saved jobs found.</p>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{savedJobs.map((job, idx) => (
						<div key={idx} className="text-white group bg-c3 rounded-md p-6 transition-all duration-300 hover:bg-c6 relative overflow-hidden border-l-2 border-transparent hover:border-primary">
							<div className="flex justify-between items-start mb-6">
								<div className="w-12 h-12 bg-surface-container-highest rounded-lg flex items-center justify-center overflow-hidden">
									<img className="w-full h-full object-cover filter grayscale" data-alt="Monochrome tech brand icon with clean lines and high contrast aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIY9me4QcD8QDf2Q0zBv0JrGzKdApL_cQ6IUAqVKQyEWQzt8pchBkx-xoT8H8ct9VzypyEWgx9UTPPvFuefjr1NY-tdCqULI9k3J5ytbIom0O7bsKzICusB2pMRpO4OtPMmA8Kl9l5P0YuGe3tQrgIVtY2VlcEXNsbYOIazYtIUXQ_9sjSe1-0qfaWo42aCIF_AY1LDj9D-6TmPBGBawp35_NfFyXmvaVUvq470AWc_B5yzSUIeQrjuUH5QUv8UvS0ViYUOWFo" />
								</div>
								<button onClick={() => handleRemove(job.job_id)} className="text-gray-500 hover:text-white transition-colors">
									<span className="material-symbols-outlined" data-icon="bookmark">
										delete
									</span>
								</button>
							</div>
							<h2 className="text-xl font-bold font-headline text-[#DAE5E0] mb-1">
								<Link href={`/jobs/${job.job_id}`} className="text-inherit hover:text-white">
									{job.job_title}
								</Link>
							</h2>
							<p className="text-[#C2C8C4] text-sm mb-6">
								{job.employer_name} • {job.job_city}
							</p>
							<div className="flex items-center justify-between mt-auto">
								<p className="text-[#DAE5E0] font-semibold hidden">$90k - $120k</p>
								<div className="flex gap-2">
									<span className="px-2 py-1 pt-1.5 bg-c4 text-primary text-[9px] font-semibold uppercase rounded flex items-center">{job.job_employment_type}</span>
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</>
	);
}
