import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/Home";
import StudioPage from "./pages/Studio";
import LyricStudioPage from "./pages/Lyric";
import PodcastStudioPage from "./pages/Podcast";
import SlidesStudioPage from "./pages/Slides";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/studio" element={<StudioPage />} />
      <Route path="/studio/lyric" element={<LyricStudioPage />} />
      <Route path="/studio/podcast" element={<PodcastStudioPage />} />
      <Route path="/studio/slides" element={<SlidesStudioPage />} />
    </Routes>
  );
}
