type SavedJob = {
	slug: string;
};
export function getSavedJobs(): SavedJob[] {
	return JSON.parse(localStorage.getItem("savedJobs") || "[]");
}

export function saveJob(slug: string) {
	const savedJobs = getSavedJobs();
	if (!savedJobs.some((job) => job.slug === slug)) {
		localStorage.setItem("savedJobs", JSON.stringify([...savedJobs, { slug }]));
	}
}

export function removeJob(jobSlug: string) {
	const jobs = getSavedJobs().filter((job) => job.slug !== jobSlug);
	localStorage.setItem("savedJobs", JSON.stringify(jobs));
}
