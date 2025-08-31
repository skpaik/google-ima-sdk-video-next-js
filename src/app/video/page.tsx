// ============================================
// FILE: app/video/page.tsx
// ============================================

import VideoPlayerWithAds from "@/components/VideoPlayerWithAds";

export default function VideoPage() {
    return (
        <main className="min-h-screen bg-gray-100 py-12">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-bold text-center mb-8">
                    Video Player with Google IMA Ads
                </h1>

                <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Sample Video with Pre-roll Ad</h2>

                    <VideoPlayerWithAds
                        videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                        adTagUrl="https://pubads.g.doubleclick.net/gampad/ads?iu=/21775744923/external/single_preroll_skippable&sz=640x480&ciu_szs=300x250%2C728x90&gdfp_req=1&output=vast&unviewed_position_start=1&env=vp&correlator="
                        width={800}
                        height={450}
                        poster="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg"
                    />

                    <div className="mt-6 p-4 bg-gray-50 rounded">
                        <h3 className="font-semibold mb-2">Features:</h3>
                        <ul className="list-disc list-inside space-y-1 text-gray-700">
                            <li>Pre-roll video ads using Google IMA SDK</li>
                            <li>VAST ad tag support</li>
                            <li>Automatic fallback to content if ad fails</li>
                            <li>Custom play button overlay</li>
                            <li>Responsive video player</li>
                        </ul>
                    </div>

                    <div className="mt-4 p-4 bg-blue-50 rounded">
                        <h3 className="font-semibold mb-2">How to use:</h3>
                        <ol className="list-decimal list-inside space-y-1 text-gray-700">
                            <li>Click the play button to start</li>
                            <li>An ad will play first (if available)</li>
                            <li>After the ad, your video content will play</li>
                            <li>Video controls appear after ad completion</li>
                        </ol>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto mt-8 bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Custom Implementation</h2>

                    <div className="bg-gray-900 text-gray-300 p-4 rounded overflow-x-auto">
                        <pre className="text-sm">
                            {`<VideoPlayerWithAds
                                videoSrc="your-video-url.mp4"
                                adTagUrl="your-vast-ad-tag-url"
                                width={800}
                                height={450}
                                poster="your-poster-image.jpg"
                            />`}
                        </pre>
                    </div>
                    <div className="mt-4 text-sm text-gray-600">
                        <p className="mb-2">
                            <strong>Note:</strong> The example uses Google's sample VAST ad tag.
                            Replace with your own ad tag URL for production use.
                        </p>
                        <p>
                            Make sure to configure your ad server and VAST tags according to
                            Google IMA SDK documentation.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}