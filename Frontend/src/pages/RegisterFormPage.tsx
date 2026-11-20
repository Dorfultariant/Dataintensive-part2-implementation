import { useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useUpdateProfile } from "@/hooks/useUpdateProfile";
export default function RegisterFormPage() {
  const [registerAsOrganizer, setRegisterAsOrganizer] = useState(false);

  // Birthday max today
  const today = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    fullName: "",
    phoneNumber: "",
    birthday: "",
  });

  const [organizer, setOrganizer] = useState({
    organizationName: "",
    companyName: "",
    companyEmail: "",
    companyContactName: "",
    description: "",
  });

  const { updateProfile } = useUpdateProfile();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const payload = {
      user: {
        fullName: form.fullName,
        phoneNumber: form.phoneNumber,
        birthday: form.birthday,
      },
      organizer: registerAsOrganizer ? organizer : null,
    };

    try {
      await updateProfile(payload);
    } catch { }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link to="/" className="text-lg font-semibold hover:text-primary">
            Events
          </Link>

          <Link
            to="/login"
            className="text-sm text-muted-foreground hover:text-primary"
          >
            Login
          </Link>
        </div>
      </header>

      <main className="flex-1 p-6 flex justify-center">
        <Card className="w-full max-w-3xl">
          <CardHeader>
            <CardTitle>Complete Registration</CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* User Information */}
              <div className="space-y-4">
                <h2 className="font-semibold text-lg">User Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>

                    <Input
                      id="fullName"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          fullName: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number</Label>

                    <Input
                      id="phoneNumber"
                      value={form.phoneNumber}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          phoneNumber: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="birthday">Birthday</Label>

                    {/* Not ideal usability but atleast there is no need to verify separately the date format */}
                    <Input
                      id="birthday"
                      type="date"
                      max={today}
                      value={form.birthday}
                      onChange={(e) =>
                        setForm({ ...form, birthday: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Organizer Toggle */}
              <div className="flex items-center gap-3">
                <input
                  id="registerAsOrganizer"
                  type="checkbox"
                  checked={registerAsOrganizer}
                  onChange={(e) => setRegisterAsOrganizer(e.target.checked)}
                />

                <Label htmlFor="registerAsOrganizer">
                  Register as Organizer
                </Label>
              </div>

              {/* Organizer Information */}
              {registerAsOrganizer && (
                <div className="space-y-4 border-t pt-6">
                  <h2 className="font-semibold text-lg">
                    Organizer Information
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="organizationName">
                        Organization Name
                      </Label>

                      <Input
                        id="organizationName"
                        value={organizer.organizationName}
                        onChange={(e) =>
                          setOrganizer({
                            ...organizer,
                            organizationName: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>

                      <Input
                        id="companyName"
                        value={organizer.companyName}
                        onChange={(e) =>
                          setOrganizer({
                            ...organizer,
                            companyName: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyEmail">Company Email</Label>

                      <Input
                        id="companyEmail"
                        type="email"
                        value={organizer.companyEmail}
                        onChange={(e) =>
                          setOrganizer({
                            ...organizer,
                            companyEmail: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyContactName">Contact Person</Label>

                      <Input
                        id="companyContactName"
                        value={organizer.companyContactName}
                        onChange={(e) =>
                          setOrganizer({
                            ...organizer,
                            companyContactName: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>

                    <Textarea
                      id="description"
                      rows={5}
                      value={organizer.description}
                      onChange={(e) =>
                        setOrganizer({
                          ...organizer,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full">
                Complete Registration
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
