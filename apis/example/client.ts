import createFetchClient from "openapi-fetch";
import createClient from "openapi-react-query";
import type { paths } from "./index.ts";

const fetchClient = createFetchClient<paths>({
  baseUrl: "https://fakerestapi.azurewebsites.net",
});

export const $example_api = createClient(fetchClient);