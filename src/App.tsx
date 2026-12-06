import { useState } from 'react';
import { INITIAL_STORIES, type Story } from './data/stories';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FactoryMapSection } from './components/FactoryMapSection';
import { StoriesGridSection } from './components/StoriesGridSection';
import { ProductionLabSection } from './components/ProductionLabSection';
import { B2BPartnerSection } from './components/B2BPartnerSection';
import { StoryModal } from './components/StoryModal';
import { Footer } from './components/Footer';

export function App() {
  const [stories, setStories] = useState<Story[]>(INITIAL_STORIES);
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [visitedIds, setVisitedIds] = useState<Set<string>>(() => new Set());

  const handleOpenStory = (storyId: string) => {
    setActiveStoryId(storyId);
    setVisitedIds((prev) => {
      if (prev.has(storyId)) return prev;
      const next = new Set(prev);
      next.add(storyId);
      return next;
    });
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
          onSelectStory={handleOpenStory}
        />
        <ProductionLabSection />
        <B2BPartnerSection onAddStory={handleAddStory} />
      </main>

      <Footer />

      <StoryModal
        stories={stories}
        activeStoryId={activeStoryId}
        onSelectStory={handleOpenStory}
        onClose={() => setActiveStoryId(null)}
      />
    </>
  );
}

export default App;
