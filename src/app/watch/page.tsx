// ============================================
// FILE: app/video/page.tsx
// ============================================

import VideoPlayerWithAds from "@/components/VideoPlayerWithAds";

export default function VideoPage() {
    return (
        <main className="min-h-screen bg-gray-100 py-12">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
                    <VideoPlayerWithAds
                        videoSrc="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                        adTagUrl="https://pubads.g.doubleclick.net/gampad/ads?iu=/21775744923/external/single_preroll_skippable&sz=640x480&ciu_szs=300x250%2C728x90&gdfp_req=1&output=vast&unviewed_position_start=1&env=vp&correlator="
                        width={800}
                        height={450}
                        poster="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg"
                    />
                </div>
            </div>
        </main>
    );
}