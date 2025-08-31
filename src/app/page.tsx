import Link from 'next/link';

export default function Home() {
  return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Next.js IMA Video Player
            </h1>

            <p className="text-xl text-gray-700 mb-8">
              A modern video player with Google IMA SDK integration for displaying
              pre-roll, mid-roll, and post-roll video advertisements.
            </p>

            <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-4">🎬 Key Features</h2>

              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="flex items-start space-x-3">
                  <span className="text-green-500 mt-1">✓</span>
                  <div>
                    <h3 className="font-semibold">Google IMA SDK</h3>
                    <p className="text-gray-600 text-sm">
                      Full integration with Google's Interactive Media Ads SDK
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-green-500 mt-1">✓</span>
                  <div>
                    <h3 className="font-semibold">VAST Support</h3>
                    <p className="text-gray-600 text-sm">
                      Compatible with VAST 2.0, 3.0, and 4.0 ad tags
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-green-500 mt-1">✓</span>
                  <div>
                    <h3 className="font-semibold">Pre-roll Ads</h3>
                    <p className="text-gray-600 text-sm">
                      Display video ads before your main content
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-green-500 mt-1">✓</span>
                  <div>
                    <h3 className="font-semibold">Error Handling</h3>
                    <p className="text-gray-600 text-sm">
                      Graceful fallback when ads fail to load
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-green-500 mt-1">✓</span>
                  <div>
                    <h3 className="font-semibold">Responsive Design</h3>
                    <p className="text-gray-600 text-sm">
                      Adapts to different screen sizes and devices
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-green-500 mt-1">✓</span>
                  <div>
                    <h3 className="font-semibold">TypeScript</h3>
                    <p className="text-gray-600 text-sm">
                      Fully typed for better developer experience
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Link
                href="/video"
                className="inline-block bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              View Demo Video Player →
            </Link>
            <Link
                href="/watch"
                className="inline-block bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl ml-8"
            >
              Watch Simple
            </Link>

            <div className="mt-12 grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="font-semibold mb-2">📚 Documentation</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Learn how to integrate and customize the video player
                </p>
                <a
                    href="https://developers.google.com/interactive-media-ads/docs/sdks/html5/client-side"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  View IMA SDK Docs →
                </a>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="font-semibold mb-2">🏷️ Sample Ad Tags</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Test with Google's sample VAST ad tags
                </p>
                <a
                    href="https://developers.google.com/interactive-media-ads/docs/sdks/html5/client-side/tags"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  Get Sample Tags →
                </a>
              </div>

              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="font-semibold mb-2">🛠️ Customization</h3>
                <p className="text-gray-600 text-sm mb-3">
                  Easily customize player appearance and behavior
                </p>
                <Link
                    href="/video"
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  See Implementation →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
  );
}