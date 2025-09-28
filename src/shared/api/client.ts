import createClient from "openapi-fetch";
import type { paths } from "./schema";

export const client = createClient<paths>({
    baseUrl: "https://musicfun.it-incubator.app/api/1.0/",
    headers: {
        "api-key": "8c6f6767-b626-470a-83f0-1e0960c51e55",
    }
});