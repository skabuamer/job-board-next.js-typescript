export const getJobs = async (page: number = 1) => {
	const res = await fetch(`https://www.arbeitnow.com/api/job-board-api?page=${page}`);
	if (!res.ok) {
		throw new Error("Failed to fetch jobs");
	}
	const data = await res.json();
	return data.data;
};
