<h1 align="center">
	<img src="./public/img/logo.svg" alt="Vision Caption" width="140" />
</h1>

<p align="center">
	Generate image captions and audio descriptions with AI, in a fast and intuitive way.
</p>

<p align="center">
	<a href="https://vision-caption-ai.vercel.app/">
		<img src="https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel" alt="Deploy Vercel" />
	</a>
	<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
	<img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
	<img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
	<img src="https://img.shields.io/badge/Gemini-Google%20GenAI-4285F4?style=for-the-badge&logo=google-gemini&logoColor=white" alt="Gemini" />
</p>

<p align="center">
	<img src="./public/img/mock.png" alt="Vision Caption preview" width="100%" />
</p>

<p align="center">
	<a href="#-layout--figma">Layout</a> •
	<a href="#-features">Features</a> •
	<a href="#getting-started">Getting Started</a> •
	<a href="#-useful-scripts">Useful Scripts</a> •
	<a href="#supported-images">Supported Images</a> •
	<a href="#-how-to-use">How to Use</a> •
	<a href="#-common-issues">Common Issues</a> •
	<a href="#-preview">Preview</a>
</p>

## 🎨 Layout / Figma

Project prototype:

- [Vision Caption layout (Figma)](https://www.figma.com/design/2f17FcSR11yf8tqqqpwSCA/Vision-Caption?node-id=0-1&t=8p9YsZceO88UpCF8-1)

## ⚡ Features

- Upload or image URL
- Caption generation with Gemini (Google GenAI)
- Easy copy to clipboard
- Audio description (voice)

<a id="getting-started"></a>

## 🛠️ Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root:

```env
VITE_GOOGLE_GENAI_API_KEY=your_key_here
```

(Get your key from Google AI Studio)

3. Start in dev mode:

```bash
npm run dev
```

## 📦 Useful Scripts

- `npm run dev` — start local server
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run lint` — code linting

<a id="supported-images"></a>

## 🖼️ Supported Images

- JPG, PNG, GIF, WEBP, BMP
- Up to 5 MB

## 🚀 How to Use

1. Enter the image URL or upload a file
2. Click "Generate descriptions"
3. Copy the text or listen to the audio description

## ❓ Common Issues

- Error generating caption: check `VITE_GOOGLE_GENAI_API_KEY` in `.env`
- Image not loading: make sure the URL is public
- Audio not playing: use a modern browser (Web Speech API)

## 🔗 Preview

[Access the live app here](https://vision-caption-ai.vercel.app/)
