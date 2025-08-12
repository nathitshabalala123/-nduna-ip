import Head from 'next/head';
import { useState } from 'react';

export default function Home() {
  const [topic, setTopic] = useState('');
  const [copyright, setCopyright] = useState('');

  const generateCopyright = () => {
    // This is where the AI logic will go. For now, it's a mock response.
    if (topic.trim() === '') {
      setCopyright('Please enter a topic.');
      return;
    }
    setCopyright(`© ${new Date().getFullYear()} Your Company. All rights reserved. This content is about ${topic}.`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-50">
      <Head>
        <title>AI Copyright Agent</title>
        <meta name="description" content="AI-agent for Copyrighting" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900">
          <span className="text-blue-600">AI</span> Copyright Agent
        </h1>

        <p className="mt-3 text-xl text-gray-500">
          Enter a topic below to generate a copyright notice.
        </p>

        <div className="flex flex-col items-center mt-8 space-y-4 w-full max-w-md">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full p-4 text-gray-900 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., a new song, a blog post, a software"
          />
          <button
            onClick={generateCopyright}
            className="w-full px-6 py-3 text-lg font-semibold text-white bg-blue-600 rounded-md shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Generate Copyright
          </button>
        </div>

        {copyright && (
          <div className="w-full max-w-md mt-8 p-6 bg-white rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-800">Generated Copyright:</h2>
            <p className="mt-4 text-lg text-gray-600">{copyright}</p>
          </div>
        )}
      </main>
    </div>
  );
}
