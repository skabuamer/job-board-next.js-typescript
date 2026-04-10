type SavedJob = {
	id: string;
};
export function getSavedJobs(): SavedJob[] {
	return JSON.parse(localStorage.getItem("savedJobs") || "[]");
}

export function saveJob(id: string) {
	const savedJobs = getSavedJobs();
	if (!savedJobs.some((job) => job.id === id)) {
		localStorage.setItem("savedJobs", JSON.stringify([...savedJobs, { id }]));
	}
}

export function removeJob(jobId: string) {
	const jobs = getSavedJobs().filter((job) => job.id !== jobId);
	localStorage.setItem("savedJobs", JSON.stringify(jobs));
}
