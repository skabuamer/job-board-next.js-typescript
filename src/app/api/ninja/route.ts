import axios from "axios";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
	const apiKey = process.env.NINJA_API_KEY;
	const searchParams = req.nextUrl.searchParams;

	const res = await axios.get(`https://api.openwebninja.com/jsearch/search`, {
		headers: {
			"x-api-key": apiKey!,
		},
		params: {
			query: searchParams.get("query") || "sales",
			page: searchParams.get("page") || "1",
			num_pages: 20,
		},
	});
	const jobs = res.data.data;
	return Response.json(jobs);
}
