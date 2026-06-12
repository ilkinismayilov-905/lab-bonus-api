import { users } from "../../data/users";

export async function GET() {
  return Response.json(users);
}

export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const name = body.name?.trim();
  const imageUrl = body.imageUrl?.trim();
  const description = body.description?.trim();

  if (!name || !imageUrl || !description) {
    return Response.json(
      { error: "name, imageUrl, and description are required." },
      { status: 400 },
    );
  }

  const user = {
    id: crypto.randomUUID(),
    name,
    imageUrl,
    description,
  };

  users.push(user);

  return Response.json(user, { status: 201 });
}
