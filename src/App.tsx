import { useRef, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MobileFrame } from './components/layout/MobileFrame';
import { TopHeader } from './components/navigation/TopHeader';
import { BottomNav } from './components/navigation/BottomNav';
import { ScrollToTop } from './components/common/ScrollToTop';
import { SplashScreen } from './components/common/SplashScreen';
import { HomePage } from './pages/Home/HomePage';
import { IepTrackerPage } from './pages/IEP/IepTrackerPage';
import { IepGoalDetailPage } from './pages/IEP/IepGoalDetailPage';
import { PracticePage } from './pages/Practice/PracticePage';
import { MessagesPage } from './pages/Messages/MessagesPage';
import { ProfilePage } from './pages/Profile/ProfilePage';
import { BookingConfirmationPage } from './pages/Booking/BookingConfirmationPage';

export function App() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showSplash, setShowSplash] = useState(true);

  return (
    <BrowserRouter>
      <MobileFrame>
        {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
        <TopHeader />
        <main
          ref={scrollContainerRef}
          className="no-scrollbar flex-1 overflow-y-auto overflow-x-hidden bg-light-background"
        >
          <ScrollToTop scrollContainerRef={scrollContainerRef} />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/iep" element={<IepTrackerPage />} />
            <Route path="/iep/goal" element={<IepGoalDetailPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/booking-confirmation" element={<BookingConfirmationPage />} />
          </Routes>
        </main>
        <BottomNav />
      </MobileFrame>
    </BrowserRouter>
  );
}

export default App;
