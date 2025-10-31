import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Save, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ProfileData {
  full_name: string;
  age: string;
  profession: string;
  location: string;
  skin_type: string;
  makeup_preferences: string;
  skin_concerns: string;
}

const Profile = () => {
  const { user, signOut, loading } = useAuth();
  const { toast } = useToast();
  const [profileData, setProfileData] = useState<ProfileData>({
    full_name: "",
    age: "",
    profession: "",
    location: "",
    skin_type: "",
    makeup_preferences: "",
    skin_concerns: "",
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (error) {
      console.error("Error fetching profile:", error);
      return;
    }

    if (data) {
      setProfileData({
        full_name: data.full_name || "",
        age: data.age?.toString() || "",
        profession: data.profession || "",
        location: data.location || "",
        skin_type: data.skin_type || "",
        makeup_preferences: data.makeup_preferences?.join(", ") || "",
        skin_concerns: data.skin_concerns?.join(", ") || "",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSaving(true);

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profileData.full_name,
        age: profileData.age ? parseInt(profileData.age) : null,
        profession: profileData.profession,
        location: profileData.location,
        skin_type: profileData.skin_type,
        makeup_preferences: profileData.makeup_preferences
          ? profileData.makeup_preferences.split(",").map((s) => s.trim())
          : [],
        skin_concerns: profileData.skin_concerns
          ? profileData.skin_concerns.split(",").map((s) => s.trim())
          : [],
      })
      .eq("id", user.id);

    setIsSaving(false);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update profile",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Success",
      description: "Profile updated successfully",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Please sign in</h2>
          <Link to="/auth">
            <Button>Go to Sign In</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Link to="/">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Button variant="outline" onClick={signOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="gradient-card p-6 md:p-8 shadow-elevated">
            <h1 className="text-3xl font-serif font-bold mb-2">Your Profile</h1>
            <p className="text-muted-foreground mb-6">
              Manage your personal information and beauty preferences
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="full_name">Full Name</Label>
                  <Input
                    id="full_name"
                    type="text"
                    placeholder="Your name"
                    value={profileData.full_name}
                    onChange={(e) =>
                      setProfileData({ ...profileData, full_name: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Your age"
                    value={profileData.age}
                    onChange={(e) =>
                      setProfileData({ ...profileData, age: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profession">Profession</Label>
                  <Input
                    id="profession"
                    type="text"
                    placeholder="Your profession"
                    value={profileData.profession}
                    onChange={(e) =>
                      setProfileData({ ...profileData, profession: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    type="text"
                    placeholder="City, Country"
                    value={profileData.location}
                    onChange={(e) =>
                      setProfileData({ ...profileData, location: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skin_type">Skin Type</Label>
                  <Input
                    id="skin_type"
                    type="text"
                    placeholder="e.g., Oily, Dry, Combination"
                    value={profileData.skin_type}
                    onChange={(e) =>
                      setProfileData({ ...profileData, skin_type: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="makeup_preferences">
                  Makeup Preferences
                  <span className="text-sm text-muted-foreground ml-2">
                    (Separate with commas)
                  </span>
                </Label>
                <Textarea
                  id="makeup_preferences"
                  placeholder="e.g., Natural looks, Bold lips, Smokey eyes"
                  value={profileData.makeup_preferences}
                  onChange={(e) =>
                    setProfileData({
                      ...profileData,
                      makeup_preferences: e.target.value,
                    })
                  }
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="skin_concerns">
                  Skin Concerns
                  <span className="text-sm text-muted-foreground ml-2">
                    (Separate with commas)
                  </span>
                </Label>
                <Textarea
                  id="skin_concerns"
                  placeholder="e.g., Acne, Dark spots, Fine lines"
                  value={profileData.skin_concerns}
                  onChange={(e) =>
                    setProfileData({
                      ...profileData,
                      skin_concerns: e.target.value,
                    })
                  }
                  rows={3}
                />
              </div>

              <Button
                type="submit"
                disabled={isSaving}
                className="w-full gradient-button shadow-soft hover:shadow-elevated transition-smooth py-6"
              >
                <Save className="mr-2 h-5 w-5" />
                {isSaving ? "Saving..." : "Save Profile"}
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
