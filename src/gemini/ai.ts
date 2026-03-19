import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export const ai = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  apiKey: import.meta.env.VITE_GOOGLE_GENAI_API_KEY!,
});

const EXTENSION_TO_MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  bmp: "image/bmp",
  svg: "image/svg+xml",
  heic: "image/heic",
  heif: "image/heif",
};

function inferMimeTypeFromUrl(url: string): string {
  try {
    const pathname = new URL(url).pathname;
    const extension = pathname.split(".").pop()?.toLowerCase();
    return (extension && EXTENSION_TO_MIME[extension]) || "image/jpeg";
  } catch {
    return "image/jpeg";
  }
}

function fileToBase64(file: File): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Falha ao ler arquivo de imagem."));
    reader.readAsDataURL(file);
  });
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(",")[1];
      resolve(base64);
    };
    reader.onerror = () =>
      reject(new Error("Falha ao converter imagem em Base64."));
    reader.readAsDataURL(blob);
  });
}

async function fetchUrlAsBase64(
  url: string,
): Promise<{ base64: string; mimeType: string }> {
  let response: Response;

  try {
    response = await fetch(url, { mode: "cors" });
  } catch {
    throw new Error(
      "Não foi possível baixar a imagem no navegador (possível bloqueio de CORS ou rede).",
    );
  }

  if (!response.ok) {
    throw new Error(`Servidor da imagem retornou status ${response.status}.`);
  }

  const contentTypeHeader = response.headers.get("content-type") || "";
  const mimeType = contentTypeHeader.split(";")[0] || inferMimeTypeFromUrl(url);

  if (!mimeType.startsWith("image/")) {
    throw new Error(
      "A URL informada não retornou um conteúdo de imagem válido.",
    );
  }

  const imageBlob = await response.blob();
  const base64 = await blobToBase64(imageBlob);

  return { base64, mimeType };
}

function isGeminiUrlFetchError(message: string): boolean {
  const normalized = message.toLowerCase();
  return (
    normalized.includes("cannot fetch content from the provided url") ||
    normalized.includes("invalid or unsupported file uri") ||
    (normalized.includes("400") && normalized.includes("url"))
  );
}

function extractErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "Erro desconhecido ao processar a imagem.";
}

export async function generateImageDescription(input: {
  file?: File;
  url?: string;
}): Promise<string> {
  let imageBase64: string | undefined;
  let imageMimeType: string | undefined;
  let imageUrl: string | undefined;

  if (input.file) {
    imageBase64 = await fileToBase64(input.file);
    imageMimeType = input.file.type || "image/jpeg";
  } else if (input.url) {
    imageUrl = input.url;
    imageMimeType = inferMimeTypeFromUrl(input.url);
  } else {
    throw new Error("Nenhum arquivo ou URL fornecido");
  }

  const prompt = [
    {
      role: "user",
      content: [
        {
          type: "text",
          text: "Descreva detalhadamente o conteúdo da imagem.",
        },
        imageBase64
          ? {
              type: "media",
              mimeType: imageMimeType!,
              data: imageBase64,
            }
          : {
              type: "media",
              mimeType: imageMimeType!,
              fileUri: imageUrl!,
            },
      ],
    },
  ];

  let response;

  try {
    response = await ai.invoke(prompt);
  } catch (error) {
    const message = extractErrorMessage(error);

    if (
      message.includes("403") ||
      message.toLowerCase().includes("permission")
    ) {
      throw new Error(
        "A URL da imagem não está acessível publicamente para o Gemini (erro de permissão).",
      );
    }

    if (input.url && isGeminiUrlFetchError(message)) {
      try {
        const { base64, mimeType } = await fetchUrlAsBase64(input.url);

        response = await ai.invoke([
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Descreva detalhadamente o conteúdo da imagem.",
              },
              {
                type: "media",
                mimeType,
                data: base64,
              },
            ],
          },
        ]);
      } catch (fallbackError) {
        const fallbackMessage = extractErrorMessage(fallbackError);
        throw new Error(
          "Não foi possível processar a imagem por URL. O host pode bloquear acesso externo, exigir autenticação, ou impedir leitura por CORS. " +
            `Detalhes: ${fallbackMessage}`,
        );
      }
    } else {
      throw new Error(`Falha ao gerar descrição: ${message}`);
    }
  }

  if (typeof response.content === "string") {
    return response.content;
  }
  if (Array.isArray(response.content)) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return response.content.map((c: any) => c.text || "").join("\n");
  }
  return "Não foi possível gerar a descrição.";
}
