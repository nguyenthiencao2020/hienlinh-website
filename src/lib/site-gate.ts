import { NextResponse, type NextRequest } from "next/server";

// Tạm ẩn website: chỉ người đã mở link riêng (?xem=<mã>) mới xem được.
// Mở lại cho mọi người: đổi thành false rồi deploy.
const SITE_HIDDEN = true;

// Chỉ lưu SHA-256 của mã, không lưu mã. Đổi mã mới thì link cũ và các máy đã
// mở bằng link cũ đều hết hiệu lực:
//   printf '%s' "<mã mới>" | sha256sum
const ACCESS_CODE_SHA256 = "126ed87d0411bb581c2c7536c6d9c4ffef51ccda44dfe6bc4ddf7054eefa81df";

const ACCESS_PARAM = "xem";
const ACCESS_COOKIE = "hl_xem";
const ACCESS_MAX_AGE = 60 * 60 * 24 * 180;

// Vercel Cron gọi đường dẫn này để giữ Supabase hoạt động, không có cookie.
const OPEN_PATHS = ["/api/keep-alive"];

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};

const HOLDING_PAGE = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Website đang được chuẩn bị</title>
<link rel="icon" href="data:,">
<style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fffbf1;color:#52525b;font:18px/1.6 system-ui,sans-serif;text-align:center}
main{padding:24px;max-width:32rem}
h1{text-wrap:balance;margin:0 0 12px;color:#00663e;font:600 30px/1.3 Georgia,serif}
p{margin:0}
</style>
</head>
<body><main><h1>Website đang được chuẩn bị</h1><p>Xin quý vị vui lòng quay lại sau.</p></main></body>
</html>`;

async function isValidCode(code: string | null | undefined) {
  if (!code) return false;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(code));
  const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  return hex === ACCESS_CODE_SHA256;
}

/** Trả về phản hồi chặn hoặc chuyển hướng, hoặc null nếu được xem tiếp. */
export async function checkSiteGate(request: NextRequest): Promise<NextResponse | null> {
  if (!SITE_HIDDEN || OPEN_PATHS.includes(request.nextUrl.pathname)) return null;

  const code = request.nextUrl.searchParams.get(ACCESS_PARAM);
  if (await isValidCode(code)) {
    // Bỏ mã khỏi thanh địa chỉ để không lộ khi chụp màn hình hay chép link.
    const url = request.nextUrl.clone();
    url.searchParams.delete(ACCESS_PARAM);
    const response = NextResponse.redirect(url, { headers: PRIVATE_HEADERS });
    response.cookies.set(ACCESS_COOKIE, code!, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ACCESS_MAX_AGE,
    });
    return response;
  }

  if (await isValidCode(request.cookies.get(ACCESS_COOKIE)?.value)) return null;

  return new NextResponse(HOLDING_PAGE, {
    status: 403,
    headers: { ...PRIVATE_HEADERS, "Content-Type": "text/html; charset=utf-8" },
  });
}
