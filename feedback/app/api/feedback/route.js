import { connectDB } from "../../../lib/db";

export async function GET() {
  const db = await connectDB();
  const feedbacks = await db.collection("feedbacks").find().toArray();
  return new Response(JSON.stringify(feedbacks), {
    status: 200, headers: { "Content-Type": "application/json" },
  });
}

export async function POST(req) {
  const body = await req.json();
  const { name, email, feedback } = body;

  if (!name || !email || !feedback) {
    return new Response(JSON.stringify({ error: "Missing required fields" }), {
      status: 400,headers: { "Content-Type": "application/json" },
    });
  }

  const db = await connectDB();
  const result = await db.collection("feedbacks").insertOne({
    name,email,feedback,createdAt: new Date(),
  });

  return new Response(JSON.stringify(result), {
    status: 201, headers: { "Content-Type": "application/json" },
  });
}
