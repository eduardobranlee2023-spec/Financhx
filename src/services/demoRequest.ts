export interface DemoRequestSubmission {
  nombre: string;
  empresa: string;
  whatsapp: string;
  interes: string;
}

interface DemoRequestResponse {
  success: boolean;
  message: string;
}

export async function submitDemoRequest(
  submission: DemoRequestSubmission,
): Promise<DemoRequestResponse> {
  if (
    !submission.nombre.trim() ||
    !submission.empresa.trim() ||
    !submission.whatsapp.trim() ||
    !submission.interes.trim()
  ) {
    return {
      success: false,
      message: "Completá todos los campos para pedir tu demo.",
    };
  }

  const response = await fetch("/api/demo-request", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(submission),
  });
  const result: unknown = await response.json();

  if (
    !result ||
    typeof result !== "object" ||
    !("success" in result) ||
    typeof result.success !== "boolean" ||
    !("message" in result) ||
    typeof result.message !== "string"
  ) {
    throw new Error("Respuesta inválida al enviar el pedido de demo.");
  }

  const parsedResult: DemoRequestResponse = {
    success: result.success,
    message: result.message,
  };
  if (!response.ok || !parsedResult.success) {
    return {
      success: false,
      message: parsedResult.message,
    };
  }

  return parsedResult;
}
