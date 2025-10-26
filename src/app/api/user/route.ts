import { json } from "stream/consumers";
import { persons } from "../data";
import { NextRequest, NextResponse } from "next/server";
import { headers, cookies } from "next/headers";

export const GET = async (request: NextRequest) => {
  // return Response.json(persons);

  //using default Headers
  const requestHeaders = new Headers(request.headers);

  console.log(requestHeaders.get("Authorization"), "headers Default used");

  // using default cookies
  const requestCookies = request.cookies.get("theme");
  console.log(requestCookies, "default cookies");

  // using next headers

  const headersList = await headers();
  console.log(headersList.get("Authorization"), "next headers used");

  //using next cookies
  const cookieStore = await cookies();
  cookieStore.set("resultsPerPage", "10");
  console.log(cookieStore.getAll(), "next cookies used");

  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("searchedText");
  const results = query
    ? persons?.filter((elem) => elem.bio.includes(query))
    : persons;
  return new Response(JSON.stringify(results), {
    headers: {
      "Content-Type": "application/json",
      "Set-Cookie": "theme=dark",
    },
  });
};

export const POST = async (request: Request) => {
  try {
    const data = await request.json();

    const newPerson = {
      name: data.name,
      language: data.language,
      id: persons?.length + 1,
      bio: data.bio,
      version: data.version,
    };
    persons.push(newPerson);
    return new Response(JSON.stringify(persons), {
      headers: { "Content-Type": "application/json" },
      status: 201,
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "failed to process request" }),
      { status: 500 }
    );
  }
};
