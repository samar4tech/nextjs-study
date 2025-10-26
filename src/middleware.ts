import { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const middlware = (request: NextRequest) => {
  //   return NextResponse.redirect(new URL("/", request.url));
  if (request.nextUrl.pathname === "profile") {
    return NextResponse.redirect(new URL("/", request.nextUrl));
  }
};
export default middlware;

//using matcher config obj
// export const config = {
//   matcher: "/profile",
// };
