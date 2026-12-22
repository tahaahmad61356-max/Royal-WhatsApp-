
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        status: "online",
        service: "Royal Message Bridge"
      });
    }

    if (
      request.headers.get("Authorization") !==
      `Bearer ${env.BRIDGE_BEARER_KEY}`
    ) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (url.pathname === "/bridge/status") {
      return Response.json({
        status: "connected",
        bridge: "Royal Message"
      });
    }

    return Response.json(
      { error: "Not found" },
      { status: 404 }
    );
  }
};
