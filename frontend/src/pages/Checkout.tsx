import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const useQuery = () => new URLSearchParams(useLocation().search);

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const q = useQuery();
  const success = q.get('success');
  const canceled = q.get('canceled');
  const sessionId = q.get('session_id');

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-xl mx-auto bg-card border border-border rounded-2xl p-8 text-center">
          {success ? (
            <>
              <h1 className="text-2xl font-semibold mb-2">Payment successful</h1>
              <p className="text-muted-foreground mb-4">Your booking is confirmed.</p>
              {sessionId && (
                <p className="text-xs text-muted-foreground">Session: {sessionId}</p>
              )}
              <button onClick={() => navigate('/')} className="mt-6 px-5 py-2 rounded-full border border-border bg-card hover:bg-secondary">Go home</button>
            </>
          ) : canceled ? (
            <>
              <h1 className="text-2xl font-semibold mb-2">Payment canceled</h1>
              <p className="text-muted-foreground mb-4">No charges were made.</p>
              <button onClick={() => navigate(-1)} className="mt-6 px-5 py-2 rounded-full border border-border bg-card hover:bg-secondary">Back</button>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-semibold mb-2">Processing…</h1>
              <p className="text-muted-foreground">Please wait or return to the app.</p>
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
