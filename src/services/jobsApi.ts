import axios from "axios";

export const getJobs = async (page: number = 1) => {
	const apiKey = process.env.NEXT_PUBLIC_NINJA_API_KEY;
	const res = await axios.get(`https://app.openwebninja.com/`, {
		headers: { "x-api-key": apiKey || "" },
	});
	console.log(JSON.stringify(res.data));

	// const res = await fetch(`https://www.arbeitnow.com/api/job-board-api?page=${page}`);
	// if (!res.ok) {
	// 	throw new Error("Failed to fetch jobs");
	// }
	// const data = await res.json();
	// return data.data;
};
