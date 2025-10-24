import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import BecomeHost from "./pages/BecomeHost";
import NotFound from "./pages/NotFound";
import SignUp from "./pages/signup";
import SignIn from "./pages/signin";
import HostelDetail from "./pages/hosteldetail";
import Booking from "./pages/Booking";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";
import HostProfile from "./pages/HostProfile";
import EditHostel from "./pages/EditHostel";
import Checkout from "./pages/Checkout";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/become-host" element={<BecomeHost />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/hostel/:id" element={<HostelDetail />} />
          <Route path="/hostel/:id/edit" element={<EditHostel />} />
          <Route path="/book/:id" element={<Booking />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/host-profile" element={<HostProfile />} />
          {/* keep NotFound last so it doesn't block valid routes */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
