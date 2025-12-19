let todos = [];

export async function GET() {
  return Response.json(todos);
}

export async function POST(request) {
  const body = await request.json();
  todos.push(body.task);
  return Response.json({ success: true });
}

export async function DELETE(request) {
  const body = await request.json();
  todos.splice(body.index, 1);
  return Response.json({ success: true });
}