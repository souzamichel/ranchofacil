import { createServerFn } from "@tanstack/react-start";

import { planLabels, quoteSubmissionSchema } from "./ranchofacil";

export const submitQuoteRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => quoteSubmissionSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: quote, error } = await supabaseAdmin
      .from("quote_requests")
      .insert({
        customer_name: data.customerName,
        whatsapp: data.whatsapp,
        neighborhood: data.neighborhood,
        plan: data.plan,
        kit: data.kit,
        is_recurring: data.isRecurring,
        whatsapp_consent_at: data.whatsappConsent ? new Date().toISOString() : null,
        status: "Novo Lead",
      })
      .select("id")
      .single();

    if (error || !quote) {
      console.error("Could not create quote request", error);
      throw new Error("Não foi possível salvar seu rancho. Tente novamente.");
    }

    const { error: itemsError } = await supabaseAdmin.from("quote_request_items").insert(
      data.items.map((item, index) => ({
        quote_request_id: quote.id,
        product_name: item.productName,
        quantity: item.quantity,
        unit: item.unit,
        notes: item.notes || null,
        sort_order: index,
      })),
    );

    if (itemsError) {
      console.error("Could not create quote items", itemsError);
      await supabaseAdmin.from("quote_requests").delete().eq("id", quote.id);
      throw new Error("Não foi possível salvar os itens. Tente novamente.");
    }

    if (!data.trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      await notifyOwner(
        {
          subject: "Novo rancho recebido no RanchoFácil",
          text: [
            `Nome: ${data.customerName}`,
            `WhatsApp: ${data.whatsapp}`,
            `Bairro: ${data.neighborhood}`,
            `Plano: ${planLabels[data.plan]}`,
            `Itens: ${data.items.length}`,
            `Pedido: ${quote.id}`,
          ].join("\n"),
        },
        {
          apiKey: process.env["LOVABLE_API_KEY"] ?? "",
          idempotencyKey: `quote-${quote.id}`,
        },
      );
    }

    return { id: quote.id };
  });
