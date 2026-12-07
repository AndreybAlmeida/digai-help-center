import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Central de Ajuda pública desativada: todo mundo exceto /admin e /api
  // (gestão interna de conteúdo) cai na página de aviso.
  if (!pathname.startsWith("/admin") && !pathname.startsWith("/api")) {
    if (pathname === "/encerrado") return NextResponse.next();
    const url = req.nextUrl.clone();
    url.pathname = "/encerrado";
    return NextResponse.rewrite(url);
  }

  // Só protege rotas /admin (exceto /admin/login e APIs de auth)
  if (!pathname.startsWith("/admin")) return NextResponse.next();
  if (pathname === "/admin/login") return NextResponse.next();

  const auth = req.cookies.get("admin_auth")?.value;
  if (auth === "1") return NextResponse.next();

  const loginUrl = req.nextUrl.clone();
  loginUrl.pathname = "/admin/login";
  loginUrl.searchParams.set("from", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
