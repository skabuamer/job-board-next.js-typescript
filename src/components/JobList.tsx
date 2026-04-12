"use client";

import { removeJob, saveJob } from "@/utils/localStorage";
import Link from "next/dist/client/link";
import { useEffect, useState } from "react";

type Job = {
	job_id: string;
	slug: string;
	job_title: string;
	employer_name: string;
	employer_logo: string;
	job_city: string;
	job_max_salary: number;
	job_min_salary: number;
	company_logo: string;
	job_employment_type: string;
};

export default function JobList() {
	const [jobs, setJobs] = useState<Job[]>([] as any);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [search, setSearch] = useState<string>("");
	const [page, setPage] = useState<number>(1);
	const [savedJobs, setSavedJobs] = useState<string[]>([]);

	useEffect(() => {
		const fetchInitialJobs = async () => {
			try {
				setLoading(true);

				const res = await fetch(`/api/ninja`);
				const data = await res.json();

				setJobs(data);
			} catch {
				setError("Something went wrong");
			} finally {
				setLoading(false);
			}
		};

		fetchInitialJobs();
	}, []);

	const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			setLoading(true);

			const res = await fetch(`/api/ninja?query=${encodeURIComponent(search)}`);
			const data = await res.json();

			setJobs(data);
		} catch {
			setError("Something went wrong");
		} finally {
			setLoading(false);
		}
	};

	const filteredJobs = jobs.filter((job) => !search || job.job_title.toLowerCase().includes(search.toLowerCase()));
	const ITEMS_PER_PAGE = 9;
	const start = (page - 1) * ITEMS_PER_PAGE;
	const paginatedJobs = filteredJobs.slice(start, start + ITEMS_PER_PAGE);

	useEffect(() => {
		const saved = JSON.parse(localStorage.getItem("savedJobs") || "[]");
		setSavedJobs(saved.map((job: any) => job.id));
	}, []);

	const handleAction = (id: string) => {
		if (savedJobs.includes(id)) {
			removeJob(id);
			setSavedJobs((prev) => prev.filter((s) => s !== id));
		} else {
			saveJob(id);
			setSavedJobs((prev) => [...prev, id]);
		}
	};

	return (
		<>
			<div className="mb-5">
				<form onSubmit={handleSubmit} className="hidden md:flex items-center bg-c4 rounded-md">
					<input type="text" value={search} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)} placeholder="Search jobs..." className="px-4 py-4 w-full outline-0" />
					<button className="bg-c3 self-stretch text-white rounded-tr-md rounded-br-md font-medium text-lg px-5 hover:bg-c5">Search</button>
				</form>
			</div>

			<div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
				<div className="max-w-2xl">
					<h1 className="text-5xl font-bold font-headline tracking-tighter text-[#DAE5E0] leading-none mb-4">New Opportunities</h1>
				</div>

				<div className="flex items-center gap-3">
					<span className="text-xs uppercase tracking-widest text-[#849992]">Sort by:</span>
					<button className="flex items-center gap-2 bg-[#141e1b] px-4 py-2 rounded border border-[#dae5e0]/10 text-[#DAE5E0]">
						Relevance
						<span className="material-symbols-outlined text-sm" data-icon="keyboard_arrow_down">
							keyboard_arrow_down
						</span>
					</button>
				</div>
			</div>

			{loading ? (
				<p className="h-full flex items-center gap-3 justify-center place-content-center ">
					<svg aria-hidden="true" className="w-8 h-8 text-secondary animate-spin fill-primary" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" className="fill-secondary" />
						<path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
					</svg>
					Loading.....
				</p>
			) : error ? (
				<p className="h-full flex items-center gap-3 justify-center place-content-center">{error}</p>
			) : paginatedJobs.length === 0 ? (
				<p className="h-full flex items-center gap-3 justify-center place-content-center mt-4">No jobs found.</p>
			) : (
				<>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{paginatedJobs.map((job, idx) => (
							<div key={idx} className="text-white group bg-c3 rounded-md p-6 transition-all duration-300 hover:bg-c6 relative overflow-hidden border-l-2 border-transparent hover:border-primary">
								<div className="flex justify-between items-start mb-6">
									<div className=" h-12 bg-surface-container-highest rounded-lg flex items-center justify-center overflow-hidden">{job.employer_logo ? <img className="w-full h-full object-cover filter grayscale group-hover:grayscale-0" data-alt="Monochrome tech brand icon with clean lines and high contrast aesthetic" src={job.employer_logo} /> : <span className="bg-gray-500 flex items-center justify-center min-w-[48px] h-full">Logo</span>}</div>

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
								<h2 className="text-xl font-bold font-headline text-[#DAE5E0] mb-1">
									<Link href={`/jobs/${job.job_id}`} className="text-inherit hover:text-white">
										{job.job_title}
									</Link>
								</h2>
								<p className="text-[#C2C8C4] text-sm mb-6">
									{job.employer_name} • {job.job_city}
								</p>
								<div className="flex items-center justify-between mt-auto">
									{job.job_max_salary && job.job_min_salary && (
										<p className="text-[#DAE5E0] font-semibold">
											${job.job_min_salary} - ${job.job_max_salary}
										</p>
									)}
									<div className="flex gap-2">
										{/* {job.tags.map((tag, idx) => (
								))} */}
										<span className="px-2 py-1 pt-1.5 bg-c4 text-primary text-[9px] font-semibold uppercase rounded flex items-center">{job.job_employment_type}</span>
									</div>
								</div>
							</div>
						))}
					</div>

					<div className="flex gap-4 justify-center *:border *:rounded *:px-4 *:py-2 mt-5 *:hover:bg-white *:hover:text-black">
						<button onClick={() => setPage((p) => Math.max(p - 1, 1))}>Prev</button>
						<button onClick={() => setPage((p) => p + 1)}>Next</button>
					</div>
				</>
			)}
		</>
	);
}
