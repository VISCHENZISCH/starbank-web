export function POST(request: Request) {
  return Response.redirect(new URL("/service-indisponible", request.url), 303);
}
