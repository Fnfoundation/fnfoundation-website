import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";

export const getRequestOrigin = createServerFn({ method: "GET" }).handler(() => {
  const request = getRequest();
  const requestUrl = new URL(request.url);
  const forwardedHost = requestUrl.hostname === "localhost" ? request.headers.get("x-forwarded-host") : null;
  return forwardedHost ? `https://${forwardedHost}` : requestUrl.origin;
});