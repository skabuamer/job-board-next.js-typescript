import axios from "axios";

export async function GET() {
	const apiKey = process.env.NINJA_API_KEY;

	const res = await axios.get(`https://api.openwebninja.com/jsearch/search`, {
		headers: {
			"x-api-key": process.env.NINJA_API_KEY!,
		},
		params: {
			query: "manager", // REQUIRED for this API
			page: "1",
			num_pages: "1",
		},
	});
	return Response.json(res.data.data);
}
