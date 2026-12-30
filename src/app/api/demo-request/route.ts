import { NextResponse } from "next/server";
import { Resend } from "resend";

interface DemoRequestBody {
  nombre?: unknown;
  empresa?: unknown;
  whatsapp?: unknown;
  interes?: unknown;
}

function isDemoRequestBody(value: unknown): value is DemoRequestBody {
  return typeof value === "object" && value !== null;
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

export async function POST(request: Request) {
  let parsedBody: unknown;

  try {
    parsedBody = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "El formulario no tiene un formato válido." },
      { status: 400 },
    );
  }

  if (!isDemoRequestBody(parsedBody)) {
    return NextResponse.json(
      { success: false, message: "El formulario no tiene un formato válido." },
      { status: 400 },
    );
  }

  const body = parsedBody;
  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  const empresa = typeof body.empresa === "string" ? body.empresa.trim() : "";
  const whatsapp =
    typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
  const interes = typeof body.interes === "string" ? body.interes.trim() : "";

  if (!nombre || !empresa || !whatsapp || !interes) {
    return NextResponse.json(
      { success: false, message: "Completá todos los campos para pedir tu demo." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !recipientEmail) {
    console.error("El formulario de demos no está configurado: falta Resend o CONTACT_EMAIL.");
    return NextResponse.json(
      {
        success: false,
        message:
          "El formulario no está disponible por el momento. Escribinos por WhatsApp y te respondemos pronto.",
      },
      { status: 503 },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: "Financhx <onboarding@resend.dev>",
      to: [recipientEmail],
      subject: "Nuevo pedido de demo desde la web",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 28px; color: #172033;">
          <h1 style="font-size: 22px; margin: 0 0 20px;">Nuevo pedido de demo</h1>
          <p><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>
          <p><strong>Negocio / rubro:</strong> ${escapeHtml(empresa)}</p>
          <p><strong>WhatsApp:</strong> ${escapeHtml(whatsapp)}</p>
          <p><strong>Interés:</strong> ${escapeHtml(interes)}</p>
        </div>
      `,
    });

    if (result.error) {
      console.error("Resend no pudo enviar el pedido de demo:", result.error);
      return NextResponse.json(
        {
          success: false,
          message:
            "No pudimos enviar tu pedido ahora. Escribinos por WhatsApp y te respondemos pronto.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Recibimos tu pedido de demo.",
    });
  } catch (error) {
    console.error("Error al enviar el pedido de demo con Resend:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "No pudimos enviar tu pedido ahora. Escribinos por WhatsApp y te respondemos pronto.",
      },
      { status: 500 },
    );
  }
}
