/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
  async fetch(request, env, ctx) {
    if (request.method !== "POST") {
      return new Response("Only POST allowed", { status: 405 });
    }

    try {
      const { recipients, message } = await request.json();

      if (!recipients || !message) {
        return new Response("Missing recipients or message", { status: 400 });
      }

      const response = await fetch(`https://api.textbee.dev/api/v1/gateway/devices/68738f7cc24bbeabd63365f4/send-sms`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "0130601f-83f8-4e79-a008-db16c92f931e",
        },
        body: JSON.stringify({ recipients, message }),
      });

      const result = await response.json();

      return new Response(JSON.stringify(result), {
        status: response.status,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*", // Allow from any origin or restrict as needed
        },
      });

    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      });
    }
  },
};

