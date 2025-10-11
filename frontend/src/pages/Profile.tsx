import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getFavorites, getMyHostMetrics, HostMetricsResponse, markVisitSeen, markReviewSeen } from "@/lib/api";

interface MeResponse {
  fullName?: string;
  email?: string;
  id?: string;
}

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [me, setMe] = useState<MeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [role, setRole] = useState<"host" | "user" | null>(null);
  const [hostData, setHostData] = useState<HostMetricsResponse | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/signin", { replace: true });
      return;
    }

    try {
      // Decode JWT payload without external libs
      const payload = JSON.parse(atob(token.split(".")[1]));
      const email = payload.email as string | undefined;
      const username = payload.username as string | undefined;
      const r = (payload.role as string | undefined) === 'host' ? 'host' : 'user';
      setRole(r);
      setMe({ email, fullName: username });
    } catch (e) {
      setError("Invalid or expired session. Please sign in again.");
      localStorage.removeItem("token");
      navigate("/signin", { replace: true });
      return;
    }

    const loadData = async () => {
      try {
        // Load favorites for any user
        setFavorites(getFavorites());
        // If host, load host metrics/notifications
        if (role === 'host') {
          const res = await getMyHostMetrics();
          setHostData(res);
        }
      } catch (e) {
        // Non-fatal; show basic profile
      } finally {
        setLoading(false);
      }
    };

    // Note: run after me is set
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    setTimeout(loadData, 0);
  }, [navigate, me?.email, role]);

  const handleSignOut = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-10">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-xl">Your Profile</CardTitle>
          </CardHeader>
          <CardContent>
            {loading && <div className="text-muted-foreground">Loading...</div>}
            {!loading && error && (
              <div className="text-destructive">{error}</div>
            )}
            {!loading && !error && (
              <div className="space-y-6">
                {/* Basic info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Full Name</div>
                    <div className="text-foreground font-medium">{me?.fullName || "-"}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Email</div>
                    <div className="text-foreground font-medium">{me?.email || "-"}</div>
                  </div>
                </div>

                {/* Role-specific sections */}
                {role === "host" ? (
                  <div className="space-y-4">
                    <div className="text-lg font-medium">Host Dashboard</div>
                    {/* Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="rounded-lg border p-4">
                        <div className="text-sm text-muted-foreground">Your Hostels</div>
                        <div className="text-2xl font-semibold">{hostData?.metrics.hostelsCount ?? 0}</div>
                      </div>
                      <div className="rounded-lg border p-4">
                        <div className="text-sm text-muted-foreground">Total Beds</div>
                        <div className="text-2xl font-semibold">{hostData?.metrics.totalBeds ?? 0}</div>
                      </div>
                      <div className="rounded-lg border p-4">
                        <div className="text-sm text-muted-foreground">Total Reviews</div>
                        <div className="text-2xl font-semibold">{hostData?.metrics.totalReviews ?? 0}</div>
                      </div>
                      <div className="rounded-lg border p-4">
                        <div className="text-sm text-muted-foreground">Avg. Rating</div>
                        <div className="text-2xl font-semibold">{hostData?.metrics.avgRating ?? '-'}</div>
                      </div>
                    </div>

                    {/* Your Hostels List */}
                    <div className="space-y-2">
                      <div className="text-sm text-muted-foreground">Your listings</div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {(hostData?.hostels || []).map((h) => (
                          <div key={h._id} className="rounded-lg border p-4 space-y-1">
                            <div className="font-medium">{h.name}</div>
                            <div className="text-sm text-muted-foreground">{h.location} · ${h.price}/month</div>
                            <div className="text-sm">Beds: {h.availableBeds ?? 0} · Rating: {h.rating ?? '-'}</div>
                            <div className="pt-2">
                              <a href={`/hostel/${h._id}/edit`} className="text-green-600 text-sm underline">Edit</a>
                            </div>
                          </div>
                        ))}
                        {(hostData?.hostels || []).length === 0 && (
                          <div className="text-muted-foreground">No hostels yet. Use "Become a Host" to add one.</div>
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
                            {(hostData?.notifications.recentVisits || []).map(v => (
                              <div key={v._id} className="rounded border p-3">
                                <div className="text-sm"><strong>{v.name}</strong> requested a visit</div>
                                <div className="text-xs text-muted-foreground">{new Date(v.createdAt).toLocaleString()} · {new Date(v.date).toLocaleDateString()}</div>
                                {v.message && <div className="text-xs text-muted-foreground mt-1">{v.message}</div>}
                                <div className="pt-2">
                                  <button className="text-xs underline text-green-700" onClick={async ()=>{ await markVisitSeen(String(v.hostelId), v._id); const res = await getMyHostMetrics(); setHostData(res); }}>Mark as read</button>
                                </div>
                              </div>
                            ))}
                            {(hostData?.notifications.recentVisits || []).length === 0 && (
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
                            {(hostData?.notifications.recentReviews || []).map(r => (
                              <div key={r._id} className="rounded border p-3">
                                <div className="flex items-center justify-between">
                                  <div className="text-sm font-medium">{r.name}</div>
                                  <div className="text-xs text-muted-foreground">{new Date(r.createdAt).toLocaleString()}</div>
                                </div>
                                <div className="text-xs">Rating: {r.rating}/5</div>
                                {r.comment && <div className="text-xs text-muted-foreground mt-1">{r.comment}</div>}
                                <div className="pt-2">
                                  <button className="text-xs underline text-green-700" onClick={async ()=>{ await markReviewSeen(String(r.hostelId), r._id); const res = await getMyHostMetrics(); setHostData(res); }}>Mark as read</button>
                                </div>
                              </div>
                            ))}
                            {(hostData?.notifications.recentReviews || []).length === 0 && (
                              <div className="text-sm text-muted-foreground">No recent reviews.</div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-lg font-medium">Your Activity</div>
                    <div className="rounded-lg border p-4">
                      <div className="text-sm text-muted-foreground">Favorites</div>
                      <div className="text-2xl font-semibold">{favorites.length}</div>
                    </div>
                  </div>
                )}

                {/* Sign out */}
                <div className="pt-2">
                  <Button onClick={handleSignOut} variant="outline">Sign out</Button>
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
export default Profile;
