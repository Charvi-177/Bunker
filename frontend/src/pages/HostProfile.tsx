import React, { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { getHostMetrics, HostMetricsResponse } from "@/lib/api";

const HostProfile: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<HostMetricsResponse | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/signin", { replace: true });
      return;
    }
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      if (payload?.role !== 'host') {
        navigate('/profile', { replace: true });
        return;
      }
      setEmail(payload.email || null);
    } catch {
      navigate("/signin", { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    if (!email) return;
    (async () => {
      try {
        const res = await getHostMetrics(email);
        setData(res);
      } finally {
        setLoading(false);
      }
    })();
  }, [email]);

  const totals = useMemo(() => ({
    totalReviews: data?.metrics.totalReviews ?? 0,
    avgRating: data?.metrics.avgRating ?? 0,
    beds: data?.metrics.totalBeds ?? 0,
    count: data?.metrics.hostelsCount ?? 0,
  }), [data]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-10">
        <Card className="max-w-5xl mx-auto">
          <CardHeader>
            <CardTitle className="text-xl">Host Profile</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-muted-foreground">Loading...</div>
            ) : (
              <div className="space-y-8">
                {/* Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="rounded-lg border p-4">
                    <div className="text-sm text-muted-foreground">Your Hostels</div>
                    <div className="text-2xl font-semibold">{totals.count}</div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="text-sm text-muted-foreground">Total Beds</div>
                    <div className="text-2xl font-semibold">{totals.beds}</div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="text-sm text-muted-foreground">Total Reviews</div>
                    <div className="text-2xl font-semibold">{totals.totalReviews}</div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="text-sm text-muted-foreground">Avg. Rating</div>
                    <div className="text-2xl font-semibold">{totals.avgRating || '-'}</div>
                  </div>
                </div>

                {/* Listings */}
                <div className="space-y-3">
                  <div className="text-sm text-muted-foreground">Your listings</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(data?.hostels || []).map((h) => (
                      <div key={h._id} className="rounded-lg border p-4">
                        <div className="font-medium">{h.name}</div>
                        <div className="text-sm text-muted-foreground">{h.location} · ${h.price}/month</div>
                        <div className="text-sm mt-1">Beds: {h.availableBeds ?? 0} · Rating: {h.rating ?? '-'} </div>
                        <div className="flex gap-2 pt-2">
                          <Button variant="outline" onClick={() => navigate(`/hostel/${h._id}`)}>Open</Button>
                          <Button variant="secondary" onClick={() => navigate(`/hostel/${h._id}/edit`)}>Edit</Button>
                        </div>
                      </div>
                    ))}
                    {(data?.hostels || []).length === 0 && (
                      <div className="text-muted-foreground">No hostels yet.</div>
                    )}
                  </div>
                </div>

                {/* Notifications */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Recent visit requests</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {(data?.notifications.recentVisits || []).map(v => (
                          <div key={v._id} className="rounded border p-3">
                            <div className="text-sm"><strong>{v.name}</strong> requested a visit</div>
                            <div className="text-xs text-muted-foreground">{new Date(v.createdAt).toLocaleString()} · {new Date(v.date).toLocaleDateString()}</div>
                            {v.message && <div className="text-xs text-muted-foreground mt-1">{v.message}</div>}
                          </div>
                        ))}
                        {(data?.notifications.recentVisits || []).length === 0 && (
                          <div className="text-sm text-muted-foreground">No recent visit requests.</div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Recent reviews</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {(data?.notifications.recentReviews || []).map(r => (
                          <div key={r._id} className="rounded border p-3">
                            <div className="flex items-center justify-between">
                              <div className="text-sm font-medium">{r.name}</div>
                              <div className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleString()}</div>
                            </div>
                            <div className="text-xs">Rating: {r.rating}/5</div>
                            {r.comment && <div className="text-xs text-muted-foreground mt-1">{r.comment}</div>}
                          </div>
                        ))}
                        {(data?.notifications.recentReviews || []).length === 0 && (
                          <div className="text-sm text-muted-foreground">No recent reviews.</div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default HostProfile;
