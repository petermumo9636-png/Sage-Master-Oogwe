export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/create-payment" && request.method === "POST") {
      try {
        if (!env.CLEARQO_API_KEY) {
          return Response.json(
            { error: "Payment service is not configured." },
            { status: 503 }
          );
        }

        const body = await request.json();
        const amount = Number(body.amount);

        if (!Number.isFinite(amount) || amount < 1 || amount > 10000) {
          return Response.json(
            { error: "Please enter a valid amount." },
            { status: 400 }
          );
        }

        const invoiceResponse = await fetch(
          "https://clearqo.com/wp-json/clearqo/v1/invoices",
          {
            method: "POST",
            headers: {
              "X-Api-Key": env.CLEARQO_API_KEY,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              amount: amount.toFixed(2),
              currency: "USD",
              order_id: crypto.randomUUID(),
              description: "Gift to Sage Master Oogwe"
            })
          }
        );

        const invoice = await invoiceResponse.json();

        if (!invoiceResponse.ok || !invoice.checkout_url) {
          return Response.json(
            { error: "Unable to create payment. Please try again." },
            { status: 502 }
          );
        }

        return Response.json({
          payment_url: invoice.checkout_url
        });

      } catch (error) {
        return Response.json(
          { error: "Payment service temporarily unavailable." },
          { status: 500 }
        );
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  }
};
