import { useEffect, useState } from 'react';
import { INITIAL_STORIES, type Story } from './data/stories';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FactoryMapSection } from './components/FactoryMapSection';
import { StoriesGridSection } from './components/StoriesGridSection';
import { ProductionLabSection } from './components/ProductionLabSection';
import { B2BPartnerSection } from './components/B2BPartnerSection';
import { StoryModal } from './components/StoryModal';
import { Footer } from './components/Footer';

const STORAGE_KEY_PHOTOS = 'sisecam_director_photos_v1';

export function App() {
  const [stories, setStories] = useState<Story[]>(INITIAL_STORIES);
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [visitedIds, setVisitedIds] = useState<Set<string>>(() => new Set());
  const [customDirectorPhotos, setCustomDirectorPhotos] = useState<{
    child?: string;
    parent?: string;
  }>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PHOTOS);
      return saved ? (JSON.parse(saved) as { child?: string; parent?: string }) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PHOTOS, JSON.stringify(customDirectorPhotos));
    } catch {
      // Ignore storage quota errors for large local preview uploads
    }
  }, [customDirectorPhotos]);

  const handleOpenStory = (storyId: string) => {
    setActiveStoryId(storyId);
    setVisitedIds((prev) => {
      if (prev.has(storyId)) return prev;
      const next = new Set(prev);
      next.add(storyId);
      return next;
    });
  };

  const handleUpdateDirectorPhoto = (slot: 'child' | 'parent', dataUrl: string) => {
    setCustomDirectorPhotos((prev) => ({ ...prev, [slot]: dataUrl }));
  };

  const handleAddStory = (newStory: Story) => {
    setStories((prev) => [...prev, newStory]);
    setVisitedIds((prev) => {
      const next = new Set(prev);
      next.add(newStory.id);
      return next;
    });
  };

  const coreVisitedCount = INITIAL_STORIES.filter((s) => visitedIds.has(s.id)).length;
  const hasUploadedDirectorPhoto = Boolean(
    customDirectorPhotos.child || customDirectorPhotos.parent
  );

  return (
    <>
      <Navbar visitedCount={coreVisitedCount} totalCount={INITIAL_STORIES.length} />

      <main>
        <HeroSection />
        <FactoryMapSection
          stories={stories}
          visitedIds={visitedIds}
          onSelectStory={handleOpenStory}
        />
        <StoriesGridSection
          stories={stories}
          visitedIds={visitedIds}
          hasUploadedDirectorPhoto={hasUploadedDirectorPhoto}
          onSelectStory={handleOpenStory}
        />
        <ProductionLabSection />
        <B2BPartnerSection onAddStory={handleAddStory} />
      </main>

      <Footer />

      <StoryModal
        stories={stories}
        activeStoryId={activeStoryId}
        customDirectorPhotos={customDirectorPhotos}
        onUpdateDirectorPhoto={handleUpdateDirectorPhoto}
        onSelectStory={handleOpenStory}
        onClose={() => setActiveStoryId(null)}
      />
    </>
  );
}

export default App;
