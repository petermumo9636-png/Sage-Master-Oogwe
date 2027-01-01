export async function onRequestPost({ request, env }) {
  try {
    if (!env.CLEARQO_API_KEY) {
      return Response.json(
        { error: "Payment configuration missing." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const amount = Number(body.amount);

    if (!Number.isFinite(amount) || amount < 1 || amount > 100000) {
      return Response.json(
        { error: "Gift must be between $1 and $100,000." },
        { status: 400 }
      );
    }

    const origin = new URL(request.url).origin;
    const orderId = "SAGE-" + crypto.randomUUID();

    const response = await fetch(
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
          order_id: orderId,
          description: "Gift to Sage Master Oogwe",
          success_url: origin,
          cancel_url: origin
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: data.message || "Clearqo payment failed." },
        { status: response.status }
      );
    }

    if (!data.checkout_url) {
      return Response.json(
        { error: "Clearqo did not return a checkout link." },
        { status: 502 }
      );
    }

    return Response.json({
      success: true,
      payment_url: data.checkout_url,
      order_id: orderId
    });

  } catch (error) {
    return Response.json(
      { error: "Unable to create payment. Please try again." },
      { status: 500 }
    );
  }
}
