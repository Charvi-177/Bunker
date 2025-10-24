import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Star, CreditCard, IndianRupee, CalendarDays, Users } from 'lucide-react';
import { createCheckoutSession } from '@/lib/api';

interface Hostel {
  id: string;
  name: string;
  location: string;
  price: number; // per visit
  rating: number;
  reviewCount: number;
  image: string;
  description?: string;
}

const Booking: React.FC = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const hostel: Hostel | undefined = (location.state && (location.state as any).hostel) || undefined;

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    guests: 1,
    paymentMethod: 'card' as 'card' | 'upi' | 'wallet',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvc: '',
    upiId: '',
    walletProvider: 'Paytm',
  });
  const [submitting, setSubmitting] = useState(false);

  const total = useMemo(() => {
    if (!hostel) return 0;
    return hostel.price; // per visit
  }, [hostel]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hostel || !id) return;
    try {
      setSubmitting(true);
      const amountPaise = Math.max(1, Math.round((hostel.price || 0) * 100));
      const session = await createCheckoutSession({
        amount: amountPaise,
        currency: 'inr',
        quantity: 1,
        hostelId: id,
        customer: { name: form.fullName, email: form.email, phone: form.phone },
      });
      if (session.url) {
        window.location.href = session.url;
      }
    } catch (err) {
      console.error(err);
      alert('Failed to start payment. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <button onClick={() => navigate(-1)} className="text-sm text-muted-foreground hover:underline">Back</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Booking Summary */}
          <div className="lg:col-span-2">
            <Card className="border border-border rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <h1 className="text-2xl font-semibold mb-4">Book your visit</h1>

                {/* Hostel Summary */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-28 h-20 rounded-xl overflow-hidden bg-secondary">
                    {hostel?.image && (
                      <img src={hostel.image} alt={hostel?.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold truncate">{hostel?.name || 'Bunker stay'}</h2>
                      {hostel && (
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-medium">{hostel.rating}</span>
                          <span className="text-muted-foreground">({hostel.reviewCount})</span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm mt-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="truncate">{hostel?.location || 'Location provided at check-in'}</span>
                    </div>
                  </div>
                </div>

                {/* Visit Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="border border-border rounded-xl p-4">
                    <div className="text-xs text-muted-foreground mb-1">Visit date</div>
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-4 h-4" />
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                        className="w-full bg-transparent outline-none text-sm"
                      />
                    </div>
                  </div>
                  <div className="border border-border rounded-xl p-4">
                    <div className="text-xs text-muted-foreground mb-1">Guests</div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <input
                        type="number"
                        min={1}
                        value={form.guests}
                        onChange={(e) => setForm((f) => ({ ...f, guests: parseInt(e.target.value || '1', 10) }))}
                        className="w-full bg-transparent outline-none text-sm"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact */}
                <h3 className="text-base font-medium mb-2">Contact information</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <input
                    placeholder="Full name"
                    value={form.fullName}
                    onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-card px-3 py-2 outline-none"
                  />
                  <input
                    placeholder="Email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-card px-3 py-2 outline-none"
                  />
                  <input
                    placeholder="Phone"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-card px-3 py-2 outline-none"
                  />
                </div>

                {/* Payment */}
                <h3 className="text-base font-medium mb-2">Payment</h3>
                <div className="mb-4 flex gap-2">
                  {['card', 'upi', 'wallet'].map((m) => (
                    <button
                      key={m}
                      onClick={() => setForm((f) => ({ ...f, paymentMethod: m as any }))}
                      className={`px-4 py-2 rounded-full border ${form.paymentMethod === m ? 'bg-[hsl(var(--primary))] text-white border-transparent' : 'bg-card border-border'}`}
                    >
                      {m === 'card' && (<span className="inline-flex items-center gap-2"><CreditCard className="w-4 h-4" /> Card</span>)}
                      {m === 'upi' && (<span className="inline-flex items-center gap-2"><IndianRupee className="w-4 h-4" /> UPI</span>)}
                      {m === 'wallet' && (<span className="inline-flex items-center gap-2">Wallet</span>)}
                    </button>
                  ))}
                </div>

                {form.paymentMethod === 'card' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <input
                      placeholder="Card number"
                      value={form.cardNumber}
                      onChange={(e) => setForm((f) => ({ ...f, cardNumber: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-card px-3 py-2 outline-none"
                    />
                    <input
                      placeholder="Name on card"
                      value={form.cardName}
                      onChange={(e) => setForm((f) => ({ ...f, cardName: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-card px-3 py-2 outline-none"
                    />
                    <input
                      placeholder="MM/YY"
                      value={form.cardExpiry}
                      onChange={(e) => setForm((f) => ({ ...f, cardExpiry: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-card px-3 py-2 outline-none"
                    />
                    <input
                      placeholder="CVC"
                      value={form.cardCvc}
                      onChange={(e) => setForm((f) => ({ ...f, cardCvc: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-card px-3 py-2 outline-none"
                    />
                  </div>
                )}

                {form.paymentMethod === 'upi' && (
                  <div className="mb-6">
                    <input
                      placeholder="Enter UPI ID"
                      value={form.upiId}
                      onChange={(e) => setForm((f) => ({ ...f, upiId: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-card px-3 py-2 outline-none"
                    />
                  </div>
                )}

                {form.paymentMethod === 'wallet' && (
                  <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select
                      value={form.walletProvider}
                      onChange={(e) => setForm((f) => ({ ...f, walletProvider: e.target.value }))}
                      className="w-full rounded-xl border border-border bg-card px-3 py-2 outline-none"
                    >
                      <option>Paytm</option>
                      <option>PhonePe</option>
                      <option>Amazon Pay</option>
                      <option>Freecharge</option>
                    </select>
                    <input
                      placeholder="Wallet phone / ID"
                      className="w-full rounded-xl border border-border bg-card px-3 py-2 outline-none"
                    />
                  </div>
                )}

                <form onSubmit={onSubmit} className="mt-2">
                  <Button type="submit" disabled={submitting} className="rounded-xl bg-[hsl(var(--primary))] text-white hover:opacity-90 disabled:opacity-60">
                    {submitting ? 'Redirecting…' : 'Pay & book visit'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Price Card */}
          <div>
            <Card className="border border-border rounded-2xl shadow-sm sticky top-20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-muted-foreground">Price</div>
                  <div className="text-base font-medium">{hostel ? `$${hostel.price} / visit` : '-'}</div>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-muted-foreground">Service fee</div>
                  <div className="text-base font-medium">$0</div>
                </div>
                <div className="border-t border-border my-3"></div>
                <div className="flex items-center justify-between">
                  <div className="font-semibold">Total</div>
                  <div className="font-semibold">{hostel ? `$${total}` : '-'}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
