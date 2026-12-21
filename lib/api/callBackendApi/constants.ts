// Must be read as a literal `process.env.NEXT_PUBLIC_*` so Next.js can inline it into the client bundle
const BACKEND_HOST = process.env.NEXT_PUBLIC_BACKEND_HOST?.replace(/\/+$/, "");

if (!BACKEND_HOST) {
	throw new Error("NEXT_PUBLIC_BACKEND_HOST is not set");
}

export const BASE_API_URL = `${BACKEND_HOST}/api/v1`;
