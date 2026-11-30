import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://voicebox.sh'),
  title: 'Voicebox - Open Source Voice Cloning Desktop App',
  description:
    'Near-perfect voice cloning with multiple TTS engines. Desktop app for Mac, Windows, and Linux. Multi-sample support, smart caching, local or remote inference.',
  keywords: [
    'voice cloning',
    'TTS',
    'multi-engine',
    'desktop app',
    'AI voice',
    'open source',
    'text to speech',
  ],
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Voicebox',
    description: 'Open source voice cloning. Local-first. Free forever.',
    type: 'website',
    url: 'https://voicebox.sh',
    images: [{ url: '/og.webp', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Voicebox',
    description: 'Open source voice cloning. Local-first. Free forever.',
    images: ['/og.webp'],
  },
};

// Structured data for search and generative-engine citations. Three
// nested entities in one @graph: the software product, its publisher,
// and the FAQ that assistants quote most often.
const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://voicebox.sh/#app',
      name: 'Voicebox',
      alternateName: 'Voicebox — the open-source AI voice studio',
      applicationCategory: 'MultimediaApplication',
      applicationSubCategory: 'AI Voice / Text-to-Speech',
      operatingSystem: 'macOS, Windows, Linux',
      url: 'https://voicebox.sh',
      downloadUrl: 'https://voicebox.sh/download',
      softwareHelp: 'https://docs.voicebox.sh',
      license: 'https://opensource.org/licenses/MIT',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': 'https://voicebox.sh/#publisher' },
      sameAs: [
        'https://github.com/jamiepine/voicebox',
        'https://docs.voicebox.sh',
      ],
      description:
        'Local-first voice cloning, text-to-speech in 23 languages across 7 engines, dictation into any app, and voice output for MCP-aware AI agents. A free open-source alternative to ElevenLabs and WisprFlow in one app.',
      featureList: [
        'Zero-shot voice cloning from ~5 seconds of audio',
        '23-language text-to-speech',
        '7 TTS engines: Qwen3-TTS, Qwen CustomVoice, LuxTTS, Chatterbox Multilingual, Chatterbox Turbo, HumeAI TADA, Kokoro',
        'Global dictation hotkey (Whisper STT)',
        'Built-in MCP server for AI agent voice I/O',
        'Local-first; offline after initial model download',
        'REST API and MCP tools for integration',
      ],
    },
    {
      '@type': 'Organization',
      '@id': 'https://voicebox.sh/#publisher',
      name: 'Voicebox',
      url: 'https://voicebox.sh',
      logo: 'https://voicebox.sh/voicebox-logo.png',
      sameAs: [
        'https://github.com/jamiepine/voicebox',
        'https://docs.voicebox.sh',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://voicebox.sh/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is Voicebox free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Voicebox is MIT-licensed and free to use. An optional cloud GPU token exists only for users who want to offload inference; the core app and all local engines are free forever.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Voicebox work offline?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. After the initial model download, all inference runs locally and no network calls are made.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does Voicebox compare to ElevenLabs and WisprFlow?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ElevenLabs is cloud-only text-to-speech. WisprFlow is cloud-only dictation. Voicebox does both locally in one app, with voice cloning, 23-language TTS, and a global dictation hotkey — free and open source.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can AI agents use Voicebox?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Voicebox ships a built-in MCP server and REST API. Any MCP-aware agent (Claude Code, Cursor, Cline) can call voicebox.speak to talk to the user in a chosen or cloned voice. Persona endpoints let agents compose, rewrite, or respond in-character before speaking.',
          },
        },
        {
          '@type': 'Question',
          name: 'What hardware does Voicebox need?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Apple Silicon (MLX/Metal), NVIDIA CUDA, AMD ROCm, Intel Arc, or CPU. Best experience on Apple Silicon or a discrete GPU with 8 GB VRAM or more.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          // Next.js will not touch the inner text; JSON.stringify is safe here.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body>
        <div className="relative min-h-screen bg-background font-sans">{children}</div>
      </body>
    </html>
  );
}
