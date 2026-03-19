import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

export const ai = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  apiKey: import.meta.env.VITE_GOOGLE_GENAI_API_KEY!,
});

export async function generateImageDescription(input: {
  file?: File;
  url?: string;
}): Promise<string> {
  let imageBase64: string | undefined;
  let imageUrl: string | undefined;

  if (input.file) {
    imageBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        const base64 = result.split(",")[1];
        resolve(base64);
      };
      reader.onerror = reject;
      // @ts-expect-error ...
      reader.readAsDataURL(input.file);
    });
  } else if (input.url) {
    imageUrl = input.url;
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
              type: "image_url",
              image_url: `data:image/jpeg;base64,${imageBase64}`,
            }
          : {
              type: "image_url",
              image_url: imageUrl!,
            },
      ],
    },
  ];

  const response = await ai.invoke(prompt);
  if (typeof response.content === "string") {
    return response.content;
  }
  if (Array.isArray(response.content)) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return response.content.map((c: any) => c.text || "").join("\n");
  }
  return "Não foi possível gerar a descrição.";
}
