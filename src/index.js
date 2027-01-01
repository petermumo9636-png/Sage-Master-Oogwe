export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Payment API - integration will be added next
    if (url.pathname === "/api/create-payment") {
      return new Response(
        JSON.stringify({
          error: "Payment integration is being configured."
        }),
        {
          status: 503,
          headers: {
            "Content-Type": "application/json"
          }
        }
      );
    }

    // Serve the website files
    return env.ASSETS.fetch(request);
  }
};
